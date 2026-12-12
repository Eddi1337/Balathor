// Game systems: inventory, equipment, ground loot, quests, mounts, waypoints, teleport menu.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { withServer, GameBot } from "../lib/gameBot.mjs";

const require = createRequire(import.meta.url);
const world = require("../../server/src/world.js");

const lastServerMessage = (bot, from) => bot.serverMessages.slice(from).map((m) => m.message);

test("equip, unequip, drop and pick up items", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter({ classId: "ranger" });
    const bodyName = bot.self.equipment.body?.name;
    assert.ok(bodyName, "starts wearing body armour");
    let s0 = bot.serverMessages.length;
    bot.send({ type: "unequipItem", equipmentSlot: "body" });
    await bot.waitUntil(() => !bot.self.equipment.body, { label: "unequipped" });
    assert.ok(lastServerMessage(bot, s0).includes("item_unequipped"));
    const slot = bot.self.inventory.findIndex((it) => it?.name === bodyName);
    assert.ok(slot >= 0, "unequipped armour is in the bag");
    bot.send({ type: "equipItem", slot });
    await bot.waitUntil(() => bot.self.equipment.body?.name === bodyName, { label: "re-equipped" });
    // Drop from the bag and pick it back up.
    bot.send({ type: "unequipItem", equipmentSlot: "body" });
    await bot.waitUntil(() => !bot.self.equipment.body, { label: "unequipped again" });
    const bagSlot = bot.self.inventory.findIndex((it) => it?.name === bodyName);
    s0 = bot.serverMessages.length;
    bot.send({ type: "dropItem", slot: bagSlot });
    await bot.waitUntil(() => lastServerMessage(bot, s0).includes("item_dropped"), { label: "dropped" });
    let ground;
    await bot.waitUntil(() => (ground = bot.messages.findLast((m) => m.type === "snapshot")?.groundItems?.find((g) => g.item?.name === bodyName)), { label: "item on the ground" });
    s0 = bot.serverMessages.length;
    bot.send({ type: "pickupGroundItem", groundItemId: ground.id });
    await bot.waitUntil(() => lastServerMessage(bot, s0).includes("item_picked_up"), { label: "picked up" });
    await bot.waitUntil(() => bot.self.inventory.some((it) => it?.name === bodyName), { label: "back in the bag" });
    bot.close();
  });
});

test("a dropped item cannot be picked up twice (no duplication)", async () => {
  await withServer(async (server) => {
    const a = await new GameBot(server.url).createCharacter({ classId: "ranger" });
    const b = await new GameBot(server.url).createCharacter({ classId: "ranger" });
    a.send({ type: "unequipItem", equipmentSlot: "body" });
    await a.waitUntil(() => !a.self.equipment.body, { label: "unequipped" });
    const slot = a.self.inventory.findIndex(Boolean);
    a.send({ type: "dropItem", slot });
    let ground;
    await a.waitUntil(() => (ground = a.messages.findLast((m) => m.type === "snapshot")?.groundItems?.[0]), { label: "on the ground" });
    const before = a.self.inventory.filter(Boolean).length + b.self.inventory.filter(Boolean).length;
    a.send({ type: "pickupGroundItem", groundItemId: ground.id });
    b.send({ type: "pickupGroundItem", groundItemId: ground.id });
    a.send({ type: "pickupGroundItem", groundItemId: ground.id });
    await delay(600);
    const after = a.self.inventory.filter(Boolean).length + b.self.inventory.filter(Boolean).length;
    assert.equal(after, before + 1, "exactly one copy was picked up");
    a.close();
    b.close();
  });
});

test("Guide Rin offers the intro quest and it can be accepted", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    await bot.pathTo(2, 4.5, { tolerance: 1.5 });
    bot.send({ type: "questNpc", npcId: "npc_town_guide_rin" });
    await bot.waitForMessage((m) => m.type === "questOffer", { label: "quest offer" });
    const s0 = bot.serverMessages.length;
    bot.send({ type: "questAccept", questId: "q_town_intro_tour" });
    await bot.waitUntil(() => lastServerMessage(bot, s0).includes("quest_started"), { label: "quest started" });
    await bot.waitUntil(() => bot.self.quests?.some((q) => q.id === "q_town_intro_tour"), { label: "quest in log" });
    bot.close();
  });
});

