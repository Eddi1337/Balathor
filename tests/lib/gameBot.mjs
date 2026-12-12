// Headless player bot for play-through tests. Speaks the real client protocol over the
// built-in WebSocket (Node >= 22), tracks merged self/world state, and records every
// server message so tests can assert on what a real player would see.
import { spawn } from "node:child_process";
import net from "node:net";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const world = createRequire(import.meta.url)(path.join(ROOT, "server/src/world.js"));

/**
 * A* over tile centres using the server's own collision check. Returns a list of
 * waypoints (tile centres) from start to goal, or null if unreachable within maxNodes.
 */
export function findPath(from, to, { maxNodes = 40000 } = {}) {
  const sx = Math.floor(from.x);
  const sy = Math.floor(from.y);
  const gx = Math.floor(to.x);
  const gy = Math.floor(to.y);
  const key = (x, y) => `${x},${y}`;
  const open = new Map([[key(sx, sy), { x: sx, y: sy, g: 0, f: Math.hypot(gx - sx, gy - sy), parent: null }]]);
  const closed = new Map();
  const blockedCache = new Map();
  const blocked = (x, y) => {
    const k = key(x, y);
    // Portals count as walls so a path never teleports the bot somewhere unexpected.
    if (!blockedCache.has(k)) blockedCache.set(k, world.isBlockedCircle(x + 0.5, y + 0.5) || Boolean(world.getPortalAt(x + 0.5, y + 0.5)));
    return blockedCache.get(k);
  };
  let expanded = 0;
  while (open.size && expanded < maxNodes) {
    let best = null;
    for (const node of open.values()) if (!best || node.f < best.f) best = node;
    open.delete(key(best.x, best.y));
    closed.set(key(best.x, best.y), best);
    expanded += 1;
    if (Math.abs(best.x - gx) <= 0 && Math.abs(best.y - gy) <= 0) {
      const path = [];
      for (let n = best; n; n = n.parent) path.unshift({ x: n.x + 0.5, y: n.y + 0.5 });
      path[path.length - 1] = { x: to.x, y: to.y };
      return path;
    }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const nx = best.x + dx;
      const ny = best.y + dy;
      const k = key(nx, ny);
      if (closed.has(k)) continue;
      const isGoal = nx === gx && ny === gy;
      if (!isGoal && blocked(nx, ny)) continue;
      if (dx && dy && (blocked(best.x + dx, best.y) || blocked(best.x, best.y + dy))) continue;
      const g = best.g + (dx && dy ? Math.SQRT2 : 1);
      const existing = open.get(k);
      if (!existing || g < existing.g) {
        open.set(k, { x: nx, y: ny, g, f: g + Math.hypot(gx - nx, gy - ny), parent: best });
      }
    }
  }
  return null;
}

export async function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

/** Start an isolated game server (fresh account store + world DB). Returns { port, url, stop, logs }. */
// Every server/client process a test starts. Killed when the test process exits for any reason,
// so a failing test can never leave a server running (orphans used to keep running, and a
// spinning one kept burning CPU for hours).
const liveChildren = new Set();
function track(child) {
  liveChildren.add(child);
  child.once("exit", () => liveChildren.delete(child));
  return child;
}
process.once("exit", () => {
  for (const child of liveChildren) {
    try { child.kill("SIGKILL"); } catch {}
  }
});
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.once(signal, () => process.exit(130));
}

