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

// ── Professions: tools → gather → craft, the way a player does it ──────────────
const SPAWN_SOURCE = (await import("node:fs")).readFileSync(new URL("../../server/src/index.js", import.meta.url), "utf8");
const RESOURCE_SPAWNS = [...SPAWN_SOURCE.matchAll(/\{\s*id:\s*"(rn_[^"]+)",\s*defId:\s*"([^"]+)",\s*x:\s*(-?[\d.]+),\s*y:\s*(-?[\d.]+)/g)]
  .map((m) => ({ id: m[1], defId: m[2], x: Number(m[3]), y: Number(m[4]) }));

async function buyToolsFromBram(bot) {
  await bot.modTeleport(-8, 52);
  let shop = null;
  for (let attempt = 0; attempt < 6 && !shop; attempt += 1) {
    const bram = bot.messages.findLast((m) => m.type === "snapshot")?.npcs?.find((n) => n.id === "npc_fisherman_bram");
    if (bram) await bot.walkTo(bram.x, bram.y + 1, { tolerance: 0.8, timeout: 3000 });
    const m0 = bot.messages.length;
    bot.send({ type: "interact" });
    await delay(500);
    shop = bot.messages.slice(m0).find((m) => m.type === "shop");
  }
  assert.ok(shop, "Bram's tool shop opens");
  for (const item of shop.stock.filter((s) => s.type === "tool")) {
    bot.send({ type: "shopBuy", templateId: item.templateId });
    await delay(120);
  }
  await bot.waitUntil(() => ["fishing_rod", "pickaxe", "hatchet", "sickle"].every((k) => bot.self.inventory.some((it) => it?.toolKind === k)), { label: "owns all four tools" });
}

async function gatherAt(bot, node) {
  await bot.modTeleport(node.x + 1.2, node.y);
  await delay(250);
  const m0 = bot.messages.length;
  bot.send({ type: "interact" });
  const start = await bot.waitForMessage((m) => m.type === "gatherStart" || m.type === "serverMessage", { label: `gather ${node.id}`, from: m0 });
  assert.equal(start.type, "gatherStart", `${node.id}: gathering starts (${start.message || ""})`);
  await bot.waitForMessage((m) => m.type === "gatherComplete", { label: `${node.id} complete`, timeout: start.durationMs + 4000, from: m0 });
}

const countItem = (bot, templateId) => bot.self.inventory.filter((it) => it?.templateId === templateId).reduce((n, it) => n + (it.qty || it.quantity || 1), 0);

test("resource nodes appear on the client wherever the player goes", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    for (const defId of [...new Set(RESOURCE_SPAWNS.map((s) => s.defId))]) {
      const node = RESOURCE_SPAWNS.find((s) => s.defId === defId);
      const m0 = bot.messages.length;
      await bot.modTeleport(node.x + 2, node.y);
      await bot.waitUntil(() => bot.messages.slice(m0).some((m) => m.type === "resourceNodes" && m.nodes.some((n) => n.id === node.id)), { label: `${node.id} (${defId}) sent to the client` });
    }
    bot.close();
  });
});

test("mine copper, smelt it at the forge; catch a fish, cook it at the campfire", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    await buyToolsFromBram(bot);
    const copper = RESOURCE_SPAWNS.filter((s) => s.defId === "copper_rock");
    assert.ok(copper.length >= 1, "copper rocks exist");
    for (let i = 0; countItem(bot, "mat_copper_ore") < 3 && i < 9; i += 1) {
      await gatherAt(bot, copper[i % copper.length]);
      await delay(300);
    }
    assert.ok(countItem(bot, "mat_copper_ore") >= 3, `mined 3 copper ore (have ${countItem(bot, "mat_copper_ore")})`);
    await bot.modTeleport(54, 43.5);
    let m0 = bot.messages.length;
    bot.send({ type: "craftRecipe", stationId: "cs_hub_forge", recipeId: "recipe_copper_bar" });
    const smelt = await bot.waitForMessage((m) => m.type === "craftStart" || m.type === "craftComplete" || m.type === "serverMessage", { label: "smelt", from: m0 });
    assert.notEqual(smelt.type, "serverMessage", `smelting starts (${smelt.message || ""})`);
    await bot.waitUntil(() => countItem(bot, "mat_copper_bar") >= 1, { label: "copper bar made", timeout: 15000 });

    // Fishing: the nearest water is out at the moat corners.
    const fishSpot = { x: -35.5, y: 126 };
    assert.ok(!world.isBlockedCircle(fishSpot.x, fishSpot.y), "fishing spot is open");
    for (let tries = 0; countItem(bot, "fish_minnow") < 1 && tries < 4; tries += 1) {
      await bot.modTeleport(fishSpot.x, fishSpot.y);
      m0 = bot.messages.length;
      bot.send({ type: "interact" });
      await bot.waitForMessage((m) => m.type === "fishingCast", { label: "cast", from: m0 });
      await bot.waitForMessage((m) => m.type === "fishingBite", { label: "bite", timeout: 30000, from: m0 });
      bot.send({ type: "fishingCatch" });
      await bot.waitForMessage((m) => m.type === "fishingCaught" || m.type === "fishingEscaped" || m.type === "fishingMissed", { label: "catch result", from: m0 });
      await delay(300);
    }
    const fishTemplates = bot.self.inventory.filter((it) => it?.templateId?.startsWith("fish_")).map((it) => it.templateId);
    assert.ok(fishTemplates.length >= 1, "caught a fish");
    if (countItem(bot, "fish_minnow") >= 1) {
      await bot.modTeleport(-5, 29.5);
      m0 = bot.messages.length;
      bot.send({ type: "craftRecipe", stationId: "cs_hub_campfire", recipeId: "recipe_cooked_fish" });
      await bot.waitUntil(() => countItem(bot, "food_cooked_fish") >= 1, { label: "cooked fish", timeout: 15000 });
    }
    assert.deepEqual(server.errors(), [], "no server handler errors");
    bot.close();
  });
});

