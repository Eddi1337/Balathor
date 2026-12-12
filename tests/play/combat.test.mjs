// Combat and progression: fighting mobs, gaining XP, taking damage, dying and respawning.
import { test } from "node:test";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { withServer, GameBot } from "../lib/gameBot.mjs";

const require = createRequire(import.meta.url);
const world = require("../../server/src/world.js");

const starterCamp = world.ENEMY_CAMPS.filter((c) => !c.boss).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y))[0];

function nearestMob(bot, filter = () => true) {
  return bot.mobs
    .filter((m) => m.hp > 0 && !m.isCritter && filter(m))
    .sort((a, b) => Math.hypot(a.x - bot.self.x, a.y - bot.self.y) - Math.hypot(b.x - bot.self.x, b.y - bot.self.y))[0];
}

test("a ranger can kill starter mobs and earns XP", async () => {
  await withServer(async (server) => {
    const ranger = await new GameBot(server.url).login("testmod", "test-mod-password", { classId: "ranger" });
    assert.equal(ranger.self.classId, "ranger");
    await ranger.modTeleport(starterCamp.x + 5, starterCamp.y + 5);
    await ranger.waitUntil(() => nearestMob(ranger), { label: "mobs near the camp", timeout: 5000 });
    const xp0 = ranger.self.xp;
    const level0 = ranger.self.level;
    const home0 = ranger.teleports.length;
    const end = Date.now() + 45000;
    while (Date.now() < end && ranger.self.xp === xp0 && ranger.self.level === level0) {
      assert.equal(ranger.teleports.length, home0, "ranger was not killed mid-fight");
      const mob = nearestMob(ranger);
      if (!mob) {
        await ranger.walk({ up: true }, 400);
        continue;
      }
      if (Math.hypot(mob.x - ranger.self.x, mob.y - ranger.self.y) > 8) {
        await ranger.walkTo(mob.x, mob.y, { tolerance: 6, timeout: 1200 });
      }
      ranger.send({ type: "attack", targetX: mob.x, targetY: mob.y });
      await delay(300);
    }
    assert.ok(ranger.self.xp > xp0 || ranger.self.level > level0, "earned XP from a kill");
    ranger.close();
  });
});

test("mobs fight back and the player can die and respawn safely", async () => {
  await withServer(async (server) => {
    // A level-1 mage teleported into the toughest non-boss camp, standing still.
    const victim = await new GameBot(server.url).login("testmod", "test-mod-password", { classId: "mage" });
    const camp = world.ENEMY_CAMPS.filter((c) => !c.boss && Math.hypot(c.x, c.y) < 900).sort((a, b) => (b.level || 0) - (a.level || 0) || Math.hypot(b.x, b.y) - Math.hypot(a.x, a.y))[0];
    await victim.modTeleport(camp.x + 1, camp.y + 1);
    const hp0 = victim.self.maxHp;
    await victim.waitUntil(() => victim.self.hp < hp0, { label: "took damage from mobs", timeout: 30000 });
    const t0 = victim.teleports.length;
    // Death respawns the player in town (no teleport message; position just jumps).
    await victim.waitUntil(() => victim.self.hp <= 0 || victim.teleports.length > t0 || Math.hypot(victim.self.x - camp.x, victim.self.y - camp.y) > 20, { label: "died", timeout: 90000 });
    await victim.waitUntil(() => victim.self.hp > 0 && world.worldIdAt(victim.self.x, victim.self.y) === "fantasy", { label: "respawned", timeout: 15000 });
    await delay(500);
    assert.equal(world.isBlockedCircle(victim.self.x, victim.self.y), false, "respawn point is open");
    assert.ok(Math.hypot(victim.self.x - camp.x, victim.self.y - camp.y) > 20, "respawned away from the camp that killed them");
    assert.ok((await victim.walk({ right: true }, 600)) > 0.8, "can move after respawning");
    victim.close();
  });
});

test("town is a safe zone: attacks there do not start fights", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    assert.equal(world.canAttackAt(bot.self.x, bot.self.y), false, "spawn is protected");
    const m0 = bot.messages.length;
    bot.send({ type: "attack", facing: 0 });
    await delay(300);
    assert.ok(bot.messages.slice(m0).some((m) => m.type === "serverMessage" && m.message === "combat_protected"));
    bot.close();
  });
});

test("attack spam is rate limited by weapon cooldown", async () => {
  await withServer(async (server) => {
    const mod = await new GameBot(server.url).login("testmod", "test-mod-password");
    await mod.modTeleport(starterCamp.x + 4, starterCamp.y + 4);
    await delay(400);
    const m0 = mod.messages.length;
    for (let i = 0; i < 40; i += 1) mod.send({ type: "attack", facing: 0 });
    await delay(600);
    const swings = mod.messages.slice(m0).filter((m) => m.type === "combat" && m.attackerId === mod.selfId).length;
    assert.ok(swings <= 3, `cooldown limits 40 spammed attacks to a few swings (${swings})`);
    mod.close();
  });
});
