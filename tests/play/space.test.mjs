// The space level: station terminals, the player's ship, flight, planets and getting home.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { withServer, GameBot } from "../lib/gameBot.mjs";

const require = createRequire(import.meta.url);
const world = require("../../server/src/world.js");

/** Fresh player walks through the stargate, to their ship's terminal, summons and boards it. */
async function boardStarterShip(bot) {
  const t0 = bot.teleports.length;
  await bot.walkTo(20, 0.2, { tolerance: 0.3, timeout: 15000, until: () => bot.teleports.length > t0 });
  await bot.waitUntil(() => bot.teleports.length > t0, { label: "stargate" });
  assert.ok(bot.self.ship, "new players own a starter ship");
  const port = world.sciFiDockPortById(bot.self.ship.dockPortId);
  assert.ok(port, `starter ship is docked at a real port (${bot.self.ship.dockPortId})`);
  const left = await bot.pathTo(port.terminalX, port.terminalY, { tolerance: 1.2 });
  assert.ok(left <= 1.5, `walked to the ship terminal (${left.toFixed(1)} tiles short)`);
  const m0 = bot.serverMessages.length;
  bot.send({ type: "shipTerminalAction", action: "summon", shipId: bot.self.ship.id });
  await bot.waitUntil(() => bot.serverMessages.slice(m0).some((m) => m.message === "ship_called"), { label: "ship_called" });
  bot.send({ type: "shipTerminalAction", action: "board", shipId: bot.self.ship.id });
  await bot.waitUntil(() => bot.serverMessages.slice(m0).some((m) => m.message === "ship_boarded"), { label: "ship_boarded" });
  await bot.waitUntil(() => bot.self.ship?.boarded === true, { label: "boarded flag in snapshot" });
}

test("a new player can reach their ship from the station and board it", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "scifi");
    bot.close();
  });
});

test("the ship flies under player control", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    if (bot.self.ship.deckMode) {
      // Larger hulls: take the helm first.
      bot.send({ type: "interact", target: "helm" });
      await delay(300);
    }
    const start = { x: bot.self.x, y: bot.self.y };
    // Space flight: WASD aims the ship, "engage" is the thrust.
    bot.setKeys({ up: true, engage: true });
    for (let i = 0; i < 20; i += 1) {
      await delay(100);
      bot.send({ type: "input", keys: bot.keys });
      bot.sendView(40, 30);
    }
    bot.setKeys({ right: true, engage: true });
    for (let i = 0; i < 10; i += 1) {
      await delay(100);
      bot.send({ type: "input", keys: bot.keys });
    }
    bot.stop();
    await delay(300);
    const moved = Math.hypot(bot.self.x - start.x, bot.self.y - start.y);
    assert.ok(moved > 2, `ship moved under thrust (${moved.toFixed(1)} tiles)`);
    assert.ok(Number.isFinite(bot.self.x) && Number.isFinite(bot.self.y), "ship position stays finite");
    bot.close();
  });
});

test("pilots fly with the movement keys alone: W at the dock takes off without Space", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    assert.equal(bot.self.ship.stationRole, "pilot", "boarding the starter ship seats you at the controls");
    const start = { x: bot.self.ship.worldX, y: bot.self.ship.worldY };
    bot.setKeys({ up: true });
    for (let i = 0; i < 15; i += 1) {
      await delay(100);
      bot.send({ type: "input", keys: bot.keys });
    }
    bot.stop();
    await delay(300);
    const moved = Math.hypot(bot.self.ship.worldX - start.x, bot.self.ship.worldY - start.y);
    assert.ok(moved > 3, `W alone flies the ship (${moved.toFixed(1)} tiles)`);
    bot.close();
  });
});

test("every planet can be visited and left again", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    for (const planet of world.SCI_FI_PLANETS) {
      const t0 = bot.teleports.length;
      bot.send({ type: "travelToPlanet", planetId: planet.id });
      await bot.waitUntil(() => bot.teleports.length > t0, { label: `land on ${planet.id}`, timeout: 10000 });
      await delay(200);
      assert.equal(world.worldIdAt(bot.self.x, bot.self.y), `planet:${planet.id}`, `${planet.id}: on the planet surface`);
      assert.equal(world.isBlockedCircle(bot.self.x, bot.self.y), false, `${planet.id}: landing spot is open`);
      let walked = 0;
      for (const dir of [{ down: true }, { right: true }, { left: true }]) {
        walked = Math.max(walked, await bot.walk(dir, 500));
        if (walked > 0.8) break;
      }
      assert.ok(walked > 0.8, `${planet.id}: can walk on the surface`);
      const t1 = bot.teleports.length;
      bot.send({ type: "returnToShip" });
      await bot.waitUntil(() => bot.teleports.length > t1, { label: `${planet.id}: back to ship`, timeout: 10000 });
      await bot.waitUntil(() => bot.self.ship?.boarded === true, { label: `${planet.id}: re-boarded`, timeout: 4000 });
      assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "scifi", `${planet.id}: back in orbit`);
    }
    bot.close();
  });
});

