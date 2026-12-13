// Real client in headless Chrome: UI flow, keyboard play, every world renders without errors.
// Skips (does not fail) when no Chrome/Chromium is installed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { startServer, startClient } from "../lib/gameBot.mjs";
import { launchBrowser, findChrome } from "../lib/browser.mjs";

const chrome = findChrome();
// Shared 2-vCPU CI runners render with software GL next to other test servers.
const MIN_FPS = process.env.CI ? 8 : 20;
const skip = chrome ? false : "no Chrome/Chromium found (set BALATHOR_CHROME)";

// desktop: a real mouse (hover, fine pointer). Without it headless Chrome reports hover: none and
// the client uses its phone layout, so desktop-only code paths would never be tested.
async function withGame(fn, { width = 1280, height = 800, desktop = false, env = {} } = {}) {
  const server = await startServer(env);
  const client = await startClient(server.url);
  const browser = await launchBrowser({ width, height, desktop });
  const page = await browser.newPage();
  try {
    await page.goto(client.url);
    await page.eval(`(() => {
      window.__frames = 0;
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (cb) => raf((t) => { window.__frames++; cb(t); });
      return true;
    })()`);
    await fn({ page, server });
    const errors = server.errors();
    assert.deepEqual(errors, [], "server logged no errors");
  } finally {
    page.close();
    await browser.close();
    await client.stop();
    await server.stop();
  }
}

async function loginThroughUi(page, { username, password, create = false, classId = "ranger" }) {
  await page.waitFor(`!document.getElementById("accountForm").classList.contains("hidden")`, { label: "account form" });
  await page.eval(`(() => {
    document.getElementById("usernameInput").value = ${JSON.stringify(username)};
    document.getElementById("passwordInput").value = ${JSON.stringify(password)};
    document.getElementById(${JSON.stringify(create ? "createAccountButton" : "loginButton")}).click();
    return true;
  })()`);
  await page.waitFor(`!document.getElementById("characterForm").classList.contains("hidden") || state.selfId != null`, { label: "character form or world" });
  if (await page.eval(`state.selfId == null`)) {
    await page.eval(`(() => {
      const radio = document.querySelector('input[name="classId"][value=${JSON.stringify(classId)}]') || document.querySelector('[data-class-id=${JSON.stringify(classId)}]');
      if (radio) radio.click();
      document.getElementById("playButton").click();
      return true;
    })()`);
  }
  await page.waitFor(`state.selfId != null && state.players.get(state.selfId) && state.chunks.size > 0`, { label: "in the world with terrain", timeout: 15000 });
}

const selfPos = (page) => page.eval(`(() => { const p = state.players.get(state.selfId); return { x: p.x, y: p.y, theme: state.worldTheme }; })()`);

async function fps(page, ms = 1500) {
  const a = await page.eval("window.__frames");
  await delay(ms);
  const b = await page.eval("window.__frames");
  return ((b - a) * 1000) / ms;
}

/** Luminance stats of the game canvas: catches blank, black or single-colour screens. */
function canvasStats(page) {
  return page.eval(`(() => {
    const c = document.querySelector("canvas");
    const ctx = c.getContext("2d");
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let sum = 0, sumSq = 0, n = 0;
    const buckets = new Map();
    for (let i = 0; i < data.length; i += 4 * 97) {
      const l = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      sum += l; sumSq += l * l; n++;
      const key = (data[i] >> 4) + "," + (data[i + 1] >> 4) + "," + (data[i + 2] >> 4);
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
    const mean = sum / n;
    const top = Math.max(...buckets.values()) / n;
    // Edge density over the world area (HUD corners excluded): tiled floors, walls and props
    // have many sharp neighbour-pixel changes; a flat overlay hiding the world has few.
    let edges = 0, pairs = 0;
    const lum = (i) => 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    for (let y = Math.floor(c.height * 0.1); y < c.height * 0.75; y += 6) {
      for (let x = Math.floor(c.width * 0.1); x < c.width * 0.85; x += 1) {
        const i = (y * c.width + x) * 4;
        if (Math.abs(lum(i) - lum(i + 4)) > 14) edges++;
        pairs++;
      }
    }
    return { mean, std: Math.sqrt(Math.max(0, sumSq / n - mean * mean)), dominantColourShare: top, edgeDensity: edges / pairs };
  })()`);
}

async function travelTo(page, x, y) {
  await page.eval(`send({ type: "modTeleport", x: ${x}, y: ${y} }); true`);
  await page.waitFor(`(() => { const p = state.players.get(state.selfId); return Math.hypot(p.x - ${x}, p.y - ${y}) < 3; })()`, { label: `arrive at ${x},${y}` });
}

async function walkThroughPortal(page, approach, keyName, code, expectTheme) {
  await travelTo(page, approach.x, approach.y);
  await delay(1200);
  await page.holdKey(keyName, 1400, code);
  await page.waitFor(`state.worldTheme === ${JSON.stringify(expectTheme)}`, { label: `theme ${expectTheme}`, timeout: 8000 });
  await page.waitFor(`state.chunks.size > 0`, { label: "terrain after portal" });
  await delay(1200);
}

test("new player signs up through the UI, creates a character and walks with the keyboard", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: `ui${Date.now() % 100000}`, password: "ui-password-1", create: true });
    // Hold each key until the player has moved (fixed hold times were too short on slow CI).
    const walkUntil = async (key, code, axis, min) => {
      const before = await selfPos(page);
      await page.key("keyDown", key, code);
      try {
        await page.waitFor(`state.players.get(state.selfId).${axis} > ${before[axis] + min}`, { label: `${key.toUpperCase()} walks`, timeout: 5000 });
      } finally {
        await page.key("keyUp", key, code);
      }
    };
    await walkUntil("d", "KeyD", "x", 1);
    await walkUntil("s", "KeyS", "y", 0.8);
    assert.ok((await fps(page)) >= MIN_FPS, "renders at a playable frame rate");
    const stats = await canvasStats(page);
    assert.ok(stats.std > 12 && stats.dominantColourShare < 0.6, `town renders detail (${JSON.stringify(stats)})`);
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

for (const layout of ["phone", "desktop"]) test(`every world renders properly in the real client (${layout} layout): town, space station, planet, ocean`, { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const results = {};
    // Space: walk into the stargate from just south of it.
    await walkThroughPortal(page, { x: 20, y: 2.6 }, "w", "KeyW", "sci-fi");
    results.station = { fps: await fps(page), ...(await canvasStats(page)) };
    // Planet surface.
    await page.eval(`send({ type: "travelToPlanet", planetId: "planet_rust" }); true`);
    await page.waitFor(`state.worldTheme === "alien" || state.worldTheme === "sci-fi"`, { label: "planet theme" });
    await delay(1500);
    results.planet = { fps: await fps(page), ...(await canvasStats(page)) };
    // Ocean: through the seafarer cave.
    await walkThroughPortal(page, { x: -20, y: 2.6 }, "w", "KeyW", "nautical");
    results.ocean = { fps: await fps(page), ...(await canvasStats(page)) };
    await page.holdKey("d", 600, "KeyD");
    // Back to town.
    await page.eval(`send({ type: "home" }); true`);
    await page.waitFor(`state.worldTheme === "fantasy"`, { label: "home" });
    await delay(1200);
    results.town = { fps: await fps(page), ...(await canvasStats(page)) };
    if (process.env.PRINT_RENDER_STATS) console.log("RENDER", JSON.stringify(results));
    for (const [name, r] of Object.entries(results)) {
      assert.ok(r.fps >= MIN_FPS, `${name}: playable frame rate (${r.fps.toFixed(1)} fps)`);
      assert.ok(r.std > 10, `${name}: screen has visible detail, not a flat fill (std ${r.std.toFixed(1)})`);
      assert.ok(r.dominantColourShare < 0.65, `${name}: not dominated by one colour (${(r.dominantColourShare * 100).toFixed(0)}%)`);
      assert.ok(r.mean > 25, `${name}: not a black screen (mean luminance ${r.mean.toFixed(1)})`);
    }
    // Calibrated against a healthy run (station 0.165, town 0.09, ocean 0.07, planet 0.017) and
    // the old bug where an overlay hid the whole station floor (station 0.027).
    const minEdges = { station: 0.08, town: 0.04, ocean: 0.03, planet: 0.008 };
    for (const [name, min] of Object.entries(minEdges)) {
      assert.ok(results[name].edgeDensity >= min, `${name}: world detail is visible, not hidden under an overlay (edge density ${results[name].edgeDensity.toFixed(3)} < ${min})`);
    }
    assert.deepEqual(page.errors(), [], "no console errors in any world");
  }, { desktop: layout === "desktop" });
});

test("a draw error costs one frame, not the whole game", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: `fr${Date.now() % 100000}`, password: "ui-password-1", create: true });
    // Make one draw routine throw for a moment, then restore it.
    await page.eval(`(() => { window.__origDraw = drawPortals; drawPortals = () => { throw new Error("injected draw failure"); }; return true; })()`);
    await delay(400);
    await page.eval(`(() => { drawPortals = window.__origDraw; return true; })()`);
    assert.ok((await fps(page)) >= MIN_FPS, "render loop kept running after draw exceptions");
    const pos = await selfPos(page);
    await page.holdKey("d", 600, "KeyD");
    await delay(200);
    assert.ok((await selfPos(page)).x > pos.x + 0.8, "still playable");
    const unexpected = page.errors().filter((e) => !e.includes("injected draw failure"));
    assert.deepEqual(unexpected, []);
  });
});

test("session takeover: the old window shows a message and does not fight back", { skip }, async () => {
  await withGame(async ({ page, server }) => {
    const username = `tk${Date.now() % 100000}`;
    await loginThroughUi(page, { username, password: "ui-password-1", create: true });
    const { GameBot } = await import("../lib/gameBot.mjs");
    const other = await new GameBot(server.url).login(username, "ui-password-1");
    await page.waitFor(`!state.connected`, { label: "old window disconnected" });
    await delay(3000);
    assert.equal(await page.eval(`state.connected`), false, "old window did not auto-reconnect and kick the new one");
    assert.equal(other.closed, false, "new session survives");
    assert.equal((await server.health()).players, 1);
    other.close();
  });
});

