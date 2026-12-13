// No client can crash, freeze or corrupt the server, whatever it sends.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import net from "node:net";
import crypto from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { withServer, GameBot } from "../lib/gameBot.mjs";

const MESSAGE_TYPES = (
  "abandonQuest attack auth buyBuilding buyCompanion buyItem caravanDisembark caravanRide castSpell chat " +
  "companionApproach craftRecipe customizeAppearance dropItem emote equipItem fishingCatch fletchingTap " +
  "groupDungeonConfirm hello home houseChestAction houseCompanionAction houseHomeTree input interact lootChest " +
  "minigameAction modSetWorldTime modTeleport pickupFurniture pickupGroundItem ping placeFurniture professionsOpen " +
  "pursueFlirt questAccept questNpc requestChunks resetTalents resyncSelf returnToShip sciFiTeleport sellItem " +
  "setAbilitySlot shipCrewCommand shipDockRequest shipFire shipTerminalAction shopBuy shopSell spendStat spendTalent " +
  "swapAbilitySlots teleportMenuOpen teleportMenuTravel toggleMount traderOpen travelToPlanet unequipItem useItem " +
  "view waypointOpen waypointTravel"
).split(" ");
const FIELDS = ["x", "y", "id", "itemId", "slot", "index", "spellId", "stat", "action", "planetId", "npcId", "questId",
  "recipeId", "targetId", "shipId", "keys", "view", "chunks", "text", "kind", "waypointId", "fromSlot", "toSlot",
  "amount", "buildingX", "buildingY", "siteId", "furnitureId", "lx", "ly", "emote", "name", "classId", "facing",
  "targetX", "targetY", "station", "command", "destinationId", "mode", "aimX", "aimY", "hour"];
const JUNK = [null, 0, -1, 1, 1e308, -1e308, 1e20, 3.5, -0, 99999999, "", "0", "x".repeat(3000), "__proto__",
  "constructor", "toString", [], [1, 2], [[[]]], {}, { x: 1 }, { __proto__: { polluted: true } }, true, false];

/** Small deterministic PRNG so failures reproduce. */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

async function healthWithin(server, ms = 3000) {
  try {
    const res = await fetch(`http://127.0.0.1:${server.port}/health`, { signal: AbortSignal.timeout(ms) });
    return (await res.json()).ok === true;
  } catch {
    return false;
  }
}

test("regression: messages that used to crash or freeze the server", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).createCharacter();
    const cases = [
      { type: "interact", x: 1e308, y: 0 }, // froze: x + 1 === x in an interior lookup loop
      { type: "shopSell", x: -1e308, y: 5 },
      { type: "traderOpen", x: 1e300, y: 1e300 },
      { type: "interact", x: 10500, y: 10010 }, // crashed: SETTLE_SLOTS was undefined
      { type: "input", keys: null }, // crashed: keys.up of null
      { type: "view", view: null }, // crashed: view.x of null
      { type: "input", keys: [1, 2, 3] },
      { type: "view", view: "garbage" }
    ];
    for (const message of cases) {
      bot.send(message);
      await delay(50);
      assert.ok(await healthWithin(server), `server healthy after ${JSON.stringify(message)}`);
    }
    // Raw non-object JSON values.
    for (const raw of ["null", "5", "\"str\"", "[]", "[{\"type\":\"home\"}]", "{\"type\":5}", "{}"]) {
      bot.ws.send(raw);
    }
    await delay(200);
    assert.ok(await healthWithin(server), "server healthy after non-object JSON");
    assert.equal(bot.closed, false, "client stays connected");
    bot.close();
  });
});

test("seeded fuzz of every message type never crashes or freezes the server", async () => {
  await withServer(async (server) => {
    const random = rng(1337);
    const bots = [
      await new GameBot(server.url).createCharacter(),
      await new GameBot(server.url).login("testmod", "test-mod-password")
    ];
    const pick = (list) => list[Math.floor(random() * list.length)];
    let sent = 0;
    for (let round = 0; round < 8; round += 1) {
      for (const bot of bots) {
        for (const type of MESSAGE_TYPES) {
          for (let k = 0; k < 3; k += 1) {
            const message = { type };
            for (const field of FIELDS) if (random() < 0.3) message[field] = pick(JUNK);
            bot.send(message);
            sent += 1;
          }
          await delay(1); // stay under the per-client rate limit
        }
        await delay(40);
      }
      assert.ok(await healthWithin(server), `server responsive after fuzz round ${round} (${sent} messages)`);
    }
    const health = await server.health();
    assert.equal(health.ok, true);
    assert.equal(({}).polluted, undefined, "no prototype pollution");
    // Handler exceptions are caught and logged by the guard; the test fails on any logged
    // error so new crashes are visible.
    const handlerErrors = server.logs.filter((line) => line.includes("[handler]"));
    assert.deepEqual(handlerErrors, [], "no handler threw on fuzzed input");
    for (const bot of bots) bot.close();
  });
});

