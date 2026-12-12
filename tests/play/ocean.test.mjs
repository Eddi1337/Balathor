// The Boundless Ocean (pirate realm): arrival, the starter town, the boat, sailing, getting home.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { withServer, GameBot } from "../lib/gameBot.mjs";

const require = createRequire(import.meta.url);
const world = require("../../server/src/world.js");
const oceanus = require("../../server/src/worlds/oceanusWorld.js");

async function enterOcean(bot) {
  const t0 = bot.teleports.length;
  await bot.walkTo(-20, 0.2, { tolerance: 0.3, timeout: 15000, until: () => bot.teleports.length > t0 });
  await bot.waitUntil(() => bot.teleports.length > t0, { label: "seafarer cave" });
  await bot.waitUntil(() => world.worldIdAt(bot.self.x, bot.self.y) === "oceanus", { label: "in the ocean" });
}

async function summonAndBoard(bot) {
  const port = oceanus.oceanusPortById("starter_isle_dock");
  assert.ok(port, "starter island has a dock");
  const left = await bot.pathTo(port.plankX, port.plankY - 1.6, { tolerance: 0.8 });
  assert.ok(left < 1.5, `reached the pier head (${left.toFixed(1)} short)`);
  bot.send({ type: "shipTerminalAction", action: "summon" });
  await bot.waitUntil(() => bot.self.ship?.moored && Math.hypot(bot.self.ship.worldX - port.x, bot.self.ship.worldY - port.y) < 14, { label: "boat at the pier", timeout: 8000 });
  await bot.walkTo(port.plankX, port.plankY + 1.2, { tolerance: 0.4, timeout: 15000, until: () => bot.self.ship?.boarded === true });
  await bot.waitUntil(() => bot.self.ship?.boarded === true, { label: "boarded via plank", timeout: 8000 });
  return port;
}


test("arriving in the ocean lands on the starter island beside Port town NPCs", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await enterOcean(bot);
    assert.equal(world.isSwimmingAt(bot.self.x, bot.self.y), false, "arrive on dry land");
    assert.equal(world.isBlockedCircle(bot.self.x, bot.self.y), false, "arrival is open ground");
    await delay(800);
    const snapshot = bot.messages.findLast((m) => m.type === "snapshot");
    assert.ok((snapshot.npcs?.length || 0) >= 3, `town NPCs are streamed (${snapshot.npcs?.length})`);
    assert.ok(bot.self.ship, "player owns a boat");
    assert.equal(bot.self.ship.boarded, false, "boat is not boarded on arrival");
    bot.close();
  });
});

test("the boat can be summoned to the starter pier and boarded by its plank", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await enterOcean(bot);
    await summonAndBoard(bot);
    assert.equal(bot.self.ship.moored, true, "boarding keeps the boat moored");
    bot.close();
  });
});

test("recalling home from aboard a boat leaves the player on solid ground in town", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await enterOcean(bot);
    await summonAndBoard(bot);
    bot.send({ type: "home" });
    await bot.waitUntil(() => world.worldIdAt(bot.self.x, bot.self.y) === "fantasy", { label: "home", timeout: 8000 });
    await delay(400);
    assert.notEqual(bot.self.ship?.boarded, true, "no longer aboard after recalling home");
    assert.equal(world.isBlockedCircle(bot.self.x, bot.self.y), false);
    assert.ok((await bot.walk({ right: true }, 600)) > 1, "can walk normally in town afterwards");
    bot.close();
  });
});

test("the boat still works on a second trip to the ocean", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await enterOcean(bot);
    await summonAndBoard(bot);
    bot.send({ type: "home" });
    await bot.waitUntil(() => world.worldIdAt(bot.self.x, bot.self.y) === "fantasy", { label: "home", timeout: 8000 });
    await delay(2200);
    await bot.pathTo(-20, 3, { tolerance: 0.6 });
    await enterOcean(bot);
    assert.equal(bot.self.ship?.boarded, false, "arrive ashore again, not stuck aboard");
    await summonAndBoard(bot);
    bot.close();
  });
});

test("logging out at sea and back in does not strand the player", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await enterOcean(bot);
    await summonAndBoard(bot);
    const { username, password } = bot;
    bot.close();
    await delay(500);
    const again = await new GameBot(server.url).login(username, password);
    await delay(500);
    const swimming = world.isSwimmingAt(again.self.x, again.self.y);
    const aboard = again.self.ship?.boarded === true;
    assert.ok(aboard || !swimming, `after relog the player is aboard or on land (aboard=${aboard}, swimming=${swimming})`);
    let moved = 0;
    for (const dir of [{ up: true }, { down: true }, { left: true }, { right: true }]) {
      moved = Math.max(moved, await again.walk(dir, 500));
      if (moved > 0.5) break;
    }
    assert.ok(moved > 0.5, "player can move after relogging at sea");
    again.close();
  });
});

test("reaching the ocean without the cave (teleport) still gives a boat at the pier", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    const port = oceanus.oceanusPortById("starter_isle_dock");
    await mod.modTeleport(port.plankX, port.plankY - 1.6);
    assert.equal(world.worldIdAt(mod.self.x, mod.self.y), "oceanus");
    const m0 = mod.messages.length;
    mod.send({ type: "shipTerminalAction", action: "open", x: port.x, y: port.y });
    mod.send({ type: "interact" });
    const terminal = await mod.waitForMessage((m) => m.type === "shipTerminal", { label: "pier terminal", from: m0 });
    assert.ok(terminal.ships.length >= 1, `the pier lists a boat (${JSON.stringify(terminal.ships.map((s) => s.hullClass))})`);
    mod.send({ type: "shipTerminalAction", action: "summon" });
    await mod.waitUntil(() => mod.self.ship?.moored && Math.hypot(mod.self.ship.worldX - port.x, mod.self.ship.worldY - port.y) < 14, { label: "boat at the pier", timeout: 8000 });
    await mod.walkTo(port.plankX, port.plankY + 1.2, { tolerance: 0.4, timeout: 15000, until: () => mod.self.ship?.boarded === true });
    await mod.waitUntil(() => mod.self.ship?.boarded === true, { label: "boarded", timeout: 8000 });
    // Boarding puts you on deck: walk to the middle and take the helm (on the centre line).
    const ship = mod.self.ship;
    await mod.walkTo(ship.worldX, ship.worldY, { tolerance: 1.2, timeout: 10000 }).catch(() => {});
    const role = () => mod.self.ship?.stationRole;
    for (let dx = -8; dx <= 8 && role() !== "pilot"; dx += 0.5) {
      mod.send({ type: "interact", x: ship.worldX + dx, y: ship.worldY });
      await delay(150);
      if (role() && role() !== "pilot") {
        mod.send({ type: "interact" }); // wrong seat: stand up again
        await delay(120);
      }
    }
    assert.equal(role(), "pilot", "took the helm");
    const start = { x: mod.self.ship.worldX, y: mod.self.ship.worldY };
    // W throttles up: casts off from the pier and sails; A/D steer.
    await mod.walk({ up: true }, 3000);
    await mod.walk({ up: true, right: true }, 1500);
    assert.equal(mod.self.ship.moored, false, "cast off");
    const moved = Math.hypot(mod.self.ship.worldX - start.x, mod.self.ship.worldY - start.y);
    assert.ok(moved > 2, `the boat sails (${moved.toFixed(1)} tiles)`);
    assert.deepEqual(server.errors(), []);
    mod.close();
  });
});