test("an open NPC shop keeps working when the shopkeeper wanders a few steps", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    await bot.modTeleport(-8, 51);
    const m0 = bot.messages.length;
    bot.send({ type: "interact" });
    await bot.waitForMessage((m) => m.type === "shop", { label: "tool shop", from: m0 });
    // Step 4 tiles away (as if Bram patrolled off) and buy from the open window.
    await bot.modTeleport(-8, 55);
    const s0 = bot.serverMessages.length;
    bot.send({ type: "shopBuy", templateId: "tool_pickaxe" });
    await bot.waitUntil(() => bot.self.inventory.some((it) => it?.toolKind === "pickaxe"), { label: `bought (${bot.serverMessages.slice(s0).map((m) => m.message)})` });
    // Far away the shop is closed.
    await bot.modTeleport(-8, 75);
    const s1 = bot.serverMessages.length;
    bot.send({ type: "shopBuy", templateId: "tool_hatchet" });
    await bot.waitUntil(() => bot.serverMessages.slice(s1).some((m) => m.message === "shop_not_nearby"), { label: "refused when far" });
    bot.close();
  });
});

test("talents, ability bar, spell casting and talent reset work for every class", async () => {
  await withServer(async (server) => {
    const firstTalent = { mage: "fireball", knight: "shield_bash", ranger: "precise_shot" };
    for (const classId of Object.keys(firstTalent)) {
      const bot = await new GameBot(server.url).createCharacter({ classId });
      const talent = firstTalent[classId];
      assert.equal(bot.self.talentPoints, 1, `${classId}: starts with one talent point`);
      bot.send({ type: "spendTalent", talentId: talent });
      await bot.waitUntil(() => bot.self.talents?.[talent] && bot.self.talentPoints === 0, { label: `${classId}: learned ${talent}` });
      bot.send({ type: "setAbilitySlot", slot: 0, spellId: talent });
      await bot.waitUntil(() => bot.self.abilityBar?.[0] === talent, { label: `${classId}: ${talent} on the bar` });
      bot.send({ type: "swapAbilitySlots", fromSlot: 0, toSlot: 3 });
      await bot.waitUntil(() => bot.self.abilityBar?.[3] === talent && !bot.self.abilityBar?.[0], { label: `${classId}: dragged to slot 4` });
      bot.send({ type: "swapAbilitySlots", fromSlot: 3, toSlot: 0 });
      await bot.waitUntil(() => bot.self.abilityBar?.[0] === talent, { label: `${classId}: dragged back` });
      let m0 = bot.messages.length;
      bot.send({ type: "castSpell", spellId: talent });
      await bot.waitForMessage((m) => m.type === "spellCast", { label: `${classId}: cast ${talent}`, from: m0 });
      m0 = bot.messages.length;
      bot.send({ type: "castSpell", spellId: talent });
      const again = await bot.waitForMessage((m) => m.type === "spellCast" || m.type === "spellCooldown", { label: "recast", from: m0 });
      assert.equal(again.type, "spellCooldown", `${classId}: instant recast is on cooldown`);
      bot.send({ type: "resetTalents" });
      await bot.waitUntil(() => bot.self.talentPoints === 1 && !bot.self.talents?.[talent], { label: `${classId}: talents reset` });
      assert.equal(bot.self.abilityBar?.[0] ?? null, null, `${classId}: reset clears the spell from the bar`);
      bot.close();
    }
    assert.deepEqual(server.errors(), []);
  });
});

// ── Houses ─────────────────────────────────────────────────────────────────────
async function openNpcShop(bot, npcId, x, y) {
  await bot.modTeleport(x, y + 1);
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const npc = bot.messages.findLast((m) => m.type === "snapshot")?.npcs?.find((n) => n.id === npcId);
    if (npc) await bot.walkTo(npc.x, npc.y + 1, { tolerance: 0.8, timeout: 3000 });
    const m0 = bot.messages.length;
    bot.send({ type: "interact" });
    await delay(500);
    const shop = bot.messages.slice(m0).find((m) => m.type === "shop");
    if (shop) return shop;
  }
  throw new Error(`${npcId}: shop did not open`);
}