export async function startServer(extraEnv = {}) {
  // extraEnv may pin PORT and the data paths (e.g. to restart "the same" server).
  const port = extraEnv.PORT ? Number(extraEnv.PORT) : await freePort();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "balathor-play-"));
  const logs = [];
  const child = track(spawn(process.execPath, [path.join(ROOT, "server/src/index.js")], {
    env: {
      ...process.env,
      HOST: "127.0.0.1",
      PORT: String(port),
      ACCOUNT_STORE_PATH: path.join(dir, "accounts.json"),
      WORLD_DB_PATH: path.join(dir, "world.sqlite"),
      DISCORD_AUTH_WEBHOOK_URL: "",
      AI_NPC_ENABLED: "false",
      OLLAMA_HOST: "http://127.0.0.1:9", // unreachable: never call a real LLM from tests
      MOD_ACCOUNTS: "testmod:test-mod-password:testmod",
      ...extraEnv
    },
    stdio: ["ignore", "pipe", "pipe"]
  }));
  const capture = (chunk) => {
    for (const line of chunk.toString().split("\n")) if (line.trim()) logs.push(line);
  };
  child.stdout.on("data", capture);
  child.stderr.on("data", capture);
  const deadline = Date.now() + 20000;
  for (;;) {
    if (child.exitCode !== null) throw new Error(`server exited early:\n${logs.join("\n")}`);
    try {
      const res = await fetch(`http://127.0.0.1:${port}/health`);
      if (res.ok) break;
    } catch {}
    if (Date.now() > deadline) throw new Error(`server did not start:\n${logs.join("\n")}`);
    await delay(100);
  }
  return {
    port,
    url: `ws://127.0.0.1:${port}/ws`,
    logs,
    child,
    dir,
    async health() {
      return (await fetch(`http://127.0.0.1:${port}/health`)).json();
    },
    /** Server-side errors logged so far (uncaught tick failures, handler crashes). */
    errors() {
      return logs.filter((line) => /\b(Error|TypeError|ReferenceError|RangeError)\b|tick failed|Unhandled|uncaught/i.test(line));
    },
    async stop() {
      if (child.exitCode === null && child.signalCode === null) {
        const exited = new Promise((resolve) => child.once("exit", resolve));
        child.kill("SIGTERM");
        // A server stuck in a synchronous loop never runs its SIGTERM handler: kill it and
        // fail loudly instead of hanging the whole test run.
        const stuck = await Promise.race([exited.then(() => false), delay(5000).then(() => true)]);
        if (stuck) {
          child.kill("SIGKILL");
          await exited;
          fs.rmSync(dir, { recursive: true, force: true });
          throw new Error(`server did not exit within 5s of SIGTERM (main thread stuck?). Last log lines:\n${logs.slice(-15).join("\n")}`);
        }
      }
      fs.rmSync(dir, { recursive: true, force: true });
    }
  };
}

/** Start the static client dev-server pointed at a game server URL. */
export async function startClient(gameServerUrl) {
  const port = await freePort();
  const child = track(spawn(process.execPath, [path.join(ROOT, "client/dev-server.js")], {
    env: { ...process.env, CLIENT_HOST: "127.0.0.1", CLIENT_PORT: String(port), GAME_SERVER_URL: gameServerUrl },
    stdio: "ignore"
  }));
  const deadline = Date.now() + 10000;
  for (;;) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}/health`)).ok) break;
    } catch {}
    if (Date.now() > deadline) throw new Error("client dev-server did not start");
    await delay(80);
  }
  return {
    port,
    url: `http://127.0.0.1:${port}/`,
    async stop() {
      if (child.exitCode === null && child.signalCode === null) {
        const exited = new Promise((resolve) => child.once("exit", resolve));
        child.kill("SIGTERM");
        if (await Promise.race([exited.then(() => false), delay(5000).then(() => true)])) {
          child.kill("SIGKILL");
          await exited;
        }
      }
    }
  };
}

let botCounter = 0;

export class GameBot {
  constructor(url, { name } = {}) {
    botCounter += 1;
    this.url = url;
    this.username = name || `bot${process.pid % 10000}x${botCounter}${Math.random().toString(36).slice(2, 6)}`;
    this.password = "bot-password-123";
    this.messages = [];
    this.self = null;
    this.selfId = null;
    this.players = new Map();
    this.mobs = [];
    this.chunks = new Map();
    this.teleports = [];
    this.serverMessages = [];
    this.closed = false;
    this.closeCode = null;
    this.waiters = new Set();
    this.keys = {};
  }

