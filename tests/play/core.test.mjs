// Core player journey: account, character, movement, collision, persistence, chat, multiplayer.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { withServer, GameBot } from "../lib/gameBot.mjs";

const require = createRequire(import.meta.url);
const world = require("../../server/src/world.js");

test("new player can create an account, spawn in town and see the world", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter({ classId: "ranger" });
    assert.ok(Number.isFinite(bot.self.x) && Number.isFinite(bot.self.y), "spawn position is numeric");
    assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "fantasy", "players start in the fantasy realm");
    assert.equal(world.isBlockedCircle(bot.self.x, bot.self.y), false, "spawn point is not inside a wall");
    assert.ok(bot.self.hp > 0 && bot.self.hp === bot.self.maxHp, "starts at full health");
    assert.ok(Array.isArray(bot.self.inventory), "has an inventory");
    const chunks = await bot.requestChunksAround(1);
    assert.equal(chunks.length, 9, "terrain chunks around the player arrive on request");
    assert.ok(chunks.every((c) => Array.isArray(c.tiles) && c.tiles.length === 256), "chunks carry a full tile grid");
    assert.ok((await bot.snapshotsFor(1000)) >= 10, "receives a steady snapshot stream (>=10/s)");
    bot.close();
  });
});

test("all three classes can be created and attack", async () => {
  await withServer(async (server) => {
    for (const classId of ["ranger", "mage", "knight"]) {
      const bot = await new GameBot(server.url).createCharacter({ classId });
      assert.equal(bot.self.classId, classId);
      const before = bot.messages.length;
      bot.send({ type: "attack", facing: 0 });
      await delay(300);
      const combat = bot.messages.slice(before).find((m) => m.type === "combat" || (m.type === "serverMessage" && m.message === "combat_protected"));
      assert.ok(combat, `${classId} attack produces a combat event (or a protected-zone notice)`);
      bot.close();
    }
  });
});

test("player moves in all four directions at a sane speed", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    // New characters spawn in a ring around the hub obelisk (solid, at about 0,3): walk to the
    // open plaza east of it first, then walk a short square.
    await bot.pathTo(6, -2);
    for (const dir of [{ right: true }, { down: true }, { left: true }, { up: true }]) {
      const dist = await bot.walk(dir, 700);
      assert.ok(dist > 1.5, `moved ${JSON.stringify(dir)} (${dist.toFixed(2)} tiles)`);
      assert.ok(dist < 12, `speed is not absurd ${JSON.stringify(dir)} (${dist.toFixed(2)} tiles in 0.7s)`);
    }
    bot.close();
  });
});

test("diagonal movement is not faster than straight movement", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    // Open field (no NPCs or props in the way, unlike the busy spawn square). Best of each
    // direction, so one bump into something cannot make straight look slow.
    const at = async (keys) => {
      await bot.modTeleport(60, 60);
      return bot.walk(keys, 800);
    };
    const straight = Math.max(await at({ right: true }), await at({ left: true }), await at({ down: true }));
    const diagonal = Math.max(await at({ right: true, down: true }), await at({ left: true, up: true }), await at({ left: true, down: true }));
    // An unnormalised diagonal would be ~1.41x faster.
    assert.ok(diagonal <= straight * 1.25, `diagonal ${diagonal.toFixed(2)} vs straight ${straight.toFixed(2)}`);
    bot.close();
  });
});

test("an analog walking direction (3D view) is followed exactly, and only while a key is held", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    // 30 degrees below east: the keys alone would walk due east or diagonally (0 or 45 degrees).
    const angle = Math.PI / 6;
    await bot.modTeleport(60, 60);
    const start = { ...bot.pos };
    await bot.walk({ right: true, moveX: Math.cos(angle), moveY: Math.sin(angle) }, 1000);
    const heading = Math.atan2(bot.pos.y - start.y, bot.pos.x - start.x);
    assert.ok(Math.hypot(bot.pos.x - start.x, bot.pos.y - start.y) > 2, "walked");
    assert.ok(Math.abs(heading - angle) < 0.09, `walked at ${(heading * 180 / Math.PI).toFixed(1)} deg, wanted 30`);
    // A move vector with no key held does nothing (it is a direction, not a key).
    await bot.modTeleport(60, 60);
    const idle = await bot.walk({ moveX: 1, moveY: 0 }, 600);
    assert.ok(idle < 0.2, `no key held: stood still (moved ${idle.toFixed(2)})`);
    // Junk vectors are ignored and the keys still work.
    await bot.modTeleport(60, 60);
    const junk = await bot.walk({ down: true, moveX: "x", moveY: 1e9 }, 600);
    assert.ok(junk > 1, "junk move vector ignored, keys still walk");
    bot.close();
  });
});