function rawSocket(port) {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host: "127.0.0.1", port });
    socket.once("error", reject);
    socket.once("connect", () => {
      socket.write([
        "GET /ws HTTP/1.1", "Host: 127.0.0.1", "Upgrade: websocket", "Connection: Upgrade",
        `Sec-WebSocket-Key: ${crypto.randomBytes(16).toString("base64")}`, "Sec-WebSocket-Version: 13", "", ""
      ].join("\r\n"));
      socket.once("data", () => resolve(socket));
    });
  });
}

test("malformed and oversized WebSocket frames are survived", async () => {
  await withServer(async (server) => {
    // 1. A frame header announcing a 2 GB payload, then a trickle of bytes.
    const big = await rawSocket(server.port);
    const header = Buffer.alloc(14);
    header[0] = 0x81;
    header[1] = 0x80 | 127;
    header.writeBigUInt64BE(2n ** 31n, 2);
    big.write(header);
    for (let i = 0; i < 20; i += 1) big.write(crypto.randomBytes(64 * 1024));
    // 2. Pure garbage bytes.
    const junk = await rawSocket(server.port);
    junk.write(crypto.randomBytes(4096));
    // 3. Unmasked text frame (clients must mask).
    const unmasked = await rawSocket(server.port);
    unmasked.write(Buffer.concat([Buffer.from([0x81, 5]), Buffer.from("hello")]));
    await delay(500);
    assert.ok(await healthWithin(server), "server healthy after frame abuse");
    // A normal player can still join and play.
    const bot = await new GameBot(server.url).createCharacter();
    assert.ok((await bot.canMove(500)) > 0.5, "a normal player can still move");
    for (const s of [big, junk, unmasked]) s.destroy();
    bot.close();
  });
});

test("message flooding is rate limited without disconnecting well-behaved players", async () => {
  await withServer(async (server) => {
    const flooder = await new GameBot(server.url).createCharacter();
    const normal = await new GameBot(server.url).createCharacter();
    for (let i = 0; i < 5000; i += 1) flooder.send({ type: "chat", text: `spam ${i}` });
    await delay(800);
    assert.ok(await healthWithin(server), "server healthy under flood");
    const spamSeen = normal.messages.filter((m) => m.type === "chat" && String(m.text).startsWith("spam")).length;
    assert.ok(spamSeen < 200, `flood is throttled (${spamSeen} spam lines reached others)`);
    assert.ok((await normal.canMove(500)) > 0.5, "other players keep playing normally");
    flooder.close();
    normal.close();
  });
});

test("many players joining and leaving quickly leaves the server clean", async () => {
  await withServer(async (server) => {
    for (let wave = 0; wave < 3; wave += 1) {
      const bots = await Promise.all(Array.from({ length: 8 }, () => new GameBot(server.url).createCharacter()));
      await Promise.all(bots.map((b) => b.walk({ right: true }, 300)));
      for (const b of bots) b.close();
      await delay(500);
    }
    await delay(500);
    const health = await server.health();
    assert.equal(health.players, 0, "no ghost players after everyone left");
    assert.equal(health.connections, 0, "no leaked connections");
    assert.equal(health.simulationPaused, true, "simulation goes back to sleep");
  });
});