test("mobile layout: joystick moves the player on a phone-sized screen", { skip }, async () => {
  await withGame(async ({ page }) => {
    await page.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await page.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await page.goto(await page.eval("location.href"));
    await loginThroughUi(page, { username: `mb${Date.now() % 100000}`, password: "ui-password-1", create: true });
    const start = await selfPos(page);
    const rect = await page.eval(`(() => { const el = document.querySelector("#mobileJoystickCanvas, #mobileControls canvas, .joystick, #joystick"); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; })()`);
    assert.ok(rect, "joystick is on screen");
    const point = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
    await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: point(rect.x, rect.y) });
    for (let i = 1; i <= 6; i += 1) {
      await page.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: point(rect.x + (rect.w * 0.4 * i) / 6, rect.y) });
      await delay(30);
    }
    // Keep holding until the player has walked (slow CI machines need longer than 800 ms).
    await page.waitFor(`state.players.get(state.selfId).x > ${start.x + 0.8}`, { label: "dragging the joystick right walks right", timeout: 4000 });
    await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await delay(200);
    assert.deepEqual(page.errors(), [], "no console errors on mobile");
  });
});

test("inside your own home: D still walks, U opens decorate, placed furniture is drawn", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    // Buy the home from its door, buy a stool from Marta (by message: UI shops are covered elsewhere).
    await travelTo(page, 20, 13);
    // Marta patrols her yard: step up to wherever she is and press E (retry if she wanders).
    for (let attempt = 0; attempt < 6; attempt += 1) {
      await page.eval(`(() => {
        const marta = [...(state.npcs?.values?.() || state.npcs || [])].find((n) => n.id === "npc_furnisher_marta");
        if (marta) send({ type: "modTeleport", x: marta.x, y: marta.y + 1 });
        return true;
      })()`);
      await delay(400);
      await page.eval(`send({ type: "interact" }); true`);
      await delay(500);
      if (await page.eval(`Boolean(state.shop && state.shop.open && (state.shop.stock || []).length)`)) break;
    }
    await page.waitFor(`state.shop && state.shop.open && (state.shop.stock || state.shop.items || []).length > 0`, { label: "Marta's shop opens" });
    await page.eval(`(() => { const st = state.shop.stock || state.shop.items || []; const it = st.find((s) => (s.fw || 1) === 1 && (s.fh || 1) === 1) || st[0]; if (it) send({ type: "shopBuy", templateId: it.templateId }); return true; })()`);
    await page.waitFor(`(state.players.get(state.selfId).ownedFurniture || []).length > 0`, { label: "owns furniture" });
    await travelTo(page, 71, -52.5);
    await page.eval(`send({ type: "buyBuilding", buildingX: 66, buildingY: -62 }); true`);
    await page.waitFor(`state.players.get(state.selfId).homeBuildingKey === "66,-62"`, { label: "owns the home" });
    await page.holdKey("w", 1300, "KeyW");
    await page.waitFor(`isInsideOwnedHouseInterior()`, { label: "client knows it is inside its home", timeout: 5000 });
    const start = await selfPos(page);
    await page.holdKey("d", 500, "KeyD");
    await delay(200);
    assert.ok((await selfPos(page)).x > start.x + 0.6, "D walks right inside the home (not hijacked by decorate)");
    await page.key("keyDown", "u", "KeyU");
    await page.key("keyUp", "u", "KeyU");
    await page.waitFor(`!document.getElementById("decoratePanel").classList.contains("hidden")`, { label: "U opens the decorate panel" });
    // Place the stool with the panel's own flow: pick it, click a floor tile.
    const placed = await page.eval(`(() => {
      if (!(state.players.get(state.selfId).ownedFurniture || []).length) return "no furniture owned";
      send({ type: "placeFurniture", templateIdx: 0, lx: 2, ly: 4 });
      return "sent";
    })()`);
    assert.equal(placed, "sent", "bought a piece of furniture from Marta");
    {
      await page.waitFor(`state.houseFurniture.length === 1`, { label: "furniture state arrives" });
      const drawn = await page.eval(`(() => { let n = 0; const orig = drawHouseFurniturePiece; window.drawHouseFurniturePiece = drawHouseFurniturePiece = (...a) => { n++; return orig(...a); }; drawHouseFurniture(); drawHouseFurniturePiece = orig; return n; })()`);
      assert.ok(drawn >= 1, "placed furniture is drawn");
    }
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("a server restart (deploy) puts players straight back where they were", { skip }, async () => {
  const net = await import("node:net");
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const port = await new Promise((resolve) => {
    const s = net.createServer().listen(0, () => {
      const p = s.address().port;
      s.close(() => resolve(p));
    });
  });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "balathor-restart-"));
  const env = { PORT: String(port), ACCOUNT_STORE_PATH: path.join(dir, "accounts.json"), WORLD_DB_PATH: path.join(dir, "world.sqlite") };
  let server = await startServer(env);
  const client = await startClient(server.url);
  const browser = await launchBrowser();
  const page = await browser.newPage();
  try {
    await page.goto(client.url);
    await loginThroughUi(page, { username: `rs${Date.now() % 100000}`, password: "restart-pass-1", create: true });
    await page.holdKey("d", 800, "KeyD");
    await delay(1500); // let the position save
    const before = await selfPos(page);
    await server.stop();
    await page.waitFor(`!state.joined`, { label: "client notices the server went away" });
    server = await startServer(env);
    await page.waitFor(`state.joined && state.players.get(state.selfId)`, { label: "rejoined by itself", timeout: 20000 });
    const after = await selfPos(page);
    assert.ok(Math.hypot(after.x - before.x, after.y - before.y) < 1.5, `back where they were (${JSON.stringify(before)} -> ${JSON.stringify(after)})`);
    await page.holdKey("d", 600, "KeyD");
    await delay(200);
    assert.ok((await selfPos(page)).x > after.x + 0.8, "can play straight away");
    const unexpected = page.errors().filter((e) => !/ERR_CONNECTION_REFUSED|WebSocket connection/.test(e));
    assert.deepEqual(unexpected, [], "no errors besides the refused connection while it was down");
  } finally {
    page.close();
    await browser.close();
    await client.stop();
    await server.stop();
  }
});