test("walking into a planet's return gate puts the player back on their ship", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    const planet = world.SCI_FI_PLANETS[0];
    const t0 = bot.teleports.length;
    bot.send({ type: "travelToPlanet", planetId: planet.id });
    await bot.waitUntil(() => bot.teleports.length > t0, { label: "land" });
    await delay(1200); // portal cooldown
    const gate = { x: Math.round(planet.surfaceX), y: Math.round(planet.surfaceY - 3) };
    const t1 = bot.teleports.length;
    await bot.walkTo(gate.x, gate.y, { tolerance: 0.25, timeout: 10000, until: () => bot.teleports.length > t1 });
    await bot.waitUntil(() => bot.teleports.length > t1, { label: "return gate", timeout: 4000 });
    await bot.waitUntil(() => bot.self.ship?.boarded === true, { label: "re-boarded" });
    assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "scifi");
    bot.close();
  });
});

test("players can always get home from space and from a planet", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    const t0 = bot.teleports.length;
    bot.send({ type: "travelToPlanet", planetId: world.SCI_FI_PLANETS[2].id });
    await bot.waitUntil(() => bot.teleports.length > t0, { label: "land" });
    bot.send({ type: "home" });
    await bot.waitUntil(() => world.worldIdAt(bot.self.x, bot.self.y) === "fantasy", { label: "home from a planet", timeout: 8000 });
    assert.equal(world.isBlockedCircle(bot.self.x, bot.self.y), false);
    assert.ok((await bot.canMove(600, 1)) > 1, "can walk after recalling home");
    bot.close();
  });
});

test("the station is a safe zone and its NPCs are present", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    const t0 = bot.teleports.length;
    await bot.walkTo(20, 0.2, { tolerance: 0.3, timeout: 15000, until: () => bot.teleports.length > t0 });
    await bot.waitUntil(() => bot.teleports.length > t0, { label: "stargate" });
    await delay(800);
    assert.equal(world.isInsideSciFiSafeZone(bot.self.x, bot.self.y), true, "station plaza is a safe zone");
    const snapshot = bot.messages.findLast((m) => m.type === "snapshot");
    assert.ok((snapshot.npcs?.length || 0) >= 5, `station NPCs are streamed to the player (${snapshot.npcs?.length})`);
    const hostile = (snapshot.mobs || []).filter((m) => Math.hypot(m.x - bot.self.x, m.y - bot.self.y) < 10);
    assert.equal(hostile.length, 0, "no hostile mobs on the station plaza");
    bot.close();
  });
});

async function flyTo(bot, x, y, { radius = 2.5, timeout = 30000 } = {}) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const dx = x - bot.self.x;
    const dy = y - bot.self.y;
    if (Math.hypot(dx, dy) < radius) break;
    bot.setKeys({ engage: true, right: dx > 1, left: dx < -1, down: dy > 1, up: dy < -1 });
    bot.send({ type: "input", keys: bot.keys });
    bot.sendView(40, 30);
    await delay(100);
  }
  bot.stop();
  return Math.hypot(x - bot.self.x, y - bot.self.y);
}

test("the asteroid lane starts from the cockpit and pays out after the three beacons", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    // Hover beside the beacon (a ship is several tiles across), not exactly on it: E used to
    // dock at the nearest hangar unless the cockpit was within ~3 tiles of the beacon.
    assert.ok((await flyTo(bot, 2000, -44, { radius: 1 })) < 1.5, "flew beside the lane beacon");
    let m0 = bot.messages.length;
    bot.send({ type: "interact" });
    await bot.waitForMessage((m) => m.type === "minigameState" && m.gameId === "asteroid" || m.type === "serverMessage", { label: "lane starts", from: m0 });
    assert.equal(bot.self.ship?.boarded, true, "pressing E at the beacon does not dock the ship");
    assert.ok(bot.messages.slice(m0).some((m) => m.type === "minigameState"), `asteroid lane started (${JSON.stringify(bot.messages.slice(m0).filter((m) => m.type !== "snapshot").map((m) => m.message || m.type))}) at ${bot.self.x.toFixed(1)},${bot.self.y.toFixed(1)}`);
    const gold0 = bot.self.gold;
    m0 = bot.messages.length;
    for (const [x, y] of [[2008, -28], [2036, -52], [2068, -24]]) {
      assert.ok((await flyTo(bot, x, y, { radius: 2.5 })) < 3.5, `reached beacon ${x},${y}`);
      await delay(300);
    }
    await bot.waitForMessage((m) => m.type === "minigameEnd" && m.reason === "complete", { label: "lane complete", from: m0 });
    await bot.waitUntil(() => bot.self.gold > gold0, { label: "paid" });
    assert.deepEqual(server.errors(), []);
    bot.close();
  });
});

test("a pilot fires forward missiles in open space, limited by the cooldown", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await boardStarterShip(bot);
    await flyTo(bot, bot.self.x, bot.self.y + 80, { radius: 6, timeout: 20000 });
    assert.ok(world.canAttackAt(bot.self.x, bot.self.y), "out of the station's safe zone");
    const m0 = bot.messages.length;
    for (let i = 0; i < 4; i += 1) {
      bot.send({ type: "shipFire", weaponMode: "missile", forward: true });
      await delay(300);
    }
    await delay(400);
    const shots = bot.messages.slice(m0).filter((m) => m.type === "combat" && m.attackerId === bot.selfId);
    assert.ok(shots.length >= 1, "the missile launches");
    assert.ok(shots.length < 4, `cooldown limits spam (${shots.length} of 4)`);
    bot.close();
  });
});