test("buy a home, furnish it, use the chest, and find it all again after relogging", async () => {
  await withServer(async (server) => {
    const home = world.BUILDINGS.find((b) => b.forSale && b.x === 66 && b.y === -62) || world.BUILDINGS.find((b) => b.forSale && b.type === "big_house");
    const key = `${home.x},${home.y}`;
    const doorX = home.x + home.w / 2;
    const poor = await new GameBot(server.url).createCharacter();
    let s0 = poor.serverMessages.length;
    poor.send({ type: "buyBuilding", buildingX: home.x, buildingY: home.y });
    await poor.waitUntil(() => poor.serverMessages.slice(s0).some((m) => m.message === "building_too_far"), { label: "told it is too far" });
    poor.close();

    let mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    // Furniture first, from Marta.
    const shop = await openNpcShop(mod, "npc_furnisher_marta", 20, 12);
    const piece = shop.stock.find((it) => (it.fw || 1) === 1 && (it.fh || 1) === 1) || shop.stock[0];
    mod.send({ type: "shopBuy", templateId: piece.templateId });
    await mod.waitUntil(() => mod.self.ownedFurniture?.length >= 1 || mod.messages.some((m) => m.type === "serverMessage" && /furniture/.test(m.message || "")), { label: "bought furniture" });

    await mod.modTeleport(doorX, home.y + home.h + 1.5);
    mod.send({ type: "buyBuilding", buildingX: home.x, buildingY: home.y });
    await mod.waitUntil(() => mod.self.homeBuildingKey === key, { label: "owns the home" });
    s0 = mod.serverMessages.length;
    mod.send({ type: "buyBuilding", buildingX: home.x, buildingY: home.y });
    await mod.waitUntil(() => mod.serverMessages.slice(s0).some((m) => m.message === "building_already_owned"), { label: "told it is owned" });
    // A second home would orphan the first one's chest and furniture: one per account.
    const other = world.BUILDINGS.find((b) => b.forSale && `${b.x},${b.y}` !== key);
    await mod.modTeleport(other.x + other.w / 2, other.y + other.h + 1.5);
    s0 = mod.serverMessages.length;
    mod.send({ type: "buyBuilding", buildingX: other.x, buildingY: other.y });
    await mod.waitUntil(() => mod.serverMessages.slice(s0).some((m) => m.message === "building_already_have_home"), { label: "one home per account" });
    assert.equal(mod.self.homeBuildingKey, key, "still lives in the first home");
    await mod.modTeleport(doorX, home.y + home.h + 1.5);

    // Walk in through the door: the server pushes the house's furniture with its area.
    let m0 = mod.messages.length;
    await mod.pathTo(home.x + home.w / 2, home.y + home.h / 2, { tolerance: 1.2 });
    const inside = await mod.waitForMessage((m) => m.type === "houseFurniture" && m.buildingKey === key, { label: "furniture on entering", from: m0 });
    assert.deepEqual(inside.area, { x: home.x, y: home.y, w: home.w, h: home.h });

    // Place a piece, then pick it back up and place it again.
    m0 = mod.messages.length;
    mod.send({ type: "placeFurniture", templateIdx: 0, lx: 2, ly: home.h - 3 });
    const placed = await mod.waitForMessage((m) => m.type === "houseFurniture" && m.furniture.length === 1 || (m.type === "serverMessage" && /^furniture_/.test(m.message)), { label: "placed", from: m0 });
    assert.equal(placed.type, "houseFurniture", `furniture placed (${placed.message || ""})`);
    m0 = mod.messages.length;
    mod.send({ type: "pickupFurniture", pieceId: placed.furniture[0].id });
    await mod.waitForMessage((m) => m.type === "houseFurniture" && m.furniture.length === 0, { label: "picked up", from: m0 });
    m0 = mod.messages.length;
    mod.send({ type: "placeFurniture", templateIdx: 0, lx: 2, ly: home.h - 3 });
    await mod.waitForMessage((m) => m.type === "houseFurniture" && m.furniture.length === 1, { label: "placed again", from: m0 });

    // Chest: stand by it, deposit a tool bought from Marta's neighbour... use an equipped item.
    mod.send({ type: "unequipItem", equipmentSlot: "body" });
    await mod.waitUntil(() => mod.self.inventory.some(Boolean), { label: "item in bag" });
    const itemName = mod.self.inventory.find(Boolean).name;
    await mod.pathTo(home.x + home.w - 1.5, home.y + 2.2, { tolerance: 0.7 });
    m0 = mod.messages.length;
    mod.send({ type: "houseChestAction", action: "open" });
    await mod.waitForMessage((m) => m.type === "houseChestState", { label: "chest opens", from: m0 });
    m0 = mod.messages.length;
    mod.send({ type: "houseChestAction", action: "deposit", invSlot: mod.self.inventory.findIndex(Boolean) });
    await mod.waitForMessage((m) => m.type === "houseChestState" && m.slots.some((it) => it?.name === itemName), { label: "deposited", from: m0 });

    // Relog: the furniture and the chest contents are still there.
    mod.close();
    await mod.waitUntil(() => mod.closed, { label: "closed" });
    mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    assert.equal(mod.self.homeBuildingKey, key, "still owns the home");
    const furniture = await mod.waitForMessage((m) => m.type === "houseFurniture" && m.buildingKey === key, { label: "furniture after relog", from: 0 });
    assert.equal(furniture.furniture.length, 1, "placed furniture survived the relog");
    m0 = mod.messages.length;
    mod.send({ type: "houseChestAction", action: "open" });
    const chest = await mod.waitForMessage((m) => m.type === "houseChestState", { label: "chest after relog", from: m0 });
    const slot = chest.slots.findIndex((it) => it?.name === itemName);
    assert.ok(slot >= 0, "chest contents survived the relog");
    mod.send({ type: "houseChestAction", action: "withdraw", chestSlot: slot });
    await mod.waitUntil(() => mod.self.inventory.some((it) => it?.name === itemName), { label: "withdrawn" });

    // The home tree (top-left corner inside) sends the owner to the hub, on open ground.
    const tree = { x: home.x + 1.5, y: home.y + 1.5 };
    await mod.waitUntil(() => mod.self.x > home.x && mod.self.x < home.x + home.w && mod.self.y > home.y && mod.self.y < home.y + home.h, { label: "inside the home" });
    await delay(2500); // portal cooldown (2.4 s)
    mod.send({ type: "houseHomeTree", x: tree.x, y: tree.y });
    await mod.waitUntil(() => Math.hypot(mod.self.x, mod.self.y) < 12, { label: "home tree to the hub" });
    assert.equal(world.isBlockedCircle(mod.self.x, mod.self.y), false, "lands on open ground");
    assert.ok((await mod.walk({ right: true }, 500)) > 0.3 || (await mod.walk({ left: true }, 500)) > 0.3, "can walk after the tree");
    assert.deepEqual(server.errors(), []);
    mod.close();
  });
});