test("long journeys keep client memory bounded and revisited places still render", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const home = await canvasStats(page);
    // Stay in the fantasy world: a theme change clears the cache, a long walk does not.
    const { createRequire } = await import("node:module");
    const world = createRequire(import.meta.url)("../../server/src/world.js");
    const spots = [];
    for (let y = -500; y <= 500; y += 70) for (let x = -500; x <= 500; x += 70) if (world.worldIdAt(x, y) === "fantasy") spots.push([x, y]);
    for (const [x, y] of spots.slice(0, 60)) {
      await page.eval(`send({ type: "modTeleport", x: ${x}, y: ${y} }); true`);
      await delay(250);
    }
    await delay(1000);
    // Walking (unlike teleporting) never clears the drawn-chunk cache: draw 300 chunks the way
    // a long walk would and check it stays capped.
    await page.eval(`(() => { for (let i = 0; i < 300; i += 1) getChunkCanvas(1000 + i, 7); return true; })()`);
    const sizes = await page.eval(`({ canvases: chunkCanvasCache.size, chunks: state.chunks.size })`);
    assert.ok(sizes.canvases <= 128, `chunk canvas cache stays bounded (${sizes.canvases})`);
    assert.ok(sizes.chunks <= 1500 + 50, `chunk data stays bounded (${sizes.chunks})`);
    await travelTo(page, 0, 0);
    await page.waitFor(`state.chunks.size > 0 && state.chunks.has(chunkKey(0, 0))`, { label: "home chunks re-fetched" });
    await delay(1500);
    const back = await canvasStats(page);
    assert.ok(back.std > home.std * 0.5, `home renders again after the trip (${JSON.stringify(back)})`);
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("pirate seas in the real client: pier terminal buttons board the boat and the helm sails it", { skip }, async () => {
  const { createRequire } = await import("node:module");
  const oceanus = createRequire(import.meta.url)("../../server/src/worlds/oceanusWorld.js");
  const port = oceanus.oceanusPortById("starter_isle_dock");
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const ship = async () => JSON.parse(await page.eval(`JSON.stringify(state.players.get(state.selfId)?.ship || null)`));
    const role = () => page.eval(`state.players.get(state.selfId)?.ship?.stationRole || null`);
    const press = (action) => page.eval(`(() => { const b = document.querySelector('[data-ship-terminal-action="${action}"]'); b?.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true })); return Boolean(b); })()`);
    // Stand at the pier terminal itself (18 tiles from where the boat moors) and use its buttons.
    await page.eval(`send({ type: "modTeleport", x: ${port.terminalX}, y: ${port.terminalY + 1.5} }); true`);
    await delay(1500);
    await page.holdKey("e", 120, "KeyE");
    await page.waitFor(`state.shipTerminal?.open && document.querySelector('[data-ship-terminal-action="board"]')`, { label: "pier terminal open" });
    assert.ok(await press("board"), "terminal lists a boat to board");
    await page.waitFor(`state.players.get(state.selfId)?.ship?.boarded === true`, { label: "boarded from the terminal button", timeout: 6000 });
    const moored = await ship();
    assert.notEqual(moored.hullClass, "skiff", `boarded the boat, not the spaceship (${moored.hullClass})`);
    // Take the helm (on the deck's centre line) and sail.
    for (let dx = -8; dx <= 8 && (await role()) !== "pilot"; dx += 0.5) {
      await page.eval(`send({ type: "interact", x: ${moored.worldX + dx}, y: ${moored.worldY} }); true`);
      await delay(150);
      const r = await role();
      if (r && r !== "pilot") { await page.eval(`send({ type: "interact" }); true`); await delay(150); }
    }
    assert.equal(await role(), "pilot", "took the helm");
    await page.holdKey("w", 3500, "KeyW");
    const sailing = await ship();
    assert.equal(sailing.moored, false, "cast off");
    assert.ok(Math.hypot(sailing.worldX - moored.worldX, sailing.worldY - moored.worldY) > 2, "the boat sails");
    assert.equal(await page.eval(`state.warpButtonRect`), null, "no warp-drive button on a boat");
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("game windows: B/C/T/L open bags, character, talents, quests and Escape closes them", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: `win${Date.now() % 100000}`, password: "pw-windows-1", create: true });
    for (const [key, code, name] of [["b", "KeyB", "bags"], ["c", "KeyC", "equipment"], ["t", "KeyT", "talent"], ["l", "KeyL", "quests"]]) {
      await page.holdKey(key, 60, code);
      await page.waitFor(`state.activeWindow === "${name}"`, { label: `${key} opens ${name}`, timeout: 3000 });
      await page.holdKey("Escape", 60, "Escape");
      await page.waitFor(`state.activeWindow === null`, { label: `Escape closes ${name}`, timeout: 3000 });
      assert.equal(await page.eval(`Boolean(state.menuOpen)`), false, `Escape on ${name} closes it instead of opening the menu`);
    }
    await page.holdKey("Escape", 60, "Escape");
    await page.waitFor(`state.menuOpen === true`, { label: "Escape with nothing open opens the menu", timeout: 3000 });
    await page.holdKey("Escape", 60, "Escape");
    await page.waitFor(`!state.menuOpen`, { label: "and closes it again", timeout: 3000 });
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("chat: Enter opens it even when minimized, typing never triggers game shortcuts, Enter again returns to the game", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: `chat${Date.now() % 100000}`, password: "pw-chat-1", create: true });
    // Touch devices start with chat minimized (headless Chrome counts as one).
    await page.eval(`setChatMinimized(true); true`);
    await page.holdKey("Enter", 60, "Enter");
    await page.waitFor(`document.activeElement === chatInput`, { label: "Enter focuses chat", timeout: 3000 });
    const start = await selfPos(page);
    await page.type("bctlmfh wasd hello");
    await delay(300);
    assert.equal(await page.eval(`chatInput.value`), "bctlmfh wasd hello");
    assert.equal(await page.eval(`state.activeWindow`), null, "typing B/C/T/L opened no window");
    assert.deepEqual(await selfPos(page), start, "typing WASD did not walk");
    await page.holdKey("Enter", 60, "Enter");
    await page.waitFor(`[...document.querySelectorAll("#chatMessages > *")].some((e) => e.textContent.includes("bctlmfh wasd hello"))`, { label: "message sent", timeout: 4000 });
    await page.holdKey("Enter", 60, "Enter"); // empty Enter hands control back to the game
    await page.waitFor(`document.activeElement !== chatInput`, { label: "Enter on empty chat leaves it", timeout: 3000 });
    await page.holdKey("d", 700, "KeyD");
    await delay(200);
    assert.ok((await selfPos(page)).x > start.x + 0.5, "walks again after chatting");
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("monkey: 25 s of random keys, clicks, buttons and teleports across worlds causes no errors", { skip }, async () => {
  let r = 7;
  const rnd = () => ((r = (r * 1103515245 + 12345) % 2147483648) / 2147483648);
  const spots = [[0, 6], [60, 60], [1925, 8], [1878, 18], [9600, -2595], [-43820, -120], [-43820, -100], [-38, 132], [1935, -22], [6.5, -54], [-8, 52]];
  const keys = [["w", "KeyW"], ["a", "KeyA"], ["s", "KeyS"], ["d", "KeyD"], ["e", "KeyE"], ["f", "KeyF"], ["b", "KeyB"], ["c", "KeyC"], ["t", "KeyT"], ["l", "KeyL"], ["m", "KeyM"], ["h", "KeyH"], ["1", "Digit1"], ["2", "Digit2"], ["Escape", "Escape"], [" ", "Space"], ["Tab", "Tab"], ["u", "KeyU"], ["g", "KeyG"]];
  await withGame(async ({ page, server }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const t0 = Date.now();
    while (Date.now() - t0 < 25000) {
      const roll = rnd();
      if (roll < 0.06) {
        const [x, y] = spots[Math.floor(rnd() * spots.length)];
        await page.eval(`send({ type: "modTeleport", x: ${x}, y: ${y} }); true`);
        await delay(500);
      } else if (roll < 0.7) {
        const [k, c] = keys[Math.floor(rnd() * keys.length)];
        await page.holdKey(k, 40 + Math.floor(rnd() * 300), c);
      } else if (roll < 0.9) {
        const x = Math.floor(rnd() * 1280), y = Math.floor(rnd() * 800);
        for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
      } else {
        // Any visible button except the deliberate ways out of the game.
        await page.eval(`(() => { const bs = [...document.querySelectorAll("button")].filter((b) => b.offsetParent && !/logout|reconnect|server|switch/i.test(b.id + b.textContent)); const b = bs[Math.floor(${rnd()} * bs.length)]; if (b) { b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true })); b.click(); } })(); true`);
      }
      assert.equal(await page.eval(`state.joined`), true, "still in the game");
    }
    assert.deepEqual([...new Set(page.errors())], [], "no console errors");
    if (server?.errors) assert.deepEqual([...new Set(server.errors())], [], "no server errors");
  });
});

test("phone: tapping the menu heading neither moves the menu nor logs you out", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    await page.holdKey("Escape", 60, "Escape");
    await page.waitFor(`state.menuOpen === true`, { label: "menu open", timeout: 3000 });
    const box = () => page.eval(`(() => { const p = document.querySelector(".menu-panel").getBoundingClientRect(); const h = document.querySelector(".menu-head strong").getBoundingClientRect(); return { top: Math.round(p.top), hx: Math.round(h.left + 6), hy: Math.round(h.top + h.height / 2) }; })()`);
    const before = await box();
    // A quick real touch on the heading text (the menu used to be draggable by it: the panel
    // jumped to the top mid-tap and the tap's click landed on "Log out").
    await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: before.hx, y: before.hy }] });
    await delay(30);
    await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await delay(1200);
    assert.equal(await page.eval(`state.joined`), true, "still logged in");
    assert.equal((await box()).top, before.top, "menu panel did not move");
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { width: 390, height: 844 });
});

test("desktop layout: windows drag with the mouse; Escape and chat work; no errors", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    assert.equal(await page.eval(`document.body.classList.contains("mobile")`), false, "desktop layout in use");
    const mouse = (type, x, y, buttons = 1) => page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons, clickCount: 1 });
    for (const [key, code, id, name] of [["b", "KeyB", "bagsPanel", "bags"], ["c", "KeyC", "equipmentPanel", "equipment"], ["t", "KeyT", "talentPanel", "talent"], ["l", "KeyL", "questPanel", "quests"]]) {
      await page.holdKey(key, 60, code);
      await page.waitFor(`state.activeWindow === "${name}"`, { label: `${name} open`, timeout: 3000 });
      const g = await page.eval(`(() => { const p = document.getElementById("${id}"); const head = p.querySelector(PANEL_DRAG_HANDLE_SELECTOR); const pr = p.getBoundingClientRect(); const hr = head.getBoundingClientRect(); const hy = hr.top + hr.height / 2; let hx = hr.left + 8; for (let x = hr.left + 4; x < hr.right - 4; x += 6) { const e = document.elementFromPoint(x, hy); if (e && head.contains(e) && !e.closest("button, input, select, textarea, a, label")) { hx = x; break; } } return { left: pr.left, top: pr.top, hx, hy }; })()`);
      await mouse("mouseMoved", g.hx, g.hy, 0);
      await mouse("mousePressed", g.hx, g.hy);
      for (let i = 1; i <= 6; i += 1) await mouse("mouseMoved", g.hx + i * 5, g.hy + i * 5);
      await mouse("mouseReleased", g.hx + 30, g.hy + 30, 0);
      await delay(150);
      const end = await page.eval(`(({ left, top }) => ({ left, top }))(document.getElementById("${id}").getBoundingClientRect())`);
      assert.deepEqual([Math.round(end.left - g.left), Math.round(end.top - g.top)], [30, 30], `${name} window follows a 30px drag`);
      await page.holdKey("Escape", 60, "Escape");
      await page.waitFor(`state.activeWindow === null && !state.menuOpen`, { label: `Escape closes ${name}`, timeout: 3000 });
    }
    await page.holdKey("Enter", 60, "Enter");
    await page.waitFor(`document.activeElement === chatInput`, { label: "Enter focuses chat", timeout: 3000 });
    await page.type("desktop hello");
    await page.holdKey("Enter", 60, "Enter");
    await page.waitFor(`[...document.querySelectorAll("#chatMessages > *")].some((e) => e.textContent.includes("desktop hello"))`, { label: "chat sent", timeout: 4000 });
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("phone layout: touching a window's header does not make the sheet jump", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    await page.holdKey("b", 60, "KeyB");
    await page.waitFor(`state.activeWindow === "bags"`, { label: "bags open", timeout: 3000 });
    const top = () => page.eval(`Math.round(document.getElementById("bagsPanel").getBoundingClientRect().top)`);
    const before = await top();
    const h = await page.eval(`(() => { const r = document.getElementById("bagsPanel").querySelector(PANEL_DRAG_HANDLE_SELECTOR).getBoundingClientRect(); return { x: Math.round(r.left + 12), y: Math.round(r.top + r.height / 2) }; })()`);
    await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: h.x, y: h.y }] });
    await delay(60);
    await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await delay(300);
    assert.equal(await top(), before, "bottom sheet stays where it is");
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { width: 390, height: 844 });
});