  async connect() {
    this.ws = new WebSocket(this.url);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", () => reject(new Error(`websocket error connecting to ${this.url}`)), { once: true });
    });
    this.ws.addEventListener("message", (event) => this.#onMessage(event.data));
    this.ws.addEventListener("close", (event) => {
      this.closed = true;
      this.closeCode = event.code;
      this.#notify();
    });
    return this;
  }

  #onMessage(data) {
    let msg;
    try {
      msg = JSON.parse(typeof data === "string" ? data : Buffer.from(data).toString("utf8"));
    } catch {
      return;
    }
    this.messages.push(msg);
    if (this.messages.length > 4000) this.messages.splice(0, 1000);
    if (msg.type === "welcome") {
      this.selfId = msg.id ?? msg.playerId ?? msg.player?.id ?? this.selfId;
    } else if (msg.type === "snapshot") {
      if (Array.isArray(msg.players)) {
        for (const p of msg.players) {
          const merged = Object.assign(this.players.get(p.id) || {}, p);
          this.players.set(p.id, merged);
        }
        if (msg.selfId !== undefined) this.selfId = msg.selfId;
        const mine = this.selfId != null ? this.players.get(this.selfId) : [...this.players.values()].find((p) => p.name === this.characterName);
        if (mine) {
          this.self = mine;
          if (this.selfId == null) this.selfId = mine.id;
        }
      }
      if (Array.isArray(msg.mobs)) this.mobs = msg.mobs;
    } else if (msg.type === "chunk") {
      this.chunks.set(`${msg.cx},${msg.cy}`, msg);
    } else if (msg.type === "teleport") {
      this.teleports.push(msg);
      if (this.self && Number.isFinite(msg.x)) {
        this.self.x = msg.x;
        this.self.y = msg.y;
        this.sendView(); // like the real client: the server culls what it sends by view
      }
    } else if (msg.type === "serverMessage") {
      this.serverMessages.push(msg);
    }
    this.#notify();
  }

  #notify() {
    for (const waiter of [...this.waiters]) {
      if (waiter.check()) {
        this.waiters.delete(waiter);
        waiter.resolve();
      }
    }
  }

  send(msg) {
    if (this.ws.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(msg));
  }

  /** Resolve once predicate() is true (re-checked on every message). */
  waitUntil(predicate, { timeout = 5000, label = "condition" } = {}) {
    return new Promise((resolve, reject) => {
      const waiter = {
        check: () => {
          try {
            return Boolean(predicate());
          } catch {
            return false;
          }
        },
        resolve: () => {
          clearTimeout(waiter.timer);
          resolve();
        }
      };
      if (waiter.check()) return resolve();
      waiter.timer = setTimeout(() => {
        this.waiters.delete(waiter);
        reject(new Error(`${this.username}: timed out after ${timeout}ms waiting for ${label}` +
          (this.self ? ` (at ${this.self.x?.toFixed?.(1)},${this.self.y?.toFixed?.(1)})` : "")));
      }, timeout);
      this.waiters.add(waiter);
    });
  }

  /**
   * Resolve with the first message matching `predicate` that arrives from now on, or from
   * message index `opts.from` (to catch replies that came in before the wait started).
   */
  async waitForMessage(predicate, opts = {}) {
    let seen = Number.isInteger(opts.from) ? opts.from : this.messages.length;
    let found = null;
    await this.waitUntil(() => {
      for (; seen < this.messages.length; seen += 1) {
        if (predicate(this.messages[seen])) {
          found = this.messages[seen];
          return true;
        }
      }
      return false;
    }, opts);
    return found;
  }

  /** Send an auth request, retrying while the server's login throttle says "busy". */
  async #authenticate(request) {
    for (let attempt = 0; ; attempt += 1) {
      const from = this.messages.length;
      this.send(request);
      const auth = await this.waitForMessage((m) => m.type === "auth", { label: "auth reply", from, timeout: 10000 });
      if (auth.message !== "auth_busy" || attempt >= 40) return auth;
      await delay(250 + Math.random() * 250);
    }
  }

  /** Create an account and character and wait until we are in the world with a self snapshot. */
  async createCharacter({ classId = "ranger", username, password } = {}) {
    if (username) this.username = username;
    if (password) this.password = password;
    await this.connect();
    const auth = await this.#authenticate({ type: "auth", action: "create", username: this.username, password: this.password });
    if (!auth.ok) throw new Error(`auth failed for ${this.username}: ${JSON.stringify(auth)}`);
    if (auth.hasCharacter === false) {
      this.send({
        type: "hello",
        name: this.username,
        classId,
        torsoStyle: "tunic",
        weaponStyle: "plain",
        torsoColor: "#4a90d9",
        weaponColor: "#cccccc",
        primary: "#5cc8ff",
        accent: "#ffd166"
      });
    }
    await this.enterWorld();
    return this;
  }

  async login(username = this.username, password = this.password, { classId = "knight" } = {}) {
    this.username = username;
    this.password = password;
    await this.connect();
    const auth = await this.#authenticate({ type: "auth", action: "login", username, password });
    if (!auth.ok) throw new Error(`login failed for ${username}: ${JSON.stringify(auth)}`);
    // Existing characters are joined automatically on auth (welcome follows immediately).
    if (auth.hasCharacter) {
      await this.enterWorld();
      return this;
    }
    this.send({
      type: "hello",
      name: username,
      classId,
      torsoStyle: "tunic",
      weaponStyle: "plain",
      torsoColor: "#4a90d9",
      weaponColor: "#cccccc",
      primary: "#5cc8ff",
      accent: "#ffd166"
    });
    await this.enterWorld();
    return this;
  }

  async enterWorld() {
    await this.waitUntil(() => this.messages.some((m) => m.type === "welcome"), { label: "welcome", timeout: 8000 });
    this.characterName = this.messages.findLast((m) => m.type === "welcome")?.name || this.username;
    await this.waitUntil(() => this.self && Number.isFinite(this.self.x), { label: "self snapshot", timeout: 8000 });
    this.sendView();
  }

  sendView(halfW = 22, halfH = 14) {
    if (!this.self) return;
    this.send({ type: "view", view: { x: this.self.x, y: this.self.y, halfW, halfH } });
  }

  setKeys(keys) {
    this.keys = { up: false, down: false, left: false, right: false, ...keys };
    this.send({ type: "input", keys: this.keys });
  }

  stop() {
    this.setKeys({});
  }

  get pos() {
    return { x: this.self?.x, y: this.self?.y };
  }

  /** Hold a direction for ms milliseconds; returns distance travelled. */
  /** "Can this player move?": walk each way in turn until one gets somewhere (a single
   *  direction can be blocked, e.g. by the hub obelisk new characters spawn around). */
  async canMove(ms = 500, enough = 0.5) {
    let best = 0;
    for (const dir of [{ right: true }, { left: true }, { down: true }, { up: true }]) {
      best = Math.max(best, await this.walk(dir, ms));
      if (best > enough) break;
    }
    return best;
  }

  async walk(keys, ms) {
    const start = { ...this.pos };
    this.setKeys(keys);
    const end = Date.now() + ms;
    while (Date.now() < end) {
      await delay(100);
      this.send({ type: "input", keys: this.keys });
      this.sendView();
    }
    this.stop();
    await delay(120);
    return Math.hypot(this.pos.x - start.x, this.pos.y - start.y);
  }

  /** Steer towards (x, y) with axis keys until within `tolerance` tiles or timeout. */
  async walkTo(x, y, { tolerance = 0.6, timeout = 15000, until } = {}) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      if (until?.()) break;
      const dx = x - this.self.x;
      const dy = y - this.self.y;
      if (Math.hypot(dx, dy) <= tolerance) break;
      this.setKeys({
        right: dx > tolerance * 0.5,
        left: dx < -tolerance * 0.5,
        down: dy > tolerance * 0.5,
        up: dy < -tolerance * 0.5
      });
      this.sendView();
      await delay(80);
    }
    this.stop();
    await delay(100);
    return Math.hypot(x - this.self.x, y - this.self.y);
  }

  /** Walk to (x, y) along an A* path around walls. Returns the remaining distance. */
  async pathTo(x, y, { tolerance = 0.6, timeout = 40000, until } = {}) {
    const end = Date.now() + timeout;
    const path = findPath(this.self, { x, y });
    if (!path) throw new Error(`${this.username}: no path from ${this.self.x.toFixed(1)},${this.self.y.toFixed(1)} to ${x},${y}`);
    for (const [i, wp] of path.entries()) {
      if (until?.() || Date.now() > end) break;
      const last = i === path.length - 1;
      if (!last && i % 2 === 1) continue; // every other waypoint is plenty for smooth steering
      await this.walkTo(wp.x, wp.y, { tolerance: last ? tolerance : 0.45, timeout: Math.max(500, end - Date.now()), until });
    }
    return Math.hypot(x - this.self.x, y - this.self.y);
  }

  /** Mod-only: jump to a position (requires the MOD_ACCOUNTS test mod). */
  async modTeleport(x, y) {
    const before = this.teleports.length;
    this.send({ type: "modTeleport", x, y });
    await this.waitUntil(() => this.teleports.length > before, { label: `modTeleport to ${x},${y}` });
    await this.waitUntil(() => Math.hypot(this.self.x - x, this.self.y - y) < 2, { label: "position after teleport" });
    this.sendView();
  }

  async requestChunksAround(radius = 1) {
    const cs = 16;
    const ccx = Math.floor(this.self.x / cs);
    const ccy = Math.floor(this.self.y / cs);
    const list = [];
    for (let cy = ccy - radius; cy <= ccy + radius; cy += 1) for (let cx = ccx - radius; cx <= ccx + radius; cx += 1) list.push([cx, cy]);
    this.send({ type: "requestChunks", chunks: list });
    await this.waitUntil(() => list.every(([cx, cy]) => this.chunks.has(`${cx},${cy}`)), { label: "chunks", timeout: 10000 });
    return list.map(([cx, cy]) => this.chunks.get(`${cx},${cy}`));
  }

  async snapshotsFor(ms) {
    const before = this.messages.filter((m) => m.type === "snapshot").length;
    await delay(ms);
    return this.messages.filter((m) => m.type === "snapshot").length - before;
  }

  close() {
    try {
      this.ws?.close();
    } catch {}
  }
}

/** Run fn with a fresh server; always stops it and fails if the server logged errors. */
export async function withServer(fn, env) {
  const server = await startServer(env);
  try {
    await fn(server);
    const errors = server.errors();
    if (errors.length) throw new Error(`server logged errors:\n${errors.slice(0, 20).join("\n")}`);
  } finally {
    await server.stop();
  }
}