test("fuzzing every message type from every world keeps player state valid", async () => {
  const src = fs.readFileSync(new URL("../../server/src/index.js", import.meta.url), "utf8")
    + fs.readFileSync(new URL("../../server/src/social.js", import.meta.url), "utf8");
  const types = [...new Set([...src.matchAll(/(?:message\.type|\bt) === "([a-zA-Z]+)"/g)].map((m) => m[1]))];
  assert.ok(types.length > 60, `found ${types.length} message types`);
  let seed = 4242;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const junk = () => pick([0, 1, -1, 3, 9, 1e6, -1e6, 0.5, NaN, null, "", "x", "npc_town_guide_rin", "hub_hawk_1", "1", [], {}, true, "__proto__", "constructor", "mount_horse", "tool_pickaxe", "recipe_copper_bar", "cs_hub_forge", "rootback_hollow", "planet_rust", "missile", "open", "deposit", "withdraw", "chat", "summon", "board"]);
  const fields = ["slot", "invSlot", "chestSlot", "index", "npcId", "templateId", "questId", "targetId", "x", "y", "targetX", "targetY", "kind", "id", "action", "stationId", "recipeId", "pieceId", "templateIdx", "lx", "ly", "dungeonId", "caravanId", "chestId", "sessionId", "spellId", "talentId", "stat", "fromSlot", "toSlot", "equipmentSlot", "gold", "locked", "confirm", "weaponMode", "forward", "text", "keys", "facing", "shipId", "groundItemId", "buildingX", "buildingY", "armorColor", "planetId"];
  const spots = [[0, 0], [-18, 19], [36, 13], [-8, 51], [71, -58], [1925, 8], [1935, -22], [9600, -2595], [-43820, -120], [-88, -122], [-35.5, 126]];
  await withServer(async (server) => {
    const bots = [await new GameBot(server.url).login("testmod", "test-mod-password")];
    for (const classId of ["mage", "knight", "ranger"]) bots.push(await new GameBot(server.url).createCharacter({ classId }));
    for (let round = 0; round < 250; round += 1) {
      if (round % 20 === 0) bots[0].send({ type: "modTeleport", x: pick(spots)[0], y: pick(spots)[1] });
      for (const b of bots) {
        for (let k = 0; k < 6; k += 1) {
          const msg = { type: pick(types) };
          for (let f = Math.floor(rnd() * 5); f > 0; f -= 1) msg[pick(fields)] = junk();
          if (rnd() < 0.3) msg.partnerId = msg.targetPlayerId = pick(bots).selfId;
          b.send(msg);
        }
      }
      await delay(25);
    }
    await delay(1000);
    const health = await server.health();
    // Shared CI runners run several test servers per core; locally it stays at ~30 Hz.
    assert.ok(health.ok && health.measuredSimHz > (process.env.CI ? 10 : 20), `server healthy after the fuzz (${health.measuredSimHz})`);
    for (const b of bots) {
      assert.equal(b.closed, false, `${b.username} still connected`);
      const p = b.self;
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y), `${b.username}: finite position`);
      assert.ok(Number.isFinite(p.gold) && p.gold >= 0, `${b.username}: sane gold ${p.gold}`);
      assert.ok(Number.isFinite(p.hp) && p.hp >= 0 && p.hp <= p.maxHp, `${b.username}: sane hp ${p.hp}/${p.maxHp}`);
      assert.equal(p.inventory.length, 10, `${b.username}: inventory size`);
      for (const it of p.inventory) assert.ok(it === null || (it.name && it.id), `${b.username}: well-formed item ${JSON.stringify(it)}`);
      const ids = p.inventory.filter(Boolean).map((i) => i.id).concat(Object.values(p.equipment || {}).filter(Boolean).map((i) => i.id));
      assert.equal(new Set(ids).size, ids.length, `${b.username}: no duplicated items`);
      assert.equal(p.abilityBar?.length, 5, `${b.username}: ability bar intact`);
    }
    assert.deepEqual(server.logs.filter((l) => /\[handler\]|tick failed|uncaught/i.test(l)), []);
  });
});

test("a flood of login attempts cannot freeze the game for players", async () => {
  await withServer(async (server) => {
    const player = await new GameBot(server.url).createCharacter({ username: "victim1", password: "victim-pass-1" });
    const attacker = await new GameBot(server.url).connect();
    let stop = false;
    const flood = (async () => {
      for (let i = 0; !stop && !attacker.closed; i += 1) {
        attacker.send({ type: "auth", action: "login", username: "victim1", password: `guess-${i}` });
        if (i % 20 === 0) await delay(5);
      }
    })();
    const rate = await player.snapshotsFor(2000);
    const moved = await player.walk({ right: true }, 600);
    stop = true;
    await flood;
    assert.ok(rate >= 10, `the player keeps getting world updates during the flood (${rate}/s)`);
    assert.ok(moved > 0.8, `the player can still move during the flood (${moved.toFixed(2)})`);
    // The real password still works afterwards.
    const again = await new GameBot(server.url).login("victim1", "victim-pass-1");
    assert.ok(again.self, "the account owner can still log in");
    again.close();
    player.close();
  });
});

test("a client cannot ask for a huge view: snapshots stay within +-100 x 70 tiles", async () => {
  await withServer(async (server) => {
    const bot = await new GameBot(server.url).login("testmod", "test-mod-password");
    const cx = bot.self.x, cy = bot.self.y;
    bot.send({ type: "view", view: { x: cx, y: cy, halfW: 5000, halfH: 5000 } });
    await delay(800);
    const m0 = bot.messages.length;
    await bot.waitUntil(() => bot.messages.slice(m0).some((m) => m.type === "snapshot"), { label: "a snapshot after the view change" });
    const snap = bot.messages.slice(m0).find((m) => m.type === "snapshot");
    const far = [];
    for (const key of ["npcs", "mobs", "chests", "groundItems"]) {
      for (const e of snap[key] || []) {
        if (Math.abs(e.x - cx) > 116 || Math.abs(e.y - cy) > 86) far.push(`${key} at ${e.x.toFixed(0)},${e.y.toFixed(0)}`);
      }
    }
    assert.deepEqual(far.slice(0, 5), [], "nothing beyond the capped view (plus the culling margin)");
    const bytes = JSON.stringify(snap).length;
    assert.ok(bytes < 150000, `snapshot stays small (${bytes} bytes)`);
    bot.close();
  });
});