test("trading in the real client: right-click a player, Trade, offer an item, Ready, Confirm", { skip }, async () => {
  await withGame(async ({ page, server }) => {
    const { GameBot } = await import("../lib/gameBot.mjs");
    const buyer = await new GameBot(server.url).createCharacter();
    try {
      await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
      const mouse = (type, x, y, button = "left") => page.send("Input.dispatchMouseEvent", { type, x, y, button, buttons: type === "mouseReleased" ? 0 : button === "right" ? 2 : 1, clickCount: 1 });
      const clickAt = async ({ x, y }, button = "left") => { await mouse("mouseMoved", x, y); await mouse("mousePressed", x, y, button); await mouse("mouseReleased", x, y, button); await delay(350); };
      const center = (sel) => page.eval(`(() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; })()`);
      // Buy something at the trader shelf to offer.
      await page.eval(`send({ type: "modTeleport", x: 6.5, y: -54.3 }); true`);
      await delay(1200);
      await page.holdKey("e", 100, "KeyE");
      await page.waitFor(`document.querySelector('[data-shop-action="buy"]')`, { label: "shelf open", timeout: 4000 });
      await page.eval(`document.querySelector('[data-shop-action="buy"]').dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true })); true`);
      await page.waitFor(`state.inventory.some(Boolean)`, { label: "bought an item", timeout: 4000 });
      await page.holdKey("Escape", 60, "Escape");
      const itemName = await page.eval(`state.inventory.find(Boolean).name`);
      await page.eval(`send({ type: "modTeleport", x: ${buyer.self.x + 1.5}, y: ${buyer.self.y} }); true`);
      await page.waitFor(`state.players.has(${JSON.stringify(buyer.selfId)})`, { label: "buyer visible", timeout: 4000 });
      await delay(800);
      const onScreen = await page.eval(`(() => { const p = state.players.get(${JSON.stringify(buyer.selfId)}); const r = canvas.getBoundingClientRect(); const sx = (p.renderX ?? p.x) * TILE_SIZE - state.camera.x + canvas.width / 2; const sy = (p.renderY ?? p.y) * TILE_SIZE - state.camera.y + canvas.height / 2; return { x: Math.round(r.left + sx * r.width / canvas.width), y: Math.round(r.top + sy * r.height / canvas.height) }; })()`);
      await clickAt(onScreen, "right");
      await page.waitFor(`!playerContextMenu.classList.contains("hidden")`, { label: "player menu", timeout: 3000 });
      await clickAt(await center('[data-pctx="trade"]'));
      await page.waitFor(`!tradePanel.classList.contains("hidden")`, { label: "trade window", timeout: 4000 });
      await clickAt(await center("#tradeYourSlots .trade-slot"));
      await clickAt(await center(".trade-picker-item"));
      await page.waitFor(`document.querySelector("#tradeYourSlots .trade-slot").classList.contains("filled")`, { label: "item offered", timeout: 3000 });
      const selfId = await page.eval(`state.selfId`);
      await clickAt(await center("#tradeYourLock"));
      buyer.send({ type: "tradeLock", partnerId: selfId, locked: true });
      await delay(400);
      await clickAt(await center("#tradeConfirmBtn"));
      buyer.send({ type: "tradeConfirm", partnerId: selfId });
      await buyer.waitUntil(() => buyer.self.inventory.some((it) => it?.name === itemName), { label: "buyer received the item" });
      await page.waitFor(`tradePanel.classList.contains("hidden") && !state.inventory.some((it) => it?.name === ${JSON.stringify(itemName)})`, { label: "trade window closed, item gone", timeout: 4000 });
      assert.deepEqual(page.errors(), [], "no console errors");
    } finally {
      buyer.close();
    }
  }, { desktop: true });
});

test("quests in the real client: walk to Guide Rin, click her, Accept, the quest is in the log", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: `quest${Date.now() % 100000}`, password: "pw-quest-1", create: true });
    const rin = () => page.eval(`(() => { const n = [...state.npcs.values()].find((n) => (n.id || "").includes("guide_rin")); if (!n) return null; const p = state.players.get(state.selfId); const r = canvas.getBoundingClientRect(); const sx = (n.renderX ?? n.x) * TILE_SIZE - state.camera.x + canvas.width / 2; const sy = (n.renderY ?? n.y) * TILE_SIZE - state.camera.y + canvas.height / 2; return { x: Math.round(r.left + sx * r.width / canvas.width), y: Math.round(r.top + sy * r.height / canvas.height), dx: n.x - p.x, dy: n.y - p.y }; })()`);
    await page.waitFor(`[...state.npcs.values()].some((n) => (n.id || "").includes("guide_rin"))`, { label: "Rin visible", timeout: 5000 });
    let at = await rin();
    for (let i = 0; i < 50 && Math.hypot(at.dx, at.dy) > 2.2; i += 1) {
      const [k, c] = Math.abs(at.dx) > Math.abs(at.dy) ? (at.dx > 0 ? ["d", "KeyD"] : ["a", "KeyA"]) : (at.dy > 0 ? ["s", "KeyS"] : ["w", "KeyW"]);
      await page.holdKey(k, 200, c);
      at = await rin();
    }
    assert.ok(Math.hypot(at.dx, at.dy) <= 2.2, "walked up to Rin");
    const mouse = (type) => page.send("Input.dispatchMouseEvent", { type, x: at.x, y: at.y, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: 1 });
    await mouse("mouseMoved"); await mouse("mousePressed"); await mouse("mouseReleased");
    await page.waitFor(`!questOfferPanel.classList.contains("hidden")`, { label: "quest offer", timeout: 4000 });
    await page.eval(`(() => { const b = document.getElementById("questOfferAccept"); b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true })); b.click(); return true; })()`);
    await page.waitFor(`(state.players.get(state.selfId).quests || []).some((q) => q.id === "q_town_intro_tour")`, { label: "quest in log", timeout: 4000 });
    await page.holdKey("l", 60, "KeyL");
    await page.waitFor(`document.getElementById("questPanel").innerText.includes("A Quick Look Around")`, { label: "quest window lists it", timeout: 3000 });
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("dying in the real client says who defeated you, and you can play on in town", { skip }, async () => {
  await withGame(async ({ page, server }) => {
    const { GameBot } = await import("../lib/gameBot.mjs");
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const killer = await new GameBot(server.url).login("testmod2", "test-mod-password-2");
    try {
      // Open ground outside the town safe zone; the killer stands next to the browser player.
      await page.eval(`send({ type: "modTeleport", x: 60, y: 60 }); true`);
      await killer.modTeleport(61, 60);
      await delay(800);
      for (let i = 0; i < 200 && !(await page.eval(`Boolean(state.lastDefeatAt)`)); i += 1) {
        const me = await page.eval(`(() => { const p = state.players.get(state.selfId); return { x: p.x, y: p.y }; })()`);
        killer.send({ type: "attack", targetX: me.x, targetY: me.y });
        await delay(150);
      }
      await page.waitFor(`[...document.querySelectorAll("#chatMessages > *")].some((e) => /You were defeated by testmod2/.test(e.textContent))`, { label: "death message names the killer", timeout: 5000 });
      await page.waitFor(`state.players.get(state.selfId).hp > 0`, { label: "alive again", timeout: 5000 });
      assert.ok(Math.hypot(...Object.values(await page.eval(`(() => { const p = state.players.get(state.selfId); return { x: p.x - 60, y: p.y - 60 }; })()`))) > 20, "woke up away from where they died");
      assert.deepEqual(page.errors(), [], "no console errors");
    } finally {
      killer.close();
    }
  }, { desktop: true, env: { MOD_ACCOUNTS: "testmod:test-mod-password:testmod,testmod2:test-mod-password-2:testmod2" } });
});

test("every reply the server can send has text in the client (no silent dead ends)", async () => {
  const fs = await import("node:fs");
  const read = (f) => fs.readFileSync(new URL(f, import.meta.url), "utf8");
  const server = ["index.js", "minigames.js", "groupDungeons.js", "social.js"].map((f) => read(`../../server/src/${f}`)).join("\n");
  const client = ["main.js", "minigames.js", "mobileUi.js"].map((f) => read(`../../client/src/${f}`)).join("\n");
  const codes = [...new Set([...server.matchAll(/type: "serverMessage", message: "([a-z_0-9]+)"/g)].map((m) => m[1]))];
  // Feedback the player already sees on screen (item moves, the bag updates) or protocol noise.
  const silentOk = new Set(["invalid_json", "join_before_chat", "item_dropped", "item_equipped", "item_picked_up", "item_unequipped", "item_used", "ship_crew_assigned"]);
  const missing = codes.filter((c) => !silentOk.has(c) && !client.includes(`"${c}"`) && !new RegExp(`\\b${c}:`).test(client));
  assert.deepEqual(missing, [], "server replies with no client text");
});