test("players cannot walk through solid walls", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    // Find a wall tile near town with open ground right next to it.
    let spot = null;
    for (let y = -40; y <= 40 && !spot; y += 1) {
      for (let x = -40; x <= 40 && !spot; x += 1) {
        if (world.generateTile(x, y) === world.TILE.WALL && !world.isBlockedCircle(x - 2.5, y + 0.5) && world.generateTile(x - 1, y) !== world.TILE.WALL) {
          spot = { x, y };
        }
      }
    }
    assert.ok(spot, "found a wall next to open ground");
    await mod.modTeleport(spot.x - 2.5, spot.y + 0.5);
    await mod.walk({ right: true }, 1500);
    assert.ok(mod.self.x < spot.x + 0.2, `stopped at the wall (x=${mod.self.x.toFixed(2)}, wall at ${spot.x})`);
    mod.close();
  });
});

test("character position and level persist across logout/login", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await bot.walk({ right: true }, 800);
    const saved = { ...bot.pos };
    const { username, password } = bot;
    bot.close();
    await delay(400);
    const again = await new GameBot(server.url).login(username, password);
    assert.ok(Math.hypot(again.self.x - saved.x, again.self.y - saved.y) < 1.5, `resumed near ${saved.x},${saved.y} (got ${again.self.x},${again.self.y})`);
    assert.equal(again.self.level, 1);
    again.close();
  });
});

test("wrong password and duplicate accounts are rejected", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    bot.close();
    const intruder = new GameBot(server.url);
    await intruder.connect();
    intruder.send({ type: "auth", action: "login", username: bot.username, password: "wrong-password-1" });
    const wrong = await intruder.waitForMessage((m) => m.type === "auth");
    assert.deepEqual([wrong.ok, wrong.message], [false, "auth_failed"]);
    // Attempts closer than 500 ms apart are throttled ("auth_busy"), not checked.
    intruder.send({ type: "auth", action: "create", username: bot.username, password: "another-password" });
    const busy = await intruder.waitForMessage((m) => m.type === "auth", { from: intruder.messages.length });
    assert.equal(busy.message, "auth_busy");
    await delay(600);
    intruder.send({ type: "auth", action: "create", username: bot.username, password: "another-password" });
    await intruder.waitForMessage((m) => m.type === "auth" && m.message === "auth_exists");
    // Eight wrong passwords on one connection and it is dropped.
    for (let i = 0; i < 8 && !intruder.closed; i += 1) {
      await delay(550);
      intruder.send({ type: "auth", action: "login", username: bot.username, password: `guess-${i}` });
    }
    await intruder.waitUntil(() => intruder.closed, { label: "dropped after repeated wrong passwords", timeout: 3000 });
  });
});

test("nearby players see each other move and hear local chat", async () => {
  await withServer(async (server) => {
    const a = await new GameBot(server.url).createCharacter();
    const b = await new GameBot(server.url).createCharacter();
    await delay(500);
    assert.ok(a.players.has(b.selfId), "A sees B");
    assert.ok(b.players.has(a.selfId), "B sees A");
    const startX = b.players.get(a.selfId).x;
    await a.walk({ right: true }, 700);
    await delay(300);
    assert.ok(b.players.get(a.selfId).x > startX + 1, "B saw A walk");
    a.send({ type: "chat", text: "hello neighbour" });
    await b.waitForMessage((m) => m.type === "chat" && m.text === "hello neighbour", { label: "chat" });
    a.close();
    b.close();
  });
});

test("logging in again takes over the session instead of duplicating the character", async () => {
  await withServer(async (server) => {
    const first = await new GameBot(server.url).createCharacter();
    await first.walk({ right: true }, 600);
    const second = await new GameBot(server.url).login(first.username, first.password);
    await first.waitUntil(() => first.closed, { label: "old session closed", timeout: 5000 });
    assert.equal(first.closeCode, 4001, "old window is told it was replaced (no auto-reconnect loop)");
    assert.ok(first.serverMessages.some((m) => m.message === "logged_in_elsewhere"));
    await delay(500);
    assert.equal((await server.health()).players, 1, "only one player online");
    const copies = [...second.players.values()].filter((p) => p.name === second.characterName);
    assert.equal(copies.length, 1, "only one copy of the character is visible");
    assert.ok(Math.abs(second.self.x - first.self.x) < 1.5, "new session resumes where the old one was");
    second.close();
  });
});

test("disconnecting removes the player from everyone's view", async () => {
  await withServer(async (server) => {
    const a = await new GameBot(server.url).createCharacter();
    const b = await new GameBot(server.url).createCharacter();
    await b.waitUntil(() => b.players.has(a.selfId), { label: "B sees A" });
    a.close();
    await b.waitUntil(() => {
      const last = b.messages.findLast((m) => m.type === "snapshot");
      return last && !last.players.some((p) => p.id === a.selfId);
    }, { label: "A gone from B's snapshots", timeout: 5000 });
    const health = await server.health();
    assert.equal(health.players, 1);
    b.close();
  });
});