// ── Group dungeons ────────────────────────────────────────────────────────────
const groupDungeonsModule = require("../../server/src/groupDungeons.js");

async function enterGroupDungeon(bot, entrance) {
  await bot.modTeleport(entrance.x, entrance.y + 2);
  let m0 = bot.messages.length;
  bot.send({ type: "interact" });
  const offer = await bot.waitForMessage((m) => m.type === "groupDungeonOffer", { label: "dungeon offer", from: m0 });
  assert.equal(offer.dungeonId, entrance.dungeonId);
  m0 = bot.messages.length;
  bot.send({ type: "groupDungeonConfirm", dungeonId: offer.dungeonId });
  await bot.waitForMessage((m) => m.type === "groupDungeonEntered", { label: "entered dungeon", from: m0 });
  await bot.waitUntil(() => groupDungeonsModule.pointInsideGroupDungeon(bot.self.x, bot.self.y), { label: "inside the instance" });
}

test("group dungeons sit in darkness: nothing but void past their walls, no overworld meadow", () => {
  const names = Object.fromEntries(Object.entries(world.TILE).map(([k, v]) => [v, k]));
  const bad = [];
  // Instances are laid out 200 tiles apart along y = 22000, three per dungeon.
  const instances = groupDungeonsModule.GROUP_DUNGEON_ENTRANCES.length * 3;
  for (let i = 0; i < instances; i += 1) {
    const cx = 22000 + i * 200;
    assert.ok(groupDungeonsModule.pointInsideGroupDungeon(cx, 22000), `instance ${i} is at x=${cx}`);
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      let x = cx, y = 22000;
      while (groupDungeonsModule.pointInsideGroupDungeon(x, y)) { x += dx; y += dy; }
      for (const extra of [6, 20, 50]) {
        const tile = names[world.generateTile(x + dx * extra, y + dy * extra)];
        if (tile !== "VOID") bad.push(`${x + dx * extra},${y + dy * extra} is ${tile}`);
      }
    }
  }
  assert.deepEqual(bad, [], "only void around the dungeon planes");
  assert.equal(names[world.generateTile(0, 3)], "STONE_ROAD", "the overworld is untouched");
});

test("group dungeon: enter solo, find monsters, and a relog brings you back to the entrance", async () => {
  await withServer(async (server) => {
    const entrance = groupDungeonsModule.GROUP_DUNGEON_ENTRANCES[0];
    let mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    await enterGroupDungeon(mod, entrance);
    mod.sendView();
    await mod.waitUntil(() => (mod.messages.findLast((m) => m.type === "snapshot")?.mobs || []).length > 0, { label: "monsters in the dungeon" });
    mod.close();
    await mod.waitUntil(() => mod.closed, { label: "closed" });
    // The instance ends with its last player: logging back in must not strand you in it.
    mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    assert.equal(groupDungeonsModule.pointInsideGroupDungeon(mod.self.x, mod.self.y), false, "not left inside a dead instance");
    assert.ok(Math.hypot(mod.self.x - entrance.x, mod.self.y - entrance.y) < 4, `back at the entrance (${mod.self.x},${mod.self.y})`);
    assert.ok((await mod.walk({ down: true }, 600)) > 0.5, "can walk away");
    mod.close();
  });
});

test("whispers and party chat are private; unknown slash commands are never said out loud", async () => {
  await withServer(async (server) => {
    // Alice and Bob stand right next to Eve, well within public chat range.
    const eve = await new GameBot(server.url).createCharacter();
    const alice = await new GameBot(server.url).login("testmod", "test-mod-password");
    const bob = await new GameBot(server.url).login("testmod2", "test-mod-password-2");
    await alice.modTeleport(eve.self.x + 1.5, eve.self.y);
    await bob.modTeleport(eve.self.x - 1.5, eve.self.y);
    await delay(300);
    const heard = (bot, from, re) => bot.messages.slice(from).filter((m) => m.type === "chat" && re.test(m.text || ""));
    let b0 = bob.messages.length, e0 = eve.messages.length, a0 = alice.messages.length;
    alice.send({ type: "chat", text: `/w ${bob.self.name.toUpperCase()} meet me at the docks` });
    await bob.waitUntil(() => heard(bob, b0, /meet me at the docks/).length > 0, { label: "bob gets the whisper" });
    const toBob = heard(bob, b0, /meet me at the docks/)[0];
    assert.equal(toBob.kind, "whisper");
    assert.equal(toBob.text, "meet me at the docks", "the command itself is not part of the message");
    await alice.waitUntil(() => heard(alice, a0, /meet me at the docks/).some((m) => m.outgoing), { label: "alice sees her own whisper" });
    await delay(1100); // chat cooldown
    alice.send({ type: "chat", text: "/shout everyone listen" });
    await alice.waitUntil(() => alice.serverMessages.some((m) => m.message === "chat_unknown_command"), { label: "unknown command answered" });
    await delay(1100);
    alice.send({ type: "chat", text: "/w nobodyhere hello" });
    await alice.waitUntil(() => alice.serverMessages.some((m) => m.message === "whisper_not_found" && m.playerName === "nobodyhere"), { label: "unknown player answered" });
    // Party chat reaches the party only.
    bob.send({ type: "partyJoin", targetPlayerId: alice.selfId });
    await bob.waitUntil(() => bob.messages.findLast((m) => m.type === "snapshot")?.party?.members?.length === 2, { label: "bob joins alice's party" });
    await delay(1100);
    b0 = bob.messages.length;
    alice.send({ type: "chat", text: "/p pull the boss on three" });
    await bob.waitUntil(() => heard(bob, b0, /pull the boss/).some((m) => m.kind === "party"), { label: "party member hears party chat" });
    await delay(400);
    assert.deepEqual(heard(eve, e0, /docks|everyone listen|nobodyhere|pull the boss|\/w|\/p /).map((m) => m.text), [], "the bystander heard none of it");
    for (const bot of [alice, bob, eve]) bot.close();
  }, { MOD_ACCOUNTS: "testmod:test-mod-password:testmod,testmod2:test-mod-password-2:testmod2" });
});