test("minigames: Escape leaves darts, walking away ends it, and other activities are not blocked", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const active = () => page.eval(`BalathorMinigames.isActive()`);
    const { createRequire } = await import("node:module");
    const { MINIGAME_SITES } = createRequire(import.meta.url)("../../server/src/minigameSites.js");
    const spot = (id) => { const s = MINIGAME_SITES.find((x) => x.id === id); return { x: s.x + (s.footprintW || 1) / 2, y: s.y + (s.footprintH || 1) / 2 + 1.6 }; };
    const darts = spot("mg_darts");
    const cards = spot("mg_cards");
    const startDarts = async () => {
      await page.eval(`send({ type: "modTeleport", x: ${darts.x}, y: ${darts.y} }); true`);
      await delay(900);
      await page.holdKey("e", 80, "KeyE");
      await page.waitFor(`BalathorMinigames.isActive()`, { label: "darts started", timeout: 4000 });
    };
    await startDarts();
    await page.holdKey("Escape", 60, "Escape");
    await page.waitFor(`!BalathorMinigames.isActive()`, { label: "Escape ends darts", timeout: 3000 });
    assert.equal(await page.eval(`Boolean(state.menuOpen)`), false, "Escape left the game, did not open the menu");
    await startDarts();
    await page.eval(`send({ type: "modTeleport", x: ${cards.x}, y: ${cards.y} }); true`); // off to the card table
    await page.waitFor(`!BalathorMinigames.isActive()`, { label: "walking away ends darts", timeout: 4000 });
    await page.holdKey("e", 80, "KeyE");
    await page.waitFor(`BalathorMinigames.state.session?.gameId === "cards"`, { label: "cards can start straight away", timeout: 4000 });
    assert.equal(await active(), true);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("darts with the mouse: three press-and-release throws finish the round and the result is shown once", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const { createRequire } = await import("node:module");
    const { MINIGAME_SITES } = createRequire(import.meta.url)("../../server/src/minigameSites.js");
    const s = MINIGAME_SITES.find((x) => x.id === "mg_darts");
    const a = { x: s.x + (s.footprintW || 1) / 2, y: s.y + (s.footprintH || 1) / 2 };
    await page.eval(`send({ type: "modTeleport", x: ${a.x}, y: ${a.y + 1.6} }); true`);
    await delay(1500);
    await page.holdKey("e", 80, "KeyE");
    await page.waitFor(`BalathorMinigames.isActive()`, { label: "darts started", timeout: 4000 });
    const mouse = (type, x, y) => page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: 1 });
    for (let i = 0; i < 6 && (await page.eval(`BalathorMinigames.isActive()`)); i += 1) {
      const p = await page.eval(`(() => { const r = canvas.getBoundingClientRect(); const z = getEffectiveWorldZoom() || 1; const sx = (${a.x} * TILE_SIZE - state.camera.x) * z + canvas.width / 2; const sy = (${a.y} * TILE_SIZE - state.camera.y) * z + canvas.height / 2; return { x: r.left + sx * r.width / canvas.width, y: r.top + sy * r.height / canvas.height }; })()`);
      await mouse("mouseMoved", p.x, p.y);
      await mouse("mousePressed", p.x, p.y);
      await delay(450);
      await mouse("mouseReleased", p.x, p.y);
      await delay(500);
    }
    await page.waitFor(`!BalathorMinigames.isActive()`, { label: "round over", timeout: 4000 });
    const lines = await page.eval(`[...document.querySelectorAll("#chatMessages > *")].map((e) => e.textContent).filter((t) => t.includes("Dart round over"))`);
    assert.equal(lines.length, 1, `result shown once (${JSON.stringify(lines)})`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("group dungeon through the UI: E at the entrance, Enter, and recalling home clears the dungeon panel", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const { createRequire } = await import("node:module");
    const gd = createRequire(import.meta.url)("../../server/src/groupDungeons.js");
    const entrance = gd.GROUP_DUNGEON_ENTRANCES[0];
    await page.eval(`send({ type: "modTeleport", x: ${entrance.x}, y: ${entrance.y + 2} }); true`);
    await delay(1000);
    await page.holdKey("e", 80, "KeyE");
    await page.waitFor(`!groupDungeonOfferPanel.classList.contains("hidden")`, { label: "entrance window", timeout: 4000 });
    await page.eval(`groupDungeonOfferEnter.click(); true`);
    await page.waitFor(`!groupDungeonHud.classList.contains("hidden")`, { label: "dungeon panel", timeout: 5000 });
    const me = await page.eval(`(({ x, y }) => ({ x, y }))(state.players.get(state.selfId))`);
    assert.ok(gd.pointInsideGroupDungeon(me.x, me.y), "inside the instance");
    await page.holdKey("h", 80, "KeyH");
    await page.waitFor(`(() => { const p = state.players.get(state.selfId); return Math.abs(p.y - ${me.y}) > 500; })()`, { label: "recalled home", timeout: 8000 });
    await page.waitFor(`groupDungeonHud.classList.contains("hidden")`, { label: "dungeon panel gone after recall", timeout: 3000 });
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("buy a home through the UI: E at the sign, Buy, and chat confirms it; E with nothing around says so", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const { createRequire } = await import("node:module");
    const world = createRequire(import.meta.url)("../../server/src/world.js");
    const home = world.BUILDINGS.find((b) => b.forSale && b.x === 66 && b.y === -62);
    assert.ok(home, "Bluebell Cottage is for sale");
    await page.eval(`send({ type: "modTeleport", x: ${home.x - 0.5}, y: ${home.y + home.h + 0.6} }); true`);
    await delay(1000);
    await page.holdKey("e", 80, "KeyE");
    await page.waitFor(`!buyHousePanel.classList.contains("hidden")`, { label: "buy window", timeout: 4000 });
    await page.eval(`document.getElementById("buyHouseConfirm").click(); true`);
    await page.waitFor(`state.players.get(state.selfId).homeBuildingKey === "${home.x},${home.y}"`, { label: "owns the house", timeout: 5000 });
    const chatText = () => page.eval(`[...document.querySelectorAll("#chatMessages > *")].map((e) => e.textContent).join("\\n")`);
    await page.waitFor(`[...document.querySelectorAll("#chatMessages > *")].some((e) => e.textContent.includes("is yours"))`, { label: "purchase confirmed in chat", timeout: 3000 });
    assert.equal(await page.eval(`buyHousePanel.classList.contains("hidden")`), true, "buy window closed");
    // Now that the house is ours, E here has nothing to do: the reply must not talk about a chest.
    await page.holdKey("e", 80, "KeyE");
    await page.waitFor(`[...document.querySelectorAll("#chatMessages > *")].some((e) => e.textContent.includes("Nothing to use here"))`, { label: "nothing-nearby reply", timeout: 3000 });
    assert.ok(!(await chatText()).includes("chest is empty"), "no talk of an empty chest");
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("phone Attack button aims at the nearest monster, even when the character faces away", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const { createRequire } = await import("node:module");
    const world = createRequire(import.meta.url)("../../server/src/world.js");
    const camp = world.ENEMY_CAMPS.filter((c) => !c.boss).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0];
    await page.eval(`send({ type: "modTeleport", x: ${camp.x + 5}, y: ${camp.y + 5} }); true`);
    await page.waitFor(`[...state.mobs.values()].some((m) => m.hp > 0 && Math.hypot(m.x - state.players.get(state.selfId).x, m.y - state.players.get(state.selfId).y) < 12)`, { label: "a monster in bow range", timeout: 6000 });
    // Face directly away from it.
    const away = await page.eval(`(() => {
      const p = state.players.get(state.selfId);
      const m = [...state.mobs.values()].filter((m) => m.hp > 0).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
      p.facing = Math.atan2(p.y - m.y, p.x - m.x);
      return p.facing;
    })()`);
    await page.eval(`window.__attacks = []; const __o = send; send = (m) => { if (m && m.type === "attack") window.__attacks.push(m); return __o(m); }; true`);
    const btn = await page.eval(`(() => { const r = mobilePrimaryAction.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, action: mobilePrimaryAction.dataset.action }; })()`);
    assert.equal(btn.action, "attack", "the primary button is Attack out here");
    await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: btn.x, y: btn.y }] });
    await delay(60);
    await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await page.waitFor(`window.__attacks.length > 0`, { label: "attack sent", timeout: 2000 });
    const attack = await page.eval(`window.__attacks[0]`);
    assert.ok(Number.isFinite(attack.targetX) && Number.isFinite(attack.targetY), `aimed at a target (${JSON.stringify(attack)})`);
    const facingDelta = Math.abs(Math.atan2(Math.sin(attack.facing - away), Math.cos(attack.facing - away)));
    assert.ok(facingDelta > Math.PI / 2, `turned toward the monster (facing changed by ${facingDelta.toFixed(2)} rad)`);
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("chat: Enter on the Friends tab goes back to Messages and a whisper arrives privately", { skip }, async () => {
  await withGame(async ({ page, server }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    const { GameBot } = await import("../lib/gameBot.mjs");
    const pal = await new GameBot(server.url).createCharacter();
    try {
      await page.eval(`document.querySelector('[data-chat-tab="friends"]').click(); true`);
      assert.equal(await page.eval(`chatInput.offsetParent === null`), true, "the Friends tab hides the message box");
      await page.holdKey("Enter", 50, "Enter");
      await page.waitFor(`document.activeElement === chatInput`, { label: "Enter focuses chat", timeout: 2000 });
      await page.type(`/w ${pal.self.name} see you at the docks`);
      await page.holdKey("Enter", 50, "Enter");
      await pal.waitUntil(() => pal.messages.some((m) => m.type === "chat" && m.kind === "whisper" && m.text === "see you at the docks"), { label: "whisper delivered" });
      await page.waitFor(`[...document.querySelectorAll("#chatMessages > *")].some((e) => e.textContent.startsWith("To ${pal.self.name}:"))`, { label: "sender sees the whisper", timeout: 3000 });
      assert.deepEqual(page.errors(), [], "no console errors");
    } finally {
      pal.close();
    }
  }, { desktop: true });
});

