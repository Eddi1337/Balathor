// Every portal works when walked into, lands somewhere open, and the player can walk away.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { withServer, GameBot } from "../lib/gameBot.mjs";

const require = createRequire(import.meta.url);
const world = require("../../server/src/world.js");

/** First open approach tile next to a portal (south, then the other sides). */
function approachFor(portal) {
  for (const [dx, dy] of [[0, 2], [0, -2], [2, 0], [-2, 0], [0, 1.6], [1.6, 0], [-1.6, 0], [0, -1.6]]) {
    const x = portal.x + dx;
    const y = portal.y + dy;
    if (!world.isBlockedCircle(x, y) && !world.getPortalAt(x, y)) return { x, y };
  }
  return null;
}

async function walkIntoPortal(bot, portal) {
  const start = approachFor(portal);
  assert.ok(start, `${portal.id} has an open approach tile`);
  await bot.modTeleport(start.x, start.y);
  await delay(1100); // portal cooldown from the previous hop
  const before = bot.teleports.length;
  await bot.walkTo(portal.x, portal.y, { tolerance: 0.25, timeout: 6000, until: () => bot.teleports.length > before });
  await bot.waitUntil(() => bot.teleports.length > before, { label: `teleport via ${portal.id}`, timeout: 4000 });
  return bot.teleports.at(-1);
}

function canWalkAway(bot) {
  return (async () => {
    for (const dir of [{ down: true }, { right: true }, { left: true }, { up: true }]) {
      const before = bot.teleports.length;
      const moved = await bot.walk(dir, 500);
      if (bot.teleports.length > before) return true; // walked into another portal: still moving
      if (moved > 0.8) return true;
    }
    return false;
  })();
}

test("every fixed portal teleports the player to an open spot in the right world", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    for (const portal of world.PORTALS) {
      const hop = await walkIntoPortal(bot, portal);
      assert.equal(hop.portalId, portal.id, `walked into ${portal.id}`);
      await delay(250);
      const expectedWorld = world.worldIdAt(portal.targetX, portal.targetY);
      const actualWorld = world.worldIdAt(bot.self.x, bot.self.y);
      assert.equal(actualWorld, expectedWorld, `${portal.id} lands in ${expectedWorld}`);
      assert.equal(world.isBlockedCircle(bot.self.x, bot.self.y), false, `${portal.id} arrival (${bot.self.x},${bot.self.y}) is not inside a wall`);
      assert.equal(world.getPortalAt(bot.self.x, bot.self.y), null, `${portal.id} arrival is not on top of another portal`);
      assert.ok(await canWalkAway(bot), `can walk away from ${portal.id} arrival`);
    }
    bot.close();
  });
});

test("stargate round trip: fantasy -> orbital station -> fantasy", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    // Walk from spawn to the stargate without any mod help.
    const t0 = bot.teleports.length;
    await bot.walkTo(20, 0.2, { tolerance: 0.3, timeout: 15000, until: () => bot.teleports.length > t0 });
    await bot.waitUntil(() => bot.teleports.length > t0, { label: "stargate" });
    assert.equal(bot.teleports.at(-1).theme, "sci-fi");
    assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "scifi");
    // Explore the station a little.
    assert.ok((await bot.walk({ down: true }, 800)) > 1, "can walk on the station");
    const chunks = await bot.requestChunksAround(1);
    assert.ok(chunks.every((c) => c.worldId === "scifi"), "station chunks are sci-fi chunks");
    // Back through the return gate.
    await delay(1100);
    const t1 = bot.teleports.length;
    await bot.walkTo(1920, 0.2, { tolerance: 0.3, timeout: 8000, until: () => bot.teleports.length > t1 });
    await bot.waitUntil(() => bot.teleports.length > t1, { label: "return gate" });
    assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "fantasy");
    bot.close();
  });
});

test("seafarer cave round trip: fantasy -> Boundless Ocean -> fantasy", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    const t0 = bot.teleports.length;
    await bot.walkTo(-20, 0.2, { tolerance: 0.3, timeout: 15000, until: () => bot.teleports.length > t0 });
    await bot.waitUntil(() => bot.teleports.length > t0, { label: "seafarer cave" });
    await delay(300);
    assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "oceanus");
    assert.equal(world.isSwimmingAt(bot.self.x, bot.self.y), false, "arrive on land, not in the water");
    assert.ok((await bot.walk({ right: true }, 700)) > 1, "can walk on the starter island");
    assert.ok(bot.self.ship, "player has a boat in the ocean");
    bot.send({ type: "home" });
    await bot.waitUntil(() => world.worldIdAt(bot.self.x, bot.self.y) === "fantasy", { label: "home from the ocean", timeout: 8000 });
    bot.close();
  });
});

test("chunks for each world report the right world id and full tile grids", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    const spots = {
      fantasy: [0, 6],
      scifi: [1920, 6],
      oceanus: [world.OCEANUS_SAFE_LANDING.x, world.OCEANUS_SAFE_LANDING.y]
    };
    for (const [id, [x, y]] of Object.entries(spots)) {
      await bot.modTeleport(x, y);
      const chunks = await bot.requestChunksAround(1);
      for (const chunk of chunks) {
        assert.equal(chunk.tiles.length, 256, `${id} chunk ${chunk.cx},${chunk.cy} has 256 tiles`);
        assert.ok(chunk.tiles.every((t) => Number.isInteger(t) && t >= 0 && t <= 64), `${id} chunk tiles are valid ids`);
      }
      assert.ok(chunks.some((c) => c.worldId === id), `${id} chunks are tagged ${id}`);
    }
    bot.close();
  });
});

test("home recall works from every world", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    for (const [x, y] of [[1925, 6], [world.OCEANUS_SAFE_LANDING.x, world.OCEANUS_SAFE_LANDING.y], [300, 300]]) {
      await bot.modTeleport(x, y);
      await delay(150);
      const before = bot.teleports.length;
      bot.send({ type: "home" });
      await bot.waitUntil(() => bot.teleports.length > before, { label: `home from ${x},${y}`, timeout: 6000 });
      assert.equal(world.worldIdAt(bot.self.x, bot.self.y), "fantasy");
      assert.equal(world.isBlockedCircle(bot.self.x, bot.self.y), false);
      await delay(2100); // home cooldown
    }
    bot.close();
  });
});