test("personal messages stay personal: others do not see your waypoint, dungeon or bench chat", async () => {
  await withServer(async (server) => {
    const watcher = await new GameBot(server.url).createCharacter();
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    const w0 = watcher.messages.length;
    const forest = { x: 28, y: -148 }; // Bracken Post Camp waypoint
    await mod.modTeleport(forest.x + 1, forest.y + 1);
    await mod.waitUntil(() => mod.messages.some((m) => m.type === "chat" && /Waypoint discovered: Bracken/.test(m.text)), { label: "mod discovers a waypoint" });
    await enterGroupDungeon(mod, groupDungeonsModule.GROUP_DUNGEON_ENTRANCES[0]);
    await delay(500);
    const leaked = watcher.messages.slice(w0).filter((m) => m.type === "chat" && m.kind === "system").map((m) => m.text);
    // (The watcher may discover the hub obelisk it spawned next to itself: only the mod's
    // discoveries count.)
    assert.deepEqual(leaked.filter((t) => /Waypoint discovered: Bracken|descends into/.test(t)), [], `watcher saw: ${JSON.stringify(leaked)}`);
    // A newcomer's chat history does not carry them either.
    const late = await new GameBot(server.url).createCharacter();
    const history = late.messages.filter((m) => m.type === "chat" || Array.isArray(m.chat)).flatMap((m) => m.chat || [m]).map((m) => m.text);
    assert.deepEqual(history.filter((t) => /Waypoint discovered: Bracken|descends into/.test(t || "")), []);
    for (const b of [watcher, mod, late]) b.close();
  });
});

// ── Minigames ─────────────────────────────────────────────────────────────────
const { MINIGAME_SITES } = require("../../server/src/minigameSites.js");
const SHIP_ONLY_GAMES = new Set(["asteroid"]);

function standingSpotNear(site) {
  const offsets = [[0, 0], [0, 1.5], [0, -1.5], [1.5, 0], [-1.5, 0], [0, 2.5], [2.5, 0], [-2.5, 0], [0, -2.5]];
  for (const [dx, dy] of offsets) {
    const x = site.x + dx;
    const y = site.y + dy;
    if (site.gameId === "swim" ? world.isSwimmingAt(x, y) : !world.isBlockedCircle(x, y)) return { x, y };
  }
  return null;
}

test("every minigame site sits in its world and can be reached", () => {
  const problems = [];
  const { SCI_FI_DOCK_PORTS } = require("../../server/src/sciFiStationLayout.js");
  const dockSpots = SCI_FI_DOCK_PORTS.flatMap((p) => [[p.x, p.y, p.id], [p.terminalX, p.terminalY, `${p.id} terminal`]]);
  for (const site of MINIGAME_SITES) {
    // Pressing E within 4.25 tiles of a dock boards your ship instead of using the site.
    for (const [x, y, id] of dockSpots) {
      if (!SHIP_ONLY_GAMES.has(site.gameId) && Math.hypot(site.x - x, site.y - y) < 6) problems.push(`${site.id}: too close to ${id} (E would board the ship)`);
    }
    const actual = world.worldIdAt(site.x, site.y);
    if (actual !== site.world) problems.push(`${site.id}: listed in ${site.world} but (${site.x},${site.y}) is in ${actual}`);
    if (!SHIP_ONLY_GAMES.has(site.gameId) && !standingSpotNear(site)) {
      problems.push(`${site.id}: no ${site.gameId === "swim" ? "water" : "open ground"} next to (${site.x},${site.y})`);
    }
  }
  assert.deepEqual(problems, []);
});

async function interactAtSite(bot, site) {
  const spot = standingSpotNear(site);
  await bot.modTeleport(spot.x, spot.y);
  await delay(150);
  const m0 = bot.messages.length;
  bot.send({ type: "interact" });
  await delay(400);
  return bot.messages.slice(m0);
}