test("big ship: walk to the helm, press E, and W flies it with the pilot still at the helm", { skip }, async () => {
  const { createRequire } = await import("node:module");
  const world = createRequire(import.meta.url)("../../server/src/world.js");
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    // Buy the Titan Freighter (a walkable deck with a separate pilot seat) at the Nova Shipyard terminal.
    await page.eval(`send({ type: "modTeleport", x: 1902.7, y: -13.2 }); true`);
    await delay(1200);
    await page.holdKey("e", 80, "KeyE");
    await page.waitFor(`state.shop?.name === "Nova Shipyard"`, { label: "shipyard open", timeout: 4000 });
    await page.eval(`send({ type: "shopBuy", templateId: "titan_freighter" }); true`);
    await page.waitFor(`state.players.get(state.selfId).ship?.hullClass === "freighter"`, { label: "freighter is the active ship", timeout: 4000 });
    await page.holdKey("Escape", 60, "Escape");
    const port = world.sciFiDockPortById(await page.eval(`state.players.get(state.selfId).ship.dockPortId`));
    await page.eval(`send({ type: "modTeleport", x: ${port.terminalX}, y: ${port.terminalY + 1.2} }); true`);
    await delay(1500);
    await page.holdKey("e", 100, "KeyE");
    await page.waitFor(`state.players.get(state.selfId).ship?.boarded && state.players.get(state.selfId).ship.deckMode`, { label: "on the freighter's deck", timeout: 5000 });
    const seat = await page.eval(`(() => { const p = state.players.get(state.selfId); const c = shipCenter(p.ship, p); const s = getShipLayout(p.ship).stations.find((s) => s.role === "pilot"); return { x: c.x + s.x, y: c.y + s.y }; })()`);
    for (let i = 0; i < 40; i += 1) {
      const p = await page.eval(`(({ renderX, renderY }) => ({ x: renderX, y: renderY }))(state.players.get(state.selfId))`);
      const dx = seat.x - p.x, dy = seat.y - p.y;
      if (Math.hypot(dx, dy) < 0.8) break;
      const [key, code] = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? ["d", "KeyD"] : ["a", "KeyA"]) : (dy > 0 ? ["s", "KeyS"] : ["w", "KeyW"]);
      await page.holdKey(key, Math.min(400, 60 + 150 * Math.max(Math.abs(dx), Math.abs(dy))), code);
    }
    await page.holdKey("e", 80, "KeyE");
    await page.waitFor(`state.players.get(state.selfId).ship?.stationRole === "pilot"`, { label: "seated at the helm", timeout: 3000 });
    const before = await page.eval(`({ x: state.players.get(state.selfId).ship.worldX, y: state.players.get(state.selfId).ship.worldY })`);
    // Sample what is drawn while flying: the pilot sprite against the drawn hull.
    let worstGap = 0;
    const gapNow = () => page.eval(`(() => { const p = state.players.get(state.selfId); const c = shipCenter(p.ship, p); return Math.hypot(p.renderX - c.x, p.renderY - c.y); })()`);
    const restGap = await gapNow();
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "w", code: "KeyW", windowsVirtualKeyCode: 87 });
    for (let i = 0; i < 12; i += 1) {
      await delay(250);
      worstGap = Math.max(worstGap, await gapNow());
    }
    await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "w", code: "KeyW", windowsVirtualKeyCode: 87 });
    const after = await page.eval(`({ x: state.players.get(state.selfId).ship.worldX, y: state.players.get(state.selfId).ship.worldY })`);
    const moved = Math.hypot(after.x - before.x, after.y - before.y);
    assert.ok(moved > 8, `W flies the freighter (${moved.toFixed(1)} tiles)`);
    assert.ok(worstGap < restGap + 3, `the pilot stays at the helm on screen (gap ${worstGap.toFixed(1)} tiles, ${restGap.toFixed(1)} at rest)`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("3D view: renders, D moves right on screen, a click reaches the world, and teleports still work", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return; // no WebGL in this browser
    await page.eval(`send({ type: "modTeleport", x: 4, y: 6 }); true`); // open ground (spawn hugs the obelisk)
    await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - 4, state.players.get(state.selfId).y - 6) < 1`, { label: "on open ground" });
    // Cheapest quality: software WebGL on a busy CI machine can take a second per frame.
    await page.eval(`set3DMode(true); Render3D.setQuality(0); true`);
    await page.waitFor(`is3DActive() && Render3D.stats().chunks > 4`, { label: "3D terrain built", timeout: 20000 });
    // D is camera-relative: with the default camera it moves the character right on screen.
    const before = await page.eval(`(({ x, y }) => ({ x, y }))(state.players.get(state.selfId))`);
    // Hold until it has moved (a fixed short hold can collapse into key-down + key-up arriving
    // together behind one slow frame).
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "d", code: "KeyD", windowsVirtualKeyCode: 68 });
    try {
      await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - ${before.x}, state.players.get(state.selfId).y - ${before.y}) > 1.5`, { label: "D moves the character", timeout: 10000 });
    } finally {
      await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "d", code: "KeyD", windowsVirtualKeyCode: 68 });
    }
    await delay(300);
    // Both points through the same camera, in one go (a frame between two calls moves the
    // camera, which follows you).
    const proj = await page.eval(`(() => {
      const me = state.players.get(state.selfId);
      return { after: { x: me.x, y: me.y }, sx0: Render3D.projectToScreen(${before.x}, ${before.y}).x, sx1: Render3D.projectToScreen(me.x, me.y).x };
    })()`);
    const after = proj.after;
    assert.ok(Math.hypot(after.x - before.x, after.y - before.y) > 1, "the character moved");
    assert.ok(proj.sx1 - proj.sx0 > 40, `D moved the character right on screen (${(proj.sx1 - proj.sx0).toFixed(0)} px)`);
    // The mouse over the terrain picks the tile under it (used for clicks and Space/F aiming).
    // Pick a spot nobody stands on (characters are picked before the ground).
    const pick = await page.eval(`(() => {
      const me = state.players.get(state.selfId);
      const busy = (x, y) => [...state.players.values(), ...state.npcs.values(), ...state.mobs.values()].some((e) => e && Math.hypot((e.renderX ?? e.x) - x, (e.renderY ?? e.y) - y) < 2.2);
      for (const [dx, dy] of [[3, 0], [0, 3], [-3, 0], [0, -3], [3, 3], [-3, 3], [3, -3], [-3, -3]]) {
        const x = me.x + dx, y = me.y + dy;
        if (busy(x, y)) continue;
        const p = Render3D.projectToScreen(x, y, 0);
        return { want: { x, y }, picked: Render3D.screenToWorld(p.x, p.y) };
      }
      return null;
    })()`);
    assert.ok(pick, "found an empty spot to click");
    assert.ok(pick.picked && Math.hypot(pick.picked.x - pick.want.x, pick.picked.y - pick.want.y) < 1.5, `terrain pick lands near the point (${JSON.stringify(pick)})`);
    // Teleporting in 3D keeps working (the server is not swamped by the wider view).
    await page.eval(`send({ type: "modTeleport", x: 28, y: -140 }); true`);
    await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - 28, state.players.get(state.selfId).y + 140) < 2`, { label: "teleported in 3D", timeout: 8000 });
    // The camera jumps with you on the very next frame (it used to ease across the whole map).
    await page.eval(`render3DFrame(); true`);
    const cam = await page.eval(`(() => { const c = Render3D._debug().camera.position; return { x: c.x, z: c.z }; })()`);
    assert.ok(Math.hypot(cam.x - 28, cam.z + 140) < 20, `camera follows the teleport at once (${cam.x.toFixed(0)}, ${cam.z.toFixed(0)})`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("3D view with post-processing is never a black screen (overworld and a dungeon)", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    await page.eval(`set3DMode(true); Render3D.setQuality(1); true`); // god rays + grade, cheap enough for software GL
    // Render a frame and copy the WebGL canvas in the same task, before the browser clears it.
    const brightness = () => page.eval(`(() => {
      render3DFrame();
      const src = document.getElementById("game3d");
      const c = document.createElement("canvas");
      c.width = 160; c.height = 90;
      const g = c.getContext("2d");
      g.drawImage(src, 0, 0, 160, 90);
      const { data } = g.getImageData(0, 0, 160, 90);
      let sum = 0;
      for (let i = 0; i < data.length; i += 4) sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
      return sum / (data.length / 4);
    })()`);
    try {
      // (The hub can be at night: moonlit, but far from black.)
      for (const [name, x, y, min] of [["hub", 4, 6, 15], ["dungeon", 22000, 22020, 0.5]]) {
        await page.eval(`send({ type: "modTeleport", x: ${x}, y: ${y} }); true`);
        await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - ${x}, state.players.get(state.selfId).y - ${y}) < 2 && Render3D.stats().chunks > 3`, { label: `${name} built`, timeout: 15000 });
        await delay(1500);
        // Compare with a direct render of the same view (no post-processing).
        await page.eval(`Render3D.setQuality(0); true`);
        const direct = await brightness();
        await page.eval(`Render3D.setQuality(1); true`);
        await delay(300);
        const post = await brightness();
        assert.ok(direct > min, `${name} renders something (direct brightness ${direct.toFixed(1)})`);
        assert.ok(post > direct * 0.5, `${name} with post-processing is not black (${post.toFixed(1)} vs ${direct.toFixed(1)} direct)`);
      }
    } finally {
      await page.eval(`Render3D.setQuality(3, false); true`);
    }
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("phone in 3D: the joystick walks the character (camera-relative)", { skip }, async () => {
  await withGame(async ({ page }) => {
    await page.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await page.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await page.goto(await page.eval("location.href"));
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    await page.eval(`send({ type: "modTeleport", x: 4, y: 6 }); true`);
    await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - 4, state.players.get(state.selfId).y - 6) < 1`, { label: "on open ground" });
    await page.eval(`set3DMode(true); true`);
    await page.waitFor(`is3DActive() && Render3D.stats().chunks > 2`, { label: "3D on", timeout: 20000 });
    const start = await selfPos(page);
    const rect = await page.eval(`(() => { const el = document.querySelector("#mobileJoystickCanvas, #mobileControls canvas, .joystick, #joystick"); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; })()`);
    assert.ok(rect, "joystick is on screen");
    const point = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
    await page.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: point(rect.x, rect.y) });
    for (let i = 1; i <= 6; i += 1) {
      await page.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: point(rect.x + (rect.w * 0.4 * i) / 6, rect.y) });
      await delay(30);
    }
    // Default camera looks north, so pushing right walks east (+x).
    await page.waitFor(`state.players.get(state.selfId).x > ${start.x + 0.8}`, { label: "joystick right walks right in 3D", timeout: 6000 });
    await page.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await delay(200);
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("3D at a boat's helm: W still casts off and sails whichever way the camera looks", { skip }, async () => {
  const { createRequire } = await import("node:module");
  const oceanus = createRequire(import.meta.url)("../../server/src/worlds/oceanusWorld.js");
  const port = oceanus.oceanusPortById("starter_isle_dock");
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    const ship = async () => JSON.parse(await page.eval(`JSON.stringify(state.players.get(state.selfId)?.ship || null)`));
    const role = () => page.eval(`state.players.get(state.selfId)?.ship?.stationRole || null`);
    await page.eval(`send({ type: "modTeleport", x: ${port.terminalX}, y: ${port.terminalY + 1.5} }); true`);
    await delay(1500);
    await page.holdKey("e", 120, "KeyE");
    await page.waitFor(`state.shipTerminal?.open && document.querySelector('[data-ship-terminal-action="board"]')`, { label: "pier terminal open" });
    await page.eval(`document.querySelector('[data-ship-terminal-action="board"]').dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true })); true`);
    await page.waitFor(`state.players.get(state.selfId)?.ship?.boarded === true`, { label: "boarded", timeout: 6000 });
    const moored = await ship();
    for (let dx = -8; dx <= 8 && (await role()) !== "pilot"; dx += 0.5) {
      await page.eval(`send({ type: "interact", x: ${moored.worldX + dx}, y: ${moored.worldY} }); true`);
      await delay(150);
      const r = await role();
      if (r && r !== "pilot") { await page.eval(`send({ type: "interact" }); true`); await delay(150); }
    }
    assert.equal(await role(), "pilot", "took the helm");
    await page.eval(`set3DMode(true); state.cam3D.yaw = 0.4; true`); // camera turned well away from north
    await page.holdKey("w", 3500, "KeyW");
    const sailing = await ship();
    assert.equal(sailing.moored, false, "W cast off");
    assert.ok(Math.hypot(sailing.worldX - moored.worldX, sailing.worldY - moored.worldY) > 2, "the boat sails");
    assert.deepEqual(page.errors(), [], "no console errors");
  });
});

test("monkey in 3D: random keys, clicks, camera drags, zoom, 2D/3D toggles and teleports cause no errors", { skip }, async () => {
  let r = 11;
  const rnd = () => ((r = (r * 1103515245 + 12345) % 2147483648) / 2147483648);
  const spots = [[4, 6], [60, 60], [1925, 8], [1878, 18], [-43820, -100], [-38, 132], [22000, 22020], [28, -140]];
  const keys = [["w", "KeyW"], ["a", "KeyA"], ["s", "KeyS"], ["d", "KeyD"], ["e", "KeyE"], ["f", "KeyF"], ["b", "KeyB"], ["t", "KeyT"], ["m", "KeyM"], ["1", "Digit1"], ["Escape", "Escape"], [" ", "Space"], ["v", "KeyV"]];
  await withGame(async ({ page, server }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    await page.eval(`set3DMode(true); Render3D.setQuality(0); true`);
    try {
      const t0 = Date.now();
      while (Date.now() - t0 < 22000) {
        const roll = rnd();
        const x = 100 + Math.floor(rnd() * 1080), y = 80 + Math.floor(rnd() * 560);
        if (roll < 0.07) {
          const [tx, ty] = spots[Math.floor(rnd() * spots.length)];
          await page.eval(`send({ type: "modTeleport", x: ${tx}, y: ${ty} }); true`);
          await delay(400);
        } else if (roll < 0.6) {
          const [k, c] = keys[Math.floor(rnd() * keys.length)];
          await page.holdKey(k, 40 + Math.floor(rnd() * 300), c);
        } else if (roll < 0.75) {
          const button = rnd() < 0.5 ? "right" : "left";
          await page.send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button, buttons: button === "right" ? 2 : 1, clickCount: 1 });
          for (let i = 1; i <= 4; i += 1) await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: x + i * 25, y: y + i * 8, button, buttons: button === "right" ? 2 : 1 });
          await page.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: x + 100, y: y + 32, button, buttons: 0, clickCount: 1 });
        } else if (roll < 0.85) {
          await page.send("Input.dispatchMouseEvent", { type: "mouseWheel", x, y, deltaX: 0, deltaY: rnd() < 0.5 ? 120 : -120 });
        } else {
          for (const type of ["mousePressed", "mouseReleased"]) await page.send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
        }
        assert.equal(await page.eval(`state.joined`), true, "still in the game");
      }
    } finally {
      await page.eval(`Render3D.setQuality(3, false); true`).catch(() => {});
    }
    assert.deepEqual([...new Set(page.errors())], [], "no console errors");
    if (server?.errors) assert.deepEqual([...new Set(server.errors())], [], "no server errors");
  }, { desktop: true });
});

test("3D: clicking an NPC's head talks to them (the pick hits characters before the ground)", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    const rin = await page.eval(`(() => { const n = [...state.npcs.values()].find((n) => /Guide Rin/.test(n.name || "")); return n ? { x: n.x, y: n.y } : null; })()`);
    assert.ok(rin, "Guide Rin is nearby");
    await page.eval(`send({ type: "modTeleport", x: ${rin.x}, y: ${rin.y + 2.5} }); true`);
    await delay(1200);
    await page.eval(`set3DMode(true); Render3D.setQuality(0); true`);
    await page.waitFor(`is3DActive() && Render3D.stats().entities > 0`, { label: "3D on" });
    await delay(1500);
    // Click on Rin's head (1.3 up): the ground behind it on screen is several tiles further away.
    const p = await page.eval(`(() => { const n = [...state.npcs.values()].find((n) => /Guide Rin/.test(n.name || "")); return Render3D.projectToScreen(n.renderX ?? n.x, n.renderY ?? n.y, 1.3); })()`);
    const picked = await page.eval(`Render3D.screenToWorld(${p.x}, ${p.y})`);
    const now = await page.eval(`(() => { const n = [...state.npcs.values()].find((n) => /Guide Rin/.test(n.name || "")); return { x: n.renderX ?? n.x, y: n.renderY ?? n.y }; })()`);
    assert.ok(picked && Math.hypot(picked.x - now.x, picked.y - now.y) < 0.6, `the click lands on Rin (${JSON.stringify(picked)} vs ${JSON.stringify(now)})`);
    await page.send("Input.dispatchMouseEvent", { type: "mousePressed", x: p.x, y: p.y, button: "left", buttons: 1, clickCount: 1 });
    await page.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: p.x, y: p.y, button: "left", buttons: 0, clickCount: 1 });
    await page.waitFor(`Boolean(state.npcContext) || Boolean(state.questOffer) || !document.getElementById("npcContextMenu").classList.contains("hidden")`, { label: "Rin responds to the click", timeout: 4000 });
    await page.eval(`Render3D.setQuality(3, false); true`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("3D: W walks straight into the screen at any camera angle (not the nearest of 8 directions)", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    await page.eval(`send({ type: "modTeleport", x: 60, y: 60 }); true`);
    await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - 60, state.players.get(state.selfId).y - 60) < 1`, { label: "open field" });
    await page.eval(`set3DMode(true); Render3D.setQuality(0); true`);
    await page.waitFor(`is3DActive()`, { label: "3D on" });
    // yaw 2.8 rad: camera forward is (sin 2.8, cos 2.8) on the map, about 20 degrees off north.
    const yaw = 2.8;
    await page.eval(`state.cam3D.yaw = ${yaw}; true`);
    await delay(300);
    const start = await page.eval(`(() => { const p = state.players.get(state.selfId); return { x: p.x, y: p.y }; })()`);
    await page.send("Input.dispatchKeyEvent", { type: "keyDown", key: "w", code: "KeyW", windowsVirtualKeyCode: 87 });
    try {
      await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - ${start.x}, state.players.get(state.selfId).y - ${start.y}) > 3`, { label: "W walks", timeout: 10000 });
    } finally {
      await page.send("Input.dispatchKeyEvent", { type: "keyUp", key: "w", code: "KeyW", windowsVirtualKeyCode: 87 });
    }
    await delay(400);
    const end = await page.eval(`(() => { const p = state.players.get(state.selfId); return { x: p.x, y: p.y }; })()`);
    const walked = Math.hypot(end.x - start.x, end.y - start.y);
    assert.ok(walked > 2, `walked (${walked.toFixed(2)})`);
    const heading = Math.atan2(end.y - start.y, end.x - start.x);
    const want = Math.atan2(Math.cos(yaw), Math.sin(yaw));
    const off = Math.abs(Math.atan2(Math.sin(heading - want), Math.cos(heading - want)));
    assert.ok(off < 0.08, `walked ${(off * 180 / Math.PI).toFixed(1)} degrees off the camera's forward`);
    await page.eval(`Render3D.setQuality(3, false); true`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("3D: your own character is not tinted by its x-ray silhouette when nothing is in front", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    await page.eval(`send({ type: "modTeleport", x: 60, y: 60 }); true`);
    await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - 60, state.players.get(state.selfId).y - 60) < 1`, { label: "open field" });
    await page.eval(`set3DMode(true); Render3D.setQuality(0); state.cam3D.dist = 6; state.cam3D.pitch = 0.5; true`);
    await page.waitFor(`is3DActive() && Render3D.stats().entities > 0`, { label: "3D on" });
    await delay(1500);
    // Average colour over your character's head and body, with the silhouette on and off.
    const sample = (xrayOn) => page.eval(`(() => {
      let xray = null;
      Render3D._debug().scene.traverse((o) => { if (o.userData && o.userData.xray) xray = o.userData.xray.material; });
      if (!xray) return null;
      xray.visible = ${xrayOn};
      render3DFrame();
      const self = state.players.get(state.selfId);
      const a = Render3D.projectToScreen(self.renderX, self.renderY, 1.2), b = Render3D.projectToScreen(self.renderX, self.renderY, 0.4);
      const src = document.getElementById("game3d");
      const r = src.getBoundingClientRect();
      const sx = src.width / r.width, sy = src.height / r.height;
      const x = Math.round((a.x - r.left) * sx), y0 = Math.round((a.y - r.top) * sy), y1 = Math.round((b.y - r.top) * sy);
      const c = document.createElement("canvas");
      c.width = 9; c.height = Math.max(1, y1 - y0);
      const g = c.getContext("2d");
      g.drawImage(src, x - 4, y0, 9, c.height, 0, 0, 9, c.height);
      const { data } = g.getImageData(0, 0, 9, c.height);
      let rr = 0, gg = 0, bb = 0, n = 0;
      for (let i = 0; i < data.length; i += 4) { rr += data[i]; gg += data[i + 1]; bb += data[i + 2]; n++; }
      xray.visible = true;
      return [rr / n, gg / n, bb / n];
    })()`);
    const off = await sample(false);
    const on = await sample(true);
    assert.ok(off && on, "found your figure's silhouette");
    const diff = Math.max(...on.map((v, i) => Math.abs(v - off[i])));
    // The old bug tinted you by ~49; a few units of jitter come from the idle animation and
    // passers-by between the two samples on a busy machine.
    assert.ok(diff < 20, `silhouette changes your visible colours by ${diff.toFixed(1)} (on ${on.map(Math.round)} vs off ${off.map(Math.round)})`);
    await page.eval(`Render3D.setQuality(3, false); true`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("3D: left-clicking a monster attacks it (Cube World style)", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    // The forest edge north-west of town has goblins.
    await page.eval(`send({ type: "modTeleport", x: -38, y: 132 }); true`);
    await page.waitFor(`Math.hypot(state.players.get(state.selfId).x + 38, state.players.get(state.selfId).y - 132) < 2`, { label: "at the forest" });
    await page.eval(`set3DMode(true); Render3D.setQuality(0); state.cam3D.dist = 9; true`);
    await page.waitFor(`is3DActive() && [...state.mobs.values()].some((m) => !m.dead && Math.hypot(m.x - state.players.get(state.selfId).x, m.y - state.players.get(state.selfId).y) < 12)`, { label: "a monster nearby", timeout: 15000 });
    await delay(1200);
    let clicked = false;
    for (let attempt = 0; attempt < 6 && !clicked; attempt += 1) {
      // Face the nearest monster and click the middle of its body.
      const target = await page.eval(`(() => {
        const me = state.players.get(state.selfId);
        const mobs = [...state.mobs.values()].filter((m) => !m.dead).sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y));
        const m = mobs[0];
        if (!m) return null;
        const mx = m.renderX ?? m.x, my = m.renderY ?? m.y;
        state.cam3D.yaw = Math.atan2(mx - me.renderX, my - me.renderY);
        render3DFrame();
        const p = Render3D.projectToScreen(mx, my, 0.5);
        const hit = Render3D.screenToWorld(p.x, p.y);
        return { x: p.x, y: p.y, hit };
      })()`);
      if (!target || !target.hit || !String(target.hit.entity || "").startsWith("m:")) { await delay(500); continue; }
      const before = await page.eval(`state.players.get(state.selfId).lastAttackAt || 0`);
      await page.send("Input.dispatchMouseEvent", { type: "mousePressed", x: target.x, y: target.y, button: "left", buttons: 1, clickCount: 1 });
      await page.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: target.x, y: target.y, button: "left", buttons: 0, clickCount: 1 });
      await delay(200);
      clicked = (await page.eval(`state.players.get(state.selfId).lastAttackAt || 0`)) > before;
    }
    assert.ok(clicked, "the click on the monster sent an attack");
    await page.eval(`Render3D.setQuality(3, false); true`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("3D: a monster's health bar fill stays lined up with its background whichever way it faces", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    await page.eval(`send({ type: "modTeleport", x: 97, y: 10 }); true`); // goblins
    await page.eval(`set3DMode(true); Render3D.setQuality(0); state.cam3D.dist = 9; true`);
    await page.waitFor(`is3DActive() && [...state.mobs.values()].some((m) => !m.dead)`, { label: "monsters", timeout: 15000 });
    await delay(1500);
    // Left edges of the background and the fill in view space (three.js sprite maths:
    // left = mvPosition.x - center.x * worldScale.x), for a half-health bar at several turns.
    const misalign = await page.eval(`(() => {
      const d = Render3D._debug();
      let fig = null;
      d.scene.traverse((o) => { if (!fig && o.userData && o.userData.hp) fig = o; });
      if (!fig) return null;
      const { bg, fill } = fig.userData.hp;
      let worst = 0;
      for (const yaw of [0, 0.8, 1.6, 2.4, 3.2, 4.4]) {
        fig.rotation.y = yaw;
        fill.scale.x = 1.06 * 0.5;
        if (fill.center.x !== 0) fill.center.x = 0.5 / 0.5; // as the renderer sets it for 50%
        fig.updateMatrixWorld(true);
        d.camera.updateMatrixWorld();
        const edge = (sp) => {
          const p = new sp.position.constructor().setFromMatrixPosition(sp.matrixWorld).applyMatrix4(d.camera.matrixWorldInverse);
          const sx = new sp.position.constructor().setFromMatrixScale(sp.matrixWorld).x;
          return p.x - sp.center.x * sx;
        };
        worst = Math.max(worst, Math.abs(edge(bg) + 0.02 * fig.scale.x - edge(fill)));
      }
      return worst;
    })()`);
    assert.ok(misalign !== null, "found a health bar");
    assert.ok(misalign < 0.05, `fill and background left edges differ by ${misalign.toFixed(3)} units`);
    await page.eval(`Render3D.setQuality(3, false); true`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("3D: riding a horse shows you on a horse", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    if (!(await page.eval(`render3DSupported()`))) return;
    // Buy a horse from Holt the stable keeper (he patrols around his stall).
    await page.eval(`send({ type: "modTeleport", x: 36, y: 14 }); true`);
    await delay(1200);
    let bought = false;
    for (let attempt = 0; attempt < 8 && !bought; attempt += 1) {
      const holt = await page.eval(`(() => { const n = state.npcs.get("npc_stable_keeper") || [...state.npcs.values()].find((n) => n.id === "npc_stable_keeper"); return n ? { x: n.x, y: n.y } : null; })()`);
      if (holt) await page.eval(`send({ type: "modTeleport", x: ${holt.x}, y: ${holt.y + 1} }); true`);
      await delay(700);
      await page.eval(`state.shop = null; send({ type: "interact" }); true`);
      await delay(700);
      const templateId = await page.eval(`(state.shop && state.shop.shopType === "mount" && (state.shop.stock.find((i) => i.type === "mount") || {}).templateId) || null`);
      if (templateId) {
        await page.eval(`send({ type: "shopBuy", templateId: ${JSON.stringify(templateId)} }); true`);
        await page.waitFor(`state.players.get(state.selfId).hasMount === true || state.hasMount === true || (state.self && state.self.hasMount)`, { label: "owns a horse", timeout: 5000 }).catch(() => {});
        bought = true;
      }
    }
    assert.ok(bought, "bought a horse from Holt");
    await page.eval(`send({ type: "modTeleport", x: 60, y: 60 }); true`);
    await delay(800);
    await page.eval(`set3DMode(true); Render3D.setQuality(0); true`);
    await page.waitFor(`is3DActive() && Render3D.stats().entities > 0`, { label: "3D on" });
    await page.eval(`send({ type: "toggleMount" }); true`);
    await page.waitFor(`state.players.get(state.selfId).mounted === true`, { label: "mounted", timeout: 5000 });
    await page.waitFor(`(() => { let ok = false; Render3D._debug().scene.traverse((o) => { if (o.userData && o.userData.isSelf && o.userData.parts && o.userData.parts.mount) ok = true; }); return ok; })()`, { label: "your 3D figure rides a horse", timeout: 5000 });
    // Dismounting puts you back on your feet.
    await page.eval(`send({ type: "toggleMount" }); true`);
    await page.waitFor(`state.players.get(state.selfId).mounted === false`, { label: "dismounted", timeout: 5000 });
    await page.waitFor(`(() => { let fig = null; Render3D._debug().scene.traverse((o) => { if (o.userData && o.userData.isSelf && o.userData.parts) fig = o; }); return fig && !fig.userData.parts.mount; })()`, { label: "back on foot in 3D", timeout: 5000 });
    await page.eval(`Render3D.setQuality(3, false); true`);
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});

test("desktop: a left click on open ground attacks toward the cursor (2D and 3D)", { skip }, async () => {
  await withGame(async ({ page }) => {
    await loginThroughUi(page, { username: "testmod", password: "test-mod-password" });
    // Out of the starting safe zone, on open ground.
    await page.eval(`send({ type: "modTeleport", x: 60, y: 60 }); true`);
    await page.waitFor(`Math.hypot(state.players.get(state.selfId).x - 60, state.players.get(state.selfId).y - 60) < 1`, { label: "open field" });
    await delay(500);
    const lastAttack = () => page.eval(`state.players.get(state.selfId).lastAttackAt || 0`);
    const click = async (x, y) => {
      await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      await page.send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", buttons: 1, clickCount: 1 });
      await page.send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", buttons: 0, clickCount: 1 });
      await delay(250);
    };
    // 2D: click a little to the right of your character.
    const c = await page.eval(`(() => { const r = canvas.getBoundingClientRect(); return { x: r.left + r.width / 2 + 120, y: r.top + r.height / 2 }; })()`);
    let before = await lastAttack();
    await click(c.x, c.y);
    assert.ok((await lastAttack()) > before, "2D: the click attacked");
    // 3D: click the ground ahead.
    if (await page.eval(`render3DSupported()`)) {
      await page.eval(`set3DMode(true); Render3D.setQuality(0); true`);
      await page.waitFor(`is3DActive() && Render3D.stats().chunks > 2`, { label: "3D on", timeout: 20000 });
      await delay(800);
      const p = await page.eval(`(() => { const me = state.players.get(state.selfId); return Render3D.projectToScreen(me.renderX + 3, me.renderY - 1, 0); })()`);
      before = await lastAttack();
      await click(p.x, p.y);
      assert.ok((await lastAttack()) > before, "3D: the click attacked");
      await page.eval(`set3DMode(false); Render3D.setQuality(3, false); true`);
    }
    // (Clicking an NPC still talks to them instead: see the Guide Rin quest test.)
    assert.deepEqual(page.errors(), [], "no console errors");
  }, { desktop: true });
});
