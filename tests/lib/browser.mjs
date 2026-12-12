// Minimal dependency-free headless Chrome driver over the DevTools protocol.
// Finds a Chrome/Chromium binary (BALATHOR_CHROME, Playwright's cache, or a system install),
// opens a page, and collects console errors / uncaught exceptions for assertions.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { freePort } from "./gameBot.mjs";

export function findChrome() {
  const candidates = [];
  if (process.env.BALATHOR_CHROME) candidates.push(process.env.BALATHOR_CHROME);
  const pwCache = path.join(os.homedir(), ".cache", "ms-playwright");
  if (fs.existsSync(pwCache)) {
    const dirs = fs.readdirSync(pwCache).sort().reverse();
    for (const dir of dirs.filter((d) => d.startsWith("chromium_headless_shell-"))) {
      for (const sub of ["chrome-headless-shell-linux64", "chrome-linux"]) {
        candidates.push(path.join(pwCache, dir, sub, "chrome-headless-shell"), path.join(pwCache, dir, sub, "headless_shell"));
      }
    }
    for (const dir of dirs.filter((d) => /^chromium-\d+$/.test(d))) {
      candidates.push(path.join(pwCache, dir, "chrome-linux64", "chrome"), path.join(pwCache, dir, "chrome-linux", "chrome"));
    }
  }
  candidates.push("/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser");
  return candidates.find((candidate) => {
    try {
      fs.accessSync(candidate, fs.constants.X_OK);
      return true;
    } catch {
      return false;
    }
  }) || null;
}

/** desktop: report a real mouse (fine pointer, hover) so the client uses its desktop layout;
 *  headless Chrome otherwise reports hover: none and the game picks the phone layout. */
export async function launchBrowser({ width = 1280, height = 800, desktop = false } = {}) {
  const binary = findChrome();
  if (!binary) return null;
  const port = await freePort();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "balathor-chrome-"));
  const child = spawn(binary, [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-gpu",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--mute-audio",
    "--autoplay-policy=no-user-gesture-required",
    "--no-sandbox",
    ...(desktop ? ["--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4", "--touch-events=disabled"] : []),
    "about:blank"
  ], { stdio: "ignore" });
  // Never leave a headless Chrome (or its temp profile) behind when the test process exits.
  const cleanup = () => {
    try { child.kill("SIGKILL"); } catch {}
    try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  };
  process.once("exit", cleanup);
  child.once("exit", () => process.removeListener("exit", cleanup));
  let version;
  // Up to 30 s: a cold Chrome start on a busy CI machine can take well over 10 s.
  for (let i = 0; i < 300 && child.exitCode === null; i += 1) {
    try {
      version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
      break;
    } catch {
      await delay(100);
    }
  }
  if (!version) {
    child.kill("SIGKILL");
    throw new Error(`could not start ${binary}`);
  }
  return {
    binary,
    async newPage() {
      const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
      const page = new Page(target.webSocketDebuggerUrl);
      await page.open({ width, height });
      return page;
    },
    async close() {
      child.kill("SIGKILL");
      await new Promise((resolve) => (child.exitCode !== null ? resolve() : child.once("exit", resolve)));
      // Chrome's helper processes can still be writing to the profile for a moment.
      try {
        fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
      } catch {}
    }
  };
}

export class Page {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.console = [];
    this.exceptions = [];
    this.listeners = new Set();
  }

  async open({ width, height }) {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
        return;
      }
      if (msg.method === "Runtime.consoleAPICalled") {
        const text = msg.params.args.map((a) => a.value ?? a.description ?? "").join(" ");
        this.console.push({ level: msg.params.type, text });
      } else if (msg.method === "Runtime.exceptionThrown") {
        const d = msg.params.exceptionDetails;
        this.exceptions.push(`${d.exception?.description || d.text} @${d.url || ""}:${d.lineNumber}`);
      } else if (msg.method === "Log.entryAdded") {
        const e = msg.params.entry;
        this.console.push({ level: e.level, text: `${e.text} ${e.url || ""}` });
      }
      for (const fn of this.listeners) fn(msg);
    });
    await this.send("Runtime.enable");
    await this.send("Log.enable");
    await this.send("Page.enable");
    await this.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP ${method} timed out`));
        }
      }, 30000);
    });
  }

  async goto(url) {
    const loaded = new Promise((resolve) => {
      const fn = (msg) => {
        if (msg.method === "Page.loadEventFired") {
          this.listeners.delete(fn);
          resolve();
        }
      };
      this.listeners.add(fn);
    });
    await this.send("Page.navigate", { url });
    let timer;
    await Promise.race([
      loaded,
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(`page load timed out: ${url}`)), 30000); })
    ]).finally(() => clearTimeout(timer));
  }

  /** Evaluate an expression (or a function source + args) in the page; returns its JSON value. */
  async eval(expression, { awaitPromise = true } = {}) {
    const result = await this.send("Runtime.evaluate", { expression, awaitPromise, returnByValue: true, userGesture: true });
    if (result.exceptionDetails) {
      throw new Error(`page eval failed: ${result.exceptionDetails.exception?.description || result.exceptionDetails.text}`);
    }
    return result.result.value;
  }

  async waitFor(expression, { timeout = 10000, interval = 100, label = expression } = {}) {
    const end = Date.now() + timeout;
    let last;
    while (Date.now() < end) {
      try {
        last = await this.eval(expression);
        if (last) return last;
      } catch (error) {
        last = error.message;
      }
      await delay(interval);
    }
    throw new Error(`timed out waiting for ${label} (last: ${JSON.stringify(last)})`);
  }

  async key(type, key, code = key) {
    const keyCode = key.length === 1 ? key.toUpperCase().charCodeAt(0) : { ArrowUp: 38, ArrowDown: 40, ArrowLeft: 37, ArrowRight: 39, Escape: 27, Enter: 13 }[key] || 0;
    // Printable keys and Enter carry text on keyDown, as a real keyboard does (Enter submits forms).
    const text = type === "keyDown" ? (key === "Enter" ? "\r" : key.length === 1 ? key : undefined) : undefined;
    await this.send("Input.dispatchKeyEvent", { type, key, code, text, windowsVirtualKeyCode: keyCode, nativeVirtualKeyCode: keyCode });
  }

  /** Type text key by key into whatever has focus. */
  async type(text) {
    for (const ch of text) {
      const code = ch === " " ? "Space" : /[a-z]/i.test(ch) ? `Key${ch.toUpperCase()}` : ch;
      await this.key("keyDown", ch, code);
      await this.key("keyUp", ch, code);
    }
  }

  async holdKey(key, ms, code) {
    await this.key("keyDown", key, code);
    await delay(ms);
    await this.key("keyUp", key, code);
  }

  async screenshot(file) {
    const { data } = await this.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(file, Buffer.from(data, "base64"));
    return file;
  }

  /** Console errors + uncaught exceptions, minus noise that is not a game bug. */
  errors() {
    const ignore = /favicon|DevTools|Autofocus|AudioContext was not allowed|play\(\) failed|webgl|WebGL|GPU stall|GroupMarkerNotSet/i;
    return [
      ...this.exceptions,
      ...this.console.filter((c) => (c.level === "error" || c.level === "assert") && !ignore.test(c.text)).map((c) => c.text)
    ];
  }

  close() {
    try {
      this.ws.close();
    } catch {}
  }
}