test("minigames play through: moat swim trial, Ringforge tech hatches, Rust mining rig", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    const chats = (from) => mod.messages.slice(from).filter((m) => m.type === "chat").map((m) => m.text);

    let m0 = mod.messages.length;
    for (const site of MINIGAME_SITES.filter((s) => s.gameId === "swim").sort((a, b) => a.swimIndex - b.swimIndex)) {
      await interactAtSite(mod, site);
    }
    await mod.waitUntil(() => chats(m0).some((t) => /Swim trial complete/.test(t)), { label: `swim trial complete (${chats(m0)})` });

    m0 = mod.messages.length;
    for (const site of MINIGAME_SITES.filter((s) => s.gameId === "tech_dungeon").sort((a, b) => a.dungeonIndex - b.dungeonIndex)) {
      await interactAtSite(mod, site);
    }
    await mod.waitUntil(() => chats(m0).some((t) => /All hatches stabilized/.test(t)), { label: `tech hatches done (${chats(m0)})` });

    const rig = MINIGAME_SITES.find((s) => s.id === "mg_mining_rust");
    const replies = await interactAtSite(mod, rig);
    assert.ok(replies.some((m) => m.type === "minigameState"), `mining rig starts (${replies.map((m) => m.type + ":" + (m.message || "")).join(",")})`);
    m0 = mod.messages.length;
    for (let i = 0; i < 14 && !mod.messages.slice(m0).some((m) => m.type === "minigameEnd"); i += 1) {
      mod.send({ type: "minigameAction", action: "pulse" });
      await delay(120);
    }
    await mod.waitForMessage((m) => m.type === "minigameEnd" && m.reason === "complete", { label: "mining complete", from: m0 });
    assert.deepEqual(server.errors(), []);
    mod.close();
  });
});

test("ride the Oasis caravan from the hub stop and hop off on open ground", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    await mod.modTeleport(1, -29);
    mod.sendView();
    let caravan;
    await mod.waitUntil(() => (caravan = mod.messages.findLast((m) => m.type === "snapshot")?.caravans?.find((c) => c.id === "caravan_oasis")), { label: "caravan waiting at the hub stop" });
    await mod.modTeleport(caravan.x + 1, caravan.y + 1);
    const s0 = mod.serverMessages.length;
    mod.send({ type: "caravanRide", caravanId: caravan.id });
    await mod.waitUntil(() => mod.serverMessages.slice(s0).some((m) => m.message === "caravan_boarded"), { label: "boarded the caravan" });
    // It rests up to 9 s at each stop before rolling on.
    const start = { x: mod.self.x, y: mod.self.y };
    await mod.waitUntil(() => Math.hypot(mod.self.x - start.x, mod.self.y - start.y) > 2, { label: "the caravan carries its passenger", timeout: 15000 });
    mod.send({ type: "caravanDisembark" });
    await delay(400);
    assert.equal(world.isBlockedCircle(mod.self.x, mod.self.y), false, "hopped off onto open ground");
    assert.ok((await mod.walk({ right: true }, 600)) > 0.8, "can walk after hopping off");
    mod.close();
  });
});

test("buy from a travelling peddler and sell it back", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    await mod.modTeleport(-18, 19.2);
    let hawk;
    await mod.waitUntil(() => (hawk = mod.messages.findLast((m) => m.type === "snapshot")?.npcs?.find((n) => n.isTrader)), { label: "a peddler nearby" });
    await mod.modTeleport(hawk.x, hawk.y + 1.2);
    let m0 = mod.messages.length;
    mod.send({ type: "traderOpen", npcId: hawk.id });
    const stock = await mod.waitForMessage((m) => m.type === "traderInventory", { label: "peddler stock", from: m0 });
    const entry = stock.items.find((it) => !it.sold);
    assert.ok(entry, "peddler has something for sale");
    mod.send({ type: "buyItem", npcId: hawk.id, index: entry.index });
    const s0 = mod.serverMessages.length;
    await mod.waitUntil(() => mod.self.inventory.some((it) => it?.name === entry.item.name), { label: `bought it (${hawk.id} #${entry.index}: ${mod.serverMessages.slice(s0).map((m) => m.message)}; peddler ${JSON.stringify((({ x, y }) => ({ x, y }))(mod.messages.findLast((m) => m.type === "snapshot").npcs.find((n) => n.id === hawk.id) || {}))} me ${mod.self.x.toFixed(1)},${mod.self.y.toFixed(1)}; inv ${mod.self.inventory.filter(Boolean).map((i) => i.name)}; want ${entry.item.name})` });
    const gold = mod.self.gold;
    mod.send({ type: "sellItem", npcId: hawk.id, slot: mod.self.inventory.findIndex((it) => it?.name === entry.item.name) });
    await mod.waitUntil(() => !mod.self.inventory.some((it) => it?.name === entry.item.name) && mod.self.gold > gold, { label: "sold it back for gold" });
    m0 = mod.messages.length;
    mod.send({ type: "buyItem", npcId: hawk.id, index: entry.index });
    await mod.waitForMessage((m) => m.type === "serverMessage" && m.message === "item_sold_out", { label: "a sold item cannot be bought twice", from: m0 });
    mod.close();
  });
});