test("buying a horse from Holt and riding it is faster than walking", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    await mod.modTeleport(36, 14);
    // Holt patrols around his stall: walk up to wherever he is, then interact.
    let shop = null;
    for (let attempt = 0; attempt < 6 && !shop; attempt += 1) {
      const holt = mod.messages.findLast((m) => m.type === "snapshot")?.npcs?.find((n) => n.id === "npc_stable_keeper");
      if (holt) await mod.walkTo(holt.x, holt.y + 1, { tolerance: 0.8, timeout: 3000 });
      const m0 = mod.messages.length;
      mod.send({ type: "interact" });
      await delay(500);
      shop = mod.messages.slice(m0).find((m) => m.type === "shop" && m.shopType === "mount");
    }
    assert.ok(shop, "Holt's stable shop opens");
    const horse = shop.stock.find((item) => item.type === "mount");
    assert.ok(horse, "stable sells a mount");
    const gold0 = mod.self.gold;
    mod.send({ type: "shopBuy", templateId: horse.templateId });
    await mod.waitUntil(() => mod.self.hasMount === true, { label: "owns a horse" });
    assert.ok(mod.self.gold < gold0 || mod.self.isMod, "paid for the horse");
    await mod.modTeleport(60, 60);
    const walk = ((await mod.walk({ right: true }, 700)) + (await mod.walk({ left: true }, 700))) / 2;
    mod.send({ type: "toggleMount" });
    await mod.waitUntil(() => mod.self.mounted === true, { label: "mounted" });
    const ride = ((await mod.walk({ right: true }, 700)) + (await mod.walk({ left: true }, 700))) / 2;
    assert.ok(ride > walk * 1.4, `riding (${ride.toFixed(2)}) is clearly faster than walking (${walk.toFixed(2)})`);
    mod.send({ type: "attack", facing: 0 });
    await mod.waitUntil(() => mod.self.mounted === false, { label: "attacking dismounts" });
    mod.close();
  });
});

test("every waypoint can be fast-travelled to and lands on open ground", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    const nodes = mod.messages.find((m) => Array.isArray(m.waypointNodes))?.waypointNodes;
    assert.ok(nodes?.length >= 5, "waypoint list sent on join");
    // Discover all of them by visiting.
    for (const node of nodes) {
      await mod.modTeleport(node.x + 1, node.y + 1);
      await delay(250);
    }
    for (const node of nodes) {
      const sameWorld = nodes.find((n) => n.worldId === node.worldId && n.id !== node.id);
      if (!sameWorld) continue;
      await mod.modTeleport(sameWorld.x + 1, sameWorld.y + 1);
      await delay(150);
      const t0 = mod.teleports.length;
      const s0 = mod.serverMessages.length;
      mod.send({ type: "waypointTravel", targetId: node.id });
      await mod.waitUntil(() => mod.teleports.length > t0, { label: `travel to ${node.id} (${lastServerMessage(mod, s0)})`, timeout: 4000 });
      await delay(200);
      assert.equal(world.worldIdAt(mod.self.x, mod.self.y), node.worldId, `${node.id}: right world`);
      assert.equal(world.isBlockedCircle(mod.self.x, mod.self.y), false, `${node.id}: arrival (${mod.self.x.toFixed(1)},${mod.self.y.toFixed(1)}) is not inside a wall`);
      assert.ok(Math.hypot(mod.self.x - node.x, mod.self.y - node.y) < 4, `${node.id}: arrives next to the obelisk`);
    }
    mod.close();
  });
});

test("every teleport-menu destination arrives and stays there", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    const origins = [[1925, 8], [world.SCI_FI_PLANETS[2].surfaceX, world.SCI_FI_PLANETS[2].surfaceY + 4]];
    let checked = 0;
    for (const [ox, oy] of origins) {
      await mod.modTeleport(ox, oy);
      mod.send({ type: "teleportMenuOpen" });
      await mod.waitForMessage((m) => m.type === "teleportMenu", { label: "teleport menu" });
      const menu = mod.messages.findLast((m) => m.type === "teleportMenu");
      for (const dest of menu.destinations) {
        await mod.modTeleport(ox, oy);
        await delay(1100); // portal cooldown, so a bad landing would bounce
        const t0 = mod.teleports.length;
        mod.send({ type: "teleportMenuTravel", kind: dest.kind, id: dest.id });
        await mod.waitUntil(() => mod.teleports.length > t0, { label: `${dest.kind}:${dest.id}`, timeout: 5000 });
        const landed = { x: mod.self.x, y: mod.self.y, world: world.worldIdAt(mod.self.x, mod.self.y) };
        await delay(1500);
        const now = world.worldIdAt(mod.self.x, mod.self.y);
        assert.equal(now, landed.world, `${dest.kind}:${dest.id} did not bounce on to another world (${landed.world} -> ${now})`);
        assert.equal(world.getPortalAt(mod.self.x, mod.self.y), null, `${dest.kind}:${dest.id} does not land on a portal`);
        checked += 1;
      }
    }
    assert.ok(checked >= 3, `checked ${checked} destinations`);
    mod.close();
  });
});
