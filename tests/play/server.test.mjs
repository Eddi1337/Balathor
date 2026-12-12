// Server efficiency: sleeps when empty, wakes instantly, keeps tick rate and CPU sane under load.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { setTimeout as delay } from "node:timers/promises";
import { withServer, GameBot } from "../lib/gameBot.mjs";

function cpuTicks(pid) {
  const fields = fs.readFileSync(`/proc/${pid}/stat`, "utf8").split(") ")[1].split(" ");
  return Number(fields[11]) + Number(fields[12]); // utime + stime, in clock ticks (100/s)
}
const hasProc = fs.existsSync("/proc/self/stat");
// CI runners are small and shared with the other test servers: keep the checks, loosen limits.
const CI = Boolean(process.env.CI);

test("an empty server uses no CPU and wakes as soon as someone connects", async () => {
  await withServer(async (server) => {
    await delay(1500); // let startup settle
    let health = await server.health();
    assert.equal(health.simulationPaused, true, "simulation asleep with nobody online");
    if (hasProc) {
      const before = cpuTicks(server.child.pid);
      await delay(5000);
      const used = cpuTicks(server.child.pid) - before;
      assert.ok(used <= (CI ? 15 : 5), `idle server used ${used} CPU ticks in 5s (expected ~0)`);
    }
    const bot = await new GameBot(server.url).createCharacter();
    health = await server.health();
    assert.equal(health.simulationPaused, false, "simulation awake with a player online");
    assert.ok((await bot.walk({ right: true }, 500)) > 0.5, "the world responds immediately after waking");
    bot.close();
    await bot.waitUntil(() => bot.closed, { label: "closed" });
    await delay(300);
    health = await server.health();
    assert.equal(health.simulationPaused, true, "back to sleep after the last player leaves");
  }, { IDLE_RELEASE_MS: "10000", CHUNK_WORKER_IDLE_MS: "1000" });
});

test("idle server releases its chunk cache and worker threads", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await bot.requestChunksAround(2);
    assert.ok((await server.health()).chunkWorkers >= 0);
    bot.close();
    await delay(12000);
    const health = await server.health();
    assert.equal(health.chunkWorkers, 0, "chunk worker threads stopped");
    assert.ok(server.logs.some((l) => l.includes("[idle] released")), "cache release logged");
    // And everything still works after waking up again.
    const again = await new GameBot(server.url).createCharacter();
    const chunks = await again.requestChunksAround(1);
    assert.equal(chunks.length, 9, "chunks regenerate after the cache was released");
    again.close();
  }, { IDLE_RELEASE_MS: "10000", CHUNK_WORKER_IDLE_MS: "1000" });
});

test("20 active players: full tick rate, bounded snapshots, sane CPU", async () => {
  await withServer(async (server) => {
    const bots = [];
    for (let i = 0; i < 20; i += 1) bots.push(await new GameBot(server.url).createCharacter());
    const dirs = [{ right: true }, { down: true }, { left: true }, { up: true }];
    const before = hasProc ? cpuTicks(server.child.pid) : 0;
    const end = Date.now() + 8000;
    for (let k = 0; Date.now() < end; k += 1) {
      for (const [i, b] of bots.entries()) {
        b.setKeys(dirs[(k + i) % 4]);
        b.sendView();
      }
      await delay(400);
    }
    const health = await server.health();
    assert.ok(health.measuredSimHz >= (CI ? 18 : 25), `server keeps ~30Hz under load (${health.measuredSimHz?.toFixed(1)})`);
    const rates = await Promise.all(bots.slice(0, 3).map((b) => b.snapshotsFor(1000)));
    assert.ok(rates.every((r) => r >= 10), `every player gets >=10 snapshots/s (${rates})`);
    const sizes = bots[0].messages.filter((m) => m.type === "snapshot").slice(-20).map((m) => JSON.stringify(m).length);
    const avg = sizes.reduce((a, b) => a + b, 0) / sizes.length;
    assert.ok(avg < 40000, `snapshots stay compact with 20 players nearby (${Math.round(avg)} bytes)`);
    if (hasProc) {
      const pct = (cpuTicks(server.child.pid) - before) / 8;
      assert.ok(pct < (CI ? 190 : 150), `server CPU with 20 players stays reasonable (${pct.toFixed(0)}% of a core)`);
    }
    for (const b of bots) b.close();
  });
});

test("the server's chunk cache stays capped while players roam", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    for (let i = 0; i < 40; i += 1) {
      await mod.modTeleport(-3000 + i * 150, (i % 4) * 150);
      await delay(150);
    }
    await delay(1500);
    const health = await server.health();
    assert.ok(health.cachedChunks > 0 && health.cachedChunks <= 1000, `cache capped at MAX_CACHED_CHUNKS (${health.cachedChunks})`);
    await mod.modTeleport(60, 60);
    assert.ok((await mod.walk({ right: true }, 500)) > 0.5, "the world still works");
    mod.close();
  }, { MAX_CACHED_CHUNKS: "1000" });
});

test("a test process that exits early never leaves its game server running", async () => {
  const { spawnSync } = await import("node:child_process");
  const script = `
    import { startServer } from ${JSON.stringify(new URL("../lib/gameBot.mjs", import.meta.url).href)};
    const server = await startServer();
    console.log("PID", server.child.pid);
    process.exit(1); // a crashed or force-exited test: no stop() call
  `;
  const run = spawnSync(process.execPath, ["--input-type=module", "-e", script], { encoding: "utf8", timeout: 30000 });
  const pid = Number(/PID (\d+)/.exec(run.stdout)?.[1]);
  assert.ok(pid > 0, `script started a server (${run.stdout} ${run.stderr})`);
  let alive = true;
  for (let i = 0; i < 30 && alive; i += 1) {
    try { process.kill(pid, 0); await delay(100); } catch { alive = false; }
  }
  if (alive) process.kill(pid, "SIGKILL");
  assert.equal(alive, false, "the orphaned server was killed when its test process exited");
});