test("camp chests can be looted once and restock later for the next adventurer", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    const camp = world.ENEMY_CAMPS[0];
    await mod.modTeleport(camp.x + 1.5, camp.y + 3);
    mod.sendView();
    let chest;
    await mod.waitUntil(() => (chest = mod.messages.findLast((m) => m.type === "snapshot")?.chests?.find((c) => !c.opened)), { label: "a closed chest at the camp" });
    await mod.modTeleport(chest.x, chest.y + 1.2);
    let s0 = mod.serverMessages.length;
    mod.send({ type: "lootChest", chestId: chest.id });
    await mod.waitUntil(() => mod.serverMessages.slice(s0).some((m) => m.message === "chest_looted"), { label: "looted" });
    s0 = mod.serverMessages.length;
    mod.send({ type: "lootChest", chestId: chest.id });
    await mod.waitUntil(() => mod.serverMessages.slice(s0).some((m) => m.message === "chest_empty"), { label: "cannot loot twice" });
    // Restocks (CHEST_REFILL_MS is shortened for this server). Wait out of reach of the
    // camp's monsters, then walk back.
    await mod.modTeleport(chest.x, chest.y + 30);
    mod.sendView(40, 30);
    await mod.waitUntil(() => mod.messages.findLast((m) => m.type === "snapshot")?.chests?.some((c) => c.id === chest.id && !c.opened), { label: "chest restocked", timeout: 12000 });
    await mod.modTeleport(chest.x, chest.y + 1.2);
    s0 = mod.serverMessages.length;
    mod.send({ type: "lootChest", chestId: chest.id });
    await mod.waitUntil(() => mod.serverMessages.slice(s0).some((m) => m.message === "chest_looted"), { label: "looted again after restock" });
    mod.close();
  }, { CHEST_REFILL_MS: "3000" });
});

test("a companion needs a home, then moves in and chats with you there", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    let comp = null;
    for (const [x, y] of [[28, 50], [30, 30], [-30, 30], [0, 60], [30, -30], [-30, -30], [60, 0], [-60, 0], [0, -60]]) {
      await mod.modTeleport(x, y);
      mod.sendView(40, 30);
      await delay(350);
      comp = mod.messages.findLast((m) => m.type === "snapshot")?.npcs?.find((n) => n.bondTag);
      if (comp) break;
    }
    assert.ok(comp, "found someone open to companionship");
    const offerAt = async () => {
      const now = mod.messages.findLast((m) => m.type === "snapshot").npcs.find((n) => n.id === comp.id) || comp;
      await mod.modTeleport(now.x, now.y + 1.5);
    };
    await offerAt();
    let s0 = mod.serverMessages.length;
    mod.send({ type: "buyCompanion", npcId: comp.id, confirm: true });
    await mod.waitUntil(() => mod.serverMessages.slice(s0).some((m) => m.message === "companion_need_house"), { label: "needs a home first" });

    await mod.modTeleport(71, -52.5);
    mod.send({ type: "buyBuilding", buildingX: 66, buildingY: -62 });
    await mod.waitUntil(() => mod.self.homeBuildingKey === "66,-62", { label: "owns a home" });
    await offerAt();
    mod.send({ type: "buyCompanion", npcId: comp.id, confirm: true });
    await mod.waitUntil(() => mod.self.houseCompanion?.npcId === comp.id, { label: "companion moved in" });

    await mod.modTeleport(71, -52.5);
    await mod.walk({ up: true }, 1300);
    const m0 = mod.messages.length;
    mod.send({ type: "houseCompanionAction", action: "chat" });
    const chat = await mod.waitForMessage((m) => m.type === "houseCompanionChat" || (m.type === "serverMessage" && /companion/.test(m.message)), { label: "companion chat", from: m0 });
    assert.equal(chat.type, "houseCompanionChat", `chats at home (${chat.message || ""})`);
    assert.deepEqual(server.errors(), []);
    mod.close();
  });
});

test("fletching: walk to the fletcher, tap on the beat, earn gold and carry the arrows", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    const shop = world.BUILDINGS.find((b) => b.type === "fletcher");
    const left = await bot.pathTo(shop.x + shop.w / 2, shop.y + shop.h + 1, { tolerance: 1.5 });
    assert.ok(left <= 2, "walked to the fletcher");
    const m0 = bot.messages.length;
    bot.send({ type: "interact" });
    const game = await bot.waitForMessage((m) => m.type === "fletchingMinigame", { label: "fletching starts", from: m0 });
    const gold0 = bot.self.gold;
    for (let i = 0; i < game.totalShafts + 2 && !bot.messages.slice(m0).some((m) => m.type === "fletchingResult" && m.done); i += 1) {
      await delay(game.beatIntervalMs / 2);
      bot.send({ type: "fletchingTap", sessionId: game.sessionId });
      await delay(60);
    }
    await bot.waitForMessage((m) => m.type === "fletchingResult" && m.done, { label: "fletching done", from: m0 });
    await bot.waitUntil(() => bot.self.gold > gold0, { label: "earned gold for good shafts" });
    await bot.waitUntil(() => bot.self.carryingArrows > 0, { label: "carrying arrows (drives the delivery HUD)" });
    bot.close();
  });
});

// ── Player trading ────────────────────────────────────────────────────────────
async function buyFromPeddler(mod, pick) {
  await mod.modTeleport(-18, 19.2);
  let hawk;
  await mod.waitUntil(() => (hawk = mod.messages.findLast((m) => m.type === "snapshot")?.npcs?.find((n) => n.isTrader)), { label: "peddler" });
  await mod.modTeleport(hawk.x, hawk.y + 1.2);
  const m0 = mod.messages.length;
  mod.send({ type: "traderOpen", npcId: hawk.id });
  const stock = await mod.waitForMessage((m) => m.type === "traderInventory", { label: "stock", from: m0 });
  const entries = stock.items.filter((it) => !it.sold && pick(it.item));
  for (const entry of entries.slice(0, 1)) {
    mod.send({ type: "buyItem", npcId: hawk.id, index: entry.index });
    await mod.waitUntil(() => mod.self.inventory.some((it) => it?.name === entry.item.name), { label: `bought ${entry.item.name}` });
  }
  return entries[0]?.item;
}

test("trading: an item for gold goes through, and a bait-and-switch after locking is refused", async () => {
  await withServer(async (server) => {
    const seller = await new GameBot(server.url).login("testmod", "test-mod-password");
    const buyer = await new GameBot(server.url).createCharacter();
    const armor = await buyFromPeddler(seller, (it) => it.type === "armor");
    assert.ok(armor, "peddler sold an armour piece");
    await seller.modTeleport(buyer.self.x + 1.5, buyer.self.y);
    await delay(300);

    // Bait and switch: offer the new armour, both lock, then equip it so the old armour
    // drops into the offered slot.
    const tradeMsgs = (bot, from) => bot.messages.slice(from).filter((m) => /^trade/.test(m.type));
    let m0 = seller.messages.length;
    seller.send({ type: "tradeInvite", targetPlayerId: buyer.selfId });
    await seller.waitUntil(() => tradeMsgs(seller, m0).length > 0, { label: "trade opens" });
    const slot = seller.self.inventory.findIndex((it) => it?.name === armor.name);
    seller.send({ type: "tradeSetSlot", partnerId: buyer.selfId, slot: 0, invSlot: slot });
    await delay(200);
    seller.send({ type: "tradeLock", partnerId: buyer.selfId, locked: true });
    buyer.send({ type: "tradeLock", partnerId: seller.selfId, locked: true });
    await delay(300);
    const oldBody = seller.self.equipment.body?.name;
    seller.send({ type: "equipItem", slot });
    await seller.waitUntil(() => seller.self.equipment.body?.name === armor.name, { label: "seller swapped the armour" });
    assert.equal(seller.self.inventory[slot]?.name, oldBody, "old armour now sits in the offered slot");
    let s0 = buyer.serverMessages.length;
    buyer.send({ type: "tradeConfirm", partnerId: seller.selfId });
    await buyer.waitUntil(() => buyer.serverMessages.slice(s0).some((m) => m.message === "trade_item_moved"), { label: "switch detected" });
    assert.ok(!buyer.self.inventory.some((it) => it?.name === oldBody), "buyer did not receive the switched item");
    seller.send({ type: "tradeCancel", partnerId: buyer.selfId });
    await delay(300);

    // A fair trade: the old armour for 40 gold.
    m0 = seller.messages.length;
    seller.send({ type: "tradeInvite", targetPlayerId: buyer.selfId });
    await seller.waitUntil(() => tradeMsgs(seller, m0).length > 0, { label: "second trade opens" });
    seller.send({ type: "tradeSetSlot", partnerId: buyer.selfId, slot: 0, invSlot: slot });
    buyer.send({ type: "tradeSetGold", partnerId: seller.selfId, gold: 40 });
    await delay(300);
    const buyerGold = buyer.self.gold;
    seller.send({ type: "tradeLock", partnerId: buyer.selfId, locked: true });
    buyer.send({ type: "tradeLock", partnerId: seller.selfId, locked: true });
    await delay(300);
    s0 = buyer.serverMessages.length;
    buyer.send({ type: "tradeConfirm", partnerId: seller.selfId });
    await buyer.waitUntil(() => buyer.serverMessages.slice(s0).some((m) => m.message === "trade_done"), { label: "trade done" });
    await buyer.waitUntil(() => buyer.self.inventory.some((it) => it?.name === oldBody) && buyer.self.gold === buyerGold - 40, { label: "buyer got the armour and paid" });
    assert.ok(!seller.self.inventory.some((it) => it?.name === oldBody), "seller no longer has it (no duplication)");
    assert.deepEqual(server.errors(), []);
    seller.close();
    buyer.close();
  });
});

test("party: joining works, far-away members are not dragged into a dungeon, home recall leaves it", async () => {
  await withServer(async (server) => {
    const entrance = groupDungeonsModule.GROUP_DUNGEON_ENTRANCES[1];
    const leader = await new GameBot(server.url).login("testmod", "test-mod-password");
    const friend = await new GameBot(server.url).createCharacter();
    await leader.modTeleport(friend.self.x + 1.5, friend.self.y);
    await delay(300);
    friend.send({ type: "partyJoin", targetPlayerId: leader.selfId });
    await friend.waitUntil(() => friend.messages.findLast((m) => m.type === "snapshot")?.party?.members?.length === 2, { label: "party of two" });
    // The leader walks the party over: the friend cannot teleport, so the leader enters next to them.
    // Group pull works within the pull radius of the confirming player.
    const m0 = leader.messages.length;
    leader.send({ type: "modTeleport", x: entrance.x, y: entrance.y + 2 });
    await delay(300);
    // Friend is far away: entering pulls only nearby members, so the leader goes in alone.
    leader.send({ type: "interact" });
    const offer = await leader.waitForMessage((m) => m.type === "groupDungeonOffer", { label: "offer", from: m0 });
    leader.send({ type: "groupDungeonConfirm", dungeonId: offer.dungeonId });
    const entered = await leader.waitForMessage((m) => m.type === "groupDungeonEntered", { label: "entered", from: m0 });
    assert.equal(entered.partySize, 1, "a far-away party member is not dragged in");
    assert.equal(groupDungeonsModule.pointInsideGroupDungeon(friend.self.x, friend.self.y), false);
    leader.send({ type: "home" });
    await leader.waitUntil(() => !groupDungeonsModule.pointInsideGroupDungeon(leader.self.x, leader.self.y), { label: "home recall leaves the dungeon" });
    assert.deepEqual(server.errors(), []);
    leader.close();
    friend.close();
  });
});
