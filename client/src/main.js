// =============================
// SECTION 1: Boot-time device/layout checks and DOM wiring
// =============================

const isMobile =
  navigator.maxTouchPoints > 0 ||
  window.matchMedia("(pointer: coarse)").matches ||
  window.matchMedia("(hover: none)").matches;
const mobileOrientationQuery = window.matchMedia("(orientation: portrait)");

function updateMobileLayoutClasses() {
  document.body.classList.toggle("mobile", isMobile);
  if (!isMobile) {
    document.body.classList.remove("mobile-portrait", "mobile-landscape");
    return;
  }
  const portrait = mobileOrientationQuery.matches || window.innerHeight >= window.innerWidth;
  document.body.classList.toggle("mobile-portrait", portrait);
  document.body.classList.toggle("mobile-landscape", !portrait);
}

updateMobileLayoutClasses();
window.addEventListener("resize", updateMobileLayoutClasses, { passive: true });
window.addEventListener("orientationchange", updateMobileLayoutClasses, { passive: true });
mobileOrientationQuery.addEventListener?.("change", updateMobileLayoutClasses);
window.visualViewport?.addEventListener("resize", updateMobileLayoutClasses, { passive: true });

const canvas = document.querySelector("#game");
let ctx = canvas.getContext("2d", {
  alpha: false,
  desynchronized: true,
  powerPreference: "high-performance",
  willReadFrequently: false
});
const canvas3d = document.querySelector("#game3d");
const view3dToggle = document.querySelector("#view3dToggle");
const menu3dToggle = document.querySelector("#menu3dToggle");
const RENDER_3D_KEY = "balathor.render3d";
const bootPanel = document.querySelector("#boot");
const statusEl = document.querySelector("#status");
const menu = document.querySelector("#menu");
const menuServerUrlInput = document.querySelector("#menuServerUrlInput");
const resumeButton = document.querySelector("#resumeButton");
const debugToggleButton = document.querySelector("#debugToggleButton");
const serverForm = document.querySelector("#serverForm");
const accountForm = document.querySelector("#accountForm");
const usernameInput = document.querySelector("#usernameInput");
const passwordInput = document.querySelector("#passwordInput");
const loginButton = document.querySelector("#loginButton");
const createAccountButton = document.querySelector("#createAccountButton");
const reconnectButton = document.querySelector("#reconnectButton");
const form = document.querySelector("#characterForm");
const playButton = document.querySelector("#playButton");
const nameInput = document.querySelector("#nameInput");
const menuServerLabel = document.querySelector("#menuServerLabel");
const menuPopulation = document.querySelector("#menuPopulation");
const menuPosition = document.querySelector("#menuPosition");
const menuTime = document.querySelector("#menuTime");
const menuTimeLabel = document.querySelector("#menuTimeLabel");
const menuTimeClock = document.querySelector("#menuTimeClock");
const modTimeControls = document.querySelector("#modTimeControls");
const modTimeHourInput = document.querySelector("#modTimeHourInput");
const modTimeApply = document.querySelector("#modTimeApply");
const logoutButton = document.querySelector("#logoutButton");
const progression = document.querySelector("#progression");
const progressionToggle = document.querySelector("#progressionToggle");
const hpFill = document.querySelector("#hpFill");
const hpText = document.querySelector("#hpText");
const levelText = document.querySelector("#levelText");
const statPointsEl = document.querySelector("#statPoints");
const xpFill = document.querySelector("#xpFill");
const xpText = document.querySelector("#xpText");
const equipmentButton = document.querySelector("#equipmentButton");
const bagsButton = document.querySelector("#bagsButton");
const questsButton = document.querySelector("#questsButton");
const equipmentPanel = document.querySelector("#equipmentPanel");
const bagsPanel = document.querySelector("#bagsPanel");
const questPanel = document.querySelector("#questPanel");
const equipmentClose = document.querySelector("#equipmentClose");
const bagsClose = document.querySelector("#bagsClose");
const questClose = document.querySelector("#questClose");
const questList = document.querySelector("#questList");
const equipSlotsLeft = document.querySelector("#equipSlotsLeft");
const equipSlotsRight = document.querySelector("#equipSlotsRight");
const charPreviewCanvas = document.querySelector("#charPreview");
const charStatsEl = document.querySelector("#charStats");
const charTalentMiniEl = document.querySelector("#charTalentMini");
const charTalentPointsMiniEl = document.querySelector("#charTalentPointsMini");
const talentPanel = document.querySelector("#talentPanel");
const talentClose = document.querySelector("#talentClose");
const talentPointsText = document.querySelector("#talentPointsText");
const talentTreeEl = document.querySelector("#talentTree");
const inventorySlots = document.querySelector("#inventorySlots");
const houseChestSection = document.querySelector("#houseChestSection");
const houseChestSlotsEl = document.querySelector("#houseChestSlots");
const abilityBar = document.querySelector("#abilityBar");
const abilityBarToggle = document.querySelector("#abilityBarToggle");
const abilitySlotsEl = document.querySelector("#abilitySlots");
const potionSlotEl = document.querySelector("#potionSlot");
const potionCountEl = document.querySelector("#potionCount");
const potionKeyEl = potionSlotEl?.querySelector(".potion-key");
const potionSlotIconCanvas = document.querySelector("#potionSlotIcon");
const mountSlotEl = document.querySelector("#mountSlot");
const mountLabelEl = document.querySelector("#mountLabel");
const homeTeleportSlotEl = document.querySelector("#homeTeleportSlot");
const waypointPanel = document.querySelector("#waypointPanel");
const waypointClose = document.querySelector("#waypointClose");
const waypointTitle = document.querySelector("#waypointTitle");
const waypointFrom = document.querySelector("#waypointFrom");
const waypointGold = document.querySelector("#waypointGold");
const waypointList = document.querySelector("#waypointList");
const homeTeleportIconCanvas = document.querySelector("#homeTeleportIcon");
const nearbyLoot = document.querySelector("#nearbyLoot");
const interactButton = document.querySelector("#interactButton");
const goldText = document.querySelector("#goldText");
const shopPanel = document.querySelector("#shopPanel");
const shopTitle = document.querySelector("#shopTitle");
const decoratePanel = document.querySelector("#decoratePanel");
const decorateClose = document.querySelector("#decorateClose");
const decorateStatus = document.querySelector("#decorateStatus");
const decorateOwnedList = document.querySelector("#decorateOwnedList");
const decoratePlacedList = document.querySelector("#decoratePlacedList");
const decoratePlaceHint = document.querySelector("#decoratePlaceHint");
const shopClose = document.querySelector("#shopClose");
const shopGold = document.querySelector("#shopGold");
const shopBuyList = document.querySelector("#shopBuyList");
const shopSellList = document.querySelector("#shopSellList");
const shipTerminalPanel = document.querySelector("#shipTerminalPanel");
const shipTerminalTitle = document.querySelector("#shipTerminalTitle");
const shipTerminalClose = document.querySelector("#shipTerminalClose");
const shipTerminalPort = document.querySelector("#shipTerminalPort");
const shipTerminalList = document.querySelector("#shipTerminalList");
const chat = document.querySelector("#chat");
const chatMessages = document.querySelector("#chatMessages");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatToggle = document.querySelector("#chatToggle");
const chatIconBtn = document.querySelector("#chatIconBtn");
const mobileControls = document.querySelector("#mobileControls");
const joystickCanvas = document.querySelector("#joystick");
const traderPanel = document.querySelector("#traderPanel");
const traderTitle = document.querySelector("#traderTitle");
const traderStock = document.querySelector("#traderStock");
const traderSellSlots = document.querySelector("#traderSellSlots");
const traderClose = document.querySelector("#traderClose");
const buyHousePanel = document.querySelector("#buyHousePanel");
const buyHouseTitle = document.querySelector("#buyHouseTitle");
const buyHouseClose = document.querySelector("#buyHouseClose");
const buyHousePriceLine = document.querySelector("#buyHousePriceLine");
const buyHouseGoldLine = document.querySelector("#buyHouseGoldLine");
const buyHouseConfirm = document.querySelector("#buyHouseConfirm");
const buyHouseCancel = document.querySelector("#buyHouseCancel");
const companionOfferPanel = document.querySelector("#companionOfferPanel");
const companionOfferTitle = document.querySelector("#companionOfferTitle");
const companionOfferLine = document.querySelector("#companionOfferLine");
const companionOfferCost = document.querySelector("#companionOfferCost");
const companionOfferAccept = document.querySelector("#companionOfferAccept");
const companionOfferDecline = document.querySelector("#companionOfferDecline");
const companionOfferClose = document.querySelector("#companionOfferClose");
const safeZoneIndicator = document.querySelector("#safeZoneIndicator");
const groupDungeonOfferPanel = document.querySelector("#groupDungeonOfferPanel");
const groupDungeonOfferTitle = document.querySelector("#groupDungeonOfferTitle");
const groupDungeonOfferLore = document.querySelector("#groupDungeonOfferLore");
const groupDungeonOfferRec = document.querySelector("#groupDungeonOfferRec");
const groupDungeonOfferMembers = document.querySelector("#groupDungeonOfferMembers");
const groupDungeonOfferEnter = document.querySelector("#groupDungeonOfferEnter");
const groupDungeonOfferCancel = document.querySelector("#groupDungeonOfferCancel");
const groupDungeonOfferClose = document.querySelector("#groupDungeonOfferClose");
const groupDungeonHud = document.querySelector("#groupDungeonHud");
const groupDungeonHudName = document.querySelector("#groupDungeonHudName");
const groupDungeonHudBoss = document.querySelector("#groupDungeonHudBoss");
const groupDungeonCompleteEl = document.querySelector("#groupDungeonComplete");
const groupDungeonCompleteLine = document.querySelector("#groupDungeonCompleteLine");
const groupDungeonCompleteReward = document.querySelector("#groupDungeonCompleteReward");
const partyPanel = document.querySelector("#partyPanel");
const partyMembersEl = document.querySelector("#partyMembers");
const partyPanelMin = document.querySelector("#partyPanelMin");
const playerContextMenu = document.querySelector("#playerContextMenu");
const teleportMenuPanel = document.querySelector("#teleportMenuPanel");
const teleportMenuTitle = document.querySelector("#teleportMenuTitle");
const teleportMenuList = document.querySelector("#teleportMenuList");
const teleportMenuCloseBtn = document.querySelector("#teleportMenuClose");
const teleportHotbarBtn = document.querySelector("#teleportHotbarBtn");
const questOfferPanel = document.querySelector("#questOfferPanel");
const questOfferTitle = document.querySelector("#questOfferTitle");
const questOfferGiver = document.querySelector("#questOfferGiver");
const questOfferSummary = document.querySelector("#questOfferSummary");
const questOfferSteps = document.querySelector("#questOfferSteps");
const questOfferRewards = document.querySelector("#questOfferRewards");
const questOfferAcceptBtn = document.querySelector("#questOfferAccept");
const questOfferDeclineBtn = document.querySelector("#questOfferDecline");
const questOfferCloseBtn = document.querySelector("#questOfferClose");
const npcContextMenu = document.querySelector("#npcContextMenu");
const npcContextMenuName = document.querySelector("#npcContextMenuName");
const npcContextMenuButtons = document.querySelector("#npcContextMenuButtons");
const friendsWindow = document.querySelector("#friendsWindow");
const friendsWindowList = document.querySelector("#friendsWindowList");
const friendsWindowClose = document.querySelector("#friendsWindowClose");
const tradePanel = document.querySelector("#tradePanel");
const tradeTitle = document.querySelector("#tradeTitle");
const tradeClose = document.querySelector("#tradeClose");
const tradeYourSlots = document.querySelector("#tradeYourSlots");
const tradeTheirSlots = document.querySelector("#tradeTheirSlots");
const tradeYourGold = document.querySelector("#tradeYourGold");
const tradeTheirGold = document.querySelector("#tradeTheirGold");
const tradeYourLock = document.querySelector("#tradeYourLock");
const tradeTheirReady = document.querySelector("#tradeTheirReady");
const tradeConfirmBtn = document.querySelector("#tradeConfirmBtn");
const tradeCancelBtn = document.querySelector("#tradeCancelBtn");
const chatFriendsPane = document.querySelector("#chatFriendsPane");
const professionsPanel = document.querySelector("#professionsPanel");
const professionsClose = document.querySelector("#professionsClose");
const professionsList = document.querySelector("#professionsList");
const craftPanel = document.querySelector("#craftPanel");
const craftClose = document.querySelector("#craftClose");
const craftTitle = document.querySelector("#craftTitle");
const craftGold = document.querySelector("#craftGold");
const craftRecipeList = document.querySelector("#craftRecipeList");
const fishingPanel = document.querySelector("#fishingPanel");
const fishingClose = document.querySelector("#fishingClose");
const fishingStatus = document.querySelector("#fishingStatus");
const fishingCatchBtn = document.querySelector("#fishingCatchBtn");
let safeZoneTooltipPinTimer = null;

const TILE_SIZE = 32;
const SCI_FI_THEME = "sci-fi";
const NAUTICAL_THEME = "nautical";
const PIRATE_THEME = "pirate";
const ALIEN_THEME = "alien";
const DUNGEON_THEME = "dungeon";
/** Hub landmark tree trunk — same origin as server/src/world.js START_SPAWN. */
const START_SPAWN = Object.freeze({ x: 0, y: 0 });

const CHAT_COMMANDS = [
  { cmd: "/sci",    desc: "Teleport to the orbital square" },
  { cmd: "/stuck",  desc: "Teleport to spawn if stuck" },
  { cmd: "/home",   desc: "Teleport to your house" },
  { cmd: "/w ",     desc: "Whisper: /w name message" },
  { cmd: "/p ",     desc: "Party chat: /p message" },
  { cmd: "/dance",  kind: "dance", desc: "Do a little dance" },
  { cmd: "/wave",   kind: "wave",  desc: "Wave to nearby players" },
  { cmd: "/laugh",  kind: "laugh", desc: "Laugh out loud" },
  { cmd: "/cry",    kind: "cry",   desc: "Cry dramatically" },
  { cmd: "/cheer",  kind: "cheer", desc: "Cheer!" },
  { cmd: "/bow",    kind: "bow",   desc: "Bow respectfully" },
];

let cmdPaletteActiveIdx = -1;
let cmdPaletteFiltered = [];

function updateCmdPalette() {
  const palette = document.getElementById("cmdPalette");
  if (!palette) return;
  const val = chatInput?.value || "";
  if (!val.startsWith("/")) {
    palette.classList.add("hidden");
    return;
  }
  const lower = val.toLowerCase();
  cmdPaletteFiltered = CHAT_COMMANDS.filter((c) => c.cmd.startsWith(lower));
  if (!cmdPaletteFiltered.length) {
    palette.classList.add("hidden");
    return;
  }
  cmdPaletteActiveIdx = Math.max(-1, Math.min(cmdPaletteActiveIdx, cmdPaletteFiltered.length - 1));
  palette.innerHTML = cmdPaletteFiltered
    .map((c, i) =>
      `<div class="cmd-palette-item${i === cmdPaletteActiveIdx ? " active" : ""}" data-idx="${i}" role="option">` +
      `<span class="cmd-palette-name">${c.cmd}</span>` +
      `<span class="cmd-palette-desc">${c.desc}</span>` +
      `</div>`
    )
    .join("");
  palette.classList.remove("hidden");
  palette.querySelectorAll(".cmd-palette-item").forEach((el) => {
    el.addEventListener("mousedown", (e) => {
      e.preventDefault();
      const idx = Number(el.dataset.idx);
      if (cmdPaletteFiltered[idx]) {
        if (chatInput) chatInput.value = cmdPaletteFiltered[idx].cmd;
        hideCmdPalette();
        chatInput?.focus();
      }
    });
  });
}

function hideCmdPalette() {
  const palette = document.getElementById("cmdPalette");
  if (palette) palette.classList.add("hidden");
  cmdPaletteActiveIdx = -1;
  cmdPaletteFiltered = [];
}


function southDoorTilesWideBuilding(building) {
  const iw = Math.max(3, Math.floor(Number(building?.w)));
  return iw % 2 === 0 ? 2 : 1;
}

function southDoorAnchorWorldClient(building) {
  const bw = Math.max(3, Math.floor(Number(building?.w)));
  const bx = Math.floor(building.x);
  if (bw % 2 === 1) return bx + (bw - 1) / 2 + 0.5;
  return (bx + bw / 2 - 1 + bx + bw / 2) / 2 + 0.5;
}

function façadeDoorPxFromBuilding(building, faceWidthPx) {
  const span = southDoorTilesWideBuilding(building);
  return Math.max(TILE_SIZE * span, Math.round(faceWidthPx * 0.1 * span));
}

/** Mirrors server/src/world.js STARTING_AREA — combat-disabled plaza only */
const STARTING_SAFE_ZONE = { x: 0, y: 0, radius: 26 };
/** Matches server SPELL_DAMAGE_PROFILES.consecration.radius */
const CONSECRATION_RADIUS_TILES = 4.6;
const BUY_HOUSE_INTERACT_RADIUS = 8;
/** World-tile radius: small hover tooltip only when pointer is near the tree sprite. */
const INTERIOR_HOME_TREE_HIT_RADIUS_TILES = 0.55;
/** World-tile radius for click-to-teleport (generous; server validates click position). */
const INTERIOR_HOME_TREE_CLICK_RADIUS_TILES = 1.45;
/** World-tile radius for clicking the interior chest to open storage. */
const INTERIOR_HOUSE_CHEST_CLICK_RADIUS_TILES = 0.72;
/** Tooltip appears only when near the chest sprite. */
const INTERIOR_HOUSE_CHEST_TOOLTIP_RADIUS_TILES = 0.58;
const HOUSE_CHEST_SLOTS = 10;
/** Must match server INTERACT_RADIUS + small margin */
const WORLD_CHEST_LOOT_RADIUS_TILES = 2.1;
const TRADER_CLICK_HIT_RADIUS = 3.6;
const TRADER_CLICK_PLAYER_RADIUS = 8;
/** Trader caravan props — positions MUST match isTrader NPC homeX/homeY in server/src/npcs.js */
const TRADER_CARAVAN_SPOTS = [
  { x: -40, y: -10 },
  { x: 40, y: -10 },
  { x: -26, y: 44 },
  { x: 28, y: 50 }
];

const CHUNK_SIZE = 16;
const chunkCanvasCache = new Map();
const MAX_CHUNKS_PER_REQUEST = 144;
const CLIENT_PLAYER_SPEED = 5.2;
const CLIENT_SHIP_TURN_SPEED = 2.65;
const SAIL_ANGLE_LIMIT = 1.2;
const SAIL_TRIM_SPEED = 1.35;
const LOCAL_CORRECTION_DEADZONE_TILES = 0.65;
const LOCAL_CORRECTION_BLEND_THRESHOLD_TILES = 1.35;
const LOCAL_CORRECTION_SNAP_TILES = 3.0;
const SHIP_STATION_INTERACT_RADIUS = 1.35;
/** Must match server/src/index.js SWIM_SPEED_MULT */
const CLIENT_SWIM_SPEED_MULT = 0.38;

const TALENT_TREES = {
  mage: [
    { name: "Fire", spells: [
      { id: "fireball",   name: "Fireball",    desc: "Hurl a ball of flame at enemies" },
      { id: "fire_nova",  name: "Fire Nova",   desc: "Burst of fire around you" },
      { id: "inferno",    name: "Inferno",     desc: "Channel a cone of scorching flame" }
    ]},
    { name: "Frost", spells: [
      { id: "ice_shard",      name: "Ice Shard",      desc: "Frost bolt that slows enemies" },
      { id: "frost_barrier",  name: "Frost Barrier",  desc: "Ice shield absorbs incoming damage" },
      { id: "blizzard",       name: "Blizzard",       desc: "AoE frost storm at target location" }
    ]},
    { name: "Arcane", spells: [
      { id: "arcane_bolt",  name: "Arcane Bolt",  desc: "Fast-moving arcane projectile" },
      { id: "mana_shield",  name: "Mana Shield",  desc: "Convert damage taken to mana loss" },
      { id: "time_warp",    name: "Time Warp",    desc: "Slow all nearby enemies briefly" }
    ]}
  ],
  knight: [
    { name: "Protection", spells: [
      { id: "shield_bash",    name: "Shield Bash",    desc: "Stun an enemy with your shield" },
      { id: "divine_shield",  name: "Divine Shield",  desc: "Brief invincibility bubble" },
      { id: "fortify",        name: "Fortify",        desc: "Massively boost armour temporarily" }
    ]},
    { name: "Retribution", spells: [
      { id: "holy_strike",    name: "Holy Strike",    desc: "Holy-charged powerful melee blow" },
      { id: "consecration",   name: "Consecration",   desc: "Consecrate the ground for ~5s — hurts foes, heals allies in the circle" },
      { id: "divine_wrath",   name: "Divine Wrath",   desc: "Smite enemies in a wide arc" }
    ]},
    { name: "Recovery", spells: [
      { id: "healing_aura",  name: "Healing Aura",  desc: "Regenerate HP over time" },
      { id: "lay_on_hands",  name: "Lay on Hands",  desc: "Large instant self-heal" },
      { id: "battle_cry",    name: "Battle Cry",    desc: "Boost speed and strength briefly" }
    ]}
  ],
  ranger: [
    { name: "Marksmanship", spells: [
      { id: "precise_shot",    name: "Precise Shot",    desc: "High-damage single arrow" },
      { id: "piercing_arrow",  name: "Piercing Arrow",  desc: "Arrow that passes through enemies" },
      { id: "rain_of_arrows",  name: "Rain of Arrows",  desc: "Barrage of arrows over an area" }
    ]},
    { name: "Survival", spells: [
      { id: "caltrops",     name: "Caltrops",    desc: "Drop spikes that slow enemies" },
      { id: "evasion",      name: "Evasion",     desc: "Become hard to hit briefly" },
      { id: "camouflage",   name: "Camouflage",  desc: "Vanish from enemies temporarily" }
    ]},
    { name: "Trickery", spells: [
      { id: "multishot",   name: "Multishot",   desc: "Fire three arrows simultaneously" },
      { id: "smoke_bomb",  name: "Smoke Bomb",  desc: "Disorient nearby enemies" },
      { id: "volley",      name: "Volley",      desc: "Rapid burst of arrows" }
    ]}
  ]
};
const PRODUCTION_SERVER_URL = "wss://balathor.click/ws";
/** Hosts that no longer serve the realm; saved URLs pointing at them are discarded. */
const RETIRED_SERVER_HOSTS = new Set(["balathor.edmundmurphy.com"]);
const SERVER_URL_STORAGE_KEY = "balathor.serverUrl";
const DEBUG_HUD_STORAGE_KEY  = "balathor.debugHud";
const SAVED_CREDS_COOKIE     = "balathor_creds";
const RECONNECT_DELAYS_MS    = [3000, 5000, 10000, 15000, 30000];
// Declared here (not beside the draggable-panel helpers further down) because
// initDraggablePanels()/makeDraggable() run during wireUi() at boot, well before
// the original declaration site would be initialized — referencing these consts
// from the temporal dead zone threw and aborted the rest of wireUi().
const PANEL_DRAG_HANDLE_SELECTOR =
  ".window-head, .party-panel-head, .chat-head, .progression-head, .menu-head";
const PARTY_PANEL_POS_KEY = "balathor_party_panel_pos";

function setSavedCreds(username, password) {
  const val = encodeURIComponent(username) + ":" + encodeURIComponent(password);
  const exp = new Date(Date.now() + 30 * 864e5).toUTCString();
  document.cookie = `${SAVED_CREDS_COOKIE}=${val};expires=${exp};path=/;SameSite=Strict`;
}

function getSavedCreds() {
  const m = document.cookie.match(/(?:^|;\s*)balathor_creds=([^;]*)/);
  if (!m) return null;
  const sep = m[1].indexOf(":");
  if (sep === -1) return null;
  return {
    username: decodeURIComponent(m[1].slice(0, sep)),
    password: decodeURIComponent(m[1].slice(sep + 1))
  };
}

function clearSavedCreds() {
  document.cookie = `${SAVED_CREDS_COOKIE}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}
const TILE = {
  GRASS: 0,
  TREE: 1,
  WATER: 2,
  STONE: 3,
  PATH: 4,
  FLOWERS: 5,
  DARK_GRASS: 6,
  WALL: 7,
  FLOOR: 8,
  DOOR: 9,
  SAND: 10,
  SNOW: 11,
  LAVA: 12,
  PORTAL: 13,
  CARPET: 14,
  BED: 15,
  TABLE: 16,
  SHELF: 17,
  FIREPLACE: 18,
  CHAIR: 19,
  CHEST: 20,
  HOME_TREE: 21,
  VOID: 22,
  METAL: 23,
  WALKWAY: 24,
  HULL: 25,
  WINDOW: 26,
  ENERGY: 27,
  /** Town road tiers — packed dirt lanes, cobbled streets, flagstone avenues. */
  DIRT: 28,
  COBBLE: 29,
  STONE_ROAD: 30,
  /** Indoor staircase — moves players between house floors. */
  STAIRS: 31
};

/** Local foot collision: mirrors server blocked tiles except WATER (swimmable). */
const CLIENT_BLOCKED_TILES = new Set([
  TILE.WALL,
  TILE.LAVA,
  TILE.BED,
  TILE.TABLE,
  TILE.SHELF,
  TILE.FIREPLACE,
  TILE.CHAIR,
  TILE.CHEST,
  TILE.HOME_TREE,
  TILE.VOID,
  TILE.HULL
]);

/** Mirrors server/src/world.js isBlockedCircle default. */
const PLAYER_COLLISION_RADIUS = 0.28;

/** Mirrors server/src/world.js landmark spawn tree trunk AABB (tile-relative). */
const LANDMARK_SPAWN_TREE_TRUNK_BOUNDS = Object.freeze({
  minX: -0.14,
  maxX: 1.1,
  minY: 2.48,
  maxY: 3.62
});

/** Mirrors server/src/world.js circleIntersectsAxisRect */
function circleIntersectsAxisRect(cx, cy, cr, minX, minY, maxX, maxY) {
  const qx = Math.max(minX, Math.min(cx, maxX));
  const qy = Math.max(minY, Math.min(cy, maxY));
  const dx = cx - qx;
  const dy = cy - qy;
  return dx * dx + dy * dy < cr * cr;
}

function clientLandmarkSpawnTreeTrunkBlocked(worldX, worldY, radius = PLAYER_COLLISION_RADIUS) {
  const lx = worldX - START_SPAWN.x;
  const ly = worldY - START_SPAWN.y;
  const { minX, maxX, minY, maxY } = LANDMARK_SPAWN_TREE_TRUNK_BOUNDS;
  return circleIntersectsAxisRect(lx, ly, radius, minX, minY, maxX, maxY);
}

function clientIsSwimmingAt(wx, wy) {
  if (!clientMovementSampleChunksReady(wx, wy, PLAYER_COLLISION_RADIUS)) {
    return false;
  }
  return getTile(Math.floor(wx), Math.floor(wy)) === TILE.WATER;
}

function clientMovementSampleChunksReady(wx, wy, radius) {
  const points = [
    [wx - radius, wy - radius],
    [wx + radius, wy - radius],
    [wx - radius, wy + radius],
    [wx + radius, wy + radius]
  ];
  for (const [px, py] of points) {
    const tx = Math.floor(px);
    const ty = Math.floor(py);
    const cx = Math.floor(tx / CHUNK_SIZE);
    const cy = Math.floor(ty / CHUNK_SIZE);
    if (!state.chunks.has(chunkKey(cx, cy))) {
      return false;
    }
  }
  return true;
}

/** Mirrors server/src/world.js isBlockedCircle using local chunk tiles. */
function clientIsBlockedCircle(wx, wy, radius = PLAYER_COLLISION_RADIUS) {
  if (clientLandmarkSpawnTreeTrunkBlocked(wx, wy, radius)) {
    return true;
  }
  if (!clientMovementSampleChunksReady(wx, wy, radius)) {
    return false;
  }
  const points = [
    [wx - radius, wy - radius],
    [wx + radius, wy - radius],
    [wx - radius, wy + radius],
    [wx + radius, wy + radius]
  ];
  return points.some(([px, py]) => CLIENT_BLOCKED_TILES.has(getTile(Math.floor(px), Math.floor(py))));
}

function upperCellAt(tx, ty) {
  return state.upperCells.get(`${tx},${ty}`) || null;
}

function isUpperStairsCell(tx, ty) {
  const cell = upperCellAt(tx, ty);
  return Boolean(cell && cell.kind === "stairs");
}

/** Mirrors server isUpperBlockedCircle: layer 1 walks only on deck cells. */
function clientIsUpperBlockedCircle(wx, wy, radius = PLAYER_COLLISION_RADIUS) {
  const points = [
    [wx - radius, wy - radius],
    [wx + radius, wy - radius],
    [wx - radius, wy + radius],
    [wx + radius, wy + radius]
  ];
  return points.some(([px, py]) => !upperCellAt(Math.floor(px), Math.floor(py)));
}

/** Mirrors server planetShipSpriteRadiusTiles / drawPlanetObject sprite size. */
function clientPlanetShipSpriteRadiusTiles(planet) {
  const dataRadius = Number(planet?.radius) || 48;
  const spritePx = Math.max(22, Math.min(76, dataRadius * 1.15));
  return spritePx / TILE_SIZE + 0.34;
}

function clientSpaceObjectBlocksShip(wx, wy) {
  const tx = Math.floor(wx);
  const ty = Math.floor(wy);
  for (const obj of state.spaceObjects.values()) {
    if (!obj || !Number.isFinite(obj.x) || !Number.isFinite(obj.y)) {
      continue;
    }
    if (obj.kind === "station") {
      const halfW = Math.floor(Math.max(1, Number(obj.w || 1)) / 2);
      const halfH = Math.floor(Math.max(1, Number(obj.h || 1)) / 2);
      if (tx >= obj.x - halfW && tx <= obj.x + halfW && ty >= obj.y - halfH && ty <= obj.y + halfH) {
        return true;
      }
    } else if (obj.kind === "planet" || obj.type === "planet") {
      const radius = clientPlanetShipSpriteRadiusTiles(obj);
      const dx = wx - obj.x;
      const dy = wy - obj.y;
      if (dx * dx + dy * dy <= radius * radius) {
        return true;
      }
    }
  }
  return false;
}

function clientIsBlockedForShip(wx, wy) {
  if (clientSpaceObjectBlocksShip(wx, wy)) {
    return true;
  }
  if (isSciFiWorld()) {
    return false;
  }
  if (isNauticalWorld()) {
    return getTile(Math.floor(wx), Math.floor(wy)) !== TILE.WATER;
  }
  const tx = Math.floor(wx);
  const ty = Math.floor(wy);
  const tile = getTile(tx, ty);
  return tile !== TILE.VOID && tile !== TILE.WALKWAY && tile !== TILE.ENERGY;
}

/** Mirrors server/src/world.js isBlockedCircleForShip using loaded local chunks/objects. */
function clientIsBlockedCircleForShip(wx, wy, radius = 0.34) {
  if (!clientMovementSampleChunksReady(wx, wy, radius)) {
    return false;
  }
  const points = [
    [wx - radius, wy - radius],
    [wx + radius, wy - radius],
    [wx - radius, wy + radius],
    [wx + radius, wy + radius]
  ];
  return points.some(([px, py]) => clientIsBlockedForShip(px, py));
}

function clientShipCollisionRadius(ship) {
  if (!isNauticalHull(ship?.hullClass)) return 0.34;
  const layout = getShipLayout(ship);
  return Math.max(2.2, Math.min(6.4, Math.max(layout.deckW, layout.deckH) * 0.26));
}

function clientIsBlockedCircleByShip(wx, wy, radius, movingShip) {
  const movingId = typeof movingShip?.id === "string" ? movingShip.id : null;
  const seen = new Set();
  for (const other of state.players.values()) {
    const ship = other?.ship;
    if (!ship || ship === movingShip) continue;
    if (movingId && ship.id === movingId) continue;
    if (ship.id && seen.has(ship.id)) continue;
    if (ship.id) seen.add(ship.id);
    const center = shipCenter(ship, other);
    if (!Number.isFinite(center.x) || !Number.isFinite(center.y)) continue;
    const otherRadius = clientShipCollisionRadius(ship);
    if (Math.hypot(wx - center.x, wy - center.y) < radius + otherRadius) {
      return true;
    }
  }
  return false;
}

/** Mirrors server/src/index.js on-foot movement: X axis first, then Y with updated X. */
function clientTryFootMove(rx, ry, stepX, stepY) {
  const nextX = rx + stepX;
  const nextY = ry + stepY;
  let x = rx;
  let y = ry;
  const blocked = state.predictedLayer === 1 ? clientIsUpperBlockedCircle : clientIsBlockedCircle;
  if (!blocked(nextX, ry)) {
    x = nextX;
  }
  if (!blocked(x, nextY)) {
    y = nextY;
  }
  if (x !== rx || y !== ry) {
    return { x, y, moved: true };
  }
  return { x: rx, y: ry, moved: false };
}

/**
 * Mirrors the server's town layer transition: leaving a stair cell decides the
 * layer from the destination tile (deck cell → 1, anything else → 0).
 */
let _predOnUpperStairs = false;
let _predLayerTileKey = "";
function predictTownLayer(rx, ry) {
  const tx = Math.floor(rx);
  const ty = Math.floor(ry);
  const key = `${tx},${ty}`;
  if (_predLayerTileKey !== key) {
    const onStairs = isUpperStairsCell(tx, ty);
    if (_predOnUpperStairs && !onStairs) {
      state.predictedLayer = upperCellAt(tx, ty) ? 1 : 0;
    }
    _predOnUpperStairs = onStairs;
    _predLayerTileKey = key;
  }
  if (state.predictedLayer === 1 && !upperCellAt(tx, ty)) {
    state.predictedLayer = 0;
  }
}

/** Mirrors server/src/index.js getBuildingPrice */
const BUILDING_TYPE_PRICES = { hut: 200, treehouse: 350, house: 500, big_house: 900, castle: 2000 };

const RARITY_ICON_COLORS = {
  common:    "#4ade80",
  uncommon:  "#22d3ee",
  rare:      "#60a5fa",
  epic:      "#c084fc",
  legendary: "#f97316",
  mythic:    "#e2e8f0",
};
const RARITY_GLOW_COLORS = {
  rare:      "rgba(96,165,250,0.55)",
  epic:      "rgba(192,132,252,0.6)",
  legendary: "rgba(249,115,22,0.65)",
  mythic:    "rgba(226,232,240,0.7)",
};
function rarityIconColor(rarity) {
  return RARITY_ICON_COLORS[rarity] || RARITY_ICON_COLORS.common;
}

function isSciFiWorld() {
  return state.worldTheme === SCI_FI_THEME || state.worldTheme === ALIEN_THEME;
}

function isNauticalWorld() {
  return state.worldTheme === NAUTICAL_THEME || state.worldTheme === PIRATE_THEME;
}

function isShipNavWorld() {
  return isSciFiWorld() || isNauticalWorld();
}

function isNauticalHull(hullClass) {
  return hullClass === "sloop" || hullClass === "brig" || hullClass === "galleon" || hullClass === "manowar";
}

function isPlanetSurfaceWorld() {
  return state.worldTheme === ALIEN_THEME;
}

function displayItemName(item) {
  if (!item) {
    return "Item";
  }
  if (isNauticalWorld()) {
    if (item.type === "weapon") {
      const style = item.visual?.weaponStyle || "";
      if (item.weaponKind === "sword") return style === "mace" || style === "heavy" ? "Deck Club" : "Corsair Rapier";
      if (item.weaponKind === "bow") return style === "heavy" || style === "rail" ? "Deck Rifle" : "Flintlock";
      if (item.weaponKind === "staff") return style === "dark" || style === "spectral" ? "Tide Charm" : "Storm Lantern";
    }
    if (item.type === "armor") return "Buccaneer Coat";
    if (item.type === "ring") return "Sailor's Charm";
    if (item.type === "potion") return "Grog Flask";
    if (item.type === "ship") return item.name || "Harbour Sloop";
    if (item.type === "ship_upgrade") return item.name || "Ship Fitting";
    return item.name || "Item";
  }
  if (!isSciFiWorld()) {
    return item.name || "Item";
  }
  if (item.type === "weapon") {
    if (typeof item.templateId === "string" && item.templateId.startsWith("scifi_")) return item.name || "Sci-fi Weapon";
    if (item.weaponKind === "sword") return item.name?.includes("☆") ? item.name : "Lightsaber";
    if (item.weaponKind === "bow") return "Blaster Carbine";
    if (item.weaponKind === "staff") return "Laser Rifle";
  }
  if (item.type === "armor") {
    if (typeof item.templateId === "string" && item.templateId.startsWith("scifi_")) return item.name || "Exo Armor";
    return "Exo Armor";
  }
  if (item.type === "ring") {
    return "Phase Ring";
  }
  if (item.type === "potion") {
    return "Stim Capsule";
  }
  if (item.type === "ship") {
    return item.name || "Dock Skiff";
  }
  if (item.type === "ship_upgrade") {
    return item.name || "Ship upgrade";
  }
  return item.name || "Item";
}

function displayItemIconClass(item) {
  if (!item) {
    return "generic";
  }
  if (isNauticalWorld()) {
    if (item.type === "weapon") {
      if (item.weaponKind === "sword") return "rapier";
      if (item.weaponKind === "bow") return "flintlock";
      if (item.weaponKind === "staff") return "lantern";
    }
    if (item.type === "armor") return "pirate-coat";
    if (item.type === "ship" || item.type === "ship_upgrade") return "ship";
    return item.icon || item.type || "generic";
  }
  if (!isSciFiWorld()) {
    return item.icon || item.type || "generic";
  }
  if (item.type === "weapon") {
    if (item.weaponKind === "sword") return "lightsaber";
    if (item.weaponKind === "bow") return "blaster";
    if (item.weaponKind === "staff") return "laser-rifle";
  }
  if (item.type === "armor") {
    return "exo-armor";
  }
  if (item.type === "ship") {
    return "ship";
  }
  if (item.type === "ship_upgrade") {
    return "ship";
  }
  return item.icon || item.type || "generic";
}

function displayTalentInfo(spell, classId) {
  if (!spell) {
    return { name: "Talent", desc: "" };
  }
  if (isNauticalWorld()) {
    const pirateTrees = {
      mage: {
        fireball: { name: "Powder Keg", desc: "Lob an explosive charge at enemies" },
        fire_nova: { name: "Broadside Burst", desc: "Blast powder fire around you" },
        inferno: { name: "Dragon Volley", desc: "Unleash a roaring cone of flame" },
        ice_shard: { name: "Ice Bottle", desc: "Shatter freezing glass that slows targets" },
        frost_barrier: { name: "Tide Ward", desc: "Wrap yourself in a briny barrier" },
        blizzard: { name: "Squall", desc: "Whip up a freezing sea storm" },
        arcane_bolt: { name: "Deepwater Hex", desc: "Fast cursed bolt from the deep" },
        mana_shield: { name: "Captain's Ward", desc: "Turn incoming harm into ward loss" },
        time_warp: { name: "Doldrums", desc: "Drag nearby enemies into sluggish waters" }
      },
      knight: {
        shield_bash: { name: "Boarding Slam", desc: "Stagger a foe with a hard boarding hit" },
        divine_shield: { name: "Captain's Guard", desc: "Brief invincibility behind a sea ward" },
        fortify: { name: "Iron Hull", desc: "Massively toughen your armour for a short time" },
        holy_strike: { name: "Cutlass Lunge", desc: "Drive forward with a powerful thrust" },
        consecration: { name: "Salt Circle", desc: "Mark the deck with a warding circle that harms foes and helps allies" },
        divine_wrath: { name: "Broadside Wrath", desc: "Smash enemies in a wide sweeping arc" },
        healing_aura: { name: "Sea Shanty", desc: "Restore health over time" },
        lay_on_hands: { name: "Rum Rations", desc: "A large instant recovery" },
        battle_cry: { name: "Boarding Cry", desc: "Boost speed and strength briefly" }
      },
      ranger: {
        precise_shot: { name: "Deadeye Shot", desc: "High-damage aimed firearm shot" },
        piercing_arrow: { name: "Hull-Piercer", desc: "A shot that tears through enemies" },
        rain_of_arrows: { name: "Pistol Barrage", desc: "Rake an area with pirate gunfire" },
        caltrops: { name: "Deck Tacks", desc: "Scatter sharp tacks that slow enemies" },
        evasion: { name: "Sea Legs", desc: "Briefly become hard to hit" },
        camouflage: { name: "Fog Veil", desc: "Disappear into a bank of sea fog" },
        multishot: { name: "Triple Flint", desc: "Fire three quick shots at once" },
        smoke_bomb: { name: "Powder Smoke", desc: "Blind and disorient nearby enemies" },
        volley: { name: "Grapeshot", desc: "Rapid burst of pirate gunfire" }
      }
    };
    return pirateTrees[classId]?.[spell.id] || spell;
  }
  if (!isSciFiWorld()) {
    return spell;
  }

  const sciFiTrees = {
    mage: {
      fireball: { name: "Plasma Burst", desc: "Launch a hot plasma shot at enemies" },
      fire_nova: { name: "Flare Ring", desc: "Detonate a ring of thermal sparks around you" },
      inferno: { name: "Fusion Beam", desc: "Channel a searing beam across a cone" },
      ice_shard: { name: "Cryo Dart", desc: "Piercing cryo shot that slows targets" },
      frost_barrier: { name: "Shield Matrix", desc: "Project a barrier that absorbs damage" },
      blizzard: { name: "Ion Storm", desc: "Blanket an area in crackling ion fire" },
      arcane_bolt: { name: "Photon Bolt", desc: "Fast-moving bolt of pure energy" },
      mana_shield: { name: "Flux Shield", desc: "Convert damage into shield drain" },
      time_warp: { name: "Phase Warp", desc: "Slow nearby enemies through a phase pulse" }
    },
    knight: {
      shield_bash: { name: "Aegis Strike", desc: "Stagger foes with a charged shield hit" },
      divine_shield: { name: "Barrier Dome", desc: "Brief invincibility field" },
      fortify: { name: "Reinforce", desc: "Massively boost armour temporarily" },
      holy_strike: { name: "Pulse Slash", desc: "High-energy close-range strike" },
      consecration: { name: "Overcharge Field", desc: "Area field that harms foes and restores allies" },
      divine_wrath: { name: "Nova Smite", desc: "Smite enemies in a wide arc" },
      healing_aura: { name: "Repair Aura", desc: "Regenerate HP over time" },
      lay_on_hands: { name: "Emergency Patch", desc: "Large instant self-repair" },
      battle_cry: { name: "Command Burst", desc: "Boost speed and strength briefly" }
    },
    ranger: {
      precise_shot: { name: "Rail Shot", desc: "High-damage single rail shot" },
      piercing_arrow: { name: "Piercing Pulse", desc: "Energy shot that passes through enemies" },
      rain_of_arrows: { name: "Drone Barrage", desc: "Barrage of targeting drones over an area" },
      caltrops: { name: "Mag Mines", desc: "Deploy mines that slow enemies" },
      evasion: { name: "Afterimage", desc: "Briefly become hard to hit" },
      camouflage: { name: "Signal Ghost", desc: "Vanish from enemies temporarily" },
      multishot: { name: "Tri-Shot", desc: "Fire three energy darts simultaneously" },
      smoke_bomb: { name: "Ion Smoke", desc: "Disorient nearby enemies" },
      volley: { name: "Pulse Volley", desc: "Rapid burst of shots" }
    }
  };

  return sciFiTrees[classId]?.[spell.id] || spell;
}

function displayTalentTreeName(classId, treeName) {
  if (isNauticalWorld()) {
    const map = {
      mage: { Fire: "Powder", Frost: "Tide", Arcane: "Deep" },
      knight: { Protection: "Bulwark", Retribution: "Boarding", Recovery: "Crew" },
      ranger: { Marksmanship: "Gunnery", Survival: "Sealegs", Trickery: "Privateer" }
    };
    return map[classId]?.[treeName] || treeName;
  }
  if (!isSciFiWorld()) {
    return treeName;
  }
  const map = {
    mage: { Fire: "Plasma", Frost: "Cryo", Arcane: "Quantum" },
    knight: { Protection: "Aegis", Retribution: "Nova", Recovery: "Support" },
    ranger: { Marksmanship: "Rail", Survival: "Recon", Trickery: "Ghost" }
  };
  return map[classId]?.[treeName] || treeName;
}

// Client-side furniture catalog (mirrors server FURNITURE_CATALOG — fw/fh needed for rendering).
const CLIENT_FURNITURE_CATALOG = [
  { kind: "bed",         fw: 2, fh: 1, walkable: false },
  { kind: "table",       fw: 2, fh: 1, walkable: false },
  { kind: "chair",       fw: 1, fh: 1, walkable: false },
  { kind: "rug",         fw: 2, fh: 2, walkable: true  },
  { kind: "bookshelf",   fw: 1, fh: 1, walkable: false },
  { kind: "fireplace",   fw: 2, fh: 1, walkable: false },
  { kind: "plant",       fw: 1, fh: 1, walkable: false },
  { kind: "painting",    fw: 1, fh: 1, walkable: true  },
  { kind: "lantern",     fw: 1, fh: 1, walkable: false },
  { kind: "cabinet",     fw: 1, fh: 1, walkable: false },
  { kind: "weapon_rack", fw: 1, fh: 1, walkable: false },
  { kind: "trophy",      fw: 1, fh: 1, walkable: false },
];
function getFurnitureDef(kind) {
  return CLIENT_FURNITURE_CATALOG.find((c) => c.kind === kind) || { fw: 1, fh: 1, walkable: false };
}

const kenneyRpgBase = new Image();
kenneyRpgBase.src = "./assets/kenney-rpg-base.png";
const KENNEY_TILE_SIZE = 64;
const KENNEY_SHEET_COLUMNS = 20;

const kenneyRoguelike = new Image();
kenneyRoguelike.src = "./assets/kenney-roguelike.png";
const KRL_TILE = 16;
const KRL_STEP = 17;
const KRL_COLS = 57;

const state = {
  socket: null,
  config: null,
  connected: false,
  joined: false,
  _reconnectAttempt: 0,
  _reconnectTimer: null,
  _manualReconnectRequired: false,
  selfId: null,
  selectedClass: "ranger",
  torsoStyle: "tunic",
  weaponStyle: "classic",
  torsoColor: "#5cc8ff",
  weaponColor: "#ffd166",
  skinColor: "#f0c9a2",
  hairColor: "#202437",
  sizeScale: 1,
  walkStyle: "steady",
  armorColorInGame: "#5cc8ff",
  players: new Map(),
  npcs: new Map(),
  mobs: new Map(),
  caravans: new Map(),
  chests: [],
  groundItems: [],
  inventory: Array(10).fill(null),
  equipment: { weapon: null, body: null, ring1: null, ring2: null },
  ship: null,
  ships: [],
  shipTerminal: null,
  teleportMenu: null,
  warpAnimation: null,
  warpButtonRect: null,
  questOffer: null,
  gold: 0,
  shop: null,
  speechBubbles: new Map(),
  combatFx: [],
  spellFx: [],
  spellCooldowns: new Map(),
  levelUpFx: [],
  portalTransition: null,
  teleportGuardUntil: 0,
  worldTheme: "fantasy",
  /** When true, the world is drawn by the Three.js renderer (render3d.js) instead of canvas 2D. */
  render3D: (() => { try { return localStorage.getItem(RENDER_3D_KEY) === "1"; } catch { return false; } })(),
  chunks: new Map(),
  portals: new Map(),
  caveEntrances: new Map(),
  buildings: new Map(),
  roadsides: new Map(),
  /** Town second-level deck cells (bridges/balconies/stairs) keyed "x,y". */
  upperCells: new Map(),
  /** Predicted sky-promenade layer for the local player (server-confirmed). */
  predictedLayer: 0,
  spaceObjects: new Map(),
  asteroidStates: new Map(),
  benchSitUntil: 0,
  /** Server sends seatBench until local movement clears the pose */
  benchSeatIndefinite: false,
  friends: [],
  party: null,
  chatSubTab: "messages",
  playerContextMenu: null,
  npcContext: null,
  tradePartnerId: null,
  tradeDragInvSlot: null,
  friendsWindowOpen: false,
  partyPanelMinimized: false,
  /** @type {{ start: number, until: number, tx: number, ty: number } | null} */
  fountainToss: null,
  requestedChunks: new Set(),
  population: 0,
  worldTime: { hour: 8, phase: "day" },
  input: { up: false, down: false, left: false, right: false, engage: false, fire: false, repair: false, weaponMode: "laser" },
  inputSeq: 0,
  // 3D view: mouse-look orbit camera + camera-relative WASD intent.
  cam3D: { yaw: Math.PI, pitch: 0.42, dist: 11 },
  move3D: { up: false, down: false, left: false, right: false },
  pointerLocked: false,
  camera: { x: 0, y: 0, rotation: 0 },
  zoom: 1,
  activeServerUrl: "",
  authenticated: false,
  menuOpen: false,
  chatMinimized: false,
  progressionMinimized: false,
  activeWindow: null,
  buildingOwnership: new Map(),
  buyHouseOffer: null,
  pendingCompanionInvite: null,
  groupDungeonOffer: null,
  activeGroupDungeon: null, // { dungeonId, dungeonName, instId, partySize, bossName, bossDefeated }
  groupDungeonAoe: null,    // { bossX, bossY, radius, until }
  traderNpcId: null,
  traderItems: [],
  quests: [],
  lastViewSentAt: 0,
  lastFrame: performance.now(),
  debugHud: localStorage.getItem(DEBUG_HUD_STORAGE_KEY) === "1",
  clientFps: 0,
  debugRttMs: null,
  debugServerSimHz: null,
  debugTickRate: null,
  debugSnapshotRate: null,
  debugServerTick: null,
  _debugFpsFrames: 0,
  _debugFpsWindowStart: performance.now(),
  _debugLastPingAt: 0,
  hoverTooltipText: "",
  hoverTooltipX: 0,
  hoverTooltipY: 0,
  hoverTooltipSmall: false,
  pubPassoutUntil: 0,
  houseChestSlots: null,
  houseChestBuildingKey: null,
  /** Until this time (performance.now()), self draws home-teleport hand cast */
  pendingHomeTeleportUntil: 0,
  /** Full-screen blackout after choosing “make rumpi pumpi” with your partner at home */
  intimateBlackoutUntil: 0,
  /** After waking, keep the companion posed in bed for a short beat */
  morningAfterCompanionBedUntil: 0,
  /** @type {{ sessionId: string, totalShafts: number, beatIntervalMs: number, windowMs: number, shaft: number, beatStartedAt: number, done: boolean, lastQuality: string|null, lastGold: number } | null} */
  fletchingGame: null,
  /** Placed furniture for the current interior (array of {id,kind,lx,ly}). */
  houseFurniture: [],
  /** Owned-but-unplaced furniture pieces from the self snapshot. */
  ownedFurniture: [],
  /** While placing furniture: { piece, templateIdx } or null. */
  decorateMode: null,
  /** Resource nodes from server: Map<nodeId, {id,defId,name,x,y,depleted,professionId,toolKind,tier}> */
  resourceNodes: new Map(),
  /** Crafting stations (from welcome message) */
  craftStations: [],
  /** Current craft station session { stationId, stationName, kind, recipes } or null */
  craftSession: null,
  /** Fishing state: null | { phase: "cast"|"bite"|"catch", biteAt: number, windowUntil: number } */
  fishingState: null,
  /** Gathering progress: null | { nodeId, nodeName, startAt, durationMs } */
  gatherProgress: null,
  /** Profession data from server { [id]: { id, level, xp, xpToNext, maxLevel } } */
  professions: {},
  /** Active food buffs: [{ stat, amount, expiresAt }] */
  foodBuffs: []
};

function syncMobileControlsVisibility() {
  const inGame = Boolean(state.joined && !state.menuOpen);
  document.body.classList.toggle("in-game", inGame);
  if (!mobileControls) {
    return;
  }
  const show = Boolean(isMobile && inGame);
  mobileControls.classList.toggle("hidden", !show);
  mobileControls.setAttribute("aria-hidden", show ? "false" : "true");
  if (show && typeof globalThis.__balathorRedrawJoystick === "function") {
    requestAnimationFrame(() => globalThis.__balathorRedrawJoystick());
  }
}

function wireTapActivate(el, handler) {
  globalThis.BalathorMobileTouch?.wireInstantTap(el, handler);
}

const SPEECH_BUBBLE_MS = 5200;
const VIEW_SEND_INTERVAL_MS = 350;

function syncDebugToggleButton() {
  if (!debugToggleButton) {
    return;
  }
  debugToggleButton.setAttribute("aria-pressed", String(state.debugHud));
  debugToggleButton.textContent = state.debugHud ? "Debug overlay: On" : "Debug overlay: Off";
}

function updateClientFps(now) {
  state._debugFpsFrames += 1;
  const elapsed = now - state._debugFpsWindowStart;
  if (elapsed >= 450) {
    state.clientFps = Math.round((state._debugFpsFrames * 1000) / elapsed);
    state._debugFpsFrames = 0;
    state._debugFpsWindowStart = now;
  }
}

function maybeSendDebugPing(now) {
  if (!state.socket || state.socket.readyState !== WebSocket.OPEN || !state.debugHud) {
    return;
  }
  if (now - state._debugLastPingAt < 850) {
    return;
  }
  state._debugLastPingAt = now;
  send({ type: "ping", t: performance.now() });
}

function drawDebugHud() {
  if (!state.debugHud) {
    return;
  }

  const self = state.players.get(state.selfId);
  const posLabel = self
    ? `Map: ${Math.round(self.renderX)}, ${Math.round(self.renderY)} (chunk ${Math.floor(self.renderX / CHUNK_SIZE)}, ${Math.floor(self.renderY / CHUNK_SIZE)})`
    : "Map: —";
  const themeLabel = isNauticalWorld()
    ? "Realm: ocean"
    : isSciFiWorld()
      ? "Realm: sci-fi"
      : "Realm: fantasy";

  const simLabel =
    typeof state.debugServerSimHz === "number" && Number.isFinite(state.debugServerSimHz)
      ? `${state.debugServerSimHz.toFixed(1)} Hz`
      : "—";

  const targetSim =
    typeof state.debugTickRate === "number"
      ? ` (target ${state.debugTickRate} Hz)`
      : "";

  const snapLabel =
    typeof state.debugSnapshotRate === "number" ? `${state.debugSnapshotRate}/s` : "—";

  const rtt =
    typeof state.debugRttMs === "number" && Number.isFinite(state.debugRttMs)
      ? `${Math.round(state.debugRttMs)} ms`
      : "—";

  const tickLabel =
    typeof state.debugServerTick === "number" ? String(state.debugServerTick) : "—";

  const lines = [
    `FPS (client): ${state.clientFps || "—"}`,
    `Sim rate (srv): ${simLabel}${targetSim}`,
    `Snapshots (srv): ${snapLabel}`,
    `RTT: ${rtt}`,
    `Server tick: ${tickLabel}`,
    posLabel,
    themeLabel
  ];

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const pad = 14;
  const lineHeight = 18;
  const w = 292;
  const h = pad * 2 + lines.length * lineHeight;
  ctx.fillStyle = "rgba(12, 16, 24, 0.78)";
  ctx.strokeStyle = "rgba(255, 209, 102, 0.35)";
  ctx.lineWidth = 1;
  const bx = 12;
  const by = 12;
  ctx.fillRect(bx, by, w, h);
  ctx.strokeRect(bx, by, w, h);

  ctx.fillStyle = "#e8eef8";
  ctx.font = "13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  let y = by + pad;
  for (const line of lines) {
    ctx.fillText(line, bx + pad, y);
    y += lineHeight;
  }
  ctx.restore();
}

const keys = new Map([
  ["w", "up"],
  ["arrowup", "up"],
  ["s", "down"],
  ["arrowdown", "down"],
  ["a", "left"],
  ["arrowleft", "left"],
  ["d", "right"],
  ["arrowright", "right"]
]);

const tilePalette = {
  [TILE.GRASS]: ["#4f8b49", "#6ba85c", "#35723d"],
  [TILE.DARK_GRASS]: ["#315f45", "#49775a", "#254a38"],
  [TILE.TREE]: ["#315f45", "#2f7a4e", "#6c4b2e"],
  [TILE.WATER]: ["#2f7ea7", "#4aa6c7", "#1f5a82"],
  [TILE.STONE]: ["#858d92", "#b5b8b2", "#5d6870"],
  [TILE.PATH]: ["#9c7c4a", "#c3a069", "#6f5537"],
  [TILE.FLOWERS]: ["#4f8b49", "#f2d46f", "#de6f99"],
  [TILE.WALL]: ["#6b5040", "#8c7060", "#4a3028"],
  [TILE.FLOOR]: ["#9a7c5a", "#b09070", "#7a5c40"],
  [TILE.DOOR]: ["#5c3520", "#7a4a2a", "#3c2010"],
  [TILE.SAND]: ["#caa35e", "#e0c782", "#9b7745"],
  [TILE.SNOW]: ["#d7e7ee", "#f7fbff", "#9eb9c8"],
  [TILE.LAVA]: ["#4a1b20", "#e0582c", "#ffd06a"],
  [TILE.PORTAL]: ["#241844", "#75f0ff", "#f87dff"],
  [TILE.CARPET]: ["#7b2e3a", "#b84f58", "#53212b"],
  [TILE.BED]: ["#4b6d88", "#8fb8d8", "#2d3e56"],
  [TILE.TABLE]: ["#6c4528", "#9b6a3e", "#3f291c"],
  [TILE.SHELF]: ["#5a3824", "#b8844d", "#2b1a10"],
  [TILE.FIREPLACE]: ["#3a2820", "#e05010", "#ffa040"],
  [TILE.CHAIR]: ["#5f3d24", "#8b5f3e", "#352010"],
  [TILE.CHEST]: ["#4a3018", "#7a5230", "#d4af37"],
  [TILE.HOME_TREE]: ["#315f45", "#2f7a4e", "#6c4b2e"],
  [TILE.DIRT]: ["#a98a58", "#c9ab78", "#7c6240"],
  [TILE.COBBLE]: ["#9b948a", "#c2bcae", "#6f6960"],
  [TILE.STONE_ROAD]: ["#aaa49b", "#d4cec0", "#7d776e"]
};

const sciFiTilePalette = {
  [TILE.GRASS]: ["#2c4b5c", "#5f8ba3", "#183544"],
  [TILE.DARK_GRASS]: ["#203847", "#4c7386", "#13242f"],
  [TILE.TREE]: ["#315f45", "#2f7a4e", "#6c4b2e"],
  [TILE.WATER]: ["#13374d", "#1f7ea7", "#0c2230"],
  [TILE.STONE]: ["#5f7082", "#a8bacf", "#37485a"],
  [TILE.PATH]: ["#273744", "#5f8394", "#182530"],
  [TILE.FLOWERS]: ["#2c4b5c", "#f8d86a", "#7cc7ff"],
  [TILE.WALL]: ["#2d3440", "#61738a", "#141923"],
  [TILE.FLOOR]: ["#394657", "#7c93ab", "#1b2430"],
  [TILE.DOOR]: ["#1b2733", "#67f0ff", "#0d1218"],
  [TILE.SAND]: ["#3d5563", "#9ed1ea", "#223240"],
  [TILE.SNOW]: ["#d5eef8", "#f7fbff", "#9eb9c8"],
  [TILE.LAVA]: ["#4a1b20", "#e0582c", "#ffd06a"],
  [TILE.PORTAL]: ["#10182a", "#67f0ff", "#e48cff"],
  [TILE.CARPET]: ["#223447", "#5f8394", "#101922"],
  [TILE.BED]: ["#415c78", "#8fb8d8", "#223240"],
  [TILE.TABLE]: ["#2f4558", "#6e8aa0", "#17212c"],
  [TILE.SHELF]: ["#32465a", "#98c4da", "#141c26"],
  [TILE.FIREPLACE]: ["#3a2820", "#e05010", "#ffa040"],
  [TILE.CHAIR]: ["#35495c", "#7d9ab1", "#171f28"],
  [TILE.CHEST]: ["#2f3d4d", "#7ec8ff", "#d4af37"],
  [TILE.HOME_TREE]: ["#315f45", "#2f7a4e", "#6c4b2e"],
  [TILE.VOID]: ["#050916", "#0b1226", "#03050c"],
  [TILE.METAL]: ["#4b5a6d", "#9fb8cf", "#263243"],
  [TILE.WALKWAY]: ["#314152", "#7dcfff", "#1a2430"],
  [TILE.HULL]: ["#233041", "#637a93", "#111721"],
  [TILE.WINDOW]: ["#09131f", "#67f0ff", "#d8fbff"],
  [TILE.ENERGY]: ["#103a40", "#67f0ff", "#e8ffff"],
  [TILE.DIRT]: ["#33424e", "#5d7585", "#1f2b34"],
  [TILE.COBBLE]: ["#3a4a58", "#6e8496", "#242f3a"],
  [TILE.STONE_ROAD]: ["#46586a", "#8aa2b8", "#2c3947"]
};

const alienTilePalette = {
  [TILE.GRASS]: ["#193d46", "#3fd39a", "#112832"],
  [TILE.DARK_GRASS]: ["#132833", "#8b5cf6", "#0a1720"],
  [TILE.TREE]: ["#1d3a35", "#e879f9", "#67f0ff"],
  [TILE.WATER]: ["#102440", "#22d3ee", "#c4f1ff"],
  [TILE.STONE]: ["#32324a", "#9ca3af", "#171728"],
  [TILE.PATH]: ["#2c3440", "#7dd3fc", "#141a24"],
  [TILE.FLOWERS]: ["#1d3040", "#f0abfc", "#bef264"],
  [TILE.WALL]: ["#2d3440", "#61738a", "#141923"],
  [TILE.FLOOR]: ["#394657", "#7c93ab", "#1b2430"],
  [TILE.DOOR]: ["#1b2733", "#67f0ff", "#0d1218"],
  [TILE.SAND]: ["#38424c", "#c4b5fd", "#1d2430"],
  [TILE.SNOW]: ["#d8fbff", "#ffffff", "#86dff0"],
  [TILE.LAVA]: ["#381324", "#fb3f70", "#ffd166"],
  [TILE.PORTAL]: ["#071322", "#67f0ff", "#f0abfc"],
  [TILE.CARPET]: ["#223447", "#5f8394", "#101922"],
  [TILE.BED]: ["#415c78", "#8fb8d8", "#223240"],
  [TILE.TABLE]: ["#2f4558", "#6e8aa0", "#17212c"],
  [TILE.SHELF]: ["#32465a", "#98c4da", "#141c26"],
  [TILE.FIREPLACE]: ["#3a2820", "#e05010", "#ffa040"],
  [TILE.CHAIR]: ["#35495c", "#7d9ab1", "#171f28"],
  [TILE.CHEST]: ["#2f3d4d", "#7ec8ff", "#d4af37"],
  [TILE.HOME_TREE]: ["#315f45", "#2f7a4e", "#6c4b2e"],
  [TILE.VOID]: ["#02030a", "#100b22", "#000000"],
  [TILE.METAL]: ["#34425a", "#9fb8cf", "#172334"],
  [TILE.WALKWAY]: ["#273447", "#67f0ff", "#111827"],
  [TILE.HULL]: ["#233041", "#637a93", "#111721"],
  [TILE.WINDOW]: ["#09131f", "#67f0ff", "#d8fbff"],
  [TILE.ENERGY]: ["#15224a", "#a78bfa", "#e9d5ff"],
  [TILE.DIRT]: ["#2f3a44", "#62788a", "#1b2530"],
  [TILE.COBBLE]: ["#363650", "#9ca3af", "#1d1d30"],
  [TILE.STONE_ROAD]: ["#3e3e5a", "#b4bac8", "#252540"]
};

const dungeonTilePalette = {
  ...tilePalette,
  [TILE.VOID]: ["#000000", "#000000", "#000000"],
  [TILE.FLOOR]: ["#2a2420", "#3d342c", "#1a1612"],
  [TILE.WALL]: ["#1a1410", "#2e2620", "#0d0a08"],
  [TILE.STONE]: ["#3a3228", "#524838", "#221c16"],
  [TILE.DARK_GRASS]: ["#252018", "#353028", "#151210"]
};

const nauticalTilePalette = {
  [TILE.GRASS]: ["#3d6b4a", "#5f9a6a", "#2a4f38"],
  [TILE.DARK_GRASS]: ["#2f5a42", "#4a7558", "#1f3d2c"],
  [TILE.TREE]: ["#2f5a42", "#3f7a52", "#5c4028"],
  [TILE.WATER]: ["#1a5f8a", "#2f8fc4", "#0f3d5c"],
  [TILE.STONE]: ["#7a7060", "#b0a590", "#5a5048"],
  [TILE.PATH]: ["#8b6f4a", "#c4a574", "#6b5238"],
  [TILE.FLOWERS]: ["#4f8b49", "#ffd56a", "#ff9f7a"],
  [TILE.WALL]: ["#5a4838", "#7a6048", "#3a2818"],
  [TILE.FLOOR]: ["#9a7c5a", "#b09070", "#7a5c40"],
  [TILE.DOOR]: ["#5c3520", "#7a4a2a", "#3c2010"],
  [TILE.SAND]: ["#d4b87a", "#f0d9a0", "#a88858"],
  [TILE.SNOW]: ["#d7e7ee", "#f7fbff", "#9eb9c8"],
  [TILE.LAVA]: ["#4a1b20", "#e0582c", "#ffd06a"],
  [TILE.PORTAL]: ["#0a2840", "#4ec5ff", "#7af0ff"],
  [TILE.CARPET]: ["#7b2e3a", "#b84f58", "#53212b"],
  [TILE.BED]: ["#4b6d88", "#8fb8d8", "#2d3e56"],
  [TILE.TABLE]: ["#6c4528", "#9b6a3e", "#3f291c"],
  [TILE.SHELF]: ["#5a3824", "#b8844d", "#2b1a10"],
  [TILE.FIREPLACE]: ["#3a2820", "#e05010", "#ffa040"],
  [TILE.CHAIR]: ["#5f3d24", "#8b5f3e", "#352010"],
  [TILE.CHEST]: ["#4a3018", "#7a5230", "#d4af37"],
  [TILE.HOME_TREE]: ["#315f45", "#2f7a4e", "#6c4b2e"],
  [TILE.DIRT]: ["#9a7e52", "#bfa070", "#75603e"],
  [TILE.COBBLE]: ["#948b7c", "#beb4a0", "#6a6356"],
  [TILE.STONE_ROAD]: ["#a39c8e", "#cdc6b4", "#787264"]
};

function getTileColors(tile, theme = state.worldTheme) {
  const themePalette = theme === SCI_FI_THEME
    ? sciFiTilePalette
    : theme === ALIEN_THEME
      ? alienTilePalette
      : theme === DUNGEON_THEME
        ? dungeonTilePalette
        : theme === NAUTICAL_THEME
          ? nauticalTilePalette
          : tilePalette;
  return themePalette[tile] || themePalette[TILE.GRASS];
}

resize();
try {
  wireUi();
} catch (error) {
  console.error("[boot] UI init failed:", error);
}
if (globalThis.BalathorMinigames) {
  BalathorMinigames.init({
    ctx,
    canvas,
    TILE_SIZE,
    camera: state.camera,
    worldToScreenPoint,
    screenEventToWorld,
    send,
    sendInteract,
    appendChat,
    getSelf: () => state.players.get(state.selfId),
    getJoined: () => state.joined,
    getWorldId: () => {
      const self = state.players.get(state.selfId);
      if (!self) return isShipNavWorld() ? (isNauticalWorld() ? "oceanus" : "scifi") : "fantasy";
      if (self.x >= -46000 && self.x <= -40000 && self.y >= -3000 && self.y <= 3000) return "oceanus";
      if (self.x >= 4900 && self.x <= 6800 && Math.abs(self.y) < 80) {
        if (Math.hypot(self.x - 5300, self.y) < 45) return "planet:planet_rust";
      }
      if (isShipNavWorld() || (self.x > 1500 && self.x < 2500 && Math.abs(self.y) < 200)) {
        return isNauticalWorld() ? "oceanus" : "scifi";
      }
      return "fantasy";
    },
    setTooltip: (text, small) => {
      state.hoverTooltipText = text;
      state.hoverTooltipSmall = small;
    }
  });
}
start();
requestAnimationFrame(frame);
setInterval(sendInput, 33);

async function start() {
  try {
    globalThis.__balathorClearChunkCache = () => chunkCanvasCache.clear();
    if (globalThis.TechDungeonSprites) {
      void TechDungeonSprites.load().then((ok) => {
        if (ok) {
          chunkCanvasCache.clear();
        }
      });
    }
    setStatus("Loading realm config");
    state.config = await loadConfig();
    const serverUrl = readSavedServerUrl() || state.config.gameServerUrl;
    setStatus("Connecting to realm");
    connect(serverUrl);
  } catch (error) {
    console.error("[boot] start failed:", error);
    setStatus(`Could not start (${error?.message || "check console"})`);
  }
}

async function loadConfig() {
  const queryServerUrl = new URLSearchParams(location.search).get("gameServerUrl");
  if (queryServerUrl) {
    return {
      gameServerUrl: queryServerUrl
    };
  }

  const fallbackUrl = sameOriginServerUrl() || PRODUCTION_SERVER_URL;
  const sources = ["/config.json", "./config.local.json"];

  for (const source of sources) {
    try {
      const response = await fetchWithTimeout(source, { cache: "no-store" }, 8000);
      if (response.ok) {
        const config = await response.json();
        return {
          gameServerUrl: config.gameServerUrl || fallbackUrl
        };
      }
    } catch {
      // Try the next config source.
    }
  }

  return { gameServerUrl: fallbackUrl };
}

/** ws(s)://<page host>/ws when the page itself is served over http(s); the client host proxies it. */
function sameOriginServerUrl() {
  if (location.protocol !== "http:" && location.protocol !== "https:") return null;
  if (!location.host) return null;
  return `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws`;
}

function readSavedServerUrl() {
  let saved = null;
  try {
    saved = localStorage.getItem(SERVER_URL_STORAGE_KEY);
    if (saved && RETIRED_SERVER_HOSTS.has(new URL(saved).hostname.toLowerCase())) {
      localStorage.removeItem(SERVER_URL_STORAGE_KEY);
      return null;
    }
  } catch {
    return null;
  }
  return saved;
}

function fetchWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

function connect(url) {
  let normalizedUrl;
  try {
    normalizedUrl = normalizeServerUrl(url);
  } catch {
    setStatus("Enter a valid server address");
    return;
  }

  if (state.socket) {
    state.ignoreNextClose = true;
    state.socket.close();
  }

  setStatus("Connecting to realm");
  state.activeServerUrl = normalizedUrl;
  state._manualReconnectRequired = false;
  reconnectButton?.classList.add("hidden");
  const socket = new WebSocket(normalizedUrl);
  state.socket = socket;

  socket.addEventListener("open", () => {
    state.connected = true;
    state._reconnectAttempt = 0;
    clearTimeout(state._reconnectTimer);
    localStorage.setItem(SERVER_URL_STORAGE_KEY, normalizedUrl);

    const saved = getSavedCreds();
    if (saved) {
      usernameInput.value = saved.username;
      passwordInput.value = saved.password;
      setStatus("Logging in");
      loginButton.disabled = true;
      createAccountButton.disabled = true;
      send({ type: "auth", action: "login", username: saved.username, password: saved.password });
    } else {
      setStatus("Connected");
      bootPanel.classList.remove("hidden");
      accountForm.classList.remove("hidden");
      form.classList.add("hidden");
      usernameInput.focus();
    }
  });

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    handleServerMessage(message);
  });

  socket.addEventListener("close", (event) => {
    if (state.ignoreNextClose) {
      state.ignoreNextClose = false;
      return;
    }
    state.connected = false;
    const wasJoined = state.joined;
    // 4001: this account logged in from another window. Never auto-reconnect, or the two
    // windows would keep kicking each other off.
    const replaced = event.code === 4001 || event.reason === "session_replaced";
    const idleClose = replaced || event.code === 4000 || event.reason === "idle_timeout" || state._manualReconnectRequired;
    resetToConnection(replaced ? "Logged in from another window. Press Reconnect to play here." : idleClose ? "Disconnected for inactivity. Press Reconnect to return." : wasJoined ? "Realm connection closed" : "Unable to connect", {
      reconnectOnly: idleClose
    });
    if (idleClose) {
      state._manualReconnectRequired = true;
      clearTimeout(state._reconnectTimer);
      reconnectButton?.classList.remove("hidden");
      return;
    }
    scheduleReconnect(wasJoined);
  });

  socket.addEventListener("error", () => {
    setStatus("Connection failed");
  });
}

function scheduleReconnect(wasJoined) {
  clearTimeout(state._reconnectTimer);
  const attempt = state._reconnectAttempt;
  const delay = RECONNECT_DELAYS_MS[Math.min(attempt, RECONNECT_DELAYS_MS.length - 1)];
  state._reconnectAttempt = attempt + 1;
  const secs = Math.round(delay / 1000);
  setStatus(`${wasJoined ? "Realm connection closed" : "Unable to connect"} — retrying in ${secs}s`);
  state._reconnectTimer = setTimeout(() => {
    if (!state.connected && state.activeServerUrl) {
      connect(state.activeServerUrl);
    }
  }, delay);
}

// The server only re-sends bulky self fields (inventory, equipment, ships, quests, ...)
// when they change, so inventory / panel DOM is rebuilt only when a snapshot carried
// such a field, a cheap self stat changed, any other server message arrived (it may have
// changed UI state), or as a once-a-second backstop.
const SELF_UI_DELTA_FIELDS = ["ship", "ships", "equipment", "inventory", "quests", "professions", "minigameStats", "stats", "talents", "abilityBar", "unlockedWaypoints", "ownedFurniture"];
const SELF_UI_SCALAR_FIELDS = ["gold", "level", "xp", "xpToNext", "statPoints", "talentPoints", "hp", "maxHp", "moveSpeed", "hasMount", "homeBuildingKey"];
const SELF_UI_BACKSTOP_MS = 1000;
const SELF_RESYNC_MIN_INTERVAL_MS = 2000;

function selfSnapshotNeedsUiRender(selfSnap, prevSelf) {
  if (state._selfUiDirty) return true;
  if (performance.now() - (state._selfUiRenderedAt || 0) >= SELF_UI_BACKSTOP_MS) return true;
  if (!selfSnap || !prevSelf) return true;
  for (const field of SELF_UI_DELTA_FIELDS) {
    if (field in selfSnap) return true;
  }
  for (const field of SELF_UI_SCALAR_FIELDS) {
    if (selfSnap[field] !== prevSelf[field]) return true;
  }
  return false;
}

/** Ask for a full self snapshot if our copy is missing the bulky fields (e.g. after a local reset). */
function requestSelfResyncIfIncomplete() {
  const self = state.players.get(state.selfId);
  if (!self || Array.isArray(self.inventory)) return;
  const now = performance.now();
  if (now - (state._selfResyncRequestedAt || 0) < SELF_RESYNC_MIN_INTERVAL_MS) return;
  state._selfResyncRequestedAt = now;
  send({ type: "resyncSelf" });
}

function handleServerMessage(message) {
  if (message.type !== "snapshot" && message.type !== "pong" && message.type !== "chunk") {
    state._selfUiDirty = true;
  }
  if (message.type === "pong") {
    const t = Number(message.t);
    if (Number.isFinite(t)) {
      state.debugRttMs = performance.now() - t;
    }
    if (typeof message.tick === "number") {
      state.debugServerTick = message.tick;
    }
    if (typeof message.tickRate === "number") {
      state.debugTickRate = message.tickRate;
    }
    if (typeof message.snapshotRate === "number") {
      state.debugSnapshotRate = message.snapshotRate;
    }
    if (message.simHz == null || !Number.isFinite(message.simHz)) {
      state.debugServerSimHz = null;
    } else {
      state.debugServerSimHz = message.simHz;
    }
    return;
  }

  if (message.type === "auth") {
    loginButton.disabled = false;
    createAccountButton.disabled = false;
    if (!message.ok) {
      state.authenticated = false;
      setStatus(authErrorText(message.message));
      // Show the form so the player can correct their credentials manually
      bootPanel.classList.remove("hidden");
      accountForm.classList.remove("hidden");
      form.classList.add("hidden");
      usernameInput.focus();
      return;
    }
    // Save credentials to cookie on every successful login
    setSavedCreds(usernameInput.value, passwordInput.value);
    state.authenticated = true;
    accountForm.classList.add("hidden");
    if (!message.hasCharacter) {
      setStatus("Create your character");
      form.classList.remove("hidden");
      nameInput.value = message.username || usernameInput.value || "Wanderer";
      nameInput.focus();
    } else {
      setStatus("Entering realm");
    }
    return;
  }

  if (message.type === "welcome") {
    state.selfId = message.selfId;
    state.joined = true;
    lastSentInputJson = ""; // fresh connection: send current input immediately
    state._reconnectAttempt = 0;
    clearTimeout(state._reconnectTimer);
    setWorldTheme(message.theme);
    update3DToggleVisibility();
    if (state.render3D) set3DMode(true, false);
    if (typeof message.tickRate === "number") {
      state.debugTickRate = message.tickRate;
    }
    if (typeof message.snapshotRate === "number") {
      state.debugSnapshotRate = message.snapshotRate;
    }
    applyWorldTime(message.worldTime);
    // Store waypoint node map for rendering and UI
    if (Array.isArray(message.waypointNodes)) {
      state.waypointNodes = message.waypointNodes;
    }
    // Store craft stations
    if (Array.isArray(message.craftStations)) {
      state.craftStations = message.craftStations;
    }
    bootPanel.classList.add("hidden");
    accountForm.classList.add("hidden");
    form.classList.add("hidden");
    progression.classList.remove("hidden");
    chat.classList.remove("hidden");
    syncMobileControlsVisibility();
    abilityBar.classList.remove("hidden");
    if (isMobile) {
      setChatMinimized(true);
      setProgressionMinimized(true);
    }
    state.camera.x = message.spawn.x * TILE_SIZE;
    state.camera.y = message.spawn.y * TILE_SIZE;
    state.camera.rotation = 0;
    requestVisibleChunks();
    return;
  }

  if (message.type === "teleport") {
    setWorldTheme(message.theme);
    if (message.portalId === "home") {
      state.pendingHomeTeleportUntil = 0;
    }
    const portalTeleport = typeof message.portalId === "string" && message.portalId.startsWith("portal_");
    if (portalTeleport) {
      startPortalTransition(message);
    }
    const self = state.players.get(state.selfId);
    if (self) {
      self.x = message.x;
      self.y = message.y;
      self.targetX = message.x;
      self.targetY = message.y;
      self.renderX = message.x;
      self.renderY = message.y;
      self.renderMoving = false;
      state.benchSitUntil = 0;
      state.benchSeatIndefinite = false;
    }
    state.camera.x = message.x * TILE_SIZE;
    state.camera.y = message.y * TILE_SIZE;
    state.camera.rotation = 0;
    // Teleports always land on the ground layer (stairs included).
    state.predictedLayer = 0;
    _predOnUpperStairs = false;
    _predLayerTileKey = "";
    // Block stale pre-teleport snapshots from snapping the player back
    state.teleportGuardUntil = performance.now() + 700;
    state.requestedChunks.clear();
    chunkCanvasCache.clear();
    clearMovementInput();
    requestVisibleChunks();
    // Clear group dungeon state when exiting (theme flips to fantasy or dungeon)
    if (typeof message.portalId === "string" && message.portalId.includes("_exit_")) {
      state.activeGroupDungeon = null;
      state.groupDungeonAoe = null;
      updateGroupDungeonHud();
    }
    if (!message.skipChat && message.name != null && String(message.name).trim()) {
      appendChat({
        kind: "system",
        name: "Realm",
        text: `Entered ${message.name}`
      });
    }
    return;
  }

  if (message.type === "pubPassout") {
    const d = Number(message.durationMs);
    const ms = Number.isFinite(d) ? Math.max(600, Math.min(8000, d)) : 3000;
    state.pubPassoutUntil = performance.now() + ms;
    return;
  }

  if (message.type === "roadsideRest") {
    if (message.seatBench) {
      state.benchSeatIndefinite = true;
      state.benchSitUntil = 0;
    } else {
      state.benchSeatIndefinite = false;
      const d = Number(message.durationMs);
      const ms = Number.isFinite(d) ? Math.max(400, Math.min(9000, d)) : 2800;
      state.benchSitUntil = performance.now() + ms;
    }
    return;
  }

  if (message.type === "chunk") {
    const key = chunkKey(message.cx, message.cy);
    state.chunks.set(key, message);
    invalidateTileChunkCache();
    chunkCanvasCache.delete(key);
    pruneFarChunks();
    indexChunkPortals(message);
    indexChunkCaveEntrances(message);
    indexChunkBuildings(message);
    indexChunkRoadsides(message);
    indexChunkUpperCells(message);
    indexChunkSpaceObjects(message);
    state.requestedChunks.delete(key);
    return;
  }

  if (globalThis.BalathorMinigames && (
    message.type === "minigameState" ||
    message.type === "minigameEnd" ||
    message.type === "minigameDebuff"
  )) {
    BalathorMinigames.onMessage(message);
    return;
  }

  if (message.type === "talentUpdate") {
    const self = state.players.get(state.selfId);
    if (self) {
      self.talentPoints = message.talentPoints;
      self.talents = message.talents;
      self.abilityBar = message.abilityBar;
      if (state.activeWindow === "talent") renderTalentPanel();
      if (state.activeWindow === "equipment") renderEquipment();
      renderAbilityBar();
    }
    return;
  }

  if (message.type === "snapshot") {
    if (typeof message.tick === "number") {
      state.debugServerTick = message.tick;
    }
    applyWorldTime(message.worldTime);
    state.population = message.population;
    const selfSnap = Array.isArray(message.players) ? message.players.find((p) => p.id === state.selfId) : null;
    const prevSelf = state.players.get(state.selfId);
    const prevSelfScalars = prevSelf ? Object.fromEntries(SELF_UI_SCALAR_FIELDS.map((f) => [f, prevSelf[f]])) : null;
    applySnapshot(message.players);
    requestSelfResyncIfIncomplete();
    applyNpcSnapshot(message.npcs || []);
    applyMobSnapshot(message.mobs || []);
    applyCaravanSnapshot(message.caravans || []);
    applyPartySnapshot(message.party ?? null);
    state.asteroidStates.clear();
    for (const asteroid of message.asteroidStates || []) {
      if (asteroid && asteroid.id) {
        state.asteroidStates.set(String(asteroid.id), asteroid);
      }
    }
    state.chests = message.chests || [];
    state.groundItems = message.groundItems || [];
    updateSelfInventory();
    syncWorldThemeFromSelf();
    if (selfSnapshotNeedsUiRender(selfSnap, prevSelfScalars)) {
      state._selfUiDirty = false;
      state._selfUiRenderedAt = performance.now();
      if (state.activeWindow === "equipment") renderEquipment();
      if (state.activeWindow === "talent") renderTalentPanel();
      if (state.activeWindow === "quests") renderQuestPanel();
      renderBags();
      renderHouseChestPanelIfOpen();
      renderShop();
      if (state.activeWindow === "trader") {
        renderTraderStock();
        renderTraderSellSlots();
      }
    } else {
      renderNearbyLoot();
    }
    renderAbilityBar();
    renderPotionSlot();
    return;
  }

  if (message.type === "shop") {
    state.shop = {
      open: true,
      id: message.id,
      name: message.name || "Trader Shelf",
      buildingName: message.buildingName || "",
      isPub: !!message.isPub,
      shopType: message.shopType || "trade",
      x: message.x,
      y: message.y,
      gold: Number.isFinite(message.gold) ? message.gold : state.gold,
      stock: Array.isArray(message.stock) ? message.stock : []
    };
    state.gold = state.shop.gold;
    renderShop();
    shopPanel?.classList.remove("hidden");
    return;
  }

  if (message.type === "shipTerminal") {
    state.shipTerminal = {
      open: true,
      stationName: message.stationName || "Ship Terminal",
      port: message.port || null,
      activeShipId: typeof message.activeShipId === "string" ? message.activeShipId : null,
      ships: Array.isArray(message.ships) ? message.ships : [],
      partyShips: Array.isArray(message.partyShips) ? message.partyShips : []
    };
    renderShipTerminal();
    shipTerminalPanel?.classList.remove("hidden");
    return;
  }

  if (message.type === "shipTerminalClose") {
    closeShipTerminal();
    return;
  }

  if (message.type === "questOffer") {
    showQuestOffer(message);
    return;
  }

  if (message.type === "teleportMenu") {
    showTeleportMenu(message);
    return;
  }

  if (message.type === "shipWarp") {
    state.warpAnimation = {
      startedAt: performance.now(),
      duration: Math.max(1200, Number(message.durationMs) || 2200),
      color: message.color || "#67f0ff",
      destinationName: message.destinationName || "Unknown"
    };
    return;
  }

  if (message.type === "combat") {
    applyCombatEvent(message);
    // Dying used to just move you to town at full health with no word of what happened.
    if (message.defeated && message.targetKind === "player" && message.targetId === state.selfId) {
      const killer = state.mobs.get(message.attackerId)?.name || state.players.get(message.attackerId)?.name || "";
      state.lastDefeatAt = performance.now();
      appendChat({
        kind: "system",
        name: "Realm",
        text: killer ? `You were defeated by ${killer} and woke up back in town.` : "You were defeated and woke up back in town."
      });
    }
    if (message.attackerId === state.selfId && message.xpGained) {
      if (message.levelsGained > 0) {
        createLevelUpFireworks();
      }
      const goldPart = message.goldGained ? ` +${message.goldGained}g` : "";
      appendChat({
        kind: "system",
        name: "Realm",
        text: message.levelsGained > 0
          ? `Gained ${message.xpGained} XP${goldPart} and reached a new level`
          : `Gained ${message.xpGained} XP${goldPart}`
      });
    }
    return;
  }

  if (message.type === "spaceEvent") {
    appendChat({
      kind: "system",
      name: message.title || "Space Event",
      text: message.message || "Long-range sensors picked up an anomaly."
    });
    return;
  }

  if (message.type === "chatHistory") {
    chatMessages.replaceChildren();
    for (const chatMessage of message.messages) {
      appendChat(chatMessage);
    }
    return;
  }

  if (message.type === "chat") {
    appendChat(message);
    return;
  }

  if (message.type === "houseCompanionChat") {
    const name = typeof message.name === "string" ? message.name : "Companion";
    const text = typeof message.text === "string" ? message.text : "";
    if (text) {
      appendChat({ kind: "npc", name, text });
    }
    return;
  }

  if (message.type === "socialFriendsUpdated") {
    state.friends = Array.isArray(message.friends) ? message.friends : [];
    if (state.chatSubTab === "friends") renderFriendsInto(chatFriendsPane);
    if (state.friendsWindowOpen) renderFriendsInto(friendsWindowList);
    return;
  }

  if (message.type === "socialPartyUpdated") {
    applyPartySnapshot(message.party ?? null);
    return;
  }

  if (message.type === "tradeState") {
    openTradeUi(message.partnerId, message);
    syncTradeUi(message);
    return;
  }

  if (message.type === "tradeClosed") {
    closeTradeUi();
    return;
  }

  if (message.type === "fountainToss") {
    const d = Number(message.durationMs);
    const ms = Number.isFinite(d) ? Math.max(400, Math.min(2200, d)) : 920;
    const tx = Number(message.targetX);
    const ty = Number(message.targetY);
    if (Number.isFinite(tx) && Number.isFinite(ty)) {
      const now = performance.now();
      state.fountainToss = { start: now, until: now + ms, tx, ty };
    }
    return;
  }

  if (message.type === "houseChestState") {
    const bk = typeof message.buildingKey === "string" ? message.buildingKey : null;
    const slots = Array.isArray(message.slots) ? message.slots : [];
    state.houseChestBuildingKey = bk;
    state.houseChestSlots = slots.slice(0, HOUSE_CHEST_SLOTS);
    while (state.houseChestSlots.length < HOUSE_CHEST_SLOTS) {
      state.houseChestSlots.push(null);
    }
    houseChestSection?.classList.remove("hidden");
    setActiveGameWindow("bags");
    renderHouseChestPanel();
    renderBags();
    return;
  }

  if (message.type === "companionOffer") {
    if (
      typeof message.npcId === "string" &&
      Number.isFinite(Number(message.price)) &&
      typeof message.line === "string"
    ) {
      openCompanionInvitePanel({
        npcId: message.npcId,
        npcName: message.npcName || "Someone",
        bondTag: message.bondTag === "bf" ? "bf" : "gf",
        price: Number(message.price),
        line: message.line
      });
    }
    return;
  }

  if (message.type === "traderInventory") {
    state.traderNpcId = message.npcId;
    state.traderItems = message.items || [];
    traderTitle.textContent = message.npcName || "Trader";
    renderTraderStock();
    renderTraderSellSlots();
    setActiveGameWindow("trader");
    return;
  }

  if (message.type === "serverMessage" && state.joined) {
    if (message.message === "chat_too_fast") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: "Slow down before sending another message"
      });
    } else if (message.message === "combat_protected") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: "Combat is disabled inside houses and the central plaza"
      });
    } else if (message.message === "stat_spent") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: `Added a point to ${message.stat}`
      });
    } else if (message.message === "mod_time_set") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: `World time set to ${formatWorldClock(Number(message.hour) || 0)}`
      });
    } else if (message.message === "mod_time_denied") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: "Only moderators can change world time"
      });
    } else if (message.message === "logged_in_elsewhere") {
      state._manualReconnectRequired = true;
      clearTimeout(state._reconnectTimer);
      appendChat({ kind: "system", name: "Realm", text: "This account just logged in from another window." });
    } else if (message.message === "idle_disconnect") {
      state._manualReconnectRequired = true;
      clearTimeout(state._reconnectTimer);
      appendChat({
        kind: "system",
        name: "Realm",
        text: `Disconnected after ${Number(message.idleMinutes) || 30} minutes idle. Use Reconnect to return.`
      });
    } else if (message.message === "inventory_full") {
      appendChat({ kind: "system", name: "Realm", text: "Inventory is full" });
    } else if (message.message === "house_chest_full") {
      appendChat({ kind: "system", name: "Realm", text: "House chest is full" });
    } else if (message.message === "not_enough_gold") {
      appendChat({ kind: "system", name: "Realm", text: "Not enough gold" });
    } else if (message.message === "building_already_have_home") {
      appendChat({ kind: "system", name: "Realm", text: "You already own a home — one per adventurer" });
    } else if (message.message === "building_already_owned") {
      appendChat({ kind: "system", name: "Realm", text: "Someone already owns that home" });
    } else if (message.message === "building_too_far") {
      appendChat({ kind: "system", name: "Realm", text: "Walk up to the home's door or sign to buy it" });
    } else if (message.message === "shop_not_nearby") {
      appendChat({ kind: "system", name: "Realm", text: "Move closer to the shelf" });
    } else if (message.message === "ship_not_nearby") {
      appendChat({ kind: "system", name: "Realm", text: "Move closer to the dock plank" });
    } else if (message.message === "shop_item_missing") {
      appendChat({ kind: "system", name: "Realm", text: "That shelf item is no longer available" });
    } else if (message.message === "shop_bought") {
      appendChat({ kind: "system", name: "Realm", text: `Bought ${message.itemName}` });
    } else if (message.message === "shop_sold") {
      appendChat({ kind: "system", name: "Realm", text: `Sold ${message.itemName}` });
    } else if (message.message === "ship_bought") {
      appendChat({ kind: "system", name: "Realm", text: `Bought ship ${message.itemName}` });
    } else if (message.message === "ship_boarded") {
      appendChat({ kind: "system", name: "Realm", text: `Boarded ${message.shipName || "your ship"}` });
    } else if (message.message === "ship_docked") {
      appendChat({ kind: "system", name: "Realm", text: `Docked ${message.shipName || "your ship"}` });
    } else if (message.message === "ship_hull_damaged") {
      appendChat({ kind: "system", name: "Realm", text: `Hull damaged: ${message.health || 0}/${message.maxHealth || 0}` });
    } else if (message.message === "ship_repair_full") {
      appendChat({ kind: "system", name: "Realm", text: "Hull is already fully repaired." });
    } else if (message.message === "ship_called") {
      appendChat({ kind: "system", name: "Realm", text: `Called ${message.shipName || "your ship"} to the dock` });
    } else if (message.message === "party_teleported_to_ship") {
      appendChat({ kind: "system", name: "Realm", text: `Teleported aboard ${message.shipName || "ship"} (${message.ownerName || "crewmate"})` });
    } else if (message.message === "party_ship_unavailable") {
      appendChat({ kind: "system", name: "Realm", text: "That crewmate's ship is not available." });
    } else if (message.message === "party_ship_full") {
      appendChat({ kind: "system", name: "Realm", text: "That ship cannot host additional crew." });
    } else if (message.message === "party_disembarked") {
      appendChat({ kind: "system", name: "Realm", text: "Disembarked from crewmate's ship" });
    } else if (message.message === "ship_dock_engaged") {
      appendChat({ kind: "system", name: "Realm", text: `Auto-dock engaged — gliding in to ${message.portName || "the pier"}` });
    } else if (message.message === "ship_dock_cancelled") {
      appendChat({ kind: "system", name: "Realm", text: "Auto-dock cancelled — helm control restored" });
    } else if (message.message === "ship_moored") {
      appendChat({ kind: "system", name: "Realm", text: `Moored at ${message.portName || "the pier"} — walk the side plank to step ashore` });
    } else if (message.message === "ship_set_sail") {
      appendChat({ kind: "system", name: "Realm", text: `${message.shipName || "Ship"} casts off — W to throttle up, A/D to steer` });
    } else if (message.message === "ship_crew_dismissed") {
      appendChat({ kind: "system", name: "Realm", text: `${message.crewName || "Crew member"} dismissed — they walk the plank and swim off` });
    } else if (message.message === "ship_crew_not_owner") {
      appendChat({ kind: "system", name: "Realm", text: "Only the captain can dismiss crew" });
    } else if (message.message === "ship_plank_disembarked") {
      appendChat({ kind: "system", name: "Realm", text: `Stepped off ${message.shipName || "the ship"}` });
    } else if (message.message === "ship_plank_overboard") {
      appendChat({ kind: "system", name: "Realm", text: `You walk the plank off ${message.shipName || "your ship"} — it lies at anchor here` });
    } else if (message.message === "ship_dock_not_nearby") {
      appendChat({ kind: "system", name: "Realm", text: "No dock port within range" });
    } else if (message.message === "ship_dock_not_piloting") {
      appendChat({ kind: "system", name: "Realm", text: "Take a pilot station to dock" });
    } else if (message.message === "ship_warp_complete") {
      appendChat({ kind: "system", name: "Realm", text: `Warp arrived at ${message.destination || "destination"}` });
    } else if (message.message === "planet_arrived") {
      appendChat({ kind: "system", name: "Realm", text: `Landed on ${message.planetName || "planet"}` });
    } else if (message.message === "planet_travel_not_in_space") {
      appendChat({ kind: "system", name: "Realm", text: "Board your ship before travelling to a planet" });
    } else if (message.message === "planet_travel_unknown") {
      appendChat({ kind: "system", name: "Realm", text: "Unknown planet" });
    } else if (message.message === "caravan_boarded") {
      appendChat({ kind: "system", name: "Realm", text: `Boarded ${message.caravanName || "caravan"} (${message.fare ?? 0}g) — bound for ${message.destination || "town"}. Tap a movement key to hop off.` });
    } else if (message.message === "caravan_arrived") {
      appendChat({ kind: "system", name: "Realm", text: `Arrived at ${message.destination || "town"} aboard ${message.caravanName || "caravan"}` });
    } else if (message.message === "caravan_disembarked") {
      appendChat({ kind: "system", name: "Realm", text: `Got off ${message.caravanName || "caravan"}` });
    } else if (message.message === "caravan_too_far") {
      appendChat({ kind: "system", name: "Realm", text: "Move closer to the caravan" });
    } else if (message.message === "caravan_too_poor") {
      appendChat({ kind: "system", name: "Realm", text: `Caravan fare is ${message.fare || 0}g — you can't afford it.` });
    } else if (message.message === "caravan_unknown") {
      appendChat({ kind: "system", name: "Realm", text: "That caravan isn't here" });
    } else if (message.message === "teleport_not_here") {
      appendChat({ kind: "system", name: "Realm", text: "No teleporter active here" });
    } else if (message.message === "teleport_unknown") {
      appendChat({ kind: "system", name: "Realm", text: "That destination is offline" });
    } else if (message.message === "teleport_arrived") {
      appendChat({ kind: "system", name: "Realm", text: `Teleported to ${message.destination || "destination"}` });
    } else if (message.message === "ship_station_entered") {
      appendChat({ kind: "system", name: "Realm", text: `Entered ${message.stationName || "ship station"}` });
    } else if (message.message === "ship_station_left") {
      appendChat({ kind: "system", name: "Realm", text: "Left ship station" });
    } else if (message.message === "ship_fixture_used") {
      appendChat({ kind: "system", name: "Realm", text: "Used ship fixture" });
    } else if (message.message === "ship_fish_caught") {
      appendChat({ kind: "system", name: "Realm", text: `Caught fish worth ${message.gold || 0}g` });
    } else if (message.message === "ship_lookout_report") {
      appendChat({ kind: "system", name: "Realm", text: `Lookout: ${message.islandName || "open water"} is about ${message.distance || 0} tiles away` });
    } else if (message.message === "quest_started") {
      appendChat({ kind: "system", name: "Quest", text: `Started: ${message.questTitle || "Quest"}` });
      toggleGameWindow("quests");
    } else if (message.message === "quest_updated") {
      appendChat({ kind: "system", name: "Quest", text: `Updated: ${message.questTitle || "Quest"}` });
    } else if (message.message === "quest_completed") {
      const xp = Number(message.xpGained) || 0;
      const gold = Number(message.goldGained) || 0;
      const line = typeof message.completeLine === "string" ? message.completeLine.trim() : "";
      if (line) {
        appendChat({ kind: "system", name: message.giverName || "Quest", text: `“${line}”` });
      }
      appendChat({ kind: "system", name: "Quest", text: `Completed: ${message.questTitle || "Quest"} (+${xp} XP, +${gold}g)` });
    } else if (message.message === "quest_in_progress") {
      appendChat({ kind: "system", name: "Quest", text: `${message.questTitle || "That quest"} is already in progress` });
      toggleGameWindow("quests");
    } else if (message.message === "quest_abandoned") {
      appendChat({ kind: "system", name: "Quest", text: `Abandoned: ${message.questTitle || "Quest"}` });
    } else if (message.message === "quest_too_far") {
      appendChat({ kind: "system", name: "Quest", text: "Move closer to the quest giver." });
    } else if (message.message === "quest_none") {
      appendChat({ kind: "system", name: "Quest", text: "They have no quest for you right now." });
    } else if (message.message === "profession_learned") {
      appendChat({ kind: "system", name: "Profession", text: `Learned ${message.professionName || "profession"}` });
    } else if (message.message === "profession_unknown") {
      appendChat({ kind: "system", name: "Profession", text: `Learn ${message.professionName || "that profession"} from a trainer first.` });
    } else if (message.message === "ship_already_owned") {
      appendChat({ kind: "system", name: "Realm", text: "You already own a ship." });
    } else if (message.message === "ship_not_owned") {
      appendChat({ kind: "system", name: "Realm", text: "That ship is not registered to your account." });
    } else if (message.message === "item_sold_out") {
      appendChat({ kind: "system", name: "Realm", text: "Item is sold out" });
    } else if (message.message === "item_bought") {
      appendChat({ kind: "system", name: "Realm", text: `Bought ${message.itemName}` });
    } else if (message.message === "item_sold") {
      appendChat({ kind: "system", name: "Realm", text: `Sold ${message.itemName} for ${message.goldGained}g` });
    } else if (message.message === "companion_need_house") {
      appendChat({ kind: "system", name: "Realm", text: "You need to own a house before anyone can move in." });
    } else if (message.message === "companion_already") {
      appendChat({ kind: "system", name: "Realm", text: "You already welcomed someone home." });
    } else if (message.message === "companion_too_far") {
      appendChat({ kind: "system", name: "Realm", text: "Walk closer together and try again." });
    } else if (message.message === "companion_gold") {
      appendChat({ kind: "system", name: "Realm", text: `Not enough gold (needs ${Number(message.price) || 0}g)` });
    } else if (message.message === "companion_unavailable") {
      appendChat({ kind: "system", name: "Realm", text: "That person's path has already changed." });
    } else if (message.message === "house_companion_bad") {
      state.intimateBlackoutUntil = 0;
      appendChat({ kind: "system", name: "Realm", text: "You can only do that with your partner inside your home." });
    } else if (message.message === "companion_gift") {
      appendChat({ kind: "system", name: "Realm", text: `${message.companionName || "Your companion"} slips you a gift: ${message.itemName || "a little something"}` });
    } else if (message.message === "companion_left_home") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: "They pack a small bundle, kiss your cheek once, and slip out the door. Your hearth is yours alone again."
      });
    } else if (message.message === "companion_intimate_ok") {
      state.morningAfterCompanionBedUntil = performance.now() + 42000;
    } else if (message.message === "friend_added") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: `Added ${message.name || "player"} to your friends list.`
      });
    } else if (message.message === "friend_exists") {
      appendChat({ kind: "system", name: "Realm", text: "Already on your friends list." });
    } else if (message.message === "friend_list_full") {
      appendChat({ kind: "system", name: "Realm", text: "Friends list is full." });
    } else if (message.message === "social_too_far") {
      appendChat({ kind: "system", name: "Realm", text: "Move closer to that player." });
    } else if (message.message === "trade_too_far") {
      appendChat({ kind: "system", name: "Realm", text: "Too far to trade." });
    } else if (message.message === "trade_busy") {
      appendChat({ kind: "system", name: "Realm", text: "A trade is already open with that player." });
    } else if (message.message === "trade_done") {
      appendChat({ kind: "system", name: "Realm", text: "Trade completed." });
    } else if (message.message === "trade_failed") {
      appendChat({ kind: "system", name: "Realm", text: "Trade failed — items changed or no space." });
    } else if (message.message === "trade_item_moved" || message.message === "trade_dup_slot") {
      appendChat({ kind: "system", name: "Realm", text: "An offered item changed — the trade was unlocked. Check the offer and lock again." });
    } else if (message.message === "trade_gold_mismatch") {
      appendChat({ kind: "system", name: "Realm", text: "Not enough gold for that offer — the trade was unlocked." });
    } else if (message.message === "trade_incoming") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: `${message.name || "Someone"} wants to trade with you.`
      });
    } else if (message.message === "minigame_need_gold") {
      appendChat({ kind: "system", name: "Realm", text: `You need at least ${message.amount || 1} gold.` });
    } else if (message.message === "minigame_busy") {
      appendChat({ kind: "system", name: "Realm", text: "Finish your current activity first." });
    } else if (message.message === "minigame_knight_only") {
      appendChat({ kind: "system", name: "Realm", text: "Only knights may trial the sanctum ring." });
    } else if (message.message === "minigame_night_only") {
      appendChat({ kind: "system", name: "Realm", text: "The hollow stone only answers at night." });
    } else if (message.message === "minigame_need_ship") {
      appendChat({ kind: "system", name: "Realm", text: "Board your ship to run the asteroid lane." });
    } else if (message.message === "minigame_swim_only") {
      appendChat({ kind: "system", name: "Realm", text: "You must be swimming to tag a buoy." });
    } else if (message.message === "fountain_no_gold") {
      appendChat({ kind: "system", name: "Realm", text: "You need at least 1 gold to toss into the fountain." });
    } else if (message.message === "no_mount") {
      appendChat({ kind: "system", name: "Realm", text: "You don't own a mount. Visit the stable in town." });
    } else if (message.message === "already_have_mount") {
      appendChat({ kind: "system", name: "Realm", text: "You already own a mount." });
    } else if (message.message === "mount_bought") {
      appendChat({ kind: "system", name: "Realm", text: `Bought ${message.itemName}. Press M to mount!` });
    } else if (message.message === "mount_forbidden") {
      appendChat({ kind: "system", name: "Realm", text: "You can't mount here." });
    } else if (message.message === "no_waypoint_nearby") {
      appendChat({ kind: "system", name: "Realm", text: "No waypoint obelisk nearby." });
    } else if (message.message === "waypoint_invalid" || message.message === "waypoint_locked") {
      appendChat({ kind: "system", name: "Realm", text: "That waypoint is not unlocked yet." });
    } else if (message.message === "waypoint_cross_world") {
      appendChat({ kind: "system", name: "Realm", text: "Waypoints only travel within the same world. Use a portal for cross-world travel." });
    } else if (message.message === "pub_need_house") {
      appendChat({
        kind: "system",
        name: "Realm",
        text: "That brew only lets you stagger home — you still need your own doorway first."
      });
    } else if (message.message === "furniture_no_house") {
      appendChat({ kind: "system", name: "Realm", text: "You need to own a house first." });
    } else if (message.message === "furniture_not_owner") {
      appendChat({ kind: "system", name: "Realm", text: "You don't own this building." });
    } else if (message.message === "furniture_not_inside") {
      appendChat({ kind: "system", name: "Realm", text: "You must be inside your house to place furniture." });
    } else if (message.message === "furniture_invalid") {
      appendChat({ kind: "system", name: "Realm", text: "Invalid furniture selection." });
    } else if (message.message === "furniture_out_of_bounds") {
      appendChat({ kind: "system", name: "Realm", text: "Can't place furniture there — too close to the wall." });
    } else if (message.message === "furniture_tile_blocked") {
      appendChat({ kind: "system", name: "Realm", text: "Something is already placed there." });
    } else if (message.message === "furniture_not_found") {
      appendChat({ kind: "system", name: "Realm", text: "Couldn't find that furniture piece." });
    } else if (typeof message.message === "string" && message.message.startsWith("bought_furniture:")) {
      const fname = message.message.slice("bought_furniture:".length);
      appendChat({ kind: "system", name: "Realm", text: `Bought ${fname}. Open your house and press D to decorate!` });
      if (state.activeWindow === "decorate") refreshDecorateOwnedList();
    } else if (SERVER_MESSAGE_TEXT[message.message]) {
      appendChat({ kind: "system", name: "Realm", text: SERVER_MESSAGE_TEXT[message.message](message) });
    } else if (message.itemName) {
      appendChat({ kind: "system", name: "Realm", text: `${message.itemName}` });
    }
  }

  if (message.type === "waypointUpdate") {
    // Server confirmed a new waypoint was discovered or set changed.
    const self = state.players.get(state.selfId);
    if (self && Array.isArray(message.unlockedWaypoints)) {
      self.unlockedWaypoints = message.unlockedWaypoints;
    }
    return;
  }

  if (message.type === "houseFurniture") {
    state.houseFurniture = Array.isArray(message.furniture) ? message.furniture : [];
    // Walk-in house the furniture belongs to: positions are local to its top-left corner.
    state.houseFurnitureKey = typeof message.buildingKey === "string" ? message.buildingKey : null;
    state.houseFurnitureArea = message.area && Number.isFinite(message.area.x) ? message.area : null;
    refreshDecoratePlacedList();
    return;
  }

  if (message.type === "waypointMenu") {
    openWaypointMenu(message);
    return;
  }

  // ── Gathering / fishing / crafting protocol handlers ─────────────────────
  if (message.type === "resourceNodes") {
    if (Array.isArray(message.nodes)) {
      state.resourceNodes.clear();
      for (const n of message.nodes) {
        state.resourceNodes.set(n.id, n);
      }
    }
    return;
  }

  if (message.type === "nodeUpdate") {
    const node = state.resourceNodes.get(message.nodeId);
    if (node) node.depleted = Boolean(message.depleted);
    return;
  }

  if (message.type === "gatherStart") {
    state.gatherProgress = {
      nodeId: message.nodeId,
      nodeName: message.nodeName || "Resource",
      startAt: performance.now(),
      durationMs: message.durationMs || 4000
    };
    return;
  }

  if (message.type === "gatherComplete") {
    state.gatherProgress = null;
    appendChat({ kind: "system", name: "Gather", text: `You gathered: ${message.itemName} (+${message.xpGained} XP)` });
    if (message.profession) updateProfessionState(message.profession);
    return;
  }

  if (message.type === "fishingCast") {
    openFishingPanel();
    state.fishingState = { phase: "cast", biteAt: performance.now() + (message.biteDelayMs || 5000), windowUntil: 0 };
    if (fishingStatus) fishingStatus.textContent = "Line is in the water... waiting for a bite.";
    if (fishingCatchBtn) fishingCatchBtn.classList.add("hidden");
    return;
  }

  if (message.type === "fishingBite") {
    if (state.fishingState) {
      state.fishingState.phase = "bite";
      state.fishingState.windowUntil = performance.now() + (message.windowMs || 2500);
    }
    if (fishingStatus) fishingStatus.textContent = "A bite! Press Catch!";
    if (fishingCatchBtn) fishingCatchBtn.classList.remove("hidden");
    appendChat({ kind: "system", name: "Fishing", text: "You feel a tug on the line!" });
    return;
  }

  if (message.type === "fishingEscape") {
    if (fishingStatus) fishingStatus.textContent = "The fish got away!";
    if (fishingCatchBtn) fishingCatchBtn.classList.add("hidden");
    state.fishingState = null;
    setTimeout(() => closeFishingPanel(), 1400);
    return;
  }

  if (message.type === "fishingCaught") {
    state.fishingState = null;
    if (fishingStatus) fishingStatus.textContent = `Caught: ${message.fishName}!`;
    if (fishingCatchBtn) fishingCatchBtn.classList.add("hidden");
    appendChat({ kind: "system", name: "Fishing", text: `You caught a ${message.fishName}! (+${message.xpGained} XP)` });
    if (message.profession) updateProfessionState(message.profession);
    setTimeout(() => closeFishingPanel(), 1600);
    return;
  }

  if (message.type === "craftStation") {
    state.craftSession = {
      stationId: message.stationId,
      stationName: message.stationName,
      kind: message.kind,
      recipes: message.recipes || []
    };
    openCraftPanel();
    return;
  }

  if (message.type === "craftComplete") {
    appendChat({ kind: "system", name: "Craft", text: `Crafted: ${message.outputName} (+${message.xpGained} XP)` });
    if (message.profession) updateProfessionState(message.profession);
    // Refresh craft panel
    if (craftPanel && !craftPanel.classList.contains("hidden") && state.craftSession) {
      send({ type: "interact" }); // re-open station
    }
    return;
  }

  if (message.type === "professionsData") {
    if (message.professions && typeof message.professions === "object") {
      Object.assign(state.professions, message.professions);
    }
    refreshProfessionsPanel();
    return;
  }

  if (message.type === "foodBuff") {
    const existing = state.foodBuffs.findIndex((b) => b.stat === message.stat);
    const entry = { stat: message.stat, amount: message.amount, expiresAt: Date.now() + (message.durationMs || 180000) };
    if (existing >= 0) state.foodBuffs[existing] = entry;
    else state.foodBuffs.push(entry);
    appendChat({ kind: "system", name: "Food", text: `Buff active: +${message.amount} ${message.stat} for ${Math.round(message.durationMs / 60000)} min` });
    return;
  }

  // ── Group Dungeon protocol handlers ─────────────────────────────────────
  if (message.type === "groupDungeonOffer") {
    openGroupDungeonOffer(message);
    return;
  }

  if (message.type === "groupDungeonEntered") {
    state.activeGroupDungeon = {
      dungeonId:    message.dungeonId,
      dungeonName:  message.dungeonName,
      instId:       message.instId,
      partySize:    message.partySize,
      bossName:     message.bossName,
      bossDefeated: message.bossDefeated || false
    };
    closeGroupDungeonOffer();
    updateGroupDungeonHud();
    return;
  }

  if (message.type === "groupDungeonComplete") {
    if (state.activeGroupDungeon) {
      state.activeGroupDungeon.bossDefeated = true;
    }
    updateGroupDungeonHud();
    showGroupDungeonComplete(message);
    return;
  }

  if (message.type === "groupDungeonAoe") {
    state.groupDungeonAoe = {
      bossX:  message.bossX,
      bossY:  message.bossY,
      radius: message.radius,
      until:  performance.now() + (message.warnMs || 2500)
    };
    return;
  }

  if (message.type === "serverMessage") {
    // Handle gather-specific messages
    if (typeof message.message === "string") {
      if (message.message.startsWith("need_tool:")) {
        const toolKind = message.message.replace("need_tool:", "");
        const names = { fishing_rod: "a Fishing Rod", hatchet: "a Hatchet", sickle: "a Sickle", pickaxe: "a Pickaxe" };
        appendChat({ kind: "system", name: "Gather", text: `You need ${names[toolKind] || toolKind} for this. Buy one from a vendor.` });
        return;
      }
      if (message.message.startsWith("level_too_low:")) {
        const [, profId, tier] = message.message.split(":");
        appendChat({ kind: "system", name: "Gather", text: `You need ${profId} level ${tier} for this.` });
        return;
      }
      if (message.message === "node_depleted") {
        appendChat({ kind: "system", name: "Gather", text: "This node has been depleted. Check back soon." });
        return;
      }
      if (message.message === "food_eaten") {
        appendChat({ kind: "system", name: "Food", text: `Ate ${message.itemName}.` });
        return;
      }
    }
  }

  if (message.type === "arrowPickup") {
    state.fletchingGame = null;
    broadcastSnapshot();
    return;
  }

  if (message.type === "arrowDelivered") {
    return;
  }

  if (message.type === "fletchingMinigame") {
    state.fletchingGame = {
      sessionId: message.sessionId,
      title: message.title || "Fletching",
      product: message.product || "arrows",
      totalShafts: message.totalShafts || 6,
      beatIntervalMs: message.beatIntervalMs || 1600,
      windowMs: message.windowMs || 320,
      shaft: 0,
      beatStartedAt: performance.now(),
      done: false,
      lastQuality: null,
      lastGold: 0
    };
    return;
  }

  if (message.type === "fletchingResult") {
    if (!state.fletchingGame) return;
    state.fletchingGame.lastQuality = message.quality;
    state.fletchingGame.lastGold = message.gold || 0;
    if (message.product) state.fletchingGame.product = message.product;
    if (message.professionName) state.fletchingGame.title = message.professionName;
    state.fletchingGame.shaft = message.shaft || state.fletchingGame.shaft + 1;
    state.fletchingGame.beatStartedAt = performance.now();
    if (message.done) {
      state.fletchingGame.done = true;
      setTimeout(() => { state.fletchingGame = null; }, 2000);
    }
    return;
  }

  if (message.type === "buildingOwnership") {
    state.buildingOwnership.clear();
    for (const [key, ownerName] of Object.entries(message.data)) {
      state.buildingOwnership.set(key, ownerName);
    }
    return;
  }

  if (message.type === "buildingBought") {
    state.buildingOwnership.set(`${message.buildingX},${message.buildingY}`, message.ownerName);
    // Buying a home used to give no confirmation at all: the panel just closed.
    const buyer = state.players.get(state.selfId);
    if (buyer && message.ownerName === buyer.name) {
      const lot = findBuildingLot(message.buildingX, message.buildingY);
      appendChat({ kind: "system", name: "Realm", text: `${lot?.name || "The house"} is yours! Walk in through the door; your chest is inside.` });
    }
    if (
      state.buyHouseOffer &&
      state.buyHouseOffer.buildingX === message.buildingX &&
      state.buyHouseOffer.buildingY === message.buildingY
    ) {
      closeBuyHousePanel();
    }
    return;
  }

  if (message.type === "spellCast") {
    if (message.casterId === state.selfId && message.readyAt) {
      state.spellCooldowns.set(message.spellId, {
        readyAt: Number(message.readyAt),
        cooldownMs: Number(message.cooldownMs || 0)
      });
    }
    state.spellFx.push({
      spellId: message.spellId,
      casterId: message.casterId,
      x: message.x,
      y: message.y,
      facing: message.facing,
      fixedGround: Boolean(message.groundAnchor),
      createdAt: performance.now(),
      ttl: getSpellAnimationConfig(message.spellId)?.ttl || 900
    });
    if (message.casterId && isSciFiWorld()) {
      const caster = state.players.get(message.casterId);
      if (caster && ["holy_strike", "shield_bash", "divine_wrath"].includes(message.spellId)) {
        caster.lastMeleeSwingAt = performance.now();
      }
    }
    return;
  }

  if (message.type === "spellCooldown") {
    state.spellCooldowns.set(message.spellId, {
      readyAt: Number(message.readyAt),
      cooldownMs: Number(message.cooldownMs || 0)
    });
    updateAbilityCooldowns();
    return;
  }
}

// Replies the server sends that used to have no text, so the player got silence (pressing E at
// the vault with no coin, the trophy pedestal with no trophy, a wrong courier stop...).
var SERVER_MESSAGE_TEXT = {
  minigame_no_coin: () => "The vault wants a heavy coin. Find one first.",
  minigame_no_trophy: () => "You have no trophy to display yet. Win one in a minigame.",
  minigame_none: () => "You are not playing a minigame.",
  minigame_start_at_board: () => "Start the biome hunt at the wayfarer's board first.",
  minigame_no_package: () => "You are not carrying a courier package.",
  minigame_courier_wrong_stop: () => "This is not the stop your package is addressed to.",
  minigame_no_crate: () => "You are not carrying a delivery crate.",
  archer_full: () => "That archer already has a full quiver.",
  fletcher_carrying_already: () => "You are already carrying a bundle of arrows.",
  chest_looted: (m) => (m.itemName ? `You found ${m.itemName} in the chest.` : "You open the chest."),
  dungeon_entered: (m) => `You enter ${m.dungeonName || "the dungeon"}.`,
  group_dungeon_cooldown: () => "That dungeon was just run. Try again in a little while.",
  group_dungeon_no_slots: () => "Every instance of that dungeon is busy. Try again soon.",
  no_fishing_session: () => "You are not fishing right now.",
  nothing_nearby: () => "Nothing to use here.",
  whisper_not_found: (m) => `Nobody called ${m.playerName || "that"} is online.`,
  whisper_self: () => "You can't whisper to yourself.",
  party_chat_no_party: () => "You're not in a party with anyone online.",
  chat_unknown_command: () => "Unknown command. Try /w name message, /p message, /home, /stuck, /dance, /wave, /laugh, /cry, /cheer or /bow.",
  chest_empty: () => "That chest is empty.",
  chest_too_far: () => "Move closer to the chest.",
  item_gone: () => "Someone already picked that up.",
  item_too_far: () => "Move closer to pick that up.",
  recipe_unknown: () => "You don't know that recipe.",
  station_not_found: () => "There is no crafting station here.",
  station_too_far: () => "Move closer to the crafting station.",
  ship_crew_no_station: () => "There is no free station for that role on this ship."
};

function authErrorText(message) {
  if (message === "auth_exists") {
    return "That username is already taken";
  }
  if (message === "auth_failed") {
    return "Username or password is wrong";
  }
  if (message === "auth_busy") {
    return "Too many sign-in attempts right now — wait a moment and try again";
  }
  return "Use a valid username and password (password may be empty; very long values are rejected)";
}

function startPortalTransition(message) {
  state.portalTransition = {
    fromX: state.camera.x / TILE_SIZE,
    fromY: state.camera.y / TILE_SIZE,
    toX: message.x,
    toY: message.y,
    color: message.color || "#75f0ff",
    name: message.name || "Portal",
    startedAt: performance.now(),
    duration: 920
  };
}

function applySnapshot(players) {
  const now = performance.now();
  const seen = new Set();

  for (const snapshot of players) {
    seen.add(snapshot.id);
    // The dungeon HUD used to stay up after leaving any way but the exit portal or a clear
    // (recall home, death, the run timing out, relogging outside).
    if (snapshot.id === state.selfId && snapshot.inGroupDungeon === false && state.activeGroupDungeon) {
      state.activeGroupDungeon = null;
      state.groupDungeonAoe = null;
      updateGroupDungeonHud();
    }
    let player = state.players.get(snapshot.id);

    if (!player) {
      player = {
        ...snapshot,
        renderX: snapshot.x,
        renderY: snapshot.y,
        renderMoving: Boolean(snapshot.moving),
        walkPhase: 0,
        targetX: snapshot.x,
        targetY: snapshot.y,
        lastSeen: now
      };
      state.players.set(snapshot.id, player);
      continue;
    }

    // During the post-teleport guard window, ignore snapshot position for the
    // local player — stale server snapshots from before the teleport would
    // otherwise snap renderX/Y back to the old portal position.
    const isSelf = snapshot.id === state.selfId;
    const posGuarded = isSelf && now < state.teleportGuardUntil;
    if (snapshot.ship?.boarded && snapshot.ship.deckMode && player.ship?.boarded && player.ship.deckMode) {
      const oldCenter = shipCenterRaw(player.ship, player);
      const newCenter = shipCenterRaw(snapshot.ship, snapshot);
      const dx = newCenter.x - oldCenter.x;
      const dy = newCenter.y - oldCenter.y;
      if (Number.isFinite(dx) && Number.isFinite(dy) && (dx || dy)) {
        player.renderX += dx;
        player.renderY += dy;
      }
    }
    const prevShip = player.ship;
    Object.assign(player, snapshot, {
      targetX: posGuarded ? player.targetX : snapshot.x,
      targetY: posGuarded ? player.targetY : snapshot.y,
      layer: snapshot.layer === 1 ? 1 : 0,
      renderMoving: Boolean(snapshot.moving),
      lastSeen: now
    });
    if (isSelf && !posGuarded) {
      // Adopt the server's layer except right at a stair cell, where the local
      // prediction is ahead of the snapshot.
      const stx = Math.floor(player.renderX);
      const sty = Math.floor(player.renderY);
      let nearStairs = false;
      for (let oy = -1; oy <= 1 && !nearStairs; oy += 1) {
        for (let ox = -1; ox <= 1; ox += 1) {
          if (isUpperStairsCell(stx + ox, sty + oy)) {
            nearStairs = true;
            break;
          }
        }
      }
      if (!nearStairs && state.predictedLayer !== player.layer) {
        state.predictedLayer = player.layer;
      }
    }
    // Carry ship render-interpolation state across snapshot replaces so hulls
    // glide instead of stepping at the snapshot rate.
    if (player.ship && prevShip && prevShip.id === player.ship.id) {
      player.ship.renderWorldX = prevShip.renderWorldX;
      player.ship.renderWorldY = prevShip.renderWorldY;
      player.ship.renderFacing = prevShip.renderFacing;
    }
  }

  for (const [id] of state.players) {
    if (!seen.has(id)) {
      state.players.delete(id);
    }
  }
}

function updateSelfInventory() {
  const self = state.players.get(state.selfId);
  if (!self) {
    state.inventory = Array(10).fill(null);
    state.equipment = { weapon: null, body: null, ring1: null, ring2: null };
    state.ship = null;
    state.ships = [];
    state.gold = 0;
    return;
  }
  state.inventory = Array.isArray(self.inventory) ? self.inventory : Array(10).fill(null);
  state.equipment = self.equipment || { weapon: null, body: null, ring1: null, ring2: null };
  state.ship = self.ship || null;
  state.ships = Array.isArray(self.ships) ? self.ships : (self.ship ? [self.ship] : []);
  state.quests = Array.isArray(self.quests) ? self.quests : [];
  state.gold = Number.isFinite(self.gold) ? self.gold : state.gold;
  if (Array.isArray(self.ownedFurniture)) {
    state.ownedFurniture = self.ownedFurniture;
  }
  if (self.minigameStats && globalThis.BalathorMinigames) {
    BalathorMinigames.state.stats = self.minigameStats;
  }
  if (state.shop?.open) {
    state.shop.gold = state.gold;
  }
}

function applyNpcSnapshot(snapshotNpcs) {
  const now = performance.now();
  const seen = new Set();

  for (const snap of snapshotNpcs) {
    seen.add(snap.id);
    let npc = state.npcs.get(snap.id);

    if (!npc) {
      npc = {
        ...snap,
        renderX: snap.x,
        renderY: snap.y,
        renderMoving: Boolean(snap.moving),
        walkPhase: 0,
        targetX: snap.x,
        targetY: snap.y,
        lastSeen: now
      };
      state.npcs.set(snap.id, npc);
      continue;
    }

    Object.assign(npc, snap, {
      targetX: snap.x,
      targetY: snap.y,
      renderMoving: Boolean(snap.moving),
      lastSeen: now
    });
  }

  for (const [id] of state.npcs) {
    if (!seen.has(id)) {
      state.npcs.delete(id);
    }
  }
}

function applyMobSnapshot(snapshotMobs) {
  const now = performance.now();
  const seen = new Set();

  for (const snap of snapshotMobs) {
    seen.add(snap.id);
    let mob = state.mobs.get(snap.id);

    if (!mob) {
      mob = {
        ...snap,
        renderX: snap.x,
        renderY: snap.y,
        targetX: snap.x,
        targetY: snap.y,
        lastSeen: now,
        walkPhase: 0
      };
      state.mobs.set(snap.id, mob);
      continue;
    }

    Object.assign(mob, snap, {
      targetX: snap.x,
      targetY: snap.y,
      lastSeen: now
    });
  }

  for (const [id] of state.mobs) {
    if (!seen.has(id)) {
      state.mobs.delete(id);
    }
  }
}

function applyCaravanSnapshot(snapshotCaravans) {
  const seen = new Set();
  for (const snap of snapshotCaravans) {
    seen.add(snap.id);
    let caravan = state.caravans.get(snap.id);
    if (!caravan) {
      caravan = { ...snap, renderX: snap.x, renderY: snap.y };
      state.caravans.set(snap.id, caravan);
      continue;
    }
    Object.assign(caravan, snap);
  }
  for (const [id] of state.caravans) {
    if (!seen.has(id)) state.caravans.delete(id);
  }
}

function applyCombatEvent(event) {
  if (event.attackerId) {
    const attacker = state.players.get(event.attackerId);
    if (attacker) attacker.lastAttackAt = performance.now();
    if (attacker && event.kind !== "projectile") {
      attacker.lastMeleeSwingAt = performance.now();
    }
  }

  if (event.hit && event.targetId && Number.isFinite(event.targetHp)) {
    if (event.targetKind === "player") {
      const player = state.players.get(event.targetId);
      if (player) {
        player.hp = event.targetHp;
        // Light up the personal shield bubble locally in the direction of the hit so the
        // glow is responsive (server snapshot will confirm on the next tick).
        if (event.shieldHit && player.shieldBuff) {
          const px = Number.isFinite(player.renderX) ? player.renderX : player.x;
          const py = Number.isFinite(player.renderY) ? player.renderY : player.y;
          const dx = Number(event.x) - px;
          const dy = Number(event.y) - py;
          const len = Math.hypot(dx, dy) || 1;
          player.shieldBuff.lastHitAt = Date.now();
          player.shieldBuff.lastHitDx = dx / len;
          player.shieldBuff.lastHitDy = dy / len;
        }
      }
    } else if (event.targetKind === "mob") {
      const mob = state.mobs.get(event.targetId);
      if (mob) {
        mob.hp = event.targetHp;
        if (Number.isFinite(event.targetShieldHp)) {
          mob.shieldHp = event.targetShieldHp;
        }
        if (event.shieldHit) {
          const mx = Number.isFinite(mob.renderX) ? mob.renderX : mob.x;
          const my = Number.isFinite(mob.renderY) ? mob.renderY : mob.y;
          const dx = Number(event.x) - mx;
          const dy = Number(event.y) - my;
          const len = Math.hypot(dx, dy) || 1;
          mob.lastShieldHitAt = performance.now();
          mob.lastShieldHitDx = dx / len;
          mob.lastShieldHitDy = dy / len;
        }
      }
    }
  }
  state.combatFx.push({
    ...event,
    createdAt: performance.now(),
    ttl:
      event.kind === "projectile"
        ? event.projectileKind === "fireball"
          ? 560
          : 420
        : event.hit && event.heal
          ? 520
          : event.hit
            ? 360
            : 220
  });
}

function updateSmoothPlayers(dt) {
  for (const player of state.players.values()) {
    if (clientMovementSampleChunksReady(player.renderX, player.renderY, PLAYER_COLLISION_RADIUS)) {
      player.renderSwimming = getTile(Math.floor(player.renderX), Math.floor(player.renderY)) === TILE.WATER;
    } else {
      player.renderSwimming = Boolean(player.swimming);
    }

    let isMoving = Boolean(player.moving);

    if (player.id === state.selfId) {
      isMoving = predictLocalPlayer(player, dt) || isMoving;
    }
    // Interpolation strategy:
    // - When local player is moving, ignore normal snapshot delay and only correct meaningful drift.
    // - When local player stops, ease toward server position slowly to avoid bouncing from network jitter.
    const slowBase = 0.01; // gentle correction when stopping
    let follow;
    // Boarded deck passengers: the server position is the authoritative deck-local
    // anchor (already re-anchored to the hull on snapshot). Easing it slowly fights
    // the per-snapshot hull step and reads as jitter while sailing, so converge
    // tightly here and let the hull's own interpolation provide the visual glide.
    const onMovingDeck = Boolean(player.ship?.boarded && player.ship?.deckMode && isNauticalHull(player.ship?.hullClass));
    if (onMovingDeck && !(player.id === state.selfId && (
      state.input.up || state.input.down || state.input.left || state.input.right ||
      state.input.engage || state.input.fire || state.input.repair
    ))) {
      follow = 1 - Math.pow(0.00005, dt);
      player.renderX += (player.targetX - player.renderX) * follow;
      player.renderY += (player.targetY - player.renderY) * follow;
      player.renderMoving = Math.hypot(player.targetX - player.renderX, player.targetY - player.renderY) > 0.01;
      // Fall through to the shared ship/anim block below.
    } else
    if (player.id === state.selfId) {
      const localInputActive = Boolean(
        state.input.up ||
        state.input.down ||
        state.input.left ||
        state.input.right ||
        (player.ship?.boarded && (state.input.engage || state.input.fire || state.input.repair))
      );
      const err = Math.hypot(player.targetX - player.renderX, player.targetY - player.renderY);
      if (err > LOCAL_CORRECTION_SNAP_TILES) {
        player.renderX = player.targetX;
        player.renderY = player.targetY;
        player.renderMoving = false;
        continue;
      }
      if (localInputActive) {
        if (err <= LOCAL_CORRECTION_DEADZONE_TILES) {
          follow = 0;
        } else if (err <= LOCAL_CORRECTION_BLEND_THRESHOLD_TILES) {
          follow = 1 - Math.pow(0.45, dt);
        } else {
          follow = 1 - Math.pow(0.02, dt);
        }
      } else {
        follow = 1 - Math.pow(slowBase, dt);
      }
    } else {
      follow = 1 - Math.pow(0.0005, dt);
    }
    player.renderX += (player.targetX - player.renderX) * follow;
    player.renderY += (player.targetY - player.renderY) * follow;
    player.renderMoving = isMoving || Math.hypot(player.targetX - player.renderX, player.targetY - player.renderY) > 0.01;

    // Smooth the ship hull position/heading so sailing reads fluid.
    const ship = player.ship;
    if (ship) {
      const shipTx = Number(ship.worldX);
      const shipTy = Number(ship.worldY);
      if (Number.isFinite(shipTx) && Number.isFinite(shipTy)) {
        if (
          !Number.isFinite(Number(ship.renderWorldX)) ||
          !Number.isFinite(Number(ship.renderWorldY)) ||
          Math.hypot(shipTx - ship.renderWorldX, shipTy - ship.renderWorldY) > 14
        ) {
          ship.renderWorldX = shipTx;
          ship.renderWorldY = shipTy;
        } else {
          const shipFollow = 1 - Math.pow(0.0004, dt);
          ship.renderWorldX += (shipTx - ship.renderWorldX) * shipFollow;
          ship.renderWorldY += (shipTy - ship.renderWorldY) * shipFollow;
        }
      }
      const shipTf = Number(ship.facing) || 0;
      if (!Number.isFinite(Number(ship.renderFacing))) {
        ship.renderFacing = shipTf;
      } else {
        const facingDelta = normalizeAngle(shipTf - ship.renderFacing);
        ship.renderFacing = normalizeAngle(ship.renderFacing + facingDelta * Math.min(1, 9 * dt));
      }
    }
    if (player.renderMoving || player.renderSwimming) {
      const rate = player.renderSwimming ? (player.renderMoving ? 6.4 : 2.9) : 9;
      player.walkPhase = (player.walkPhase || 0) + dt * rate * walkStyleRate(player.walkStyle);
      if (player.renderMoving && player.id === state.selfId) {
        /** Do not clear bench pose from render catch-up while server still reports idle. */
        if (!state.benchSeatIndefinite || isMoving) {
          state.benchSitUntil = 0;
          state.benchSeatIndefinite = false;
        }
      }
    }
    updatePlayerIdleAnim(player, dt * 1000);
  }

  const npcFollow = Math.min(1, 16 * dt);
  for (const npc of state.npcs.values()) {
    npc.renderX += (npc.targetX - npc.renderX) * npcFollow;
    npc.renderY += (npc.targetY - npc.renderY) * npcFollow;
    npc.renderMoving = Boolean(npc.moving) || Math.hypot(npc.targetX - npc.renderX, npc.targetY - npc.renderY) > 0.01;
    if (npc.renderMoving) {
      npc.walkPhase = (npc.walkPhase || 0) + dt * 8;
    }
  }

  for (const mob of state.mobs.values()) {
    mob.renderX += (mob.targetX - mob.renderX) * npcFollow;
    mob.renderY += (mob.targetY - mob.renderY) * npcFollow;
    mob.walkPhase = (mob.walkPhase || 0) + dt * 7;
  }

  const now = performance.now();
  state.combatFx = state.combatFx.filter((fx) => now - fx.createdAt < fx.ttl);
  state.spellFx = state.spellFx.filter((fx) => now - fx.createdAt < fx.ttl);
  state.levelUpFx = state.levelUpFx.filter((fx) => now - fx.createdAt < fx.ttl);
  updateAbilityCooldowns();
}

function createLevelUpFireworks() {
  const self = state.players.get(state.selfId);
  if (!self) {
    return;
  }

  const colors = ["#ffd166", "#5cc8ff", "#f26d6d", "#c79cff", "#8fe388"];
  for (let burst = 0; burst < 4; burst += 1) {
    const particles = [];
    const count = 18;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + burst * 0.18;
      const speed = 34 + (i % 5) * 9;
      particles.push({
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[(i + burst) % colors.length]
      });
    }
    state.levelUpFx.push({
      x: self.renderX,
      y: self.renderY - 0.9 - burst * 0.18,
      particles,
      createdAt: performance.now() + burst * 120,
      ttl: 1250
    });
  }
}

function normalizeAngle(value) {
  let angle = value;
  while (angle > Math.PI) {
    angle -= Math.PI * 2;
  }
  while (angle < -Math.PI) {
    angle += Math.PI * 2;
  }
  return angle;
}

function clampValue(value, min, max, fallback = 0) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

// True when the viewer is sitting in a pilot / captain / copilot seat —
// either on their own boarded ship or as a passenger on someone else's.
function selfIsInPilotSeat(player = state.players.get(state.selfId)) {
  const role = player?.ship?.stationRole || null;
  if (!isPilotShipRole(role)) return false;
  // The snapshot copies player.shipStationRole into ship.stationRole, so the
  // role is set for both ship owners (boarded ship) and passengers (aboardShipId).
  return Boolean(player.ship?.boarded || player.aboardShipId);
}

// For pilots/gunners seated on a multi-crew deck, the camera tracks the ship's
// center (their seat is offset) rather than their own position.
function getExteriorShipControlCenter(player = state.players.get(state.selfId)) {
  const ship = player?.ship;
  if (!ship?.boarded || !ship.deckMode) return null;
  if (isNauticalHull(ship.hullClass)) return null;
  const role = ship.stationRole;
  if (!isPilotShipRole(role) && role !== "gunner") return null;
  return shipCenter(ship, player);
}

function getNauticalPilotCamera(player = state.players.get(state.selfId)) {
  const ship = player?.ship;
  if (!ship?.boarded || !ship.deckMode || !isNauticalHull(ship.hullClass)) return null;
  if (!isPilotShipRole(ship.stationRole)) return null;
  const center = shipCenter(ship, player);
  const facing = shipRenderFacing(ship);
  const layout = getShipLayout(ship);
  const aftOffset = Math.max(4.8, Math.min(9.5, layout.deckW * 0.42));
  return {
    center: {
      x: center.x - Math.cos(facing) * aftOffset,
      y: center.y - Math.sin(facing) * aftOffset
    },
    rotation: normalizeAngle(-facing - Math.PI / 2)
  };
}

function getInteriorShipView(player = state.players.get(state.selfId)) {
  if (!player) return null;
  if ((selfIsInPilotSeat(player) || player.ship?.stationRole === "gunner") && !isNauticalHull(player.ship?.hullClass)) {
    // Pilots and gunners ride the exterior view, not the locked interior camera.
    return null;
  }
  // Owners walking around their own deck.
  const ownShip = player.ship?.boarded && player.ship.deckMode ? player.ship : null;
  // Passengers riding inside someone else's ship.
  const aboardShipId = typeof player.aboardShipId === "string" ? player.aboardShipId : null;
  let hostShip = ownShip;
  if (!hostShip && aboardShipId) {
    for (const other of state.players.values()) {
      if (other.ship?.id === aboardShipId && other.ship?.boarded && other.ship.deckMode) {
        hostShip = other.ship;
        break;
      }
    }
  }
  if (!hostShip) return null;
  const center = shipCenter(hostShip, player);
  const facing = Number.isFinite(Number(hostShip.facing)) ? Number(hostShip.facing) : Number(player?.facing) || 0;
  // Ocean (nautical) ships read better with the view rotated 90° clockwise:
  // the deck + crew are drawn counter-rotated (withCameraUnrotated) so only the
  // ocean background spins, keeping deck controls consistent.
  const oceanTurn = isNauticalHull(hostShip.hullClass) ? Math.PI / 2 : 0;
  return {
    ship: hostShip,
    center,
    rotateDeck: true,
    rotation: normalizeAngle(-facing + oceanTurn)
  };
}

function getEffectiveWorldZoom(player = state.players.get(state.selfId)) {
  const baseZoom = Math.min(state.zoom || 1, getMobileWorldZoomCap());
  const role = player?.ship?.stationRole;
  if (selfIsInPilotSeat(player)) return isNauticalHull(player?.ship?.hullClass) ? baseZoom * 0.45 : baseZoom * 0.7;
  if (role === "lookout") return baseZoom * 0.34;
  if (role === "gunner" || role === "engineer" || role === "repair") return baseZoom * 0.5;
  return baseZoom;
}

function getMobileWorldZoomCap() {
  if (!isMobile) return 1;
  const width = Number(canvas?.width) || Number(window.visualViewport?.width) || window.innerWidth || 1;
  const height = Number(canvas?.height) || Number(window.visualViewport?.height) || window.innerHeight || 1;
  const shortSide = Math.min(width, height);
  if (shortSide < 390) return 0.72;
  if (shortSide < 470) return 0.78;
  if (shortSide < 620) return 0.86;
  return 1;
}

function sciFiFeatureAtClient(x, y, kind = null) {
  if (!isSciFiWorld()) return null;
  for (const obj of state.spaceObjects.values()) {
    if (!obj || (kind && obj.kind !== kind)) continue;
    const w = Math.max(1, Number(obj.w || 1));
    const h = Math.max(1, Number(obj.h || 1));
    const minX = Number(obj.x) - Math.floor(w / 2);
    const minY = Number(obj.y) - Math.floor(h / 2);
    if (x >= minX && x < minX + w && y >= minY && y < minY + h) {
      return obj;
    }
  }
  return null;
}

function predictLocalPlayer(player, dt) {
  // Base speed; on-foot path scales this by CLIENT_SWIM_SPEED_MULT when
  // standing on a water tile (must match server SWIM_SPEED_MULT).
  const speed = Number.isFinite(player.moveSpeed) ? player.moveSpeed : CLIENT_PLAYER_SPEED;

  if (player.ship?.boarded && player.ship.deckMode) {
    const role = player.ship.stationRole;
    if (isPilotShipRole(role)) {
      const nauticalPilot = isNauticalHull(player.ship.hullClass);
      const dx = Number(state.input.right) - Number(state.input.left);
      if (nauticalPilot) {
        if (dx !== 0) {
          player.ship.facing = normalizeAngle((Number(player.ship.facing) || Number(player.facing) || 0) + dx * dt * 1.85);
        }
        player.facing = Number(player.ship.facing) || 0;
      } else {
        const dy = Number(state.input.down) - Number(state.input.up);
        const aimLength = Math.hypot(dx, dy);
        if (aimLength > 0) {
          player.facing = Math.atan2(dy, dx);
          player.ship.facing = player.facing;
        }
      }
      // Matches the server: in free flight WASD flies that way, Space thrusts along the heading.
      const thrusting = nauticalPilot
        ? Boolean(state.input.up || state.input.engage)
        : Boolean(state.input.engage || state.input.up || state.input.down || state.input.left || state.input.right);
      if (thrusting) {
        const vx = Math.cos(player.facing) * speed * dt;
        const vy = Math.sin(player.facing) * speed * dt;
        // Predict from the ship's real position, not the smoothed draw position (which this code
        // never advanced, so the predicted hull position went stale until the next snapshot).
        const center = shipCenterRaw(player.ship, player);
        const radius = clientShipCollisionRadius(player.ship);
        const beforeX = center.x;
        const beforeY = center.y;
        let shipX = center.x;
        let shipY = center.y;
        if (!clientIsBlockedCircleForShip(center.x + vx, center.y, radius) && !clientIsBlockedCircleByShip(center.x + vx, center.y, radius, player.ship)) {
          shipX = center.x + vx;
        }
        if (!clientIsBlockedCircleForShip(shipX, center.y + vy, radius) && !clientIsBlockedCircleByShip(shipX, center.y + vy, radius, player.ship)) {
          shipY = center.y + vy;
        }
        const travelX = shipX - beforeX;
        const travelY = shipY - beforeY;
        player.renderX += travelX;
        player.renderY += travelY;
        player.ship.worldX = shipX;
        player.ship.worldY = shipY;
        if (Number.isFinite(Number(player.ship.renderWorldX)) && Number.isFinite(Number(player.ship.renderWorldY))) {
          player.ship.renderWorldX = Number(player.ship.renderWorldX) + travelX;
          player.ship.renderWorldY = Number(player.ship.renderWorldY) + travelY;
        }
        if (travelX !== 0 || travelY !== 0) {
          const travelAngle = Math.atan2(travelY, travelX);
          if (!nauticalPilot) {
            player.facing = travelAngle;
            player.ship.facing = travelAngle;
          }
        }
      }
      player.renderMoving = Boolean(thrusting || (nauticalPilot && dx !== 0));
      return true;
    }
    if (role === "sail_trim") {
      const turn = Number(state.input.right) - Number(state.input.left);
      if (turn !== 0) {
        player.ship.sailAngle = clampValue((Number(player.ship.sailAngle) || 0) + turn * dt * SAIL_TRIM_SPEED, -SAIL_ANGLE_LIMIT, SAIL_ANGLE_LIMIT, 0);
      }
      if (state.input.up || state.input.repair) {
        const optimal = Number.isFinite(Number(player.ship.optimalSailAngle)) ? Number(player.ship.optimalSailAngle) : 0;
        const current = clampValue(player.ship.sailAngle, -SAIL_ANGLE_LIMIT, SAIL_ANGLE_LIMIT, 0);
        const delta = normalizeAngle(optimal - current);
        const step = Math.min(Math.abs(delta), SAIL_TRIM_SPEED * 1.35 * dt);
        player.ship.sailAngle = clampValue(current + Math.sign(delta) * step, -SAIL_ANGLE_LIMIT, SAIL_ANGLE_LIMIT, 0);
      }
      if (state.input.down) {
        const current = clampValue(player.ship.sailAngle, -SAIL_ANGLE_LIMIT, SAIL_ANGLE_LIMIT, 0);
        const step = Math.min(Math.abs(current), SAIL_TRIM_SPEED * dt);
        player.ship.sailAngle = current - Math.sign(current) * step;
      }
      player.renderMoving = Boolean(state.input.left || state.input.right || state.input.up || state.input.down || state.input.repair);
      return true;
    }
    if (role) {
      if (role === "gunner") {
        const dx = Number(state.input.right) - Number(state.input.left);
        const dy = Number(state.input.down) - Number(state.input.up);
        if (Math.hypot(dx, dy) > 0) {
          player.facing = Math.atan2(dy, dx);
        }
      }
      player.renderMoving = Boolean(
        (["repair", "sail_trim", "fishing", "lookout"].includes(role) && state.input.repair) ||
        (role === "gunner" && state.input.fire)
      );
      return true;
    }

    let dx = Number(state.input.right) - Number(state.input.left);
    let dy = Number(state.input.down) - Number(state.input.up);
    const length = Math.hypot(dx, dy);
    if (length === 0) {
      player.renderMoving = false;
      return false;
    }
    dx /= length;
    dy /= length;
    const next = clampPointToShipDeck(player.ship, player.renderX + dx * CLIENT_PLAYER_SPEED * 0.82 * dt, player.renderY + dy * CLIENT_PLAYER_SPEED * 0.82 * dt);
    player.renderX = next.x;
    player.renderY = next.y;
    player.facing = Math.atan2(dy, dx);
    player.renderMoving = true;
    return true;
  }

  if (player.ship?.boarded) {
    // WASD sets the ship's facing direction
    const dx = Number(state.input.right) - Number(state.input.left);
    const dy = Number(state.input.down) - Number(state.input.up);
    const aimLength = Math.hypot(dx, dy);
    if (aimLength > 0) {
      player.facing = Math.atan2(dy, dx);
    }
    // WASD flies that way; Engage thrusts forward in the facing direction (matches the server).
    const thrustingFree = Boolean(state.input.engage) || aimLength > 0;
    if (thrustingFree) {
      let vx = Math.cos(player.facing) * speed * dt;
      let vy = Math.sin(player.facing) * speed * dt;
      const radius = clientShipCollisionRadius(player.ship);
      const beforeX = player.renderX;
      const beforeY = player.renderY;
      const nextX = player.renderX + vx;
      const nextY = player.renderY + vy;
      if (!clientIsBlockedCircleForShip(nextX, player.renderY, radius)) {
        player.renderX = nextX;
      }
      if (!clientIsBlockedCircleForShip(player.renderX, nextY, radius)) {
        player.renderY = nextY;
      }
      const travelX = player.renderX - beforeX;
      const travelY = player.renderY - beforeY;
      if (travelX !== 0 || travelY !== 0) {
        player.facing = Math.atan2(travelY, travelX);
      }
    }
    player.renderMoving = thrustingFree;
    return true;
  }

  let { dx, dy } = footInputDirection();
  const length = Math.hypot(dx, dy);
  const inZeroG = Boolean(sciFiFeatureAtClient(Math.round(player.renderX), Math.round(player.renderY), "station-plaza"));

  if (inZeroG && length > 0) {
    player.zeroGDriftX = dx / length;
    player.zeroGDriftY = dy / length;
  }

  if (length === 0 && (!inZeroG || Math.hypot(Number(player.zeroGDriftX) || 0, Number(player.zeroGDriftY) || 0) === 0)) {
    player.zeroGDriftX = 0;
    player.zeroGDriftY = 0;
    player.renderMoving = false;
    return false;
  }

  if (length > 0) {
    dx /= length;
    dy /= length;
  } else {
    dx = Number(player.zeroGDriftX) || 0;
    dy = Number(player.zeroGDriftY) || 0;
  }
  const swimMult = clientIsSwimmingAt(player.renderX, player.renderY) ? CLIENT_SWIM_SPEED_MULT : 1;
  const stepSpeed = speed * (inZeroG ? 0.74 : 1) * swimMult;
  const stepX = dx * stepSpeed * dt;
  const stepY = dy * stepSpeed * dt;

  const moved = clientTryFootMove(player.renderX, player.renderY, stepX, stepY);
  if (!moved.moved) {
    player.renderMoving = false;
    return false;
  }
  player.renderX = moved.x;
  player.renderY = moved.y;
  predictTownLayer(player.renderX, player.renderY);
  player.facing = Math.atan2(dy, dx);
  player.renderMoving = true;
  return true;
}

function initTradeSlotGrids() {
  if (!tradeYourSlots || tradeYourSlots.childElementCount > 0) return;
  for (let i = 0; i < 6; i += 1) {
    const y = document.createElement("div");
    y.className = "trade-slot";
    y.dataset.tradeSlot = String(i);
    y.textContent = "Drop";
    tradeYourSlots.appendChild(y);
    const t = document.createElement("div");
    t.className = "trade-slot";
    t.dataset.theirSlot = String(i);
    tradeTheirSlots.appendChild(t);
  }
}

function findNearbyOtherPlayer(worldX, worldY, maxDist = 1.05) {
  let best = null;
  let bestD = maxDist;
  for (const p of state.players.values()) {
    if (p.id === state.selfId) continue;
    const d = Math.hypot(p.renderX - worldX, p.renderY - worldY);
    if (d < bestD) {
      bestD = d;
      best = p;
    }
  }
  return best;
}

function hidePlayerContextMenu() {
  state.playerContextMenu = null;
  playerContextMenu?.classList.add("hidden");
}

function showPlayerContextMenu(clientX, clientY, targetId) {
  state.playerContextMenu = { targetId, clientX, clientY };
  if (!playerContextMenu) return;
  playerContextMenu.classList.remove("hidden");
  playerContextMenu.style.left = `${Math.min(clientX, window.innerWidth - 140)}px`;
  playerContextMenu.style.top = `${Math.min(clientY, window.innerHeight - 120)}px`;
}

function tryOpenPlayerContextMenuFromCanvas(event, worldX, worldY) {
  const target = findNearbyOtherPlayer(worldX, worldY, 1.05);
  if (!target) return false;
  event.preventDefault();
  event.stopPropagation();
  showPlayerContextMenu(event.clientX, event.clientY, target.id);
  return true;
}

const NPC_CTX_HIT_RADIUS = 1.8;
const NPC_CTX_PLAYER_RADIUS = 9;
const HOUSE_COMPANION_CTX_HIT_RADIUS = 1.45;

function npcWorldStatusLabel(npc) {
  if (!npc) return "";
  const name = npc.name || "NPC";
  const ammo = Number(npc.ammo);
  const ammoMax = Number(npc.ammoMax);
  if (npc.isTownArcher || npc.isGateKeeper) {
    if (Number.isFinite(ammo) && Number.isFinite(ammoMax)) {
      return `${name} - ${Math.max(0, Math.round(ammo))}/${Math.max(0, Math.round(ammoMax))} arrows`;
    }
    return `${name} - archer`;
  }
  if (npc.isFletcher) {
    const stock = Number(npc.arrowStock);
    const stockMax = Number(npc.arrowStockMax);
    if (Number.isFinite(stock) && Number.isFinite(stockMax)) {
      return `${name} - ${Math.max(0, Math.round(stock))}/${Math.max(0, Math.round(stockMax))} arrows stocked`;
    }
    return `${name} - fletcher`;
  }
  if (npc.isFletcherWorker) {
    return `${name} - making arrows`;
  }
  if (npc.isArrowCourier) {
    const carry = Number(npc.carryAmount);
    const carryMax = Number(npc.carryMax);
    if (Number.isFinite(carry) && Number.isFinite(carryMax)) {
      return `${name} - carrying ${Math.max(0, Math.round(carry))}/${Math.max(0, Math.round(carryMax))} arrows`;
    }
    return `${name} - arrow courier`;
  }
  return name;
}

function hideNpcContextMenu() {
  state.npcContext = null;
  npcContextMenu?.classList.add("hidden");
}

function showNpcContextMenu(npc) {
  const self = state.players.get(state.selfId);
  if (!self) return;
  const nx = Number.isFinite(npc.renderX) ? npc.renderX : npc.x;
  const ny = Number.isFinite(npc.renderY) ? npc.renderY : npc.y;
  const sx = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const sy = Number.isFinite(self.renderY) ? self.renderY : self.y;
  if (Math.hypot(nx - sx, ny - sy) > NPC_CTX_PLAYER_RADIUS) return;

  const kind = npc.onboardingGuide ? "intro" : npc.questGiver ? "quest" : npc.bondTag ? "romance" : npc.wandersToPlayer ? "hawker" : "comment";
  state.npcContext = { npcId: npc.id, kind };

  if (npcContextMenuName) npcContextMenuName.textContent = npcWorldStatusLabel(npc);
  if (npcContextMenuButtons) {
    npcContextMenuButtons.replaceChildren();
    if (kind === "quest" || kind === "intro") {
      const questBtn = document.createElement("button");
      questBtn.dataset.npcAction = "quest";
      questBtn.textContent = kind === "intro" ? "Tour" : "Quest";
      const shooBtn = document.createElement("button");
      shooBtn.dataset.npcAction = "shoo";
      shooBtn.className = "npc-ctx-shoo";
      shooBtn.textContent = "Shoo";
      npcContextMenuButtons.append(questBtn, shooBtn);
    } else if (kind === "romance") {
      const self = state.players.get(state.selfId);
      const isMyFollower = npc.wandersToFlirt && self?.flirtFollowNpcId === npc.id;
      if (!isMyFollower) {
        const buyBtn = document.createElement("button");
        buyBtn.dataset.npcAction = npc.wandersToFlirt ? "pursue_flirt" : "buy_companion";
        buyBtn.textContent = npc.bondTag === "bf" ? "Pursue him" : "Pursue her";
        npcContextMenuButtons.append(buyBtn);
      }
      const shooBtn = document.createElement("button");
      shooBtn.dataset.npcAction = "shoo";
      shooBtn.className = "npc-ctx-shoo";
      shooBtn.textContent = isMyFollower ? "Say goodbye" : "Shoo";
      npcContextMenuButtons.append(shooBtn);
    } else if (kind === "hawker") {
      const shopBtn = document.createElement("button");
      shopBtn.dataset.npcAction = "shop";
      shopBtn.textContent = "Trade";
      const shooBtn = document.createElement("button");
      shooBtn.dataset.npcAction = "shoo";
      shooBtn.className = "npc-ctx-shoo";
      shooBtn.textContent = "Shoo";
      npcContextMenuButtons.append(shopBtn, shooBtn);
    } else {
      const shooBtn = document.createElement("button");
      shooBtn.dataset.npcAction = "shoo";
      shooBtn.className = "npc-ctx-shoo";
      shooBtn.textContent = "Shoo";
      npcContextMenuButtons.append(shooBtn);
    }
  }

  positionNpcContextMenu(nx, ny);
  npcContextMenu?.classList.remove("hidden");
}

function positionNpcContextMenu(worldX, worldY) {
  if (!npcContextMenu) return;
  const zoom = state.zoom || 1;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const cssScale = canvas.clientWidth / canvas.width;
  const screenX = ((worldX * TILE_SIZE - state.camera.x) * zoom + halfW) * cssScale;
  const screenY = ((worldY * TILE_SIZE - state.camera.y) * zoom + halfH) * cssScale;
  const rect = canvas.getBoundingClientRect();
  const absX = rect.left + screenX;
  const absY = rect.top + screenY - 64;
  const menuW = npcContextMenu.offsetWidth || 140;
  const clampedX = Math.max(menuW / 2 + 4, Math.min(window.innerWidth - menuW / 2 - 4, absX));
  const clampedY = Math.max(rect.top + 4, Math.min(window.innerHeight - 80, absY));
  npcContextMenu.style.left = `${clampedX}px`;
  npcContextMenu.style.top = `${clampedY}px`;
}

function tickNpcContextMenuPosition() {
  if (!state.npcContext) return;
  if (state.npcContext.kind === "house_companion") {
    const self = state.players.get(state.selfId);
    if (!self?.houseCompanion || !self.homeBuildingKey) {
      hideNpcContextMenu();
      return;
    }
    const building = [...state.buildings.values()].find((b) => `${b.x},${b.y}` === self.homeBuildingKey);
    if (!building) {
      hideNpcContextMenu();
      return;
    }
    const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
    const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
    if (!worldPointInsideBuildingInterior(px, py, building, 0.55)) {
      hideNpcContextMenu();
      return;
    }
    const lay = resolveHouseCompanionPhantomLayout(self, building);
    if (!lay) {
      hideNpcContextMenu();
      return;
    }
    positionNpcContextMenu(lay.wx, lay.wy);
    return;
  }
  if (state.npcContext.kind === "ship_crew") {
    const self = state.players.get(state.selfId);
    if (!self) { hideNpcContextMenu(); return; }
    const { shipId, crewId } = state.npcContext;
    let found = null;
    for (const player of state.players.values()) {
      const ship = player?.ship;
      if (ship?.id === shipId && Array.isArray(ship.crew)) {
        const crew = ship.crew.find((c) => c.id === crewId);
        if (crew) { found = { ship, player, crew }; break; }
      }
    }
    if (!found) { hideNpcContextMenu(); return; }
    const center = shipCenter(found.ship, found.player);
    const cx = center.x + (Number(found.crew.localX) || 0);
    const cy = center.y + (Number(found.crew.localY) || 0);
    const sx = Number.isFinite(self.renderX) ? self.renderX : self.x;
    const sy = Number.isFinite(self.renderY) ? self.renderY : self.y;
    if (Math.hypot(sx - cx, sy - cy) > 4.0) { hideNpcContextMenu(); return; }
    positionNpcContextMenu(cx, cy);
    return;
  }
  const npc = state.npcs.get(state.npcContext.npcId);
  if (!npc) { hideNpcContextMenu(); return; }
  const self = state.players.get(state.selfId);
  if (!self) { hideNpcContextMenu(); return; }
  const nx = Number.isFinite(npc.renderX) ? npc.renderX : npc.x;
  const ny = Number.isFinite(npc.renderY) ? npc.renderY : npc.y;
  const sx = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const sy = Number.isFinite(self.renderY) ? self.renderY : self.y;
  if (Math.hypot(nx - sx, ny - sy) > NPC_CTX_PLAYER_RADIUS + 1) {
    hideNpcContextMenu();
    return;
  }
  positionNpcContextMenu(nx, ny);
}

function showHouseCompanionContextMenu(companionName) {
  const self = state.players.get(state.selfId);
  if (!self?.houseCompanion || !self.homeBuildingKey) return;
  const building = [...state.buildings.values()].find((b) => `${b.x},${b.y}` === self.homeBuildingKey);
  if (!building) return;
  const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
  if (!worldPointInsideBuildingInterior(px, py, building, 0.55)) return;
  const lay = resolveHouseCompanionPhantomLayout(self, building);
  if (!lay) return;

  state.npcContext = { npcId: "__house_companion__", kind: "house_companion" };
  if (npcContextMenuName) npcContextMenuName.textContent = companionName || "Partner";
  if (npcContextMenuButtons) {
    npcContextMenuButtons.replaceChildren();
    const chatBtn = document.createElement("button");
    chatBtn.dataset.npcAction = "hc_chat";
    chatBtn.textContent = "Chat";
    const breakBtn = document.createElement("button");
    breakBtn.dataset.npcAction = "hc_breakup";
    breakBtn.textContent = "Break up";
    breakBtn.className = "npc-ctx-shoo";
    const rpBtn = document.createElement("button");
    rpBtn.dataset.npcAction = "hc_intimate";
    rpBtn.textContent = "Make rumpi pumpi";
    npcContextMenuButtons.append(chatBtn, rpBtn, breakBtn);
  }
  positionNpcContextMenu(lay.wx, lay.wy);
  npcContextMenu?.classList.remove("hidden");
}

function tryOpenHouseCompanionMenu(event, worldX, worldY) {
  const self = state.players.get(state.selfId);
  if (!self?.houseCompanion || !self.homeBuildingKey) return false;
  const playerBuilding = getPlayerBuilding();
  if (!playerBuilding) return false;
  if (`${playerBuilding.x},${playerBuilding.y}` !== self.homeBuildingKey) return false;
  if (playerBuilding.isPub) return false;
  const typ = playerBuilding.type || "house";
  if (!(typ === "house" || typ === "big_house")) return false;

  const lay = resolveHouseCompanionPhantomLayout(self, playerBuilding);
  if (!lay) return false;
  const d = Math.hypot(lay.wx - worldX, lay.wy - worldY);
  if (d > HOUSE_COMPANION_CTX_HIT_RADIUS) return false;

  event.preventDefault();
  event.stopPropagation();
  hidePlayerContextMenu();
  const nm = typeof self.houseCompanion.name === "string" ? self.houseCompanion.name : "Partner";
  showHouseCompanionContextMenu(nm);
  return true;
}

function tryOpenNpcContextMenuFromCanvas(event, worldX, worldY) {
  const self = state.players.get(state.selfId);
  if (!self) return false;
  const sx = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const sy = Number.isFinite(self.renderY) ? self.renderY : self.y;
  let best = null;
  let bestDist = NPC_CTX_HIT_RADIUS;
  for (const npc of state.npcs.values()) {
    // Quest givers + active approachers + fixed town defenders are clickable.
    if (
      !npc.wandersToPlayer &&
      !npc.bondTag &&
      !npc.wandersToFlirt &&
      !npc.questGiver &&
      !npc.isTownArcher &&
      !npc.isGateKeeper &&
      !npc.isFletcher &&
      !npc.isFletcherWorker &&
      !npc.isArrowCourier &&
      !npc.isTrader
    ) continue;
    const nx = Number.isFinite(npc.renderX) ? npc.renderX : npc.x;
    const ny = Number.isFinite(npc.renderY) ? npc.renderY : npc.y;
    const d = Math.hypot(nx - worldX, ny - worldY);
    if (d > bestDist) continue;
    if (Math.hypot(nx - sx, ny - sy) > NPC_CTX_PLAYER_RADIUS) continue;
    bestDist = d;
    best = npc;
  }
  if (!best) return false;
  event.preventDefault();
  event.stopPropagation();
  hidePlayerContextMenu();
  // Pure quest givers (no romance / hawker behaviour) open the quest dialog directly.
  if (best.questGiver && !best.bondTag && !best.wandersToFlirt && !best.wandersToPlayer) {
    send({ type: "questNpc", npcId: best.id });
    return true;
  }
  showNpcContextMenu(best);
  return true;
}

function renderFriendsInto(el) {
  if (!el) return;
  el.replaceChildren();
  const list = Array.isArray(state.friends) ? state.friends : [];
  if (!list.length) {
    el.appendChild(document.createTextNode("No friends yet — click another player and choose Add friend."));
    return;
  }
  for (const row of list) {
    const div = document.createElement("div");
    div.className = "friend-row";
    const left = document.createElement("span");
    left.style.display = "flex";
    left.style.alignItems = "center";
    const dot = document.createElement("span");
    dot.className = `dot ${row.online ? "on" : "off"}`;
    left.appendChild(dot);
    left.appendChild(document.createTextNode(row.name || row.accountKey || "?"));
    div.appendChild(left);
    el.appendChild(div);
  }
}

function setChatSubTab(tab) {
  state.chatSubTab = tab;
  document.querySelectorAll(".chat-tab").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.chatTab === tab);
  });
  const isFriends = tab === "friends";
  chatMessages?.classList.toggle("hidden", isFriends);
  chatFriendsPane?.classList.toggle("hidden", !isFriends);
  chatForm?.classList.toggle("hidden", isFriends);
  if (isFriends) renderFriendsInto(chatFriendsPane);
}

function applyPartySnapshot(party) {
  state.party = party && party.members?.length ? party : null;
  renderPartyPanel();
}

function renderPartyPanel() {
  if (!partyPanel || !partyMembersEl) return;
  const p = state.party;
  if (!p || !p.members?.length) {
    partyPanel.classList.add("hidden");
    return;
  }
  partyPanel.classList.remove("hidden");
  restorePartyPanelPosition();
  if (state.partyPanelMinimized) {
    partyPanel.classList.add("minimized");
  } else {
    partyPanel.classList.remove("minimized");
  }
  partyMembersEl.replaceChildren();
  for (const m of p.members) {
    const row = document.createElement("div");
    row.className = "party-member-row";
    const nm = document.createElement("span");
    nm.textContent = m.offline ? `${m.name} (off)` : m.name;
    const bar = document.createElement("div");
    bar.className = "hpbar";
    const inner = document.createElement("span");
    const pct = m.maxHp > 0 ? Math.max(0, Math.min(1, m.hp / m.maxHp)) : 0;
    inner.style.width = `${Math.round(pct * 100)}%`;
    bar.appendChild(inner);
    row.appendChild(nm);
    row.appendChild(bar);
    partyMembersEl.appendChild(row);
  }
}

function toggleFriendsWindow() {
  state.friendsWindowOpen = !state.friendsWindowOpen;
  if (friendsWindow) {
    friendsWindow.classList.toggle("hidden", !state.friendsWindowOpen);
  }
  if (state.friendsWindowOpen) {
    renderFriendsInto(friendsWindowList);
  }
}

function openTradeUi(partnerId, msg) {
  state.tradePartnerId = partnerId;
  tradePanel?.classList.remove("hidden");
  if (tradeTitle && msg?.partnerName) tradeTitle.textContent = `Trade — ${msg.partnerName}`;
  syncTradeUi(msg || {});
}

function closeTradeUi() {
  state.tradePartnerId = null;
  tradePanel?.classList.add("hidden");
  if (tradeYourLock) tradeYourLock.checked = false;
}

function syncTradeUi(msg) {
  if (!tradeYourSlots || !tradeTheirSlots) return;
  const ys = msg.selfSlots || [];
  const ts = msg.otherSlots || [];
  tradeYourSlots.querySelectorAll(".trade-slot").forEach((el, i) => {
    const ix = ys[i];
    const inv = typeof ix === "number" && state.inventory ? state.inventory[ix] : null;
    el.textContent = inv ? inv.name.slice(0, 18) : "Drop";
    el.classList.toggle("filled", Boolean(inv));
    el.dataset.invIndex = ix != null ? String(ix) : "";
  });
  const onames = msg.otherSlotNames || [];
  tradeTheirSlots.querySelectorAll(".trade-slot").forEach((el, i) => {
    const nm = onames[i];
    el.textContent = nm ? String(nm).slice(0, 22) : ts[i] != null ? "Item" : "—";
    el.classList.toggle("filled", Boolean(ts[i] != null));
  });
  if (tradeYourGold) tradeYourGold.value = String(msg.selfGold ?? 0);
  if (tradeTheirGold) tradeTheirGold.textContent = String(msg.otherGold ?? 0);
  if (tradeTheirReady) tradeTheirReady.textContent = msg.otherReady ? "Ready" : "Not ready";
  if (tradeYourLock) tradeYourLock.checked = Boolean(msg.selfReady);
}

function walkStyleRate(style) {
  if (style === "swift") return 1.35;
  if (style === "heavy") return 0.75;
  return 1;
}

function wireUi() {
  initTradeSlotGrids();
  view3dToggle?.addEventListener("click", () => toggle3DMode());
  menu3dToggle?.addEventListener("click", () => { toggle3DMode(); toggleMenu(); });
  init3DControls();
  document.querySelectorAll("[data-class]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedClass = button.dataset.class;
      document.querySelectorAll("[data-class]").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
    });
  });

  document.querySelectorAll("[data-torso-style]").forEach((button) => {
    button.addEventListener("click", () => {
      state.torsoStyle = button.dataset.torsoStyle;
      document.querySelectorAll("[data-torso-style]").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
    });
  });

  document.querySelectorAll("[data-weapon-style]").forEach((button) => {
    button.addEventListener("click", () => {
      state.weaponStyle = button.dataset.weaponStyle;
      document.querySelectorAll("[data-weapon-style]").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
    });
  });

  document.querySelectorAll("[data-size-scale]").forEach((button) => {
    button.addEventListener("click", () => {
      state.sizeScale = Number(button.dataset.sizeScale) || 1;
      document.querySelectorAll("[data-size-scale]").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
    });
  });

  document.querySelectorAll("[data-walk-style]").forEach((button) => {
    button.addEventListener("click", () => {
      state.walkStyle = button.dataset.walkStyle || "steady";
      document.querySelectorAll("[data-walk-style]").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
    });
  });

  document.querySelectorAll(".swatches").forEach((group) => {
    group.addEventListener("click", (event) => {
      const button = event.target.closest(".swatch");
      if (!button) {
        return;
      }
      const target = group.dataset.target;
      state[target] = button.dataset.color;
      if (target === "armorColorInGame" && state.joined) {
        send({ type: "customizeAppearance", armorColor: state[target] });
      }
      group.querySelectorAll(".swatch").forEach((item) => {
        item.classList.toggle("selected", item === button);
      });
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!state.connected || state.joined) {
      return;
    }
    if (!state.authenticated) {
      setStatus("Log in before creating a character");
      return;
    }

    playButton.disabled = true;
    send({
      type: "hello",
      name: nameInput.value,
      classId: state.selectedClass,
      torsoStyle: state.torsoStyle,
      weaponStyle: state.weaponStyle,
      torsoColor: state.torsoColor,
      weaponColor: state.weaponColor,
      primary: state.torsoColor,
      accent: state.weaponColor,
      skinColor: state.skinColor,
      hairColor: state.hairColor,
      sizeScale: state.sizeScale,
      walkStyle: state.walkStyle
    });
  });

  accountForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!state.connected || state.joined) {
      return;
    }
    const submitter = event.submitter;
    const action = submitter?.value === "create" ? "create" : "login";
    loginButton.disabled = true;
    createAccountButton.disabled = true;
    setStatus(action === "create" ? "Creating account" : "Logging in");
    send({
      type: "auth",
      action,
      username: usernameInput.value,
      password: passwordInput.value
    });
  });

  reconnectButton?.addEventListener("click", () => {
    clearTimeout(state._reconnectTimer);
    state._manualReconnectRequired = false;
    reconnectButton.classList.add("hidden");
    const url = state.activeServerUrl || state.config?.gameServerUrl || sameOriginServerUrl() || PRODUCTION_SERVER_URL;
    connect(url);
  });

  serverForm.addEventListener("submit", (event) => {
    event.preventDefault();
    changeServer(menuServerUrlInput.value);
  });

  modTimeApply?.addEventListener("click", () => {
    setWorldTimeFromMenu(modTimeHourInput?.value);
  });
  document.querySelectorAll("[data-mod-time]").forEach((button) => {
    button.addEventListener("click", () => {
      if (modTimeHourInput) {
        modTimeHourInput.value = button.dataset.modTime;
      }
      setWorldTimeFromMenu(button.dataset.modTime);
    });
  });

  // Delegated handler for the Character window
  equipmentPanel.addEventListener("click", (e) => {
    // Open talents window
    if (e.target.closest("#talentsButton")) {
      toggleGameWindow("talent");
      return;
    }
  });

  equipmentPanel.addEventListener("pointerdown", (e) => {
    const statBtn = e.target.closest("[data-stat]");
    if (statBtn && !statBtn.disabled) {
      e.preventDefault();
      e.stopPropagation();
      const fresh = state.players.get(state.selfId);
      if (!fresh || (fresh.statPoints || 0) < 1) return;
      fresh.statPoints -= 1;
      fresh.stats = Object.assign({}, fresh.stats);
      fresh.stats[statBtn.dataset.stat] = (fresh.stats[statBtn.dataset.stat] || 0) + 1;
      renderEquipment();
      send({ type: "spendStat", stat: statBtn.dataset.stat });
      return;
    }
  });

  // Delegated handler for the Talent window
  talentPanel.addEventListener("pointerdown", (e) => {
    // Unlock talent (optimistic)
    const unlockBtn = e.target.closest("[data-unlock-talent]");
    if (unlockBtn) {
      e.preventDefault();
      e.stopPropagation();
      const talentId = unlockBtn.dataset.unlockTalent;
      const fresh = state.players.get(state.selfId);
      if (!fresh || (fresh.talentPoints || 0) < 1) return;
      fresh.talents = { ...(fresh.talents || {}), [talentId]: true };
      fresh.talentPoints -= 1;
      fresh.abilityBar = (fresh.abilityBar || [null, null, null, null, null]).slice();
      const freeSlot = fresh.abilityBar.findIndex(s => s === null);
      if (freeSlot !== -1) fresh.abilityBar[freeSlot] = talentId;
      renderTalentPanel();
      renderAbilityBar();
      send({ type: "spendTalent", talentId });
      return;
    }
    // Equip talent to ability bar (optimistic)
    const equipBtn = e.target.closest("[data-equip-talent]");
    if (equipBtn) {
      e.preventDefault();
      e.stopPropagation();
      const spellId = equipBtn.dataset.equipTalent;
      const fresh = state.players.get(state.selfId);
      const freeSlot = (fresh?.abilityBar || []).findIndex(s => s === null);
      if (freeSlot === -1) return;
      fresh.abilityBar = (fresh.abilityBar || [null, null, null, null, null]).slice();
      fresh.abilityBar[freeSlot] = spellId;
      renderAbilityBar();
      send({ type: "setAbilitySlot", slot: freeSlot, spellId });
      renderTalentPanel();
      return;
    }
  });

  wireTapActivate(equipmentButton, () => toggleGameWindow("equipment"));

  wireTapActivate(bagsButton, () => toggleGameWindow("bags"));

  wireTapActivate(questsButton, () => toggleGameWindow("quests"));

  wireTapActivate(equipmentClose, () => setActiveGameWindow(null));
  wireTapActivate(bagsClose, () => setActiveGameWindow(null));
  wireTapActivate(questClose, () => setActiveGameWindow(null));
  wireTapActivate(talentClose, () => setActiveGameWindow(null));

  document.querySelector("#talentResetBtn")?.addEventListener("click", () => {
    send({ type: "resetTalents" });
  });

  wireTapActivate(shopClose, () => closeShop());

  wireTapActivate(shipTerminalClose, () => closeShipTerminal());

  wireTapActivate(teleportMenuCloseBtn, () => closeTeleportMenu());
  teleportHotbarBtn?.addEventListener("click", () => {
    if (!state.joined || state.menuOpen) return;
    if (isPlanetSurfaceWorld()) {
      send({ type: "returnToShip" });
      return;
    }
    send({ type: "teleportMenuOpen", fromFlight: isSelfFlyingShip() });
  });
  teleportMenuPanel?.addEventListener("pointerdown", (event) => {
    const row = event.target.closest("[data-teleport-kind]");
    if (!row || !state.teleportMenu?.open) return;
    event.preventDefault();
    event.stopPropagation();
    send({
      type: "teleportMenuTravel",
      kind: row.dataset.teleportKind,
      id: row.dataset.teleportId,
      fromFlight: Boolean(state.teleportMenu?.fromFlight)
    });
    closeTeleportMenu();
  });

  questOfferAcceptBtn?.addEventListener("click", () => {
    if (!state.questOffer?.quest?.id) return;
    send({ type: "questAccept", questId: state.questOffer.quest.id, npcId: state.questOffer.npcId });
    closeQuestOffer();
  });
  questOfferDeclineBtn?.addEventListener("click", () => closeQuestOffer());
  wireTapActivate(questOfferCloseBtn, () => closeQuestOffer());

  wireTapActivate(traderClose, () => setActiveGameWindow(null));

  wireTapActivate(buyHouseClose, () => closeBuyHousePanel());
  buyHouseCancel?.addEventListener("click", () => closeBuyHousePanel());
  buyHouseConfirm?.addEventListener("click", () => confirmBuyHouseFromPanel());

  wireTapActivate(companionOfferClose, () => closeCompanionInvitePanel());
  companionOfferDecline?.addEventListener("click", () => closeCompanionInvitePanel());
  companionOfferAccept?.addEventListener("click", () => {
    const inv = state.pendingCompanionInvite;
    if (!inv?.npcId || !state.joined) return;
    send({ type: "buyCompanion", npcId: inv.npcId, confirm: true });
    closeCompanionInvitePanel();
  });

  // Group dungeon buttons
  groupDungeonOfferClose?.addEventListener("click", () => closeGroupDungeonOffer());
  groupDungeonOfferCancel?.addEventListener("click", () => closeGroupDungeonOffer());
  groupDungeonOfferEnter?.addEventListener("click", () => {
    const offer = state.groupDungeonOffer;
    if (!offer?.dungeonId || !state.joined) return;
    send({ type: "groupDungeonConfirm", dungeonId: offer.dungeonId });
    closeGroupDungeonOffer();
  });

  traderStock.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-trader-buy]");
    if (!button || !state.traderNpcId) return;
    event.preventDefault();
    send({ type: "buyItem", npcId: state.traderNpcId, index: Number(button.dataset.traderBuy) });
  });

  traderSellSlots.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-trader-sell]");
    if (!button || !state.traderNpcId) return;
    event.preventDefault();
    send({ type: "sellItem", npcId: state.traderNpcId, slot: Number(button.dataset.traderSell) });
  });

  questList?.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-abandon-quest]");
    if (!button) return;
    event.preventDefault();
    send({ type: "abandonQuest", questId: button.dataset.abandonQuest });
  });

  interactButton.addEventListener("click", () => {
    const self = state.players.get(state.selfId);
    if (!self || !tryOpenBuyHouseNearPlayer()) {
      sendInteract();
    }
  });

  equipmentPanel.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-equipment-action]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    const equipmentSlot = button.dataset.equipmentSlot;
    if (button.dataset.equipmentAction === "unequip") {
      send({ type: "unequipItem", equipmentSlot, drop: false });
    } else if (button.dataset.equipmentAction === "drop") {
      send({ type: "unequipItem", equipmentSlot, drop: true });
    }
  });

  // Ability bar toggle
  abilityBarToggle.addEventListener("click", () => {
    const minimized = abilityBar.classList.toggle("minimized");
    abilityBarToggle.textContent = minimized ? "+" : "−";
    const selfMid = state.players.get(state.selfId);
    syncSafeZoneIndicator(selfMid);
    syncHomeTeleportSlot(selfMid);
    syncMountSlot(selfMid);
  });
  abilityBarToggle.addEventListener(
    "pointerdown",
    (event) => {
      if (!(event.pointerType === "touch" || event.pointerType === "pen")) return;
      event.preventDefault();
      const minimized = abilityBar.classList.toggle("minimized");
      abilityBarToggle.textContent = minimized ? "+" : "−";
      const selfMid = state.players.get(state.selfId);
      syncSafeZoneIndicator(selfMid);
      syncHomeTeleportSlot(selfMid);
      syncMountSlot(selfMid);
    },
    { passive: false }
  );

  safeZoneIndicator?.addEventListener("click", (event) => {
    event.stopPropagation();
    if (safeZoneIndicator.classList.contains("hidden")) return;
    safeZoneIndicator.classList.add("safe-zone-tooltip-pinned");
    clearTimeout(safeZoneTooltipPinTimer);
    safeZoneTooltipPinTimer = setTimeout(() => {
      safeZoneIndicator?.classList.remove("safe-zone-tooltip-pinned");
      safeZoneTooltipPinTimer = null;
    }, 2600);
  });

  safeZoneIndicator?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    safeZoneIndicator?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });

  // Ability slot right-click to clear
  abilitySlotsEl.addEventListener("contextmenu", (event) => {
    const slot = event.target.closest("[data-slot]");
    if (!slot) return;
    event.preventDefault();
    send({ type: "setAbilitySlot", slot: Number(slot.dataset.slot), spellId: null });
  });

  /** Mobile & pen: numeric keys often absent — pointerdown activates without waiting for synthetic click latency */
  const abilityTapGuard = { t: 0, ix: -1 };
  abilitySlotsEl.addEventListener(
    "pointerdown",
    (event) => {
      if (!state.joined || state.menuOpen || abilityBar.classList.contains("minimized")) return;
      if (!(event.pointerType === "touch" || event.pointerType === "pen")) return;
      const slot = event.target.closest(".ability-slot[data-slot]");
      if (!slot) return;
      const ix = Number(slot.dataset.slot);
      if (!Number.isFinite(ix)) return;
      event.preventDefault();
      const now = performance.now();
      if (abilityTapGuard.ix === ix && now - abilityTapGuard.t < 420) return;
      abilityTapGuard.t = now;
      abilityTapGuard.ix = ix;
      castAbilitySlot(ix);
    },
    { passive: false }
  );

  abilitySlotsEl.addEventListener("click", (event) => {
    if (!state.joined || state.menuOpen || abilityBar.classList.contains("minimized")) return;
    const slot = event.target.closest(".ability-slot[data-slot]");
    if (!slot) return;
    const ix = Number(slot.dataset.slot);
    if (!Number.isFinite(ix)) return;
    const now = performance.now();
    /** Touch path already cast on pointerdown; skip delayed synthetic click doubling abilities */
    if (abilityTapGuard.ix === ix && now - abilityTapGuard.t < 450) return;
    event.preventDefault();
    castAbilitySlot(ix);
  });

  /** Potion / home teleport: touch needs pointer handlers (click alone misses on some browsers) */
  potionSlotEl?.addEventListener(
    "pointerdown",
    (event) => {
      if (!(event.pointerType === "touch" || event.pointerType === "pen")) return;
      if (!state.joined || state.menuOpen) return;
      event.preventDefault();
      usePotionOrShipExit();
    },
    { passive: false }
  );
  potionSlotEl?.addEventListener("click", () => {
    if (!state.joined || state.menuOpen) return;
    usePotionOrShipExit();
  });

  // Ship station button — held to thrust, fire, or repair depending on the active seat.
  const shipEngageEl = document.getElementById("shipEngageBtn");
  if (shipEngageEl) {
    function setShipStationButton(active, e) {
      if (!state.joined || state.menuOpen || !isSelfOnShip()) return;
      e.preventDefault();
      if (active && e.currentTarget?.dataset?.dockAction === "dock") {
        send({ type: "shipDockRequest" });
        return;
      }
      const role = selfShipStationRole();
      if (!role) {
        if (active) sendInteract();
        return;
      }
      if (active && role === "repair" && globalThis.BalathorMinigames?.state?.session?.gameId === "ship_repair") {
        send({ type: "minigameAction", action: "place_plank" });
      }
      state.input.engage = Boolean(active && isPilotShipRole(role));
      state.input.fire = Boolean(active && role === "gunner");
      state.input.repair = Boolean(active && ["repair", "sail_trim", "fishing", "lookout"].includes(role));
      sendInput();
    }
    shipEngageEl.addEventListener("pointerdown", (e) => setShipStationButton(true, e), { passive: false });
    shipEngageEl.addEventListener("pointerup", (e) => setShipStationButton(false, e), { passive: false });
    shipEngageEl.addEventListener("pointerleave", (e) => setShipStationButton(false, e), { passive: false });
    shipEngageEl.addEventListener("contextmenu", (e) => e.preventDefault());
  }

  homeTeleportSlotEl?.addEventListener(
    "pointerdown",
    (event) => {
      if (!(event.pointerType === "touch" || event.pointerType === "pen")) return;
      if (!state.joined || state.menuOpen) return;
      const self = state.players.get(state.selfId);
      if (!self?.homeBuildingKey) return;
      event.preventDefault();
      sendHome();
    },
    { passive: false }
  );
  homeTeleportSlotEl?.addEventListener("click", () => {
    if (!state.joined || state.menuOpen) return;
    const self = state.players.get(state.selfId);
    if (!self?.homeBuildingKey) return;
    sendHome();
  });
  homeTeleportSlotEl?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    homeTeleportSlotEl.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });

  // Mount slot button
  mountSlotEl?.addEventListener("click", () => {
    if (!state.joined || state.menuOpen) return;
    send({ type: "toggleMount" });
  });
  mountSlotEl?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    mountSlotEl.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });

  // Waypoint panel close
  waypointClose?.addEventListener("click", () => {
    closeWaypointMenu();
  });

  // Decorate panel close
  decorateClose?.addEventListener("click", () => {
    closeDecoratePanel();
  });

  // Professions panel close
  professionsClose?.addEventListener("click", () => {
    closeProfessionsPanel();
  });

  // Craft panel close
  craftClose?.addEventListener("click", () => {
    closeCraftPanel();
  });

  // Fishing panel close + catch button
  fishingClose?.addEventListener("click", () => {
    closeFishingPanel();
  });
  fishingCatchBtn?.addEventListener("click", () => {
    if (state.fishingState?.phase === "bite") {
      send({ type: "fishingCatch" });
      if (fishingCatchBtn) fishingCatchBtn.classList.add("hidden");
    }
  });

  initDraggablePanels();

  // Delegated dragstart for ability slots (avoids listener accumulation across renders)
  abilitySlotsEl.addEventListener("dragstart", (e) => {
    const slotEl = e.target.closest("[data-slot]");
    if (!slotEl) return;
    const spellId = slotEl.dataset.currentSpell;
    if (!spellId) { e.preventDefault(); return; }
    e.dataTransfer.setData("text/plain", JSON.stringify({ type: "abilitySlot", fromSlot: Number(slotEl.dataset.slot) }));
    e.dataTransfer.effectAllowed = "move";
  });

  function handleAbilityBarDrop(e) {
    e.preventDefault();
    const slotEl = e.target.closest("[data-slot]");
    if (!slotEl) return;
    const targetSlot = Number(slotEl.dataset.slot);
    try {
      const data = JSON.parse(e.dataTransfer.getData("text/plain"));
      if (data.type === "inventory") {
        send({ type: "setAbilitySlot", slot: targetSlot, spellId: `item:${data.slot}` });
      } else if (data.type === "abilitySlot") {
        const fromSlot = data.fromSlot;
        if (fromSlot !== targetSlot) {
          send({ type: "swapAbilitySlots", fromSlot, toSlot: targetSlot });
        }
      }
    } catch {}
  }

  abilitySlotsEl.addEventListener("dragover", (e) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; });
  abilitySlotsEl.addEventListener("drop", handleAbilityBarDrop);

  inventorySlots.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-inventory-action]");
    if (button) {
      event.preventDefault();
      event.stopPropagation();
      const slot = Number(button.dataset.slot);
      const action = button.dataset.inventoryAction;
      if (action === "equip") {
        send({ type: "equipItem", slot, equipmentSlot: button.dataset.equipmentSlot || null });
      } else if (action === "use") {
        send({ type: "useItem", slot });
      } else if (action === "drop") {
        send({ type: "dropItem", slot });
      } else if (action === "storeChest") {
        send({ type: "houseChestAction", action: "deposit", invSlot: slot });
      }
      return;
    }
    if (tradePanel && !tradePanel.classList.contains("hidden")) {
      const cell = event.target.closest("[data-inv-slot]");
      if (cell) {
        const ix = Number(cell.dataset.invSlot);
        if (Number.isInteger(ix)) {
          state.tradeDragInvSlot = ix;
        }
      }
    }
  });

  houseChestSlotsEl?.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-house-chest-withdraw]");
    if (!button || !state.houseChestBuildingKey) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const chestSlot = Number(button.dataset.houseChestWithdraw);
    if (!Number.isInteger(chestSlot) || chestSlot < 0 || chestSlot >= HOUSE_CHEST_SLOTS) {
      return;
    }
    send({ type: "houseChestAction", action: "withdraw", chestSlot });
  });

  shopPanel?.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-shop-action]");
    if (!button || !state.shop?.open) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const payload = {
      x: state.shop.x,
      y: state.shop.y
    };
    if (button.dataset.shopAction === "buy") {
      send({ type: "shopBuy", templateId: button.dataset.templateId, ...payload });
    } else if (button.dataset.shopAction === "sell") {
      send({ type: "shopSell", slot: Number(button.dataset.slot), ...payload });
    }
  });

  shopPanel?.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });

  shipTerminalPanel?.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-ship-terminal-action]");
    if (!button || !state.shipTerminal?.open) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const port = state.shipTerminal.port || {};
    send({
      type: "shipTerminalAction",
      action: button.dataset.shipTerminalAction,
      shipId: button.dataset.shipId,
      ownerId: button.dataset.ownerId || undefined,
      x: Number.isFinite(port.terminalX) ? port.terminalX : port.x,
      y: Number.isFinite(port.terminalY) ? port.terminalY : port.y
    });
  });

  shipTerminalPanel?.addEventListener("pointerdown", (event) => {
    event.stopPropagation();
  });

  resumeButton.addEventListener("click", () => {
    closeMenu();
  });

  logoutButton?.addEventListener("click", () => {
    logout();
  });

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = chatInput.value.trim();
    if (!text) {
      return;
    }
    hideCmdPalette();
    if (globalThis.BalathorMinigames && BalathorMinigames.handleChatCommand(text)) {
      chatInput.value = "";
      return;
    }
    if (text.startsWith("/")) {
      const cmd = text.toLowerCase();
      if (cmd === "/sci") {
        send({ type: "sciFiTeleport" });
        chatInput.value = "";
        return;
      }
      if (cmd === "/stuck") {
        send({ type: "home" });
        chatInput.value = "";
        return;
      }
      if (cmd === "/home") {
        sendHome();
        chatInput.value = "";
        return;
      }
      const emoteKind = cmd.slice(1);
      if (CHAT_COMMANDS.some((c) => c.kind === emoteKind)) {
        send({ type: "emote", kind: emoteKind });
        const self = state.players.get(state.selfId);
        if (self) self.emote = emoteKind;
        chatInput.value = "";
        return;
      }
    }
    send({ type: "chat", text });
    chatInput.value = "";
  });

  chatInput?.addEventListener("input", () => {
    cmdPaletteActiveIdx = -1;
    updateCmdPalette();
  });

  chatInput?.addEventListener("keydown", (event) => {
    const palette = document.getElementById("cmdPalette");
    const paletteVisible = palette && !palette.classList.contains("hidden");

    if (paletteVisible) {
      if (event.key === "ArrowUp") {
        event.preventDefault();
        cmdPaletteActiveIdx = Math.max(0, cmdPaletteActiveIdx - 1);
        updateCmdPalette();
        return;
      }
      if (event.key === "ArrowDown") {
        event.preventDefault();
        cmdPaletteActiveIdx = Math.min(cmdPaletteFiltered.length - 1, cmdPaletteActiveIdx + 1);
        updateCmdPalette();
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        const pick = cmdPaletteActiveIdx >= 0 ? cmdPaletteFiltered[cmdPaletteActiveIdx] : cmdPaletteFiltered[0];
        if (pick) {
          chatInput.value = pick.cmd;
          cmdPaletteActiveIdx = -1;
          updateCmdPalette();
        }
        return;
      }
    }

    if (!state.joined || event.key !== "Enter" || event.isComposing) {
      return;
    }
    if (chatInput.value.trim().length > 0) {
      return;
    }
    event.preventDefault();
    chatInput.blur();
  });

  chatInput?.addEventListener("blur", () => {
    setTimeout(hideCmdPalette, 150);
  });

  wireTapActivate(chatToggle, () => setChatMinimized(!state.chatMinimized));
  wireTapActivate(chatIconBtn, () => setChatMinimized(false));

  wireTapActivate(progressionToggle, () => {
    setProgressionMinimized(!state.progressionMinimized);
  });

  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("focus", clearMovementInput);
  });

  window.addEventListener("resize", scheduleCanvasResize, { passive: true });
  window.addEventListener("orientationchange", scheduleCanvasResize, { passive: true });
  window.visualViewport?.addEventListener("resize", scheduleCanvasResize, { passive: true });

  canvas.addEventListener("pointerdown", (event) => {
    if (!state.joined || state.menuOpen || isTextEntryTarget(event.target)) {
      return;
    }
    if (globalThis.BalathorMobileTouch?.isMobileHudTarget(event.target)) {
      return;
    }
    event.preventDefault();
    if (globalThis.BalathorMinigames && BalathorMinigames.tryClick(event)) {
      return;
    }
    if (tryWarpButtonClick(event)) {
      return;
    }
    if (tryInteractClickedFixture(event)) {
      return;
    }
    if (tryLootClickedWorldChest(event)) {
      return;
    }
    if (tryPickupClickedGroundItem(event)) {
      return;
    }
    if (tryFountainClickInteract(event)) {
      return;
    }
    if (tryRoadsideBenchClickInteract(event)) {
      return;
    }
    const world = screenEventToWorld(event);
    state.lastPointerWorldX = world.x;
    state.lastPointerWorldY = world.y;
    if (tryShipDeckClickInteract(event)) {
      return;
    }
    if (tryDockPortClickInteract(event)) {
      return;
    }
    // Furniture placement: if in decorate mode, click-to-place
    if (state.decorateMode && isInsideOwnedHouseInterior()) {
      const area = state.houseFurnitureArea;
      {
        const lx = Math.floor(world.x - area.x);
        const ly = Math.floor(world.y - area.y);
        send({
          type: "placeFurniture",
          templateIdx: state.decorateMode.templateIdx,
          lx,
          ly
        });
        state.decorateMode = null;
        if (decoratePlaceHint) decoratePlaceHint.classList.add("hidden");
        if (decorateStatus) decorateStatus.textContent = "";
        return;
      }
    }

    if (tryOpenBuyHouseAtClick(world.x, world.y)) {
      return;
    }
    if (tryOpenTraderAtClick(world.x, world.y)) {
      return;
    }
    if (tryClickHouseChest(world.x, world.y)) {
      return;
    }
    if (tryClickHouseHomeTree(world.x, world.y)) {
      return;
    }
    if (tryOpenHouseCompanionMenu(event, world.x, world.y)) {
      return;
    }
    if (tryOpenNpcContextMenuFromCanvas(event, world.x, world.y)) {
      return;
    }
    if (tryOpenPlayerContextMenuFromCanvas(event, world.x, world.y)) {
      return;
    }
    if (tryTravelToPlanetAtClick(world.x, world.y)) {
      return;
    }
    if (tryRideCaravanAtClick(world.x, world.y)) {
      return;
    }
    // Nothing to interact with: a left mouse click attacks toward the cursor (both views).
    // Touch taps don't (phones have the Attack button), and neither do ship stations.
    if (event.button === 0 && event.pointerType === "mouse" && !isSelfOnShip() && !playerAttackBlockedBySafeZone()) {
      sendAttack(world.x, world.y);
    }
  });

  document.addEventListener("pointerdown", (e) => {
    if (!state.playerContextMenu) return;
    if (e.target.closest("#playerContextMenu")) return;
    hidePlayerContextMenu();
  });

  document.addEventListener("pointerdown", (e) => {
    if (!state.npcContext) return;
    if (e.target.closest("#npcContextMenu")) return;
    hideNpcContextMenu();
  });

  npcContextMenu?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-npc-action]");
    if (!btn || !state.npcContext) return;
    const act = btn.dataset.npcAction;
    if (state.npcContext.kind === "ship_crew") {
      const { crewId } = state.npcContext;
      hideNpcContextMenu();
      if (act === "crew_idle") {
        send({ type: "shipCrewCommand", crewId, stationId: "idle" });
      } else if (act === "crew_chill") {
        send({ type: "shipCrewCommand", crewId, idleKind: "chill" });
      } else if (act === "crew_bed") {
        send({ type: "shipCrewCommand", crewId, idleKind: "bed" });
      } else if (act === "crew_galley") {
        send({ type: "shipCrewCommand", crewId, idleKind: "galley" });
      } else if (act === "crew_role:gunner") {
        send({ type: "shipCrewCommand", crewId, role: "gunner" });
      } else if (act === "crew_role:engineer") {
        send({ type: "shipCrewCommand", crewId, role: "engineer" });
      } else if (act === "crew_role:sail_trim") {
        send({ type: "shipCrewCommand", crewId, role: "sail_trim" });
      } else if (act === "crew_role:fishing") {
        send({ type: "shipCrewCommand", crewId, role: "fishing" });
      } else if (act === "crew_role:lookout") {
        send({ type: "shipCrewCommand", crewId, role: "lookout" });
      } else if (act === "crew_dismiss") {
        send({ type: "shipCrewCommand", crewId, action: "dismiss" });
      } else if (act.startsWith("crew_station:")) {
        send({ type: "shipCrewCommand", crewId, stationId: act.slice("crew_station:".length) });
      }
      return;
    }
    if (state.npcContext.kind === "house_companion") {
      hideNpcContextMenu();
      if (act === "hc_chat") {
        send({ type: "houseCompanionAction", action: "chat" });
      } else if (act === "hc_breakup") {
        send({ type: "houseCompanionAction", action: "breakup" });
      } else if (act === "hc_intimate") {
        state.intimateBlackoutUntil = performance.now() + 3200;
        send({ type: "houseCompanionAction", action: "intimate" });
      }
      return;
    }
    const { npcId } = state.npcContext;
    hideNpcContextMenu();
    if (act === "shoo") {
      send({ type: "shoo_npc", npcId });
    } else if (act === "quest") {
      send({ type: "questNpc", npcId });
    } else if (act === "shop") {
      send({ type: "traderOpen", npcId });
    } else if (act === "pursue_flirt") {
      send({ type: "pursueFlirt", npcId });
    } else if (act === "buy_companion") {
      send({ type: "companionApproach", npcId });
    }
  });

  // track latest pointer world position for keyboard/mobile attacks
  canvas.addEventListener("pointermove", (event) => {
    const world = screenEventToWorld(event);
    state.lastPointerWorldX = world.x;
    state.lastPointerWorldY = world.y;
    updateShipCannonAim(world);
    refreshWorldHoverTooltip(event);
  });

  canvas.addEventListener("pointerleave", () => {
    state.hoverTooltipText = "";
    state.hoverTooltipSmall = false;
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      hidePlayerContextMenu();
      hideNpcContextMenu();
      // Escape leaves a running minigame (the minigame's own Escape handler never got the key,
      // because this branch returned first).
      if (state.joined && !state.menuOpen && globalThis.BalathorMinigames?.isActive?.()) {
        send({ type: "minigameAction", action: "cancel" });
        return;
      }
      if (state.joined && state.decorateMode) {
        state.decorateMode = null;
        if (decoratePlaceHint) decoratePlaceHint.classList.add("hidden");
        if (decorateStatus) decorateStatus.textContent = "";
        return;
      }
      if (state.joined && state.activeWindow === "decorate") {
        closeDecoratePanel();
        return;
      }
      if (state.joined && state.pendingCompanionInvite) {
        closeCompanionInvitePanel();
        return;
      }
      if (state.joined && state.buyHouseOffer) {
        closeBuyHousePanel();
        return;
      }
      if (state.joined && state.friendsWindowOpen) {
        state.friendsWindowOpen = false;
        friendsWindow?.classList.add("hidden");
        return;
      }
      if (state.joined && state.tradePartnerId) {
        send({ type: "tradeCancel", partnerId: state.tradePartnerId });
        closeTradeUi();
        return;
      }
      // Escape closes the open window before it opens the main menu (it used to open the menu
      // on top and leave the window up underneath).
      if (state.joined && !state.menuOpen && closeTopWindow()) {
        return;
      }
      if (state.joined) {
        toggleMenu();
      }
      return;
    }

    if (state.menuOpen) {
      return;
    }

    if (globalThis.BalathorMinigames && BalathorMinigames.onKeyDown(event)) {
      return;
    }

    // Ship engage — Space thrusts forward when flying; attacks when on ground
    if (event.code === "Space" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      // Fletching mini-game tap
      if (state.fletchingGame && !state.fletchingGame.done) {
        send({ type: "fletchingTap", sessionId: state.fletchingGame.sessionId });
        return;
      }
      if (isSelfOnShip()) {
        const role = selfShipStationRole();
        state.input.engage = Boolean(isPilotShipRole(role) || (isSelfFlyingShip() && !role));
        state.input.fire = Boolean(role === "gunner");
        state.input.repair = Boolean(["repair", "sail_trim", "fishing", "lookout"].includes(role));
        sendInput();
        return;
      }
      if (!playerAttackBlockedBySafeZone()) {
        sendAttack(state.lastPointerWorldX, state.lastPointerWorldY);
      }
      return;
    }

    // Toggle gunner weapon mode with Tab
    if (event.key === "Tab" && state.joined && selfShipStationRole() === "gunner" && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      state.input.weaponMode = state.input.weaponMode === "missile" ? "laser" : "missile";
      sendInput();
      return;
    }

    // Attack — F key fires
    if (event.key.toLowerCase() === "f" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      if (!playerAttackBlockedBySafeZone()) {
        sendAttack(state.lastPointerWorldX, state.lastPointerWorldY);
      }
      return;
    }

    if (event.key.toLowerCase() === "h" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      sendHome();
      return;
    }

    // Mount / dismount keybind — M
    if (event.key.toLowerCase() === "m" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      send({ type: "toggleMount" });
      return;
    }

    // Professions panel — P
    if (event.key.toLowerCase() === "p" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      if (professionsPanel && !professionsPanel.classList.contains("hidden")) {
        closeProfessionsPanel();
      } else {
        openProfessionsPanel();
      }
      return;
    }

    // Toggle 2D / 3D view — V
    if (event.key.toLowerCase() === "v" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      toggle3DMode();
      return;
    }

    // Fishing catch — Space (during bite window)
    if (event.key === " " && state.fishingState?.phase === "bite" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      send({ type: "fishingCatch" });
      if (fishingCatchBtn) fishingCatchBtn.classList.add("hidden");
      return;
    }

    if (event.key.toLowerCase() === "e" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      // If fletching mini-game is active, tap it
      if (state.fletchingGame && !state.fletchingGame.done) {
        send({ type: "fletchingTap", sessionId: state.fletchingGame.sessionId });
        return;
      }
      const self = state.players.get(state.selfId);
      if (!self || !tryOpenBuyHouseNearPlayer()) {
        sendInteract();
      }
      return;
    }

    if (event.key === "Enter" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      clearMovementInput();
      // On touch devices (touchscreen laptops too) chat starts minimized; a hidden input cannot
      // take focus, so Enter did nothing and the message went to game shortcuts instead.
      if (state.chatMinimized) setChatMinimized(false);
      // The Friends tab hides the message box; Enter on it did nothing and the typing went to
      // game shortcuts.
      if (state.chatSubTab === "friends") setChatSubTab("messages");
      chatInput.focus();
      return;
    }

    // Ability bar keybinds 1-5
    const abilityKey = parseInt(event.key, 10);
    if (abilityKey >= 1 && abilityKey <= 5 && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      castAbilitySlot(abilityKey - 1);
      return;
    }

    // Q — use the potion slot, or exit the ship while flying.
    if (event.key.toLowerCase() === "q" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      usePotionOrShipExit();
      return;
    }

    // B — bags, C — character, T — talents, L — quests
    if (event.key.toLowerCase() === "b" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      toggleGameWindow("bags");
      return;
    }
    if (event.key.toLowerCase() === "c" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      toggleGameWindow("equipment");
      return;
    }
    if (event.key.toLowerCase() === "t" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      toggleGameWindow("talent");
      return;
    }
    if (event.key.toLowerCase() === "l" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      toggleGameWindow("quests");
      return;
    }
    if (event.key.toLowerCase() === "o" && state.joined && !isTextEntryTarget(event.target)) {
      event.preventDefault();
      toggleFriendsWindow();
      return;
    }

    // U — toggle decorate panel when inside owned house (D is "move right").
    if (event.key.toLowerCase() === "u" && state.joined && !isTextEntryTarget(event.target)) {
      if (isInsideOwnedHouseInterior()) {
        event.preventDefault();
        if (state.activeWindow === "decorate") {
          closeDecoratePanel();
        } else {
          openDecoratePanel();
        }
        return;
      }
    }

    updateInput(event, true);
  });
  window.addEventListener("keyup", (event) => {
    if (event.code === "Space" && isSelfOnShip()) {
      state.input.engage = false;
      state.input.fire = false;
      state.input.repair = false;
      sendInput();
      return;
    }
    updateInput(event, false);
  });

  canvas.addEventListener("wheel", (event) => {
    const self = state.players.get(state.selfId);
    if (!self?.isMod) return;
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.1 : 0.1;
    state.zoom = Math.max(0.25, Math.min(1.0, state.zoom + delta));
    state.requestedChunks.clear();
    requestVisibleChunks();
  }, { passive: false });

  canvas.addEventListener("contextmenu", (event) => {
    const self = state.players.get(state.selfId);
    if (!self?.isMod || !state.joined) return;
    event.preventDefault();
    const world = screenEventToWorld(event);
    const worldX = world.x;
    const worldY = world.y;
    send({ type: "modTeleport", x: worldX, y: worldY });
  });

  debugToggleButton?.addEventListener("click", () => {
    state.debugHud = !state.debugHud;
    localStorage.setItem(DEBUG_HUD_STORAGE_KEY, state.debugHud ? "1" : "0");
    syncDebugToggleButton();
    if (!state.debugHud) {
      state.debugRttMs = null;
    }
  });
  syncDebugToggleButton();

  document.querySelectorAll(".chat-tab").forEach((btn) => {
    btn.addEventListener("click", () => setChatSubTab(btn.dataset.chatTab || "messages"));
  });

  wireTapActivate(partyPanelMin, () => {
    state.partyPanelMinimized = !state.partyPanelMinimized;
    renderPartyPanel();
  });

  playerContextMenu?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pctx]");
    if (!btn || !state.playerContextMenu) return;
    const tid = state.playerContextMenu.targetId;
    const act = btn.dataset.pctx;
    hidePlayerContextMenu();
    if (act === "party") send({ type: "partyJoin", targetPlayerId: tid });
    if (act === "trade") send({ type: "tradeInvite", targetPlayerId: tid });
    if (act === "friend") send({ type: "friendAdd", targetPlayerId: tid });
  });

  wireTapActivate(friendsWindowClose, () => {
    state.friendsWindowOpen = false;
    friendsWindow?.classList.add("hidden");
  });

  wireTapActivate(tradeClose, () => {
    send({ type: "tradeCancel", partnerId: state.tradePartnerId });
    closeTradeUi();
  });
  tradeCancelBtn?.addEventListener("click", () => {
    send({ type: "tradeCancel", partnerId: state.tradePartnerId });
    closeTradeUi();
  });
  tradeConfirmBtn?.addEventListener("click", () => {
    if (state.tradePartnerId) send({ type: "tradeConfirm", partnerId: state.tradePartnerId });
  });
  tradeYourGold?.addEventListener("change", () => {
    if (!state.tradePartnerId) return;
    const g = Number(tradeYourGold.value);
    send({ type: "tradeSetGold", partnerId: state.tradePartnerId, gold: Number.isFinite(g) ? g : 0 });
  });
  tradeYourLock?.addEventListener("change", () => {
    if (!state.tradePartnerId) return;
    send({ type: "tradeLock", partnerId: state.tradePartnerId, locked: tradeYourLock.checked });
  });

  tradeYourSlots?.addEventListener("pointerdown", (e) => {
    const slotEl = e.target.closest(".trade-slot");
    if (!slotEl || !state.tradePartnerId) return;
    const si = Number(slotEl.dataset.tradeSlot);
    if (!Number.isInteger(si)) return;
    const invSlot = state.tradeDragInvSlot;
    if (invSlot == null) return;
    send({ type: "tradeSetSlot", partnerId: state.tradePartnerId, slot: si, invSlot });
    state.tradeDragInvSlot = null;
  });

  tradeYourSlots?.addEventListener("click", (e) => {
    const slotEl = e.target.closest(".trade-slot");
    if (!slotEl || !state.tradePartnerId) return;
    const si = Number(slotEl.dataset.tradeSlot);
    if (!Number.isInteger(si)) return;
    const picker = document.querySelector("#tradePicker");
    if (!picker) return;
    if (slotEl.classList.contains("filled")) {
      send({ type: "tradeSetSlot", partnerId: state.tradePartnerId, slot: si, invSlot: null });
      picker.classList.add("hidden");
      return;
    }
    // Show item picker
    picker.replaceChildren();
    const items = (state.inventory || []).map((item, idx) => ({ item, idx })).filter(({ item }) => Boolean(item));
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "trade-picker-empty";
      empty.textContent = "Bag is empty";
      picker.appendChild(empty);
    } else {
      for (const { item, idx } of items) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "trade-picker-item";
        btn.textContent = displayItemName(item);
        btn.addEventListener("click", () => {
          send({ type: "tradeSetSlot", partnerId: state.tradePartnerId, slot: si, invSlot: idx });
          picker.classList.add("hidden");
        });
        picker.appendChild(btn);
      }
    }
    picker.classList.toggle("hidden", picker.classList.contains("hidden") === false && picker._forSlot === si);
    picker.classList.remove("hidden");
    picker._forSlot = si;
  });

  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("#tradeYourSlots") && !e.target.closest("#tradePicker")) {
      document.querySelector("#tradePicker")?.classList.add("hidden");
    }
  }, true);

  wireMobileControls();
}

function updateInput(event, pressed) {
  if (state.menuOpen || isTextEntryTarget(event.target)) {
    return;
  }

  const key = keys.get(event.key.toLowerCase());
  if (!key) {
    return;
  }
  event.preventDefault();
  if (
    pressed &&
    (key === "up" || key === "down" || key === "left" || key === "right")
  ) {
    cancelBenchSitClient();
  }
  // In 3D the four movement keys are camera-relative: record the raw intent and
  // let update3DMovement() rotate it by the mouse-look yaw into world input each
  // frame. (W = into the screen regardless of compass direction.)
  if (is3DActive()) {
    if (state.move3D[key] !== pressed) {
      state.move3D[key] = pressed;
      if (pressed && homeCastTimer) cancelHomeCast();
      // Send now rather than on the next rendered frame: on a slow GPU a quick tap could
      // start and end between two frames and never reach the server.
      update3DMovement();
    }
    return;
  }
  const changed = state.input[key] !== pressed;
  state.input[key] = pressed;
  if (changed) {
    sendInput();
  }
  if (pressed && homeCastTimer) cancelHomeCast(); // movement cancels cast
}

function clearMovementInput() {
  cancelBenchSitClient();
  state.input.up = false;
  state.input.down = false;
  state.input.left = false;
  state.input.right = false;
  state.input.engage = false;
  state.input.fire = false;
  state.input.repair = false;
  // Also drop the 3D camera-relative intent. update3DMovement() re-derives the
  // movement input from state.move3D every frame, so without this a key held while
  // walking into a portal would keep being re-sent after the teleport and could
  // immediately walk you back into the return portal (a teleport ping-pong).
  if (state.move3D) {
    state.move3D.up = false;
    state.move3D.down = false;
    state.move3D.left = false;
    state.move3D.right = false;
    state.move3D.axisF = null;
    state.move3D.axisS = null;
  }
  delete state.input.moveX;
  delete state.input.moveY;
  sendInput();
}

function cancelBenchSitClient() {
  state.benchSeatIndefinite = false;
  state.benchSitUntil = 0;
}

function setMovementInput(direction, pressed) {
  if (!Object.prototype.hasOwnProperty.call(state.input, direction)) {
    return;
  }
  if (pressed && (direction === "up" || direction === "down" || direction === "left" || direction === "right")) {
    cancelBenchSitClient();
  }
  state.input[direction] = pressed;
  sendInput();
}

function isTextEntryTarget(target) {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;
}

// Input is sent when it changes (the socket is reliable and ordered), plus a once-a-second
// resend as a safety net. It used to go out 30x/second per player even while idle.
let lastSentInputJson = "";
let lastSentInputAt = 0;
function sendInput() {
  if (!state.joined) {
    return;
  }
  const json = JSON.stringify(state.input);
  const now = performance.now();
  if (json === lastSentInputJson && now - lastSentInputAt < 1000) {
    return;
  }
  lastSentInputJson = json;
  lastSentInputAt = now;
  send({
    type: "input",
    seq: state.inputSeq++,
    keys: state.input
  });
}

// Interior views render the world rotated around the camera without undoing
// that rotation in screenPointToWorld — convert a pointer point back to true
// world coordinates for things that need real geometry (cannon aim).
function pointerWorldToTrueWorld(world) {
  if (!isSelfInsideShipInterior()) return world;
  const rot = Number(state.camera.rotation) || 0;
  if (!rot) return world;
  const cx = state.camera.x / TILE_SIZE;
  const cy = state.camera.y / TILE_SIZE;
  const dx = world.x - cx;
  const dy = world.y - cy;
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);
  return { x: cx + dx * cos + dy * sin, y: cy - dx * sin + dy * cos };
}

// Track the mouse for nautical gunners: the server slews the cannon barrel
// toward this point at a fixed traverse rate.
let lastCannonAimSentAt = 0;
function updateShipCannonAim(world) {
  if (!state.joined || selfShipStationRole() !== "gunner") return;
  const self = state.players.get(state.selfId);
  const ship = self?.ship;
  if (!ship || !isNauticalHull(ship.hullClass)) return;
  const aim = pointerWorldToTrueWorld(world);
  state.input.aimX = Number(aim.x.toFixed(3));
  state.input.aimY = Number(aim.y.toFixed(3));
  const now = performance.now();
  if (now - lastCannonAimSentAt > 120) {
    lastCannonAimSentAt = now;
    sendInput();
  }
}

let homeCastTimer = null;
const HOME_CAST_MS = 3000;

function cancelHomeCast() {
  if (homeCastTimer) {
    clearTimeout(homeCastTimer);
    homeCastTimer = null;
  }
  state.pendingHomeTeleportUntil = 0;
  const bar = document.getElementById("cast-bar");
  if (bar) bar.classList.remove("casting");
}

function sendHome() {
  if (!state.joined) return;
  if (homeCastTimer) {
    cancelHomeCast();
    return;
  }
  clearMovementInput();
  const bar  = document.getElementById("cast-bar");
  const fill = document.getElementById("cast-bar-fill");
  if (bar)  bar.classList.add("casting");
  if (fill) { fill.style.transition = "none"; fill.style.width = "0%"; }
  requestAnimationFrame(() => {
    if (fill) { fill.style.transition = `width ${HOME_CAST_MS}ms linear`; fill.style.width = "100%"; }
  });
  state.pendingHomeTeleportUntil = performance.now() + HOME_CAST_MS;
  homeCastTimer = setTimeout(() => {
    homeCastTimer = null;
    if (bar) bar.classList.remove("casting");
    if (!state.joined) return;
    send({ type: "home" });
  }, HOME_CAST_MS);
}

function castAbilitySlot(slotIndex) {
  const self = state.players.get(state.selfId);
  if (!self) return;
  const spellId = (self.abilityBar || [])[slotIndex];
  if (!spellId) return;
  if (spellId.startsWith("item:")) {
    const itemSlot = parseInt(spellId.slice(5), 10);
    send({ type: "useItem", slot: itemSlot });
  } else {
    const cooldownMs = CLIENT_SPELL_COOLDOWN_MS[spellId];
    if (cooldownMs) {
      state.spellCooldowns.set(spellId, {
        readyAt: Date.now() + cooldownMs,
        cooldownMs
      });
      updateAbilityCooldowns();
    }
    send({ type: "castSpell", spellId, slot: slotIndex });
  }
}

function renderAbilityBar() {
  const self = state.players.get(state.selfId);
  if (!self || !state.joined) return;
  const bar = self.abilityBar || [null, null, null, null, null];
  abilityBar.classList.remove("hidden");
  const shipMode = isSelfOnShip();
  mobileControls?.classList.toggle("ship-mode", shipMode);

  // Teleport button shows whenever the player is somewhere a teleport menu makes sense:
  // any sci-fi context (in space, on a ship deck) or on a planet surface.
  if (teleportHotbarBtn) {
    const planetSurface = isPlanetSurfaceWorld();
    const shipFlight = isSelfFlyingShip();
    const showTeleport = isSciFiWorld() || planetSurface;
    teleportHotbarBtn.classList.toggle("hidden", !showTeleport);
    teleportHotbarBtn.classList.toggle("ship-return-btn", planetSurface);
    teleportHotbarBtn.classList.toggle("warp-drive-btn", !planetSurface && shipFlight);
    teleportHotbarBtn.textContent = planetSurface ? "Ship" : shipFlight ? "Warp Drive" : "Teleport";
    teleportHotbarBtn.title = planetSurface ? "Return to ship" : shipFlight ? "Warp drive menu" : "Teleport menu";
  }

  // Ship mode: replace spell slots with the active ship-station control.
  abilitySlotsEl.classList.toggle("hidden", shipMode);
  const engageEl = document.getElementById("shipEngage");
  if (engageEl) {
    engageEl.classList.toggle("hidden", !shipMode);
    const button = document.getElementById("shipEngageBtn");
    const key = engageEl.querySelector(".ship-engage-key");
    const role = selfShipStationRole();
    if (role !== "gunner" && state.input.weaponMode !== "laser") {
      state.input.weaponMode = "laser";
    }
    if (button) {
      const nauticalPilot = isPilotShipRole(role) && isNauticalHull(self.ship?.hullClass);
      const docking = Boolean(nauticalPilot && self.ship?.docking);
      const moored = Boolean(nauticalPilot && self.ship?.moored);
      const canDock = shipMode && nauticalPilot && !docking && !moored && isShipNearAnyDockPort(self.ship);
      button.dataset.dockAction = canDock ? "dock" : "";
      button.textContent = role === "gunner"
        ? (isNauticalHull(self.ship?.hullClass) ? "Fire Cannon" : "Fire")
        : role === "repair"
          ? "Repair"
        : role === "engineer"
          ? (self.ship?.stationId === "anchor" ? "Anchor" : "Shields")
          : role === "sail_trim"
            ? "Trim Sail"
            : role === "fishing"
              ? "Fish"
              : role === "lookout"
                ? "Scan Horizon"
          : docking
            ? "Docking..."
          : moored
            ? "Set Sail"
          : canDock
            ? "Dock"
          : isPilotShipRole(role) || !self.ship?.deckMode
            ? (isNauticalHull(self.ship?.hullClass) ? "Sail" : "Engage")
            : "Station";
    }
    if (key) {
      key.textContent = isPilotShipRole(role) && isNauticalHull(self.ship?.hullClass) ? "W/S throttle - A/D steer" : role ? "Space" : "E";
    }
    const stats = document.getElementById("shipStationStats");
    if (stats) {
      const hp = Math.round(Number(self.ship?.health) || 0);
      const maxHp = Math.round(Number(self.ship?.maxHealth) || 0);
      const shields = Math.round(Number(self.ship?.shields) || 0);
      const maxShields = Math.round(Number(self.ship?.maxShields) || 0);
      const shieldSections = self.ship?.shieldSections && typeof self.ship.shieldSections === "object" ? self.ship.shieldSections : {};
      const stationId = String(self.ship?.stationId || "engineer_mid");
      const shieldDir = String(shieldSections[stationId] || self.ship?.shieldFacing || "front");
      const nauticalPilot = shipMode && isPilotShipRole(role) && isNauticalHull(self.ship?.hullClass);
      stats.classList.toggle("hidden", !shipMode || !(nauticalPilot || ["engineer", "repair", "gunner", "sail_trim", "fishing", "lookout"].includes(role)));
      if (shipMode && nauticalPilot) {
        const factor = Number.isFinite(Number(self.ship?.windSpeedFactor)) ? Number(self.ship.windSpeedFactor) : 1;
        const trim = Math.round((Number(self.ship?.sailTrim) || 0) * 100);
        const throttle = Math.round((Number(self.ship?.throttle) || 0) * 100);
        const speed = Math.abs(Number(self.ship?.sailSpeed) || 0);
        const status = self.ship?.docking
          ? "AUTO-DOCKING"
          : self.ship?.moored
            ? "MOORED - W to cast off"
            : `throttle ${throttle}% - ${speed.toFixed(1)} kn`;
        stats.textContent = `${status} | wind x${factor.toFixed(2)} - sail trim ${trim}%`;
      } else if (shipMode && role === "engineer") {
        stats.replaceChildren();
        const title = document.createElement("strong");
        title.textContent = stationId === "anchor" ? "Anchor" : "Engineering";
        const hull = document.createElement("span");
        hull.textContent = stationId === "anchor" ? "WASD snaps heading, anchor holds speed" : `Hull ${hp}/${maxHp}`;
        const shield = document.createElement("span");
        shield.textContent = `Shield ${shields}/${maxShields} ${shieldDir}`;
        if (stationId === "anchor") stats.append(title, hull);
        else stats.append(title, hull, shield);
      } else if (shipMode && role === "repair") {
        stats.replaceChildren();
        const title = document.createElement("strong");
        title.textContent = "Repair";
        const hull = document.createElement("span");
        hull.textContent = `Hull ${hp}/${maxHp}`;
        const prompt = document.createElement("span");
        prompt.textContent = "Place planks in the green zone";
        stats.append(title, hull, prompt);
      } else if (shipMode && role === "gunner") {
        stats.replaceChildren();
        const title = document.createElement("strong");
        title.textContent = "Gunner";
        const mode = document.createElement("span");
        const isMissile = state.input.weaponMode === "missile";
        mode.textContent = isMissile ? "Missiles  [Tab to switch]" : "Lasers  [Tab to switch]";
        mode.style.color = isMissile ? "#ff7b3a" : "#67f0ff";
        stats.append(title, mode);
      } else if (shipMode && role === "sail_trim") {
        const trim = Math.round((Number(self.ship?.sailTrim) || 0) * 100);
        const wind = Number.isFinite(Number(self.ship?.windSpeedFactor)) ? `Wind x${Number(self.ship.windSpeedFactor).toFixed(2)}` : "Wind";
        const angle = Math.round((Number(self.ship?.sailAngle) || 0) * 180 / Math.PI);
        stats.textContent = `${wind} - sail ${angle} deg - trim ${trim}%`;
      } else if (shipMode && role === "fishing") {
        stats.textContent = "Fishing - hold Space to cast";
      } else if (shipMode && role === "lookout") {
        stats.textContent = "Lookout - zoomed horizon view, hold Space to scan";
      }
    }
  }

  const slots = abilitySlotsEl.querySelectorAll(".ability-slot");
  slots.forEach((slot, i) => {
    const spellId = bar[i] || null;
    const filled = Boolean(spellId);
    slot.classList.toggle("filled", filled);
    slot.draggable = filled;

    // Rebuild slot content (slot element is static HTML, listeners persist)
    const keySpan = document.createElement("span");
    keySpan.className = "ability-key";
    keySpan.textContent = String(i + 1);

    if (spellId) {
      const fill = document.createElement("div");
      fill.className = "ability-slot-fill";

      const nm = document.createElement("div");
      nm.className = "ability-slot-name";
      if (spellId.startsWith("item:")) {
        const itemSlot = parseInt(spellId.slice(5), 10);
        const item = state.inventory?.[itemSlot] || null;
        const ic = document.createElement("span");
        ic.className = `item-icon ${item?.icon || item?.type || "unknown"}`;
        if (item?.color) ic.style.setProperty("--item-color", item.color);
        nm.textContent = item?.name || "Item";
        fill.append(ic, nm);
        slot.replaceChildren(fill, keySpan);
      } else {
        const ic = document.createElement("canvas");
        ic.width = 32;
        ic.height = 32;
        ic.draggable = false;
        ic.style.imageRendering = "pixelated";
        drawSpellIcon(ic, spellId, true);
        const spellInfo = Object.values(TALENT_TREES).flat().flatMap(t => t.spells).find(s => s.id === spellId);
        nm.textContent = spellInfo?.name || spellId;
        const cooldown = document.createElement("div");
        cooldown.className = "ability-cooldown";
        const cooldownText = document.createElement("span");
        cooldownText.className = "ability-cooldown-text";
        fill.append(ic, nm);
        slot.replaceChildren(fill, cooldown, cooldownText, keySpan);
      }
    } else {
      slot.replaceChildren(keySpan);
    }

    // Store current spell on element so the handler reads fresh data without closure drift
    slot.dataset.currentSpell = spellId || "";
  });
  updateAbilityCooldowns();
  syncSafeZoneIndicator(self);
  syncHomeTeleportSlot(self);
  syncMountSlot(self);
}

function updateAbilityCooldowns() {
  const self = state.players.get(state.selfId);
  if (!self || !abilitySlotsEl) return;
  const now = Date.now();
  const slots = abilitySlotsEl.querySelectorAll(".ability-slot");
  slots.forEach((slot, i) => {
    const spellId = (self.abilityBar || [])[i];
    const cooldown = slot.querySelector(".ability-cooldown");
    const cooldownText = slot.querySelector(".ability-cooldown-text");
    if (!spellId || spellId.startsWith("item:") || !cooldown || !cooldownText) return;
    const cd = state.spellCooldowns.get(spellId);
    const remaining = Math.max(0, Number(cd?.readyAt || 0) - now);
    const total = Math.max(1, Number(cd?.cooldownMs || 1));
    if (remaining > 0) {
      const pct = Math.max(0, Math.min(1, remaining / total));
      cooldown.style.transform = `scaleY(${pct})`;
      cooldownText.textContent = remaining >= 1000 ? String(Math.ceil(remaining / 1000)) : "";
      slot.classList.add("cooling-down");
    } else {
      cooldown.style.transform = "scaleY(0)";
      cooldownText.textContent = "";
      slot.classList.remove("cooling-down");
      if (cd) state.spellCooldowns.delete(spellId);
    }
  });
}

function useHealthPotion() {
  const potionSlot = findPotionInInventory();
  if (potionSlot === -1) return;
  send({ type: "useItem", slot: potionSlot });
}

function isSelfFlyingShip() {
  const self = state.players.get(state.selfId);
  return Boolean(self?.ship?.boarded && isShipNavWorld() && (!self.ship.deckMode || isPilotShipRole(self.ship.stationRole)));
}

function isSelfOnShip() {
  const self = state.players.get(state.selfId);
  return Boolean(self?.ship?.boarded && isShipNavWorld());
}

function selfShipStationRole() {
  const self = state.players.get(state.selfId);
  return self?.ship?.boarded ? self.ship.stationRole || null : null;
}

function usePotionOrShipExit() {
  if (isSelfOnShip()) {
    sendInteract();
    return;
  }
  useHealthPotion();
}

function findPotionInInventory() {
  if (!state.inventory) return -1;
  for (let i = 0; i < state.inventory.length; i++) {
    const item = state.inventory[i];
    if (item && item.type === "potion") return i;
  }
  return -1;
}

function countPotionsInInventory() {
  if (!state.inventory) return 0;
  return state.inventory.filter(item => item && item.type === "potion").length;
}

let potionIconMode = "";
function renderPotionSlot() {
  if (!potionSlotEl || !potionCountEl) return;
  const shipMode = isSelfOnShip();
  const count = countPotionsInInventory();
  potionCountEl.textContent = shipMode ? "Exit" : count;
  if (potionKeyEl) {
    potionKeyEl.textContent = shipMode ? "E" : "Q";
  }
  potionSlotEl.title = shipMode ? "Exit Ship (E)" : "Health Potion (Q)";
  potionSlotEl.classList.toggle("ship-exit-slot", shipMode);
  potionSlotEl.classList.toggle("has-potions", shipMode || count > 0);
  potionSlotEl.classList.toggle("no-potions", !shipMode && count === 0);

  const mode = shipMode ? "ship-exit" : "potion";
  if (potionIconMode !== mode && potionSlotIconCanvas) {
    potionIconMode = mode;
    const c = potionSlotIconCanvas.getContext("2d");
    const w = potionSlotIconCanvas.width;
    const h = potionSlotIconCanvas.height;
    c.clearRect(0, 0, w, h);
    if (shipMode) {
      c.fillStyle = "rgba(103,240,255,0.22)";
      c.fillRect(w * 0.14, h * 0.56, w * 0.72, h * 0.12);
      c.fillStyle = "#67f0ff";
      c.fillRect(w * 0.3, h * 0.24, w * 0.4, h * 0.16);
      c.fillRect(w * 0.22, h * 0.4, w * 0.56, h * 0.16);
      c.fillStyle = "#d9fbff";
      c.fillRect(w * 0.42, h * 0.28, w * 0.16, h * 0.1);
      c.fillStyle = "#ffcf6a";
      c.fillRect(w * 0.46, h * 0.58, w * 0.08, h * 0.2);
      c.fillStyle = "#ffffff";
      c.fillRect(w * 0.36, h * 0.75, w * 0.28, h * 0.08);
      c.fillRect(w * 0.5, h * 0.68, w * 0.08, h * 0.2);
    } else {
      // Bottle body
      c.fillStyle = "#1a3a1a";
      c.fillRect(w * 0.3, h * 0.35, w * 0.4, h * 0.55);
      // Red liquid fill
      c.fillStyle = "#cc2244";
      c.fillRect(w * 0.3 + 2, h * 0.5, w * 0.4 - 4, h * 0.38);
      // Bottle neck
      c.fillStyle = "#1a3a1a";
      c.fillRect(w * 0.38, h * 0.2, w * 0.24, h * 0.18);
      // Cork
      c.fillStyle = "#8b5e3c";
      c.fillRect(w * 0.36, h * 0.15, w * 0.28, h * 0.08);
      // Gloss highlight
      c.fillStyle = "rgba(255,255,255,0.2)";
      c.fillRect(w * 0.34, h * 0.4, w * 0.1, h * 0.2);
      // Red glow
      c.fillStyle = "#ff4466";
      c.globalAlpha = 0.3;
      c.beginPath();
      c.ellipse(w / 2, h * 0.68, w * 0.22, h * 0.14, 0, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    }
  }
}

let homeTeleportIconDrawn = false;
function renderHomeTeleportIconOnce() {
  if (homeTeleportIconDrawn || !homeTeleportIconCanvas) return;
  homeTeleportIconDrawn = true;
  const c = homeTeleportIconCanvas.getContext("2d");
  const w = homeTeleportIconCanvas.width;
  const h = homeTeleportIconCanvas.height;
  c.imageSmoothingEnabled = false;
  // Roof
  c.fillStyle = "#5a4838";
  c.beginPath();
  c.moveTo(w * 0.5, h * 0.12);
  c.lineTo(w * 0.88, h * 0.42);
  c.lineTo(w * 0.12, h * 0.42);
  c.closePath();
  c.fill();
  c.strokeStyle = "#2a2218";
  c.lineWidth = 1;
  c.stroke();
  // Body
  c.fillStyle = "#8a7348";
  c.fillRect(w * 0.18, h * 0.4, w * 0.64, h * 0.52);
  c.strokeRect(w * 0.18 + 0.5, h * 0.4 + 0.5, w * 0.64 - 1, h * 0.52 - 1);
  // Door
  c.fillStyle = "#4a3018";
  c.fillRect(w * 0.39, h * 0.58, w * 0.22, h * 0.34);
  c.fillStyle = "#c9a068";
  c.fillRect(w * 0.56, h * 0.74, 3, 3);
  // Window glow
  c.fillStyle = "rgba(255,236,160,0.55)";
  c.fillRect(w * 0.26, h * 0.5, w * 0.16, h * 0.14);
  c.fillRect(w * 0.58, h * 0.5, w * 0.16, h * 0.14);
  // Chimney
  c.fillStyle = "#6a5850";
  c.fillRect(w * 0.66, h * 0.18, w * 0.14, h * 0.22);
}

/** Hotbar “home” glyph — mirrors H key teleport; hidden until the player owns a house. */
function syncMountSlot(self) {
  if (!mountSlotEl || !abilityBar) return;
  const hasMount = Boolean(self?.hasMount);
  const mounted = Boolean(self?.mounted);
  const show = state.joined && hasMount && !abilityBar.classList.contains("minimized");
  mountSlotEl.classList.toggle("hidden", !show);
  mountSlotEl.classList.toggle("mount-active", mounted);
  if (mountLabelEl) mountLabelEl.textContent = mounted ? "Dismount" : "Mount";
  mountSlotEl.title = mounted ? "Dismount (M)" : "Mount (M)";
}

// ── Waypoint menu ────────────────────────────────────────────────────────────

function openWaypointMenu(msg) {
  if (!waypointPanel) return;
  state.waypointMenu = { open: true, fromId: msg.fromId };
  if (waypointTitle) waypointTitle.textContent = `Obelisk: ${msg.fromName || "Waypoint"}`;
  if (waypointFrom) waypointFrom.textContent = `Traveling from: ${msg.fromName || "here"}`;
  if (waypointGold) {
    const self = state.players.get(state.selfId);
    waypointGold.textContent = `Your gold: ${self?.gold ?? 0}g  |  Cost per hop: ${msg.choices?.[0]?.cost ?? 15}g`;
  }
  if (waypointList) {
    waypointList.replaceChildren();
    if (!msg.choices || msg.choices.length === 0) {
      const p = document.createElement("p");
      p.textContent = "No other unlocked waypoints in this world.";
      waypointList.append(p);
    } else {
      for (const choice of msg.choices) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "waypoint-choice-btn";
        btn.textContent = `${choice.name} (${choice.cost}g)`;
        btn.dataset.targetId = choice.id;
        btn.addEventListener("click", () => {
          send({ type: "waypointTravel", targetId: choice.id });
          closeWaypointMenu();
        });
        waypointList.append(btn);
      }
    }
  }
  waypointPanel.classList.remove("hidden");
}

function closeWaypointMenu() {
  if (!waypointPanel) return;
  waypointPanel.classList.add("hidden");
  state.waypointMenu = null;
}

// ── Decorate panel (house furniture UI) ──────────────────────────────────────

function isInsideOwnedHouseInterior() {
  const self = state.players.get(state.selfId);
  const area = state.houseFurnitureArea;
  if (!self?.homeBuildingKey || !area || state.houseFurnitureKey !== self.homeBuildingKey) return false;
  return self.x > area.x + 0.55 && self.x < area.x + area.w - 0.55 && self.y > area.y + 0.55 && self.y < area.y + area.h - 0.55;
}

function openDecoratePanel() {
  refreshDecorateOwnedList();
  refreshDecoratePlacedList();
  decoratePanel?.classList.remove("hidden");
  state.activeWindow = "decorate";
}

function closeDecoratePanel() {
  decoratePanel?.classList.add("hidden");
  state.decorateMode = null;
  if (decoratePlaceHint) decoratePlaceHint.classList.add("hidden");
  if (state.activeWindow === "decorate") state.activeWindow = null;
}

// ── Professions panel ────────────────────────────────────────────────────────

const GATHER_PROFESSION_LABELS = {
  fishing:     "Fishing",
  woodcutting: "Woodcutting",
  herbalism:   "Herbalism",
  mining:      "Mining",
  cooking:     "Cooking",
  smithing:    "Smithing"
};

function openProfessionsPanel() {
  if (!professionsPanel) return;
  professionsPanel.classList.remove("hidden");
  state.activeWindow = "professions";
  send({ type: "professionsOpen" });
}

function closeProfessionsPanel() {
  professionsPanel?.classList.add("hidden");
  if (state.activeWindow === "professions") state.activeWindow = null;
}

// ── Group Dungeon UI ──────────────────────────────────────────────────────────

function openGroupDungeonOffer(msg) {
  if (!groupDungeonOfferPanel) return;
  state.groupDungeonOffer = msg;
  if (groupDungeonOfferTitle) groupDungeonOfferTitle.textContent = msg.dungeonName || "Dungeon Entrance";
  if (groupDungeonOfferLore) groupDungeonOfferLore.textContent = msg.lore || "";
  if (groupDungeonOfferRec) {
    groupDungeonOfferRec.textContent = `Recommended level: ${msg.recLevel || "?"}`;
  }
  if (groupDungeonOfferMembers) {
    const members = Array.isArray(msg.members) ? msg.members : [];
    const self = state.players.get(state.selfId);
    const names = [self?.name || "You", ...members.map((m) => m.name)].join(", ");
    groupDungeonOfferMembers.textContent =
      `Party (${1 + members.length}): ${names}`;
  }
  groupDungeonOfferPanel.classList.remove("hidden");
  state.activeWindow = "groupDungeonOffer";
}

function closeGroupDungeonOffer() {
  groupDungeonOfferPanel?.classList.add("hidden");
  state.groupDungeonOffer = null;
  if (state.activeWindow === "groupDungeonOffer") state.activeWindow = null;
}

function updateGroupDungeonHud() {
  if (!groupDungeonHud) return;
  if (!state.activeGroupDungeon) {
    groupDungeonHud.classList.add("hidden");
    return;
  }
  const gd = state.activeGroupDungeon;
  groupDungeonHud.classList.remove("hidden");
  if (groupDungeonHudName) groupDungeonHudName.textContent = gd.dungeonName || "Dungeon";
  if (groupDungeonHudBoss) {
    groupDungeonHudBoss.textContent = gd.bossDefeated
      ? `${gd.bossName} — DEFEATED`
      : `Boss: ${gd.bossName}`;
  }
}

function showGroupDungeonComplete(msg) {
  if (!groupDungeonCompleteEl) return;
  if (groupDungeonCompleteLine) {
    groupDungeonCompleteLine.textContent =
      `${msg.dungeonName || "Dungeon"} — CLEARED!`;
  }
  const firstClearStr = msg.firstClear ? " (First clear bonus!)" : "";
  if (groupDungeonCompleteReward) {
    groupDungeonCompleteReward.textContent =
      `+${msg.gold || 0} gold  +${msg.xp || 0} XP${firstClearStr}`;
  }
  groupDungeonCompleteEl.classList.remove("hidden");
  // Auto-hide after animation completes
  setTimeout(() => {
    groupDungeonCompleteEl?.classList.add("hidden");
    state.activeGroupDungeon = null;
    updateGroupDungeonHud();
  }, 5200);
}

function updateProfessionState(prof) {
  if (!prof || !prof.id) return;
  state.professions[prof.id] = { ...prof };
}

function refreshProfessionsPanel() {
  if (!professionsList) return;
  const ids = ["fishing", "woodcutting", "herbalism", "mining", "cooking", "smithing"];
  let html = "";
  for (const id of ids) {
    const p = state.professions[id] || { level: 1, xp: 0, xpToNext: 60, maxLevel: 30 };
    const pct = p.xpToNext > 0 ? Math.round((p.xp / p.xpToNext) * 100) : 100;
    const label = GATHER_PROFESSION_LABELS[id] || id;
    const maxed = p.level >= p.maxLevel;
    html += `<div class="prof-row">
      <div class="prof-name">${label}</div>
      <div class="prof-level">Lv ${p.level}${maxed ? " (MAX)" : ""}</div>
      <div class="prof-bar-wrap"><div class="prof-bar-fill" style="width:${pct}%"></div></div>
      <div class="prof-xp">${maxed ? "" : `${p.xp} / ${p.xpToNext} XP`}</div>
    </div>`;
  }
  professionsList.innerHTML = html;
}

// ── Crafting panel ───────────────────────────────────────────────────────────

function openCraftPanel() {
  if (!craftPanel || !state.craftSession) return;
  if (craftTitle) craftTitle.textContent = state.craftSession.stationName || "Crafting";
  craftPanel.classList.remove("hidden");
  state.activeWindow = "craft";
  refreshCraftRecipeList();
}

function closeCraftPanel() {
  craftPanel?.classList.add("hidden");
  state.craftSession = null;
  if (state.activeWindow === "craft") state.activeWindow = null;
}

function refreshCraftRecipeList() {
  if (!craftRecipeList || !state.craftSession) return;
  if (craftGold) craftGold.textContent = `${state.gold} gold`;
  const recipes = state.craftSession.recipes || [];
  if (!recipes.length) {
    craftRecipeList.innerHTML = "<p>No recipes available.</p>";
    return;
  }
  craftRecipeList.innerHTML = recipes.map((r) => {
    const canCraft = r.canCraft;
    const ing = (r.ingredients || []).map((i) => `${i.qty}x ${i.templateId.replace(/_/g, " ")}`).join(", ");
    return `<div class="craft-recipe ${canCraft ? "" : "craft-locked"}">
      <div class="craft-recipe-head">
        <span class="craft-recipe-name">${r.name}</span>
        <span class="craft-recipe-level">Lv ${r.minLevel} ${r.professionId}</span>
      </div>
      <div class="craft-recipe-ing">${ing}</div>
      <button class="craft-recipe-btn" data-id="${r.id}" ${canCraft ? "" : "disabled"}>Craft (+${r.xpReward} XP)</button>
    </div>`;
  }).join("");
  craftRecipeList.querySelectorAll(".craft-recipe-btn").forEach((btn) => {
    if (btn.disabled) return;
    btn.addEventListener("click", () => {
      send({ type: "craftRecipe", stationId: state.craftSession.stationId, recipeId: btn.dataset.id });
    });
  });
}

// ── Fishing panel ────────────────────────────────────────────────────────────

function openFishingPanel() {
  if (!fishingPanel) return;
  fishingPanel.classList.remove("hidden");
  state.activeWindow = "fishing";
}

function closeFishingPanel() {
  fishingPanel?.classList.add("hidden");
  state.fishingState = null;
  if (state.activeWindow === "fishing") state.activeWindow = null;
}

function refreshDecorateOwnedList() {
  if (!decorateOwnedList) return;
  const owned = state.ownedFurniture || [];
  if (!owned.length) {
    decorateOwnedList.innerHTML = '<p class="decorate-empty">No furniture owned. Buy from Marta\'s Workshop!</p>';
    return;
  }
  decorateOwnedList.innerHTML = owned.map((f, i) =>
    `<button class="decorate-item-btn" data-idx="${i}">${f.kind.replace(/_/g, " ")}${f.fw > 1 || f.fh > 1 ? ` (${f.fw}×${f.fh})` : ""}</button>`
  ).join("");
  decorateOwnedList.querySelectorAll(".decorate-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.idx);
      const piece = (state.ownedFurniture || [])[idx];
      if (!piece) return;
      state.decorateMode = { piece, templateIdx: idx };
      if (decoratePlaceHint) decoratePlaceHint.classList.remove("hidden");
      if (decorateStatus) decorateStatus.textContent = `Placing: ${piece.kind.replace(/_/g, " ")} — click a floor tile`;
      // Highlight selected
      decorateOwnedList.querySelectorAll(".decorate-item-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
}

function refreshDecoratePlacedList() {
  if (!decoratePlacedList) return;
  const placed = state.houseFurniture || [];
  if (!placed.length) {
    decoratePlacedList.innerHTML = '<p class="decorate-empty">Nothing placed yet.</p>';
    return;
  }
  decoratePlacedList.innerHTML = placed.map((f) =>
    `<button class="decorate-item-btn decorate-placed-btn" data-id="${f.id}">${f.kind.replace(/_/g, " ")} (${f.lx},${f.ly})</button>`
  ).join("");
  decoratePlacedList.querySelectorAll(".decorate-placed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      send({ type: "pickupFurniture", pieceId: btn.dataset.id });
    });
  });
}

function syncHomeTeleportSlot(self) {
  renderHomeTeleportIconOnce();
  if (!homeTeleportSlotEl || !abilityBar) return;
  const hasHome =
    state.joined &&
    self &&
    typeof self.homeBuildingKey === "string" &&
    self.homeBuildingKey.length > 0;
  const hide = !hasHome || abilityBar.classList.contains("minimized");
  homeTeleportSlotEl.classList.toggle("hidden", hide);
}

function getBuildingPriceClient(building) {
  const t = building?.type || "house";
  return BUILDING_TYPE_PRICES[t] ?? 500;
}

function findBuildingLot(buildingX, buildingY) {
  for (const b of state.buildings.values()) {
    if (b.x === buildingX && b.y === buildingY) return b;
  }
  return null;
}

function playerNearBuildingDoor(px, py, building) {
  const doorX = southDoorAnchorWorldClient(building);
  const doorY = building.y + building.h - 1;
  return Math.hypot(px - doorX, py - doorY) <= BUY_HOUSE_INTERACT_RADIUS;
}

/** Matches roadside sign anchor used for drawing / hit-testing (left front of lot). */
function playerNearForSaleSign(px, py, building) {
  const signX = building.x - 0.5;
  const signY = building.y + building.h - 0.5;
  return Math.hypot(px - signX, py - signY) <= BUY_HOUSE_INTERACT_RADIUS;
}

function playerCanInteractBuyHouse(px, py, building) {
  return playerNearBuildingDoor(px, py, building) || playerNearForSaleSign(px, py, building);
}

function worldPointHitsForSaleSign(building, worldX, worldY) {
  const minX = building.x - 1.15;
  const maxX = building.x + 0.35;
  const minY = building.y + building.h - 1.45;
  const maxY = building.y + building.h + 0.45;
  return worldX >= minX && worldX <= maxX && worldY >= minY && worldY <= maxY;
}

/** Door row + south façade strip + roof footprint — avoids narrow sign-only misses. */
function worldPointHitsForSaleBuildingPick(building, worldX, worldY) {
  if (worldPointHitsForSaleSign(building, worldX, worldY)) return true;
  const padX = 1.1;
  const southBand = 3.2;
  const minX = building.x - padX;
  const maxX = building.x + building.w + padX;
  const minY = building.y + building.h - southBand;
  const maxY = building.y + building.h + 1.25;
  return worldX >= minX && worldX <= maxX && worldY >= minY && worldY <= maxY;
}

function isPlayerInStartingSafeZone(px, py) {
  return Math.hypot(px - STARTING_SAFE_ZONE.x, py - STARTING_SAFE_ZONE.y) <= STARTING_SAFE_ZONE.radius;
}

function playerAttackBlockedBySafeZone() {
  const self = state.players.get(state.selfId);
  if (!self) return true;
  const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
  return isPlayerInStartingSafeZone(px, py);
}

function syncSafeZoneIndicator(self) {
  if (!safeZoneIndicator || !abilityBar) return;
  if (!state.joined || !self || abilityBar.classList.contains("minimized")) {
    safeZoneIndicator.classList.add("hidden");
    safeZoneIndicator.classList.remove("safe-zone-tooltip-pinned");
    clearTimeout(safeZoneTooltipPinTimer);
    safeZoneTooltipPinTimer = null;
    return;
  }
  const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
  const show = Number.isFinite(px) && Number.isFinite(py) && isPlayerInStartingSafeZone(px, py);
  if (!show) {
    safeZoneIndicator.classList.remove("safe-zone-tooltip-pinned");
    clearTimeout(safeZoneTooltipPinTimer);
    safeZoneTooltipPinTimer = null;
  }
  safeZoneIndicator.classList.toggle("hidden", !show);
}

function closeBuyHousePanel() {
  state.buyHouseOffer = null;
  buyHousePanel?.classList.add("hidden");
}

function closeCompanionInvitePanel() {
  state.pendingCompanionInvite = null;
  companionOfferPanel?.classList.add("hidden");
}

function openCompanionInvitePanel(inv) {
  if (!companionOfferPanel || !inv || !state.joined) {
    return;
  }
  state.pendingCompanionInvite = inv;
  const roleLabel = inv.bondTag === "bf" ? "Boyfriend" : "Girlfriend";
  if (companionOfferTitle) {
    companionOfferTitle.textContent = `${inv.npcName} — ${roleLabel}`;
  }
  if (companionOfferLine) {
    companionOfferLine.textContent = inv.line || "…";
  }
  if (companionOfferCost) {
    companionOfferCost.innerHTML = `They ask for <strong>${Number(inv.price) || 0}g</strong> to settle in.`;
  }
  companionOfferPanel.classList.remove("hidden");
}

function renderBuyHousePanel() {
  if (!buyHousePanel || !state.buyHouseOffer || !buyHouseTitle || !buyHousePriceLine || !buyHouseGoldLine || !buyHouseConfirm) {
    return;
  }
  const offer = state.buyHouseOffer;
  const building = findBuildingLot(offer.buildingX, offer.buildingY);
  const self = state.players.get(state.selfId);
  const gold = Number.isFinite(self?.gold) ? self.gold : 0;
  const price = building ? getBuildingPriceClient(building) : 0;

  buyHouseTitle.textContent = building?.name ? `Buy ${building.name}` : "Buy property";
  buyHousePriceLine.innerHTML = `Price: <strong>${price}g</strong>`;
  buyHouseGoldLine.innerHTML = `Your gold: <strong>${gold}g</strong>`;

  const key = `${offer.buildingX},${offer.buildingY}`;
  const owned = state.buildingOwnership.has(key);
  const canBuy = Boolean(building && building.forSale && !owned && gold >= price && price > 0);
  buyHouseConfirm.disabled = !canBuy;
}

function openBuyHousePanel(building) {
  closeShop();
  state.activeWindow = null;
  equipmentPanel.classList.add("hidden");
  bagsPanel.classList.add("hidden");
  questPanel?.classList.add("hidden");
  traderPanel.classList.add("hidden");
  talentPanel.classList.add("hidden");
  equipmentButton.classList.remove("selected");
  bagsButton.classList.remove("selected");
  questsButton?.classList.remove("selected");
  state.traderNpcId = null;
  state.traderItems = [];
  clearMovementInput();

  state.buyHouseOffer = {
    buildingX: building.x,
    buildingY: building.y,
    name: building.name
  };
  buyHousePanel?.classList.remove("hidden");
  renderBuyHousePanel();
}

function tryOpenBuyHouseAtClick(worldX, worldY) {
  const self = state.players.get(state.selfId);
  if (!self) return false;
  const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
  for (const building of state.buildings.values()) {
    if (!building.forSale) continue;
    const key = `${building.x},${building.y}`;
    if (state.buildingOwnership.has(key)) continue;
    if (!worldPointHitsForSaleBuildingPick(building, worldX, worldY)) continue;
    if (!playerCanInteractBuyHouse(px, py, building)) continue;
    openBuyHousePanel(building);
    return true;
  }
  return false;
}

// E only offers a house when you are right at its door or sign: with the 8-tile click reach, a
// for-sale house next door took E away from the dart board, NPCs and other props around it.
const BUY_HOUSE_KEY_RADIUS = 2.5;

function tryOpenBuyHouseNearPlayer() {
  const self = state.players.get(state.selfId);
  if (!self) return false;
  // One home per adventurer: owners are never offered a second one.
  if (self.homeBuildingKey && state.buildingOwnership.has(self.homeBuildingKey)) return false;
  const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
  for (const building of state.buildings.values()) {
    if (!building.forSale) continue;
    const key = `${building.x},${building.y}`;
    if (state.buildingOwnership.has(key)) continue;
    const doorX = southDoorAnchorWorldClient(building);
    const nearDoor = Math.hypot(px - doorX, py - (building.y + building.h - 1)) <= BUY_HOUSE_KEY_RADIUS;
    const nearSign = Math.hypot(px - (building.x - 0.5), py - (building.y + building.h - 0.5)) <= BUY_HOUSE_KEY_RADIUS;
    if (!nearDoor && !nearSign) continue;
    openBuyHousePanel(building);
    return true;
  }
  return false;
}

function confirmBuyHouseFromPanel() {
  const offer = state.buyHouseOffer;
  if (!offer) return;
  const building = findBuildingLot(offer.buildingX, offer.buildingY);
  if (!building || !building.forSale) return;
  const key = `${building.x},${building.y}`;
  if (state.buildingOwnership.has(key)) return;
  send({ type: "buyBuilding", buildingX: building.x, buildingY: building.y });
}

function drawOwnerSignpost(building, sx, sy, w, h, ownerName) {
  const poleX = sx - TILE_SIZE * 0.55;
  const baseY = sy + h - TILE_SIZE * 0.35;
  const poleW = 7;
  const poleH = Math.min(62, Math.round(TILE_SIZE * 1.55));

  ctx.save();
  ctx.fillStyle = "#4a3424";
  ctx.fillRect(poleX - poleW / 2, baseY - poleH, poleW, poleH);
  ctx.strokeStyle = "#2c1e14";
  ctx.lineWidth = 1;
  ctx.strokeRect(poleX - poleW / 2, baseY - poleH, poleW, poleH);

  const boardW = Math.min(TILE_SIZE + 34, Math.round(w * 0.46 + TILE_SIZE));
  const boardH = 42;
  const boardX = poleX - boardW / 2;
  const boardY = baseY - poleH - boardH + 8;
  ctx.fillStyle = "#b8894a";
  ctx.fillRect(boardX, boardY, boardW, boardH);
  ctx.strokeStyle = "#3d2814";
  ctx.lineWidth = 2;
  ctx.strokeRect(boardX, boardY, boardW, boardH);

  ctx.font = "bold 9px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(0,0,0,0.78)";
  ctx.fillStyle = "#fff7dd";
  const ownerShort = String(ownerName || "").trim().slice(0, 18);
  const line1 = "The home of";
  const tcx = boardX + boardW / 2;
  ctx.strokeText(line1, tcx, boardY + 13);
  ctx.fillText(line1, tcx, boardY + 13);
  ctx.strokeText(ownerShort, tcx, boardY + 28);
  ctx.fillText(ownerShort, tcx, boardY + 28);
  ctx.restore();
}

function drawForSaleSignpost(building, sx, sy, w, h) {
  const poleX = sx - TILE_SIZE * 0.72;
  const baseY = sy + h - 6;
  const poleW = 7;
  const poleH = Math.min(54, Math.round(TILE_SIZE * 1.42));

  ctx.save();
  ctx.fillStyle = "#4a3424";
  ctx.fillRect(poleX - poleW / 2, baseY - poleH, poleW, poleH);
  ctx.strokeStyle = "#2c1e14";
  ctx.lineWidth = 1;
  ctx.strokeRect(poleX - poleW / 2, baseY - poleH, poleW, poleH);

  const boardW = TILE_SIZE + 16;
  const boardH = 28;
  const boardX = poleX - boardW / 2;
  const boardY = baseY - poleH - boardH + 10;
  ctx.fillStyle = "#c9a66a";
  ctx.fillRect(boardX, boardY, boardW, boardH);
  ctx.strokeStyle = "#3d2814";
  ctx.lineWidth = 2;
  ctx.strokeRect(boardX, boardY, boardW, boardH);

  ctx.fillStyle = "#5c4a38";
  ctx.fillRect(boardX + 5, boardY + 5, 3, 3);
  ctx.fillRect(boardX + boardW - 8, boardY + 5, 3, 3);

  ctx.font = "bold 9px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(0,0,0,0.78)";
  ctx.fillStyle = "#1e6b32";
  const tx = boardX + boardW / 2;
  const ty = boardY + boardH / 2;
  ctx.strokeText("FOR SALE", tx, ty);
  ctx.fillText("FOR SALE", tx, ty);
  ctx.restore();
}

function sendInteract(target = null) {
  if (!state.joined) {
    return;
  }
  send(target ? { type: "interact", ...target } : { type: "interact" });
}

function isSelfInsideShipInterior(player = state.players.get(state.selfId)) {
  if (!player) return false;
  if (selfIsInPilotSeat(player)) return false;
  if (player.ship?.boarded && player.ship?.deckMode) return true;
  if (typeof player.aboardShipId === "string" && player.aboardShipId) return true;
  return false;
}

function screenPointToWorld(cx, cy) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const zoom = getEffectiveWorldZoom();
  const dx = (cx - halfW) / (zoom || 1);
  const dy = (cy - halfH) / (zoom || 1);
  // Interior view counter-rotates the deck and crew so they read screen-static;
  // clicks on stations/fixtures therefore need to skip the camera rotation undo.
  if (isSelfInsideShipInterior()) {
    return {
      x: (state.camera.x + dx) / TILE_SIZE,
      y: (state.camera.y + dy) / TILE_SIZE
    };
  }
  const rotation = Number(state.camera.rotation) || 0;
  const cos = Math.cos(-rotation);
  const sin = Math.sin(-rotation);
  const worldDx = dx * cos - dy * sin;
  const worldDy = dx * sin + dy * cos;
  return {
    x: (state.camera.x + worldDx) / TILE_SIZE,
    y: (state.camera.y + worldDy) / TILE_SIZE
  };
}

function screenEventToWorld(event) {
  if (is3DActive() && globalThis.Render3D?.screenToWorld) {
    const world = Render3D.screenToWorld(event.clientX, event.clientY);
    if (world) return world;
  }
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const cx = (event.clientX - rect.left) * scaleX;
  const cy = (event.clientY - rect.top) * scaleY;
  return screenPointToWorld(cx, cy);
}

function getOwnedHouseHomeTreeWorldPos(building) {
  return { x: building.x + 1.5, y: building.y + 1.5 };
}

function getOwnedHouseChestWorldPos(building) {
  const w = Math.max(1, building.w | 0);
  return { x: building.x + w - 2 + 0.5, y: building.y + 1.5 };
}

/** Companion stand / lie anchors (tile centres, matches server residential layout). */
function residentialPhantomCompanionAnchors(building) {
  const bw = Math.max(1, building.w | 0);
  const bh = Math.max(1, building.h | 0);
  return {
    bed: { wx: building.x + 1.5, wy: building.y + (bh - 2) + 0.48 },
    dine: {
      wx: building.x + (bw - 2) + 0.5,
      wy: building.y + (bh - 2) + 0.48,
      facing: -Math.PI / 2,
      restingBench: true
    },
    flirtStand: {
      wx: building.x + Math.min(bw - 3.2, bw * 0.48),
      wy: building.y + Math.min(bh - 3.5, bh * 0.55)
    }
  };
}

function clampWorldToBuildingInterior(wx, wy, building, pad = 1.42) {
  return {
    x: Math.min(building.x + building.w - pad, Math.max(building.x + pad, wx)),
    y: Math.min(building.y + building.h - pad, Math.max(building.y + pad, wy))
  };
}

function hashHomeCompanionPhrase(npcId, homeKey) {
  let h = 2166136261 >>> 0;
  const s = `${npcId}:${homeKey}:flirt`;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  const lines = Object.freeze([
    "You smell like firewood and stubborn ideas.",
    "Missed your boots clomping.",
    "...Stay a minute?",
    "I saved the kettle for you.",
    "Talk while I thaw my hands on you?"
  ]);
  return lines[h % lines.length];
}

/**
 * Idle loop while you are viewing your homestead cutaway:
 * rest in bed · snack at table · flirt near hearth.
 */
function homeCompanionAmbientMode(npcId, homeKey) {
  let h = 0;
  const s = `${npcId}:${homeKey}:phase`;
  for (let i = 0; i < s.length; i += 1) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) >>> 0;
  }
  const periodSec = 30;
  const t = Math.floor(performance.now() / 1000) + ((h >>> 7) % 13);
  const u = ((t % periodSec) + periodSec) % periodSec;
  if (u < 11) return "bed";
  if (u < 20) return "eat";
  return "flirt";
}

/**
 * World-space pose for the homestead phantom partner (must match draw).
 * @returns {{ wx: number, wy: number, facing: number, poseExtras: Record<string, unknown>, mode: string, hc: object } | null}
 */
function resolveHouseCompanionPhantomLayout(self, building) {
  if (!self?.houseCompanion || building?.isPub) {
    return null;
  }
  if (!self.homeBuildingKey || `${building.x},${building.y}` !== self.homeBuildingKey) {
    return null;
  }
  const typ = building.type || "house";
  if (!(typ === "house" || typ === "big_house")) {
    return null;
  }
  const hc = self.houseCompanion;
  const npcId = typeof hc.npcId === "string" ? hc.npcId : "companion";
  let mode = homeCompanionAmbientMode(npcId, self.homeBuildingKey);
  // The Ollama agent controller can pin a pose for a while ("I'm baking!",
  // a nap, a dance...) — it wins over the ambient cycle until it expires.
  let aiPose = null;
  if (hc.aiPose && typeof hc.aiPose === "object" && Number(hc.aiPose.until) > Date.now()) {
    aiPose = hc.aiPose;
    const kind = String(aiPose.kind || "chat");
    if (kind === "nap") mode = "bed";
    else if (kind === "cook" || kind === "read" || kind === "gift") mode = "eat";
    else mode = "flirt";
  }
  if ((state.morningAfterCompanionBedUntil || 0) > performance.now()) {
    mode = "bed";
  }
  const anchors = residentialPhantomCompanionAnchors(building);

  let wx;
  let wy;
  let facing = Math.PI / 2;
  /** @type {Record<string, unknown>} */
  let poseExtras = {};

  if (mode === "bed") {
    wx = anchors.bed.wx;
    wy = anchors.bed.wy;
    poseExtras = { lyingBed: true };
    if (aiPose?.line) poseExtras.ambientLine = String(aiPose.line);
  } else if (mode === "eat") {
    wx = anchors.dine.wx;
    wy = anchors.dine.wy;
    facing = anchors.dine.facing;
    poseExtras = { restingBench: true };
    if (aiPose?.line) poseExtras.ambientLine = String(aiPose.line);
  } else {
    const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
    const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
    const hx = anchors.flirtStand.wx;
    const hy = anchors.flirtStand.wy;
    const ang = Math.atan2(py - hy, px - hx);
    const pull = Math.min(2.05, Math.hypot(px - hx, py - hy) * 0.32 + 0.92);
    const rawX = px - Math.cos(ang) * pull;
    const rawY = py - Math.sin(ang) * pull;
    const cl = clampWorldToBuildingInterior(rawX, rawY, building);
    wx = cl.x;
    wy = cl.y;
    facing = Math.atan2(py - wy, px - wx);
    poseExtras = {
      ambientLine: aiPose?.line ? String(aiPose.line) : hashHomeCompanionPhrase(npcId, self.homeBuildingKey),
      companionReachOut: !aiPose || aiPose.kind === "chat" || aiPose.kind === "gift"
    };
  }

  return { wx, wy, facing, poseExtras, mode, hc };
}

/** Floor line at bottom of tile cell (wx,wy) for interior props */
function interiorFloorAnchorFromWorld(wx, wy, halfW, halfH) {
  const ix = Math.floor(wx);
  const iy = Math.floor(wy);
  const tileTopX = ix * TILE_SIZE - state.camera.x + halfW;
  const tileTopY = iy * TILE_SIZE - state.camera.y + halfH;
  return {
    cx: tileTopX + TILE_SIZE / 2,
    groundY: tileTopY + TILE_SIZE - 6
  };
}

/** Player standing inside a purchasable plot (forSale) — used to hide clutter. */
function getPlayerStandingBuyableHouseInterior() {
  const self = state.players.get(state.selfId);
  if (!self) {
    return null;
  }
  for (const b of state.buildings.values()) {
    if (!b.forSale) {
      continue;
    }
    if (
      self.x > b.x + 0.55 &&
      self.x < b.x + b.w - 0.55 &&
      self.y > b.y + 0.55 &&
      self.y < b.y + b.h - 0.55
    ) {
      return b;
    }
  }
  return null;
}

function worldPointInsideBuildingInterior(wx, wy, b, inset = 0.35) {
  return (
    wx >= b.x + inset &&
    wx <= b.x + b.w - inset &&
    wy >= b.y + inset &&
    wy <= b.y + b.h - inset
  );
}

function findBuildingByKey(key) {
  for (const b of state.buildings.values()) {
    if (`${b.x},${b.y}` === key) {
      return b;
    }
  }
  return null;
}

function stationObjectInteractionAnchor(obj) {
  return {
    x: Number(obj?.x),
    y: Number(obj?.y)
  };
}

function stationShopDoorOpenings(obj) {
  const doors = Array.isArray(obj?.entrances) ? obj.entrances : [];
  if (doors.length) {
    return doors;
  }
  if (obj?.facing === "east") return [{ side: "east", width: 2 }];
  if (obj?.facing === "west") return [{ side: "west", width: 2 }];
  return [{ side: "bottom", width: 2 }];
}

function stationShopDoorAnchors(obj) {
  const fw = Math.max(1, Math.floor(Number(obj?.w) || 1));
  const fh = Math.max(1, Math.floor(Number(obj?.h) || 1));
  const minX = Number(obj.x) - Math.floor(fw / 2);
  const minY = Number(obj.y) - Math.floor(fh / 2);
  const anchors = [];
  for (const door of stationShopDoorOpenings(obj)) {
    const side = String(door?.side || "bottom");
    const width = Math.max(1, Math.min(4, Math.floor(Number(door?.width) || 2)));
    const axisSize = side === "east" || side === "west" ? fh : fw;
    const center = Math.floor(axisSize / 2) + Math.floor(Number(door?.offset) || 0);
    const start = Math.max(0, Math.min(axisSize - width, Math.round(center - (width - 1) / 2)));
    if (side === "east") anchors.push({ side, x: minX + fw, y: minY + start + width / 2, start, width });
    if (side === "west") anchors.push({ side, x: minX, y: minY + start + width / 2, start, width });
    if (side === "bottom" || side === "south") anchors.push({ side: "bottom", x: minX + start + width / 2, y: minY + fh, start, width });
  }
  return anchors;
}

function getStationShopDoorOpenFactor(obj) {
  const self = state.players.get(state.selfId);
  if (!self) return 0;
  const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
  let best = 0;
  for (const door of stationShopDoorAnchors(obj)) {
    const d = Math.hypot(px - door.x, py - door.y);
    const far = 4.0;
    const near = 1.05;
    if (d >= far) continue;
    const u = d <= near ? 1 : (far - d) / (far - near);
    best = Math.max(best, u * u * (3 - 2 * u));
  }
  return best;
}

function refreshWorldHoverTooltip(event) {
  state.hoverTooltipText = "";
  state.hoverTooltipSmall = false;
  state.hoverTooltipX = event.offsetX;
  state.hoverTooltipY = event.offsetY;
  if (!state.joined || state.menuOpen || event.target !== canvas) {
    return;
  }

  const world = screenEventToWorld(event);
  const self = state.players.get(state.selfId);
  if (isShipNavWorld()) {
    const pilotSeatView = selfIsInPilotSeat(self);
    if (!pilotSeatView) {
      const crewHover = findShipCrewAt(world.x, world.y);
      if (crewHover) {
        state.hoverTooltipText = `${crewHover.crew.name || "Crew"} - assign post`;
        state.hoverTooltipSmall = true;
        const pt = worldToScreenPoint(crewHover.x, crewHover.y);
        state.hoverTooltipX = pt.x;
        state.hoverTooltipY = pt.y;
        return;
      }
      const shipDeckHit = findShipDeckInteractionAt(world.x, world.y);
      if (shipDeckHit?.label) {
        state.hoverTooltipText = shipDeckHit.label;
        state.hoverTooltipSmall = true;
        const pt = worldToScreenPoint(shipDeckHit.x, shipDeckHit.y);
        state.hoverTooltipX = pt.x;
        state.hoverTooltipY = pt.y;
        return;
      }
    }
    let bestStationObject = null;
    let bestStationDist = Infinity;
    for (const obj of state.spaceObjects.values()) {
      if (!obj || !isSciFiHoverLabelObject(obj)) {
        continue;
      }
      const { x: ax, y: ay } = stationObjectInteractionAnchor(obj);
      if (!Number.isFinite(ax) || !Number.isFinite(ay)) {
        continue;
      }
      const reach = stationObjectHoverReach(obj);
      const dist = Math.hypot(world.x - ax, world.y - ay);
      if (dist <= reach && dist < bestStationDist) {
        bestStationDist = dist;
        bestStationObject = obj;
      }
    }
    if (bestStationObject) {
      state.hoverTooltipText = sciFiHoverLabel(bestStationObject);
      state.hoverTooltipSmall = true;
      return;
    }
  }
  for (const f of state.roadsides.values()) {
    const rfW = Math.max(1, Math.floor(Number(f.footprintW) || 1));
    const rfH = Math.max(1, Math.floor(Number(f.footprintH) || 1));
    const ax = f.x + rfW / 2;
    const ay = f.y + rfH / 2 + (f.kind === "market_stand" ? 0.1 : 0.55);
    const reach = f.kind === "market_stand" ? 1.45 : f.kind === "fountain" ? 2.35 : 1.12;
    if (Math.hypot(world.x - ax, world.y - ay) <= reach) {
      state.hoverTooltipText =
        f.kind === "bench"
          ? "Bench — interact to sit"
          : f.kind === "market_stand"
            ? f.shopType === "fletcher"
              ? "Fletcher's Store"
              : "Market stand"
            : f.kind === "small_tree"
              ? "Small tree"
              : f.kind === "fountain"
                ? "Fountain — interact"
                : f.kind === "lantern"
                  ? "Street lantern"
                  : f.kind === "flower_bed"
                    ? "Flower bed"
                    : f.kind === "hedge"
                      ? "Hedge"
                      : f.kind === "planter"
                        ? "Planter"
                        : f.kind === "well"
                          ? "Town well"
                          : f.kind === "barrel"
                            ? "Barrel"
                : f.kind.includes("chair")
                  ? "Outdoor chair"
                  : f.kind.includes("pub")
                    ? "Pub seating"
                    : "Roadside table";
      state.hoverTooltipSmall = true;
      return;
    }
  }

  if (globalThis.BalathorMinigames && BalathorMinigames.refreshTooltip(world)) {
    return;
  }

  let bestNpc = null;
  let bestNpcDist = NPC_CTX_HIT_RADIUS;
  for (const npc of state.npcs.values()) {
    if (
      !npc.isTownArcher &&
      !npc.isGateKeeper &&
      !npc.isFletcher &&
      !npc.isFletcherWorker &&
      !npc.isArrowCourier &&
      !npc.isTrader &&
      !npc.questGiver &&
      !npc.wandersToPlayer &&
      !npc.wandersToFlirt &&
      !npc.bondTag
    ) {
      continue;
    }
    const nx = Number.isFinite(npc.renderX) ? npc.renderX : npc.x;
    const ny = Number.isFinite(npc.renderY) ? npc.renderY : npc.y;
    if (Math.hypot(nx - world.x, ny - world.y) > bestNpcDist) {
      continue;
    }
    const sx = Number.isFinite(self?.renderX) ? self.renderX : self?.x;
    const sy = Number.isFinite(self?.renderY) ? self.renderY : self?.y;
    if (Number.isFinite(sx) && Number.isFinite(sy) && Math.hypot(nx - sx, ny - sy) > NPC_CTX_PLAYER_RADIUS + 1) {
      continue;
    }
    bestNpc = npc;
    bestNpcDist = Math.hypot(nx - world.x, ny - world.y);
  }
  if (bestNpc) {
    state.hoverTooltipText = npcWorldStatusLabel(bestNpc);
    state.hoverTooltipSmall = true;
    return;
  }

  if (!self?.homeBuildingKey) {
    return;
  }
  const building = findBuildingByKey(self.homeBuildingKey);
  if (!building) {
    return;
  }
  const pb = getPlayerBuilding();
  if (!pb || pb.x !== building.x || pb.y !== building.y) {
    return;
  }

  const tp = getOwnedHouseHomeTreeWorldPos(building);
  if (Math.hypot(world.x - tp.x, world.y - tp.y) <= INTERIOR_HOME_TREE_HIT_RADIUS_TILES) {
    state.hoverTooltipText = "Teleport to home tree";
    state.hoverTooltipSmall = true;
    return;
  }

  const cp = getOwnedHouseChestWorldPos(building);
  if (Math.hypot(world.x - cp.x, world.y - cp.y) <= INTERIOR_HOUSE_CHEST_TOOLTIP_RADIUS_TILES) {
    state.hoverTooltipText = "House chest";
    state.hoverTooltipSmall = false;
  }
}

function isSciFiHoverLabelObject(obj) {
  return Boolean(obj && [
    "ship-port",
    "ship-console",
    "ship-shop",
    "sci-shop",
    "sci-shop-terminal",
    "station-kiosk",
    "station-plaza",
    "station-core",
    "command",
    "station-module",
    "defense-turret",
    "orbital-cannon"
  ].includes(obj.kind));
}

function stationObjectHoverReach(obj) {
  if (!obj) return 1.4;
  if (obj.kind === "ship-console" || obj.kind === "sci-shop-terminal") return 1.6;
  if (obj.kind === "station-plaza") return 5.8;
  if (obj.kind === "station-core") return 4.2;
  if (obj.kind === "defense-turret" || obj.kind === "orbital-cannon") return 2.1;
  const w = Math.max(1, Number(obj.w) || 1);
  const h = Math.max(1, Number(obj.h) || 1);
  return Math.max(1.9, Math.min(6, Math.max(w, h) * 0.38));
}

function sciFiHoverLabel(obj) {
  if (!obj) return "";
  if (obj.kind === "ship-console") return isNauticalWorld() ? "Harbour terminal - summon or board" : "Ship terminal - summon or board";
  if (obj.kind === "ship-shop") return `${obj.shopName || obj.name || "Chandlery"} - buy sailing ships`;
  if (obj.kind === "station-plaza") return "Zero-G Concourse - drift keeps your last direction";
  if (obj.kind === "station-core") return "Prismatic Reactor - station power core";
  if (obj.kind === "command") return `${obj.name || "Command Deck"} - station operations`;
  if (obj.kind === "station-module") return `${obj.name || "Station module"} - station facility`;
  if (obj.kind === "defense-turret") return `${obj.name || "Defense Turret"} - automated pirate defense`;
  if (obj.kind === "orbital-cannon") return `${obj.name || "Orbital Cannon"} - heavy station defense`;
  const labels = {
    ship: "Shipyard kiosk",
    arms: "Armory kiosk",
    stims: "Medical kiosk",
    parts: "Parts kiosk",
    trade: "Bazaar kiosk",
    pub: "Lounge kiosk"
  };
  if (obj.kind === "station-kiosk") return `${labels[obj.shopType] || obj.name || "Station kiosk"} - open`;
  if (obj.kind === "sci-shop" || obj.kind === "sci-shop-terminal") {
    const terminal = obj.kind === "sci-shop-terminal" ? "terminal" : "shop";
    return `${labels[obj.shopType] || obj.shopName || obj.name || "Station shop"} ${terminal} - open`;
  }
  return obj.name || "Station object";
}

function tryClickHouseHomeTree(wx, wy) {
  const self = state.players.get(state.selfId);
  if (!self?.homeBuildingKey) {
    return false;
  }
  const building = findBuildingByKey(self.homeBuildingKey);
  if (!building) {
    return false;
  }
  const tp = getOwnedHouseHomeTreeWorldPos(building);
  if (Math.hypot(wx - tp.x, wy - tp.y) > INTERIOR_HOME_TREE_CLICK_RADIUS_TILES) {
    return false;
  }
  const pb = getPlayerBuilding();
  if (!pb || pb.x !== building.x || pb.y !== building.y) {
    return false;
  }
  send({ type: "houseHomeTree", x: wx, y: wy });
  return true;
}

function tryClickHouseChest(wx, wy) {
  const self = state.players.get(state.selfId);
  if (!self?.homeBuildingKey) {
    return false;
  }
  const building = findBuildingByKey(self.homeBuildingKey);
  if (!building) {
    return false;
  }
  const cp = getOwnedHouseChestWorldPos(building);
  if (Math.hypot(wx - cp.x, wy - cp.y) > INTERIOR_HOUSE_CHEST_CLICK_RADIUS_TILES) {
    return false;
  }
  const pb = getPlayerBuilding();
  if (!pb || pb.x !== building.x || pb.y !== building.y) {
    return false;
  }
  send({ type: "houseChestAction", action: "open" });
  return true;
}

function tryInteractClickedFixture(event) {
  const world = screenEventToWorld(event);
  const tileX = Math.floor(world.x);
  const tileY = Math.floor(world.y);
  const tile = getTile(tileX, tileY);
  if (tile !== TILE.SHELF && tile !== TILE.TABLE) {
    return false;
  }

  const self = state.players.get(state.selfId);
  if (self && Math.hypot(tileX + 0.5 - self.x, tileY + 0.5 - self.y) > 2.6) {
    return false;
  }

  sendInteract({ x: tileX + 0.5, y: tileY + 0.5 });
  return true;
}

/** Prefer sitting when the pointer clearly hits an upright roadside bench */
function tryFountainClickInteract(event) {
  const world = screenEventToWorld(event);
  const self = state.players.get(state.selfId);
  if (!self) return false;

  for (const f of state.roadsides.values()) {
    if (f.kind !== "fountain") continue;
    const rfW = Math.max(1, Math.floor(Number(f.footprintW) || 1));
    const rfH = Math.max(1, Math.floor(Number(f.footprintH) || 1));
    const ax = f.x + rfW / 2;
    const ay = f.y + rfH / 2;
    if (Math.hypot(world.x - ax, world.y - ay) > 2.35) continue;
    if (Math.hypot(self.x - ax, self.y - ay) > 4.5) continue;
    sendInteract({ x: ax, y: ay });
    return true;
  }
  return false;
}

function tryRoadsideBenchClickInteract(event) {
  const world = screenEventToWorld(event);
  const self = state.players.get(state.selfId);
  if (!self) return false;

  let bestD = Infinity;
  let bx = NaN;
  let by = NaN;
  for (const f of state.roadsides.values()) {
    if (f.kind !== "bench") continue;
    const rfW = Math.max(1, Math.floor(Number(f.footprintW) || 1));
    const rfH = Math.max(1, Math.floor(Number(f.footprintH) || 1));
    const ax = f.x + rfW / 2;
    const ay = f.y + rfH / 2 + 0.52;
    const d = Math.hypot(world.x - ax, world.y - ay);
    if (d <= 1.18 && d < bestD) {
      bestD = d;
      bx = ax;
      by = ay;
    }
  }
  if (!Number.isFinite(bx)) {
    return false;
  }

  /** Match server `resolveInteractRoadside`: player must be near the bench anchor (not click→player — a far click on the seat still sits you in one try). */
  if (Math.hypot(self.x - bx, self.y - by) > 5.85) {
    return false;
  }

  sendInteract({ x: bx, y: by });
  return true;
}

function tryDockPortClickInteract(event) {
  if (!isShipNavWorld()) {
    return false;
  }
  const world = screenEventToWorld(event);
  const self = state.players.get(state.selfId);
  if (!self) {
    return false;
  }

  let best = null;
  let bestDist = Infinity;
  for (const obj of state.spaceObjects.values()) {
    if (!obj || (obj.kind !== "ship-console" && obj.kind !== "ship-shop" && obj.kind !== "sci-shop" && obj.kind !== "sci-shop-terminal" && obj.kind !== "station-kiosk")) {
      continue;
    }
    const { x: ax, y: ay } = stationObjectInteractionAnchor(obj);
    if (!Number.isFinite(ax) || !Number.isFinite(ay)) {
      continue;
    }
    const clickReach = obj.kind === "ship-console" || obj.kind === "sci-shop-terminal" ? 1.55 : 1.9;
    const d = Math.hypot(world.x - ax, world.y - ay);
    if (d <= clickReach && d < bestDist) {
      bestDist = d;
      best = { x: ax, y: ay };
    }
  }
  if (!best) {
    return false;
  }

  if (Math.hypot(self.x - best.x, self.y - best.y) > 6.25) {
    return false;
  }

  sendInteract({ x: best.x, y: best.y });
  return true;
}

function tryShipDeckClickInteract(event) {
  // While seated at a station, clicks should not trigger deck interactions.
  // Standing up is done with the interact key; firing is keyboard/station control only.
  const selfSeated = state.players.get(state.selfId);
  if (selfSeated?.ship?.boarded && selfSeated.ship.stationRole) {
    return false;
  }
  const world = screenEventToWorld(event);
  const crewHit = findShipCrewAt(world.x, world.y);
  if (crewHit) {
    event.stopPropagation();
    showShipCrewMenu(crewHit.ship, crewHit.crew);
    return true;
  }
  const hit = findShipDeckInteractionAt(world.x, world.y);
  if (!hit) {
    return false;
  }
  sendInteract({ x: hit.x, y: hit.y });
  return true;
}

function tryPickupClickedGroundItem(event) {
  const clicked = findClickedGroundItem(event);
  if (!clicked) {
    return false;
  }
  send({ type: "pickupGroundItem", groundItemId: clicked.id });
  return true;
}

function findClickedGroundItem(event) {
  const rect = canvas.getBoundingClientRect();
  const screenX = event.clientX - rect.left;
  const screenY = event.clientY - rect.top;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const self = state.players.get(state.selfId);

  let closest = null;
  let closestDistance = Infinity;
  for (const ground of state.groundItems) {
    if (self && Math.hypot(ground.x - self.x, ground.y - self.y) > 2.25) {
      continue;
    }
    const sx = ground.x * TILE_SIZE - state.camera.x + halfW;
    const sy = ground.y * TILE_SIZE - state.camera.y + halfH;
    const dist = Math.hypot(screenX - sx, screenY - sy);
    if (dist <= 18 && dist < closestDistance) {
      closest = ground;
      closestDistance = dist;
    }
  }
  return closest;
}

function findClickedWorldChest(event) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const screenX = (event.clientX - rect.left) * scaleX;
  const screenY = (event.clientY - rect.top) * scaleY;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const self = state.players.get(state.selfId);
  if (!state.joined || !self) {
    return null;
  }

  const buyInterior = getPlayerStandingBuyableHouseInterior();
  let closest = null;
  let closestDistance = Infinity;

  for (const chest of state.chests) {
    if (chest.opened) {
      continue;
    }
    if (buyInterior && worldPointInsideBuildingInterior(chest.x, chest.y, buyInterior)) {
      continue;
    }
    if (Math.hypot(chest.x - self.x, chest.y - self.y) > WORLD_CHEST_LOOT_RADIUS_TILES) {
      continue;
    }
    const sx = chest.x * TILE_SIZE - state.camera.x + halfW;
    const sy = chest.y * TILE_SIZE - state.camera.y + halfH;
    const dist = Math.hypot(screenX - sx, screenY - sy);
    if (dist <= 26 && dist < closestDistance) {
      closest = chest;
      closestDistance = dist;
    }
  }
  return closest;
}

function tryLootClickedWorldChest(event) {
  const clicked = findClickedWorldChest(event);
  if (!clicked) {
    return false;
  }
  send({ type: "lootChest", chestId: clicked.id });
  return true;
}

function wireMobileControls() {
  const jctx = joystickCanvas?.getContext("2d");
  if (!joystickCanvas || !jctx) return;

  const touch = globalThis.BalathorMobileTouch;
  const JOYSTICK_RADIUS = 56;
  const KNOB_RADIUS = 22;
  const MAX_DIST = JOYSTICK_RADIUS - KNOB_RADIUS;
  const DEAD_ZONE = 0.15;
  const CENTER = 70;
  let knobX = 0;
  let knobY = 0;
  let activePointerId = null;
  let activeTouchIdentifier = null;
  let activeInputMode = null;

  function drawJoystick() {
    jctx.clearRect(0, 0, 140, 140);
    jctx.beginPath();
    jctx.arc(CENTER, CENTER, JOYSTICK_RADIUS, 0, Math.PI * 2);
    jctx.fillStyle = "rgba(24, 30, 43, 0.55)";
    jctx.fill();
    jctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    jctx.lineWidth = 2;
    jctx.stroke();
    jctx.beginPath();
    jctx.arc(CENTER + knobX, CENTER + knobY, KNOB_RADIUS, 0, Math.PI * 2);
    jctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    jctx.fill();
    jctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
    jctx.stroke();
  }

  function applyJoystickPoint(clientX, clientY) {
    const rect = joystickCanvas.getBoundingClientRect();
    const px = (clientX - rect.left) * (joystickCanvas.width / rect.width) - CENTER;
    const py = (clientY - rect.top) * (joystickCanvas.height / rect.height) - CENTER;
    const clamped = touch?.clampKnobOffset(px, py, MAX_DIST) ?? { knobX: px, knobY: py };
    knobX = clamped.knobX;
    knobY = clamped.knobY;
    const dirs = touch?.joystickDirectionsFromKnob(knobX, knobY, MAX_DIST, DEAD_ZONE) ?? {
      left: knobX / MAX_DIST < -DEAD_ZONE,
      right: knobX / MAX_DIST > DEAD_ZONE,
      up: knobY / MAX_DIST < -DEAD_ZONE,
      down: knobY / MAX_DIST > DEAD_ZONE
    };
    if (dirs.left || dirs.right || dirs.up || dirs.down) cancelBenchSitClient();
    if (is3DActive()) {
      // In 3D the joystick is camera-relative like WASD. Writing state.input directly did nothing:
      // every 3D frame rebuilds the input from move3D and sent a stop straight away.
      state.move3D.up = Boolean(dirs.up);
      state.move3D.down = Boolean(dirs.down);
      state.move3D.left = Boolean(dirs.left);
      state.move3D.right = Boolean(dirs.right);
      // Analog: push the knob a little and you walk exactly that way.
      const active = dirs.up || dirs.down || dirs.left || dirs.right;
      state.move3D.axisF = active ? -knobY / MAX_DIST : null;
      state.move3D.axisS = active ? knobX / MAX_DIST : null;
      update3DMovement();
      drawJoystick();
      return;
    }
    Object.assign(state.input, dirs);
    sendInput();
    drawJoystick();
  }

  function resetJoystick() {
    knobX = 0;
    knobY = 0;
    activePointerId = null;
    activeTouchIdentifier = null;
    activeInputMode = null;
    clearMovementInput();
    drawJoystick();
  }

  joystickCanvas.addEventListener("pointerdown", (event) => {
    if (!state.joined || state.menuOpen) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    activeInputMode = "pointer";
    activePointerId = event.pointerId;
    applyJoystickPoint(event.clientX, event.clientY);
  }, { passive: false });

  window.addEventListener("pointermove", (event) => {
    if (activeInputMode !== "pointer" || activePointerId !== event.pointerId) return;
    event.preventDefault();
    applyJoystickPoint(event.clientX, event.clientY);
  }, { passive: false });

  window.addEventListener("pointerup", (event) => {
    if (activeInputMode !== "pointer" || activePointerId !== event.pointerId) return;
    event.preventDefault();
    resetJoystick();
  }, { passive: false });
  window.addEventListener("pointercancel", (event) => {
    if (activeInputMode === "pointer" && activePointerId === event.pointerId) resetJoystick();
  }, { passive: false });

  joystickCanvas.addEventListener("touchstart", (event) => {
    if (!state.joined || state.menuOpen || activeInputMode) return;
    const firstTouch = event.changedTouches[0];
    if (!firstTouch) return;
    event.preventDefault();
    activeInputMode = "touch";
    activeTouchIdentifier = firstTouch.identifier;
    applyJoystickPoint(firstTouch.clientX, firstTouch.clientY);
  }, { passive: false });

  window.addEventListener("touchmove", (event) => {
    if (activeInputMode !== "touch") return;
    const activeTouch = touch?.touchWithIdentifier(event.touches, activeTouchIdentifier);
    if (!activeTouch) return;
    event.preventDefault();
    applyJoystickPoint(activeTouch.clientX, activeTouch.clientY);
  }, { passive: false });

  window.addEventListener("touchend", (event) => {
    if (activeInputMode !== "touch") return;
    if (!touch?.touchWithIdentifier(event.changedTouches, activeTouchIdentifier)) return;
    event.preventDefault();
    resetJoystick();
  }, { passive: false });
  window.addEventListener("touchcancel", () => {
    if (activeInputMode === "touch") resetJoystick();
  }, { passive: false });

  drawJoystick();
  globalThis.__balathorRedrawJoystick = drawJoystick;
}

function send(message) {
  if (!state.socket || state.socket.readyState !== WebSocket.OPEN) {
    return;
  }
  state.socket.send(JSON.stringify(message));
}

function normalizeServerUrl(value) {
  let raw = String(value || "").trim();
  if (!raw) {
    throw new Error("missing server URL");
  }

  if (!/^wss?:\/\//i.test(raw)) {
    const lower = raw.toLowerCase();
    const local = lower.startsWith("localhost") || lower.startsWith("127.") || lower.startsWith("[::1]");
    raw = `${local ? "ws" : "wss"}://${raw}`;
  }

  const url = new URL(raw);
  if (url.protocol !== "ws:" && url.protocol !== "wss:") {
    throw new Error("unsupported server URL");
  }

  if (url.pathname === "/" || url.pathname === "") {
    url.pathname = "/ws";
  }

  return url.toString();
}

function formatServerDisplay(url) {
  if (!url) {
    return "—";
  }
  try {
    const withProto = /^wss?:/i.test(url) ? url : `ws://${url}`;
    const httpish = withProto.replace(/^ws/i, "http");
    const u = new URL(httpish);
    const host = u.hostname + (u.port ? `:${u.port}` : "");
    return host || url;
  } catch {
    return url;
  }
}

function applyWorldTime(worldTime) {
  if (!worldTime || typeof worldTime !== "object") {
    return;
  }
  const hour = Number(worldTime.hour);
  if (!Number.isFinite(hour)) {
    return;
  }
  const phase = typeof worldTime.phase === "string" ? worldTime.phase : phaseForWorldHour(hour);
  state.worldTime = {
    hour: ((hour % 24) + 24) % 24,
    phase
  };
}

function phaseForWorldHour(hour) {
  const h = ((hour % 24) + 24) % 24;
  if (h < 6 || h >= 22) return "night";
  if (h < 8) return "dawn";
  if (h >= 18) return "dusk";
  return "day";
}

function formatWorldClock(hour) {
  const h = ((hour % 24) + 24) % 24;
  const wholeHour = Math.floor(h);
  const minutes = Math.floor((h - wholeHour) * 60);
  return `${String(wholeHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function worldTimeLabel(phase) {
  if (phase === "night") return "Night";
  if (phase === "dawn") return "Dawn";
  if (phase === "dusk") return "Dusk";
  return "Day";
}

function syncMenuWorldTime() {
  if (!menuTime || !menuTimeLabel || !menuTimeClock) {
    return;
  }
  const hour = Number(state.worldTime?.hour);
  const h = Number.isFinite(hour) ? ((hour % 24) + 24) % 24 : 8;
  const phase = state.worldTime?.phase || phaseForWorldHour(h);
  const dayProgress = Math.max(0, Math.min(1, (h - 6) / 16));
  const nightProgress = h >= 22 ? (h - 22) / 8 : (h + 2) / 8;
  menuTime.style.setProperty("--sun-x", `${Math.max(0, Math.min(1, dayProgress)) * 100}%`);
  menuTime.style.setProperty("--moon-x", `${Math.max(0, Math.min(1, nightProgress)) * 100}%`);
  menuTime.dataset.phase = phase;
  menuTimeLabel.textContent = worldTimeLabel(phase);
  menuTimeClock.textContent = formatWorldClock(h);
}

function canSelfEditWorldTime() {
  const self = state.players.get(state.selfId);
  return Boolean(self?.isMod && self.name === "ed");
}

function syncModTimeControls() {
  if (!modTimeControls) {
    return;
  }
  const enabled = canSelfEditWorldTime();
  modTimeControls.classList.toggle("hidden", !enabled);
  if (!enabled || !modTimeHourInput || document.activeElement === modTimeHourInput) {
    return;
  }
  const hour = Number(state.worldTime?.hour);
  const value = Number.isFinite(hour) ? ((hour % 24) + 24) % 24 : 8;
  modTimeHourInput.value = String(Math.round(value * 4) / 4);
}

function setWorldTimeFromMenu(hour) {
  if (!canSelfEditWorldTime()) {
    return;
  }
  const value = Number(hour);
  if (!Number.isFinite(value)) {
    return;
  }
  send({ type: "modSetWorldTime", hour: value });
}

function syncMenuSessionInfo() {
  if (!state.joined) {
    return;
  }
  menuServerLabel.textContent = formatServerDisplay(state.activeServerUrl);
  menuPopulation.textContent = `${state.population} online`;
  const self = state.players.get(state.selfId);
  menuPosition.textContent = self ? `${Math.round(self.renderX)}, ${Math.round(self.renderY)}` : "—";
  syncMenuWorldTime();
  syncModTimeControls();
}

function resetToConnection(message, opts = {}) {
  state.connected = false;
  state.joined = false;
  state.selfId = null;
  state.authenticated = false;
  state.socket = null;
  clearWorldState();
  state.menuOpen = false;
  menu.classList.add("hidden");
  menu.setAttribute("aria-hidden", "true");
  clearMovementInput();
  playButton.disabled = false;
  setStatus(message);
  bootPanel.classList.remove("hidden");
  reconnectButton?.classList.toggle("hidden", !opts.reconnectOnly);
  accountForm.classList.toggle("hidden", Boolean(opts.reconnectOnly));
  modTimeControls?.classList.add("hidden");
  form.classList.add("hidden");
  progression.classList.add("hidden");
  equipmentPanel.classList.add("hidden");
  bagsPanel.classList.add("hidden");
  traderPanel.classList.add("hidden");
  abilityBar.classList.add("hidden");
  chat.classList.add("hidden");
  syncMobileControlsVisibility();
  safeZoneIndicator?.classList.add("hidden");
  safeZoneIndicator?.classList.remove("safe-zone-tooltip-pinned");
  clearTimeout(safeZoneTooltipPinTimer);
  safeZoneTooltipPinTimer = null;
  homeTeleportSlotEl?.classList.add("hidden");
  setChatMinimized(false);
  setProgressionMinimized(false);
  setActiveGameWindow(null);
  loginButton.disabled = false;
  createAccountButton.disabled = false;
  chatMessages.replaceChildren();
  state.debugRttMs = null;
  state.debugServerSimHz = null;
  state.debugServerTick = null;
}

function logout() {
  clearSavedCreds();
  clearTimeout(state._reconnectTimer);
  state._manualReconnectRequired = false;
  reconnectButton?.classList.add("hidden");
  if (state.socket && state.socket.readyState !== WebSocket.CLOSED) {
    state.ignoreNextClose = true;
    state.socket.close();
  }
  state.socket = null;
  clearWorldState();
  state.connected = false;
  state.joined = false;
  state.selfId = null;
  state.authenticated = false;
  state.menuOpen = false;
  menu.classList.add("hidden");
  menu.setAttribute("aria-hidden", "true");
  modTimeControls?.classList.add("hidden");
  bootPanel.classList.remove("hidden");
  accountForm.classList.remove("hidden");
  form.classList.add("hidden");
  usernameInput.value = "";
  passwordInput.value = "";
  loginButton.disabled = false;
  createAccountButton.disabled = false;
  playButton.disabled = false;
  setStatus("Logged out");
  usernameInput.focus();
}

function clearWorldState() {
  state.players.clear();
  state.npcs.clear();
  state.mobs.clear();
  state.chests = [];
  state.groundItems = [];
  state.inventory = Array(10).fill(null);
  state.equipment = { weapon: null, body: null, ring1: null, ring2: null };
  state.ship = null;
  state.ships = [];
  state.quests = [];
  state.gold = 0;
  closeShop();
  closeShipTerminal();
  closeBuyHousePanel();
  state.speechBubbles.clear();
  state.combatFx = [];
  state.levelUpFx = [];
  state.portalTransition = null;
  state.teleportGuardUntil = 0;
  state.chunks.clear();
  invalidateTileChunkCache();
  state.portals.clear();
  state.caveEntrances.clear();
  state.buildings.clear();
  state.roadsides.clear();
  state.upperCells.clear();
  state.predictedLayer = 0;
  state.spaceObjects.clear();
  state.requestedChunks.clear();
  state.population = 0;
  state.worldTime = { hour: 8, phase: "day" };
  state.hoverTooltipText = "";
  state.pubPassoutUntil = 0;
  state.intimateBlackoutUntil = 0;
  state.morningAfterCompanionBedUntil = 0;
  state.benchSitUntil = 0;
  state.benchSeatIndefinite = false;
  state.friends = [];
  state.party = null;
  state.playerContextMenu = null;
  state.npcContext = null;
  state.tradePartnerId = null;
  state.friendsWindowOpen = false;
  partyPanel?.classList.add("hidden");
  friendsWindow?.classList.add("hidden");
  tradePanel?.classList.add("hidden");
  playerContextMenu?.classList.add("hidden");
  npcContextMenu?.classList.add("hidden");
  state.fountainToss = null;
  setWorldTheme("fantasy");
}

// How far auto-aim (phone Attack button) looks for a monster, by class; matches CLASS_LOADOUTS
// ranges on the server, with a little slack for melee so the knight turns to face it.
const AUTO_AIM_RANGE = { ranger: 15, mage: 29, knight: 3 };

function nearestMobInAttackReach() {
  const self = state.players.get(state.selfId);
  if (!self) return null;
  const range = AUTO_AIM_RANGE[self.classId] || 12;
  let best = null;
  let bestD = range;
  for (const mob of state.mobs.values()) {
    if (!(mob.hp > 0)) continue;
    const mx = Number.isFinite(mob.renderX) ? mob.renderX : mob.x;
    const my = Number.isFinite(mob.renderY) ? mob.renderY : mob.y;
    const d = Math.hypot(mx - self.x, my - self.y);
    if (d <= bestD) {
      bestD = d;
      best = { x: mx, y: my };
    }
  }
  return best;
}

function sendAttack() {
  cancelBenchSitClient();
  const self = state.players.get(state.selfId);
  let payload = { type: "attack" };

  // Optional target world coords come in as arguments; we want them for ship gunner too.
  const args = Array.from(arguments);
  const targetX = args.length >= 1 && Number.isFinite(args[0]) ? Number(args[0]) : null;
  const targetY = args.length >= 2 && Number.isFinite(args[1]) ? Number(args[1]) : null;

  // Ship gunner — missiles auto-target; lasers fire toward clicked/aimed point.
  if (self?.ship?.boarded && self.ship.stationRole === "gunner") {
    if (state.input.weaponMode === "missile") {
      send({ type: "shipFire", weaponMode: "missile" });
    } else {
      const tx = Number.isFinite(targetX) ? targetX : state.lastPointerWorldX;
      const ty = Number.isFinite(targetY) ? targetY : state.lastPointerWorldY;
      send({
        type: "shipFire",
        ...(Number.isFinite(tx) ? { targetX: tx } : {}),
        ...(Number.isFinite(ty) ? { targetY: ty } : {})
      });
    }
    return;
  }

  // Pilots fire a forward missile from the nose of the ship.
  if (selfIsInPilotSeat(self)) {
    send({ type: "shipFire", weaponMode: "missile", forward: true });
    return;
  }

  // Allow optional target world coords (x,y) and compute facing client-side.
  if (Number.isFinite(targetX) && Number.isFinite(targetY)) {
    payload.targetX = targetX;
    payload.targetY = targetY;
    payload.facing = Number(Math.atan2(targetY - (self?.y || 0), targetX - (self?.x || 0)).toFixed(6));
    // Also set local facing for immediate feedback
    if (self) self.facing = payload.facing;
  } else {
    // no coords: fire in current facing
    if (self && Number.isFinite(self.facing)) {
      payload.facing = Number(self.facing.toFixed(6));
    }
  }
  if (self && isSciFiWorld() && (self.weaponKind === "sword" || self.weaponStyle === "saber")) {
    self.lastMeleeSwingAt = performance.now();
  }
  if (self) self.lastAttackAt = performance.now();
  send(payload);
}

function indexChunkPortals(chunk) {
  const minX = chunk.cx * CHUNK_SIZE;
  const minY = chunk.cy * CHUNK_SIZE;
  const maxX = minX + CHUNK_SIZE;
  const maxY = minY + CHUNK_SIZE;

  for (const key of [...state.portals.keys()]) {
    const [x, y] = key.split(",").map(Number);
    if (x >= minX && x < maxX && y >= minY && y < maxY) {
      state.portals.delete(key);
    }
  }

  for (const portal of chunk.portals || []) {
    state.portals.set(`${portal.x},${portal.y}`, portal);
  }
}

function indexChunkCaveEntrances(chunk) {
  const minX = chunk.cx * CHUNK_SIZE;
  const minY = chunk.cy * CHUNK_SIZE;
  const maxX = minX + CHUNK_SIZE;
  const maxY = minY + CHUNK_SIZE;

  for (const key of [...state.caveEntrances.keys()]) {
    const [x, y] = key.split(",").map(Number);
    if (x >= minX && x < maxX && y >= minY && y < maxY) {
      state.caveEntrances.delete(key);
    }
  }

  for (const cave of chunk.caveEntrances || []) {
    state.caveEntrances.set(`${cave.x},${cave.y}`, cave);
  }
}

function indexChunkBuildings(chunk) {
  const minX = chunk.cx * CHUNK_SIZE;
  const minY = chunk.cy * CHUNK_SIZE;
  const maxX = minX + CHUNK_SIZE;
  const maxY = minY + CHUNK_SIZE;

  for (const [key, building] of [...state.buildings.entries()]) {
    if (
      building.x < maxX &&
      building.x + building.w > minX &&
      building.y < maxY &&
      building.y + building.h > minY
    ) {
      state.buildings.delete(key);
    }
  }

  for (const building of chunk.buildings || []) {
    state.buildings.set(`${building.x},${building.y},${building.w},${building.h}`, building);
  }
}

function indexChunkRoadsides(chunk) {
  const minX = chunk.cx * CHUNK_SIZE;
  const minY = chunk.cy * CHUNK_SIZE;
  const maxX = minX + CHUNK_SIZE;
  const maxY = minY + CHUNK_SIZE;

  for (const [id, f] of [...state.roadsides.entries()]) {
    const fx = f.x;
    const fy = f.y;
    if (fx >= minX && fx < maxX && fy >= minY && fy < maxY) {
      state.roadsides.delete(id);
    }
  }

  for (const feat of chunk.roadsides || []) {
    if (feat && feat.id) {
      state.roadsides.set(String(feat.id), feat);
    }
  }
  if (globalThis.BalathorMinigames) {
    BalathorMinigames.onChunk(chunk);
  }
}

function indexChunkUpperCells(chunk) {
  const minX = chunk.cx * CHUNK_SIZE;
  const minY = chunk.cy * CHUNK_SIZE;
  const maxX = minX + CHUNK_SIZE;
  const maxY = minY + CHUNK_SIZE;

  for (const [key, cell] of [...state.upperCells.entries()]) {
    if (cell.x >= minX && cell.x < maxX && cell.y >= minY && cell.y < maxY) {
      state.upperCells.delete(key);
    }
  }

  for (const cell of chunk.upperCells || []) {
    if (cell && Number.isFinite(cell.x) && Number.isFinite(cell.y)) {
      state.upperCells.set(`${cell.x},${cell.y}`, cell);
    }
  }
}

function indexChunkSpaceObjects(chunk) {
  const minX = chunk.cx * CHUNK_SIZE;
  const minY = chunk.cy * CHUNK_SIZE;
  const maxX = minX + CHUNK_SIZE;
  const maxY = minY + CHUNK_SIZE;

  for (const [id, obj] of [...state.spaceObjects.entries()]) {
    const spanX = Math.max(1, Number(obj.w ?? obj.radius ?? 1) * 2);
    const spanY = Math.max(1, Number(obj.h ?? obj.radius ?? 1) * 2);
    const ox = Number(obj.x);
    const oy = Number(obj.y);
    if (ox - spanX / 2 < maxX && ox + spanX / 2 > minX && oy - spanY / 2 < maxY && oy + spanY / 2 > minY) {
      state.spaceObjects.delete(id);
    }
  }

  for (const obj of chunk.spaceObjects || []) {
    if (obj && obj.id) {
      state.spaceObjects.set(String(obj.id), obj);
    }
  }
}

function appendChat(message) {
  rememberSpeechBubble(message);
  const line = document.createElement("div");
  const kindClass = message.kind === "system" ? "system" : message.kind === "npc" ? "npc" : message.kind === "mod" ? "mod"
    : message.kind === "whisper" ? "whisper" : message.kind === "party" ? "party" : "player";
  line.className = `chat-line ${kindClass}`;

  if (message.kind === "system") {
    line.textContent = message.text;
  } else if (message.kind === "whisper" || message.kind === "party") {
    const name = document.createElement("span");
    name.className = "chat-name";
    name.textContent = message.kind === "party"
      ? `[Party] ${message.name}: `
      : message.outgoing ? `To ${message.toName}: ` : `${message.name} whispers: `;
    line.append(name, document.createTextNode(message.text));
  } else {
    const name = document.createElement("span");
    name.className = "chat-name";
    const modTag =
      message.kind === "mod" && typeof message.modChatTag === "string" && message.modChatTag.trim()
        ? message.modChatTag.trim()
        : null;
    const prefix = message.kind === "mod" ? (modTag ? `👑 ${modTag}` : `👑 ${message.name}`) : String(message.name);
    name.textContent = `${prefix}: `;
    line.append(name, document.createTextNode(message.text));
  }

  chatMessages.append(line);
  while (chatMessages.children.length > 80) {
    chatMessages.firstElementChild.remove();
  }
  chatMessages.scrollTop = chatMessages.scrollHeight;

  if (state.chatMinimized) {
    chatToggle.classList.add("has-unread");
    chatToggle.textContent = "Expand *";
  }
}

function rememberSpeechBubble(message) {
  if ((message.kind !== "player" && message.kind !== "npc" && message.kind !== "mod") || !message.fromId || !message.text) {
    return;
  }

  state.speechBubbles.set(message.fromId, {
    text: message.text,
    expiresAt: performance.now() + SPEECH_BUBBLE_MS
  });
}

function setChatMinimized(minimized) {
  state.chatMinimized = minimized;
  chat.classList.toggle("minimized", minimized);
  chatToggle.setAttribute("aria-expanded", String(!minimized));
  chatToggle.classList.remove("has-unread");
  chatToggle.textContent = minimized ? "Expand" : "Minimize";
  if (minimized) {
    clearMovementInput();
  }
}

function setProgressionMinimized(minimized) {
  state.progressionMinimized = minimized;
  progression.classList.toggle("minimized", minimized);
  progressionToggle.setAttribute("aria-expanded", String(!minimized));
  progressionToggle.innerHTML = minimized ? "&#43;" : "&#8722;";
}

function toggleMenu() {
  if (state.menuOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

function openMenu() {
  if (!state.joined) {
    return;
  }

  state.menuOpen = true;
  menu.classList.remove("hidden");
  menu.setAttribute("aria-hidden", "false");
  menuServerUrlInput.value = state.activeServerUrl || readSavedServerUrl() || state.config.gameServerUrl;
  menuServerUrlInput.focus();
  menuServerUrlInput.select();
  clearMovementInput();
  syncDebugToggleButton();
  syncMenuSessionInfo();
  syncMobileControlsVisibility();
}

function closeMenu() {
  state.menuOpen = false;
  menu.classList.add("hidden");
  syncMobileControlsVisibility();
  menu.setAttribute("aria-hidden", "true");
}

const AUTO_CLOSE_RADIUS = TRADER_CLICK_PLAYER_RADIUS + 4;

function checkWindowAutoClose() {
  const self = state.players.get(state.selfId);
  if (!self) return;
  const px = self.renderX ?? self.x;
  const py = self.renderY ?? self.y;

  if (state.traderNpcId) {
    const npc = state.npcs.get(state.traderNpcId);
    if (!npc || Math.hypot(px - npc.x, py - npc.y) > AUTO_CLOSE_RADIUS) {
      traderPanel.classList.add("hidden");
      state.traderNpcId = null;
    }
  }

  if (state.shop?.open) {
    const dist = Math.hypot(px - state.shop.x, py - state.shop.y);
    if (dist > AUTO_CLOSE_RADIUS) {
      closeShop();
    }
  }

  if (state.shipTerminal?.open) {
    const port = state.shipTerminal.port || {};
    const tx = Number.isFinite(port.terminalX) ? port.terminalX : port.x;
    const ty = Number.isFinite(port.terminalY) ? port.terminalY : port.y;
    if (Number.isFinite(tx) && Number.isFinite(ty) && Math.hypot(px - tx, py - ty) > AUTO_CLOSE_RADIUS) {
      closeShipTerminal();
    }
  }

  if (state.buyHouseOffer) {
    const dist = Math.hypot(px - state.buyHouseOffer.buildingX, py - state.buyHouseOffer.buildingY);
    if (dist > AUTO_CLOSE_RADIUS) {
      closeBuyHousePanel();
    }
  }

  if (state.pendingCompanionInvite) {
    const npc = state.npcs.get(state.pendingCompanionInvite.npcId);
    if (!npc || Math.hypot(px - npc.x, py - npc.y) > AUTO_CLOSE_RADIUS) {
      closeCompanionInvitePanel();
    }
  }
}

function changeServer(url) {
  const normalizedUrl = normalizeServerUrl(url);
  closeMenu();
  clearWorldState();
  accountForm.classList.add("hidden");
  form.classList.add("hidden");
  playButton.disabled = false;
  state.joined = false;
  state.selfId = null;
  state.authenticated = false;
  state._reconnectAttempt = 0;
  clearTimeout(state._reconnectTimer);
  connect(normalizedUrl);
}

// ── 3D view mode (render3d.js) ───────────────────────────────────────────────
// The 3D renderer is a parallel view of the same state: input, networking and the
// HTML UI are unchanged; only the in-world rendering swaps. The 2D #game canvas
// stays present underneath (it still receives pointer input) while the opaque
// #game3d canvas is shown on top.
function render3DSupported() {
  return Boolean(globalThis.Render3D && Render3D.isSupported());
}

// How far the 3D view reaches (tiles from the camera); matches render3d's 6-chunk build radius.
const VIEW_3D_TILES = 6 * 16 + 8;
const VIEW_3D_ENTITY_TILES = 60;

function is3DActive() {
  return Boolean(state.render3D && globalThis.Render3D && Render3D.isReady());
}

function update3DToggleVisibility() {
  if (!view3dToggle) return;
  view3dToggle.classList.toggle("hidden", !(state.joined && render3DSupported()));
}

function resize3DCanvas() {
  if (!canvas3d || !render3DSupported() || !Render3D.isReady()) return;
  const size = canvasCssSize();
  canvas3d.width = size.width;
  canvas3d.height = size.height;
  Render3D.setSize(size.width, size.height);
}

function set3DMode(on, persist = true) {
  on = Boolean(on) && render3DSupported();
  state.render3D = on;
  if (persist) { try { localStorage.setItem(RENDER_3D_KEY, on ? "1" : "0"); } catch { /* ignore */ } }
  if (on) {
    if (!Render3D.isReady()) Render3D.attach(canvas3d);
    resize3DCanvas();
    Render3D.clearWorld && Render3D.clearWorld();
  } else {
    // Leaving 3D: drop look-lock and any camera-relative movement intent so the
    // 2D view doesn't inherit a stuck key, then clear the world input.
    state.move3D.up = state.move3D.down = state.move3D.left = state.move3D.right = false;
    state.move3D.axisF = state.move3D.axisS = null;
    delete state.input.moveX;
    delete state.input.moveY;
    if (state.joined) clearMovementInput();
  }
  if (canvas3d) {
    canvas3d.classList.toggle("hidden", !on);
    canvas3d.style.pointerEvents = on ? "auto" : "none"; // capture clicks for mouse-look
  }
  if (view3dToggle) {
    view3dToggle.classList.toggle("active", on);
    view3dToggle.textContent = on ? "2D" : "3D";
  }
  if (menu3dToggle) menu3dToggle.textContent = on ? "Switch to 2D view" : "Switch to 3D view";
}

// Translate camera-relative WASD intent (state.move3D) into the server's world-axis
// input booleans by rotating it through the mouse-look yaw, then send on change.
function update3DMovement() {
  // At a ship station (boat helm, sails, guns...) the keys mean throttle / rudder / trim, not
  // directions: pass them through untouched instead of rotating them by the camera.
  const selfNow = state.players.get(state.selfId);
  const role = selfShipStationRole();
  const nauticalHelm = selfNow?.ship?.boarded && isNauticalHull(selfNow.ship.hullClass);
  if (role && (nauticalHelm || role !== "pilot")) {
    const m = state.move3D;
    const hadAnalog = "moveX" in state.input;
    delete state.input.moveX;
    delete state.input.moveY;
    if (hadAnalog || m.up !== state.input.up || m.down !== state.input.down || m.left !== state.input.left || m.right !== state.input.right) {
      state.input.up = m.up; state.input.down = m.down; state.input.left = m.left; state.input.right = m.right;
      sendInput();
    }
    return;
  }
  const yaw = state.cam3D.yaw;
  const m = state.move3D;
  // The joystick gives analog axes; keys give -1/0/1.
  const fwd = Number.isFinite(m.axisF) ? m.axisF : (m.up ? 1 : 0) - (m.down ? 1 : 0);
  const strafe = Number.isFinite(m.axisS) ? m.axisS : (m.right ? 1 : 0) - (m.left ? 1 : 0);
  // Camera forward on the ground plane is (sin yaw, cos yaw) in (worldX, worldY); screen-right
  // is (-cos yaw, sin yaw). (It used to be +cos/-sin, which swapped A and D.)
  let vx = Math.sin(yaw) * fwd - Math.cos(yaw) * strafe;
  let vy = Math.cos(yaw) * fwd + Math.sin(yaw) * strafe;
  const len = Math.hypot(vx, vy);
  let moveX, moveY;
  if (len > 0.2) {
    // Exact direction for the server (on foot it walks this way, not the nearest of 8), quantised
    // to 64 headings so orbiting the camera while walking doesn't flood the socket.
    const a = Math.round(Math.atan2(vy, vx) / (Math.PI / 32)) * (Math.PI / 32);
    moveX = Math.round(Math.cos(a) * 1000) / 1000;
    moveY = Math.round(Math.sin(a) * 1000) / 1000;
    vx /= len; vy /= len;
  }
  const up = vy < -0.38;
  const down = vy > 0.38;
  const left = vx < -0.38;
  const right = vx > 0.38;
  const any = up || down || left || right;
  if (
    up !== state.input.up || down !== state.input.down ||
    left !== state.input.left || right !== state.input.right ||
    (any ? (moveX !== state.input.moveX || moveY !== state.input.moveY) : "moveX" in state.input)
  ) {
    if (any) cancelBenchSitClient();
    state.input.up = up; state.input.down = down;
    state.input.left = left; state.input.right = right;
    if (any) { state.input.moveX = moveX; state.input.moveY = moveY; }
    else { delete state.input.moveX; delete state.input.moveY; }
    sendInput();
  }
}

// The exact walking direction the server will use for the current input (see update3DMovement).
function footInputDirection() {
  let dx = Number(state.input.right) - Number(state.input.left);
  let dy = Number(state.input.down) - Number(state.input.up);
  if ((dx !== 0 || dy !== 0) && Number.isFinite(state.input.moveX) && Number.isFinite(state.input.moveY)) {
    dx = state.input.moveX;
    dy = state.input.moveY;
  }
  return { dx, dy };
}

// 3D controls: drag with the right (or left) mouse button / one finger to orbit the camera,
// scroll or pinch to zoom, Q/E-free so interact keeps working. A click that is not a drag is
// handed to the normal world click handling (NPCs, chests, doors, players...), and the mouse
// position over the terrain drives Space/F aiming exactly like the 2D view.
function init3DControls() {
  if (!canvas3d) return;
  const drag = { active: false, id: null, x: 0, y: 0, moved: 0, button: 0 };
  const pinch = new Map();
  let pinchDist = 0;
  const updatePointerWorld = (event) => {
    if (!is3DActive() || !globalThis.Render3D?.screenToWorld) return;
    const world = Render3D.screenToWorld(event.clientX, event.clientY);
    if (world) {
      state.lastPointerWorldX = world.x;
      state.lastPointerWorldY = world.y;
    }
  };
  canvas3d.addEventListener("contextmenu", (event) => event.preventDefault());
  canvas3d.addEventListener("pointerdown", (event) => {
    if (!is3DActive()) return;
    if (event.pointerType === "touch") {
      pinch.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pinch.size === 2) {
        const [a, b] = [...pinch.values()];
        pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
        drag.active = false;
        return;
      }
    }
    drag.active = true;
    drag.id = event.pointerId;
    drag.x = event.clientX;
    drag.y = event.clientY;
    drag.moved = 0;
    drag.button = event.button;
    canvas3d.setPointerCapture?.(event.pointerId);
    updatePointerWorld(event);
  });
  canvas3d.addEventListener("pointermove", (event) => {
    if (!is3DActive()) return;
    if (pinch.has(event.pointerId)) {
      pinch.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pinch.size === 2) {
        const [a, b] = [...pinch.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchDist > 0) state.cam3D.dist = Math.max(4, Math.min(30, state.cam3D.dist * (pinchDist / d)));
        pinchDist = d;
        return;
      }
    }
    if (drag.active && event.pointerId === drag.id) {
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.moved > (drag.button === 0 && event.pointerType === "mouse" ? 14 : 6) || drag.button === 2) {
        const sens = event.pointerType === "touch" ? 0.008 : 0.006;
        state.cam3D.yaw -= dx * sens;
        state.cam3D.pitch = Math.max(0.08, Math.min(1.35, state.cam3D.pitch + dy * sens));
      }
      return;
    }
    updatePointerWorld(event);
  });
  const endDrag = (event, cancelled) => {
    pinch.delete(event.pointerId);
    if (pinch.size < 2) pinchDist = 0;
    if (!drag.active || event.pointerId !== drag.id) return;
    drag.active = false;
    canvas3d.releasePointerCapture?.(event.pointerId);
    if (cancelled || drag.moved > (drag.button === 0 && event.pointerType === "mouse" ? 14 : 6) || !is3DActive()) return;
    // Cube World style: a plain left click on a monster attacks it.
    if (drag.button === 0 && event.pointerType !== "touch") {
      const hit = Render3D.screenToWorld(event.clientX, event.clientY);
      if (hit && typeof hit.entity === "string" && hit.entity.startsWith("m:")) {
        state.lastPointerWorldX = hit.x;
        state.lastPointerWorldY = hit.y;
        sendAttack(hit.x, hit.y);
        return;
      }
    }
    // A plain click/tap: run the same world click handling the 2D canvas uses.
    updatePointerWorld(event);
    const init = { clientX: event.clientX, clientY: event.clientY, button: drag.button, buttons: 0, pointerType: event.pointerType, bubbles: true, cancelable: true };
    canvas.dispatchEvent(new PointerEvent("pointerdown", init));
    if (drag.button === 2) canvas.dispatchEvent(new MouseEvent("contextmenu", init));
  };
  canvas3d.addEventListener("pointerup", (event) => endDrag(event, false));
  canvas3d.addEventListener("pointercancel", (event) => endDrag(event, true));
  canvas3d.addEventListener("wheel", (event) => {
    if (!is3DActive()) return;
    event.preventDefault();
    state.cam3D.dist = Math.max(4, Math.min(30, state.cam3D.dist * (event.deltaY > 0 ? 1.1 : 0.9)));
  }, { passive: false });
}

function toggle3DMode() {
  if (!render3DSupported()) return;
  set3DMode(!state.render3D);
}

const BEAST_NAME_RE = /wolf|boar|bear|fox|rat|deer|rabbit|hound|beast|crab|spider|lizard|croc|panther|lion|tiger|stag|hog|warg|jackal|scorpion|beetle|gnawer|mole|badger|weasel|ferret|hare|goat|ram|toad|frog|turtle|tortoise/;
const BIRD_NAME_RE = /finch|jay|crow|raven|hawk|owl|gull|parrot|bird|sparrow|pigeon|robin|wren|magpie|eagle|falcon|vulture|bat\b|heron|crane|duck|goose/;
function entity3DKind(ent, isMob) {
  if (isMob) {
    const n = (ent.name || "").toLowerCase();
    if (/slime|ooze|blob|jelly/.test(n)) return "slime";
    if (BIRD_NAME_RE.test(n)) return "bird";
    if (BEAST_NAME_RE.test(n)) return "beast";
  }
  return "humanoid";
}

function push3DEntities(out, map, isMob, isNpc = false) {
  const now = performance.now();
  for (const ent of map.values()) {
    if (!ent || ent.dead) continue;
    if (!isMob && !isNpc && ent.ship?.boarded && !ent.ship.deckMode) continue; // flying/sailing solo: the ship is drawn instead
    const x = Number.isFinite(ent.renderX) ? ent.renderX : ent.x;
    const y = Number.isFinite(ent.renderY) ? ent.renderY : ent.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    out.push({
      id: (isMob ? "m:" : "h:") + (ent.id != null ? ent.id : `${x},${y}`),
      x, y,
      facing: Number(ent.facing) || 0,
      moving: Boolean(ent.moving),
      kind: entity3DKind(ent, isMob),
      classId: isMob ? null : (ent.classId || null),
      body: isMob ? (ent.primary || "#9a6b4f") : (ent.torsoColor || "#6f7b8a"),
      accent: isMob ? (ent.accent || ent.primary || "#d8d8d8") : (ent.weaponColor || ent.torsoColor || "#d8d8d8"),
      skin: isMob ? "#dfeede" : (ent.skinColor || "#e8b98a"),
      scale: Number(ent.sizeScale) || 1,
      bob: (Math.round(x * 7 + y * 13) % 628) / 100,
      label: isMob ? (ent.name ? `${ent.name}${Number.isFinite(ent.level) ? ` · ${ent.level}` : ""}` : null) : (ent.name || null),
      labelColor: isMob ? "#ffb3a8" : isNpc ? "#ffe08a" : ent.id === state.selfId ? "#bfe6ff" : "#ffffff",
      hostile: isMob,
      hp: Number(ent.hp),
      maxHp: Number(ent.maxHp),
      self: !isMob && !isNpc && ent.id === state.selfId,
      mounted: !isMob && !isNpc && Boolean(ent.mounted) && !(ent.ship?.boarded),
      hover: isSciFiWorld() || isPlanetSurfaceWorld(),
      attacking: !isMob && !isNpc && Number.isFinite(ent.lastAttackAt) && now - ent.lastAttackAt < 220
    });
  }
}

function render3DFrame() {
  const self = state.players.get(state.selfId);
  update3DMovement();
  const entities = [];
  push3DEntities(entities, state.players, false);
  push3DEntities(entities, state.npcs, false, true);
  push3DEntities(entities, state.mobs, true);
  // Ships: every boarded ship once (owners' snapshots carry them).
  const ships = [];
  const seenShips = new Set();
  for (const p of state.players.values()) {
    const ship = p?.ship;
    if (!ship?.boarded || seenShips.has(ship.id || p.id)) continue;
    seenShips.add(ship.id || p.id);
    const c = shipCenter(ship, p);
    if (!Number.isFinite(c.x) || !Number.isFinite(c.y)) continue;
    ships.push({ id: `${p.id}:${ship.id || "ship"}`, x: c.x, y: c.y, facing: shipRenderFacing(ship), hullClass: ship.hullClass || "skiff", nautical: isNauticalHull(ship.hullClass), color: ship.color || null });
  }
  const props = [];
  for (const chest of state.chests) {
    if (!chest || chest.opened) continue;
    props.push({ id: `c:${chest.id}`, kind: "chest", x: chest.x, y: chest.y });
  }
  for (const g of state.groundItems) {
    if (!g) continue;
    props.push({ id: `g:${g.id}`, kind: "loot", x: g.x, y: g.y, color: g.item?.color || g.color || "#ffd76a" });
  }
  const fx = [];
  const nowFx = performance.now();
  for (const f of state.combatFx) {
    if (f.kind !== "projectile") continue;
    const pct = Math.min(1, (nowFx - f.createdAt) / f.ttl * 1.25);
    const ex = Number.isFinite(f.endX) ? f.endX : f.x + Math.cos(f.facing || 0) * (f.range || 6);
    const ey = Number.isFinite(f.endY) ? f.endY : f.y + Math.sin(f.facing || 0) * (f.range || 6);
    const fire = f.projectileKind === "fireball";
    fx.push({ x: f.x + (ex - f.x) * pct, y: f.y + (ey - f.y) * pct, facing: Math.atan2(ey - f.y, ex - f.x), color: fire ? "#ff8a2a" : f.projectileKind === "arrow" ? "#e9d8b0" : "#7cf0ff", size: fire ? 0.34 : 0.12, long: !fire });
  }
  const buildings = [];
  for (const b of state.buildings.values()) {
    buildings.push({ x: b.x, y: b.y, w: b.w, h: b.h, type: b.type, doorCenterX: southDoorAnchorWorldClient(b) });
  }
  // Centre the 3D camera on the player (falls back to the smoothed 2D camera).
  const camX = self && Number.isFinite(self.renderX) ? self.renderX : state.camera.x / TILE_SIZE;
  const camY = self && Number.isFinite(self.renderY) ? self.renderY : state.camera.y / TILE_SIZE;
  Render3D.frame({
    camX,
    camY,
    yaw: state.cam3D.yaw,
    pitch: state.cam3D.pitch,
    dist: state.cam3D.dist,
    hour: Number(state.worldTime?.hour),
    theme: state.worldTheme,
    TILE,
    chunkSize: CHUNK_SIZE,
    getTileColors,
    getTile,
    chunks: state.chunks.values(),
    buildings,
    entities,
    ships,
    props,
    fx
  });
}

/**
 * Render loop. The next frame is always scheduled first, so an exception in any draw
 * routine (a bad sprite, an unexpected snapshot field) costs one frame instead of
 * freezing the game until reload. Errors are logged, rate-limited per message.
 */
const frameErrorLog = new Map();
function frame(now) {
  requestAnimationFrame(frame);
  try {
    renderFrame(now);
  } catch (err) {
    const key = String(err && err.message);
    const seen = frameErrorLog.get(key) || 0;
    frameErrorLog.set(key, seen + 1);
    if (seen === 0 || seen % 600 === 0) {
      console.error(`frame error (x${seen + 1}):`, err);
    }
    try {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    } catch {}
  }
}

function renderFrame(now) {
  const dt = Math.min(0.05, (now - state.lastFrame) / 1000);
  state.lastFrame = now;
  if (state.debugHud) {
    updateClientFps(now);
    maybeSendDebugPing(now);
  }
  updateSmoothPlayers(dt);
  updateCamera(dt);
  checkWindowAutoClose();
  tickNpcContextMenuPosition();
  if (is3DActive()) {
    try {
      render3DFrame();
      state._render3DErrors = 0;
    } catch (err) {
      // Tolerate a transient hiccup; only give up on 3D after several in a row.
      state._render3DErrors = (state._render3DErrors || 0) + 1;
      console.error("3D render error", state._render3DErrors, err);
      if (state._render3DErrors >= 4) {
        console.error("3D render failing repeatedly — falling back to 2D");
        set3DMode(false);
      }
      draw();
    }
  } else {
    draw();
  }
}

function updateCamera(dt) {
  const self = state.players.get(state.selfId);
  if (!self) {
    return;
  }

  const follow = 1 - Math.pow(0.001, dt);
  const nauticalPilotView = getNauticalPilotCamera(self);
  const interiorView = getInteriorShipView(self);
  const exteriorShipCenter = getExteriorShipControlCenter(self);
  if (nauticalPilotView) {
    const targetX = nauticalPilotView.center.x * TILE_SIZE;
    const targetY = nauticalPilotView.center.y * TILE_SIZE;
    state.camera.x += (targetX - state.camera.x) * follow;
    state.camera.y += (targetY - state.camera.y) * follow;
    state.camera.rotation = normalizeAngle(state.camera.rotation + normalizeAngle(nauticalPilotView.rotation - state.camera.rotation) * follow);
  } else if (interiorView) {
    state.camera.x = interiorView.center.x * TILE_SIZE;
    state.camera.y = interiorView.center.y * TILE_SIZE;
    const targetRotation = interiorView.rotateDeck ? interiorView.rotation : 0;
    state.camera.rotation = normalizeAngle(state.camera.rotation + normalizeAngle(targetRotation - state.camera.rotation) * follow);
  } else if (exteriorShipCenter) {
    // Pilots and gunners on a multi-crew deck: keep the hull centered (their seat
    // is offset from the ship's center) and don't lock-rotate the world.
    const targetX = exteriorShipCenter.x * TILE_SIZE;
    const targetY = exteriorShipCenter.y * TILE_SIZE;
    state.camera.x += (targetX - state.camera.x) * follow;
    state.camera.y += (targetY - state.camera.y) * follow;
    state.camera.rotation = normalizeAngle(state.camera.rotation + normalizeAngle(0 - state.camera.rotation) * follow);
  } else {
    const targetX = self.renderX * TILE_SIZE;
    const targetY = self.renderY * TILE_SIZE;
    state.camera.x += (targetX - state.camera.x) * follow;
    state.camera.y += (targetY - state.camera.y) * follow;
    state.camera.rotation = normalizeAngle(state.camera.rotation + normalizeAngle(0 - state.camera.rotation) * follow);
  }
  renderProgression(self);
  sendViewUpdate();
  requestVisibleChunks();
}

function sendViewUpdate() {
  const now = performance.now();
  if (!state.joined || now - state.lastViewSentAt < VIEW_SEND_INTERVAL_MS) {
    return;
  }
  state.lastViewSentAt = now;
  send({
    type: "view",
    view: {
      x: state.camera.x / TILE_SIZE,
      y: state.camera.y / TILE_SIZE,
      // Entities only need to reach the fog line; a 120-tile view made every server tick slow.
      halfW: is3DActive() ? VIEW_3D_ENTITY_TILES : canvas.width / TILE_SIZE / 2 / getEffectiveWorldZoom(),
      halfH: is3DActive() ? VIEW_3D_ENTITY_TILES : canvas.height / TILE_SIZE / 2 / getEffectiveWorldZoom()
    }
  });
}

function renderProgression(self) {
  const level = Number.isFinite(self.level) ? self.level : 1;
  const xp = Number.isFinite(self.xp) ? self.xp : 0;
  const xpToNext = Number.isFinite(self.xpToNext) ? self.xpToNext : 100;
  const statPoints = Number.isFinite(self.statPoints) ? self.statPoints : 0;
  const stats = self.stats || {};
  const xpPct = Math.max(0, Math.min(100, (xp / Math.max(1, xpToNext)) * 100));

  const hpVal = Number.isFinite(self.hp) ? self.hp : 0;
  const maxHpVal = Number.isFinite(self.maxHp) ? self.maxHp : 1;
  const hpPct = Math.max(0, Math.min(100, (hpVal / Math.max(1, maxHpVal)) * 100));
  hpFill.style.width = `${hpPct}%`;
  hpFill.style.backgroundColor = hpPct < 26 ? "#e74c3c" : hpPct < 52 ? "#f1c40f" : "#2ecc71";
  hpText.textContent = `${hpVal} / ${maxHpVal} HP`;

  levelText.textContent = `Level ${level}`;
  const gold = Number.isFinite(self.gold) ? self.gold : 0;
  goldText.textContent = `${gold}g`;
  statPointsEl.textContent = `${statPoints} point${statPoints === 1 ? "" : "s"}`;
  xpFill.style.width = `${xpPct}%`;
  xpText.textContent = `${xp} / ${xpToNext} XP`;
  if (state.buyHouseOffer) {
    renderBuyHousePanel();
  }
  syncSafeZoneIndicator(self);
  syncHomeTeleportSlot(self);
  syncMountSlot(self);
}

function makeEquipSlotEl(slot, label) {
  const item = state.equipment?.[slot] || null;
  const cell = document.createElement("div");
  cell.className = `equip-slot-mini ${item ? item.rarity || "common" : "empty"}`;
  cell.dataset.equipmentSlot = slot;

  const lbl = document.createElement("span");
  lbl.className = "slot-label";
  lbl.textContent = label;

  const nameEl = document.createElement("span");
  nameEl.className = "slot-name";
  nameEl.textContent = item ? displayItemName(item) : "Empty";

  cell.append(lbl, nameEl);

  if (item) {
    const statsEl = document.createElement("span");
    statsEl.className = "item-stats";
    statsEl.style.fontSize = "10px";
    statsEl.textContent = formatItemStats(item);
    const actEl = document.createElement("div");
    actEl.className = "item-actions";
    const unequip = document.createElement("button");
    unequip.type = "button";
    unequip.style.fontSize = "10px";
    unequip.style.minHeight = "22px";
    unequip.dataset.equipmentAction = "unequip";
    unequip.dataset.equipmentSlot = slot;
    unequip.textContent = "Unequip";
    const drop = document.createElement("button");
    drop.type = "button";
    drop.style.fontSize = "10px";
    drop.style.minHeight = "22px";
    drop.dataset.equipmentAction = "drop";
    drop.dataset.equipmentSlot = slot;
    drop.textContent = "Drop";
    actEl.append(unequip, drop);
    cell.append(statsEl, actEl);
  }
  return cell;
}

function renderCharPreview(self) {
  if (!charPreviewCanvas || !self) return;
  const oc = new OffscreenCanvas(charPreviewCanvas.width, charPreviewCanvas.height);
  const mainCtx = ctx;
  ctx = oc.getContext("2d", { alpha: true });
  ctx.clearRect(0, 0, oc.width, oc.height);
  ctx.imageSmoothingEnabled = false;
  const previewEnt = {
    ...self,
    renderX: 0, renderY: 0,
    facing: Math.PI / 2,
    renderMoving: false,
    walkPhase: 0,
    equipment: state.equipment
  };
  drawCharacter(previewEnt, oc.width / 2, oc.height / 2 + 10);
  ctx = mainCtx;
  const pCtx = charPreviewCanvas.getContext("2d");
  pCtx.clearRect(0, 0, charPreviewCanvas.width, charPreviewCanvas.height);
  pCtx.drawImage(oc, 0, 0);
}

function renderTalentTree(self) {
  if (!talentTreeEl || !self) return;
  const classId = self.classId || "ranger";
  const trees = TALENT_TREES[classId] || TALENT_TREES.ranger;
  const unlockedTalents = self.talents || {};
  const abilityBarData = self.abilityBar || [null, null, null, null, null];

  talentTreeEl.replaceChildren();
  trees.forEach((tree) => {
    const section = document.createElement("section");
    section.className = "talent-tree-group";

    const title = document.createElement("h3");
    title.className = "talent-tree-title";
    title.textContent = displayTalentTreeName(classId, tree.name);

    const spellsEl = document.createElement("div");
    spellsEl.className = "talent-tree-spells";

    tree.spells.forEach((spell, tier) => {
      const unlocked = Boolean(unlockedTalents[spell.id]);
      const prevUnlocked = tier === 0 || Boolean(unlockedTalents[tree.spells[tier - 1].id]);
      const equipped = abilityBarData.some(s => s === spell.id);

      const node = document.createElement("div");
      node.className = `talent-node${unlocked ? " unlocked" : ""}${!prevUnlocked ? " locked" : ""}${equipped ? " equipped" : ""}`;

      const tierLabel = document.createElement("span");
      tierLabel.className = "talent-node-tier";
      tierLabel.textContent = `T${tier + 1}`;

      const ic = document.createElement("canvas");
      ic.className = "talent-node-icon";
      ic.width = 28; ic.height = 28;
      drawSpellIcon(ic, spell.id, unlocked);

      const spellView = displayTalentInfo(spell, classId);
      const nameEl = document.createElement("div");
      nameEl.className = "talent-node-name";
      nameEl.textContent = spellView.name;

      const desc = document.createElement("div");
      desc.className = "talent-node-desc";
      desc.textContent = spellView.desc;

      node.append(tierLabel, ic, nameEl, desc);

      if (!unlocked && prevUnlocked) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "talent-unlock-btn";
        btn.textContent = "Unlock (1pt)";
        btn.dataset.unlockTalent = spell.id;
        node.append(btn);
      } else if (unlocked && !equipped) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "talent-equip-btn";
        btn.textContent = "Equip to bar";
        btn.dataset.equipTalent = spell.id;
        node.append(btn);
      }

      spellsEl.append(node);
    });

    section.append(title, spellsEl);
    talentTreeEl.append(section);
  });
}

function renderCharTalentMini(self) {
  if (!charTalentMiniEl || !charTalentPointsMiniEl) return;
  charTalentMiniEl.replaceChildren();
  const tp = Number.isFinite(self.talentPoints) ? self.talentPoints : 0;
  charTalentPointsMiniEl.textContent =
    tp > 0 ? `${tp} talent pt${tp === 1 ? "" : "s"} to spend` : "";

  const classId = self.classId || "ranger";
  const trees = TALENT_TREES[classId] || TALENT_TREES.ranger;
  const unlockedMap = self.talents || {};
  const barSlots = self.abilityBar || [];
  const unlockedSpells = [];
  for (const tree of trees) {
    for (const spell of tree.spells) {
      if (unlockedMap[spell.id]) unlockedSpells.push(spell);
    }
  }

  if (unlockedSpells.length === 0) {
    const empty = document.createElement("span");
    empty.className = "char-talent-mini-empty";
    empty.textContent = "None yet — use Talents below to unlock.";
    charTalentMiniEl.append(empty);
    return;
  }

  for (const spell of unlockedSpells) {
    const node = document.createElement("div");
    const onBar = barSlots.includes(spell.id);
    node.className = `char-talent-mini-node${onBar ? " on-bar" : ""}`;
    const spellView = displayTalentInfo(spell, classId);
    node.title = `${spellView.name} — ${spellView.desc}${onBar ? " (on ability bar)" : ""}`;
    const ic = document.createElement("canvas");
    ic.width = 28;
    ic.height = 28;
    ic.className = "char-talent-mini-canvas";
    drawSpellIcon(ic, spell.id, true);
    const lbl = document.createElement("span");
    lbl.className = "char-talent-mini-name";
    lbl.textContent = spellView.name;
    node.append(ic, lbl);
    charTalentMiniEl.append(node);
  }
}

function renderEquipment() {
  const self = state.players.get(state.selfId);
  if (!self || !charStatsEl) return;

  const leftSlots  = [["weapon", "Weapon"], ["ring1", "Ring 1"]];
  const rightSlots = [["body", "Body"],     ["ring2", "Ring 2"]];

  equipSlotsLeft.replaceChildren(...leftSlots.map(([s, l]) => makeEquipSlotEl(s, l)));
  equipSlotsRight.replaceChildren(...rightSlots.map(([s, l]) => makeEquipSlotEl(s, l)));

  renderCharPreview(self);

  const stats = self.stats || {};
  const statPoints = Number.isFinite(self.statPoints) ? self.statPoints : 0;
  charStatsEl.innerHTML = "";
  if (statPoints > 0) {
    const banner = document.createElement("p");
    banner.className = "char-stats-points-banner";
    banner.textContent = `${statPoints} stat point${statPoints === 1 ? "" : "s"} to spend`;
    charStatsEl.append(banner);
  }
  for (const [label, val, statKey] of [
    ["HP", `${self.hp || 0} / ${self.maxHp || 0}`, null],
    ["Speed", stats.speed || 0, "speed"],
    ["Strength", stats.strength || 0, "strength"],
    ["Armour", stats.armour || 0, "armour"],
    ["Health", stats.health || 0, "health"]
  ]) {
    const chip = document.createElement("div");
    chip.className = "char-stat-chip";
    const labelEl = document.createElement("span");
    labelEl.textContent = label;
    const valEl = document.createElement("strong");
    valEl.textContent = String(val);
    chip.append(labelEl, valEl);
    if (statKey) {
      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "stat-plus-btn";
      plusBtn.textContent = "+";
      plusBtn.dataset.stat = statKey;
      plusBtn.disabled = statPoints <= 0;
      chip.append(plusBtn);
    }
    charStatsEl.append(chip);
  }

  renderCharTalentMini(self);
}

function renderTalentPanel() {
  const self = state.players.get(state.selfId);
  if (!self) return;
  const tp = self.talentPoints || 0;
  const pct = ((self.level % 5) / 5) * 100;
  const talentProgressFill = document.getElementById("talentProgressFill");
  if (talentProgressFill) talentProgressFill.style.width = `${pct}%`;
  const nextTalentLevel = self.level + (5 - (self.level % 5 || 5));
  talentPointsText.textContent = `${tp} talent pt${tp !== 1 ? "s" : ""} · next at lv ${self.level % 5 === 0 ? self.level + 5 : nextTalentLevel}`;
  renderTalentTree(self);
}

function drawSpellIcon(iconCanvas, spellId, unlocked) {
  const c = iconCanvas.getContext("2d");
  c.clearRect(0, 0, 28, 28);
  const col = unlocked ? SPELL_ICON_COLORS[spellId] || "#c79cff" : "#3a2810";
  const cfg = getSpellAnimationConfig(spellId);
  c.fillStyle = unlocked ? "rgba(0,0,0,0.38)" : "#120d08";
  c.fillRect(2, 2, 24, 24);
  c.strokeStyle = unlocked ? col : "#3a2810";
  c.lineWidth = 2;
  c.strokeRect(3, 3, 22, 22);
  c.globalAlpha = unlocked ? 1 : 0.45;
  c.fillStyle = col;
  c.strokeStyle = col;
  c.lineWidth = 2;

  const laserKinds = ["bolt", "sci_laser", "sci_photon", "sci_cryo_lance"];
  const railKinds = ["arrow", "pierce", "multi_arrow", "volley", "arrow_rain", "sci_rail_streak", "sci_pierce_beam", "sci_tri_laser", "sci_pulse_volley", "sci_drone_rain"];
  const barrierKinds = ["barrier", "fortify", "sci_hex_barrier", "sci_flux_shield", "sci_dome", "sci_plate_stack", "sci_cloak_hex"];
  const healKinds = ["heal", "heal_big", "sci_repair_field", "sci_repair_burst"];

  if (laserKinds.includes(cfg.kind)) {
    c.beginPath();
    c.moveTo(6, 20); c.lineTo(22, 8);
    c.stroke();
    c.fillRect(20, 6, 4, 4);
  } else if (railKinds.includes(cfg.kind)) {
    const arrows = cfg.kind === "multi_arrow" || cfg.kind === "volley" || cfg.kind === "arrow_rain" ? [9, 14, 19] : [14];
    for (const y of arrows) {
      c.beginPath(); c.moveTo(5, y); c.lineTo(21, y); c.stroke();
      c.beginPath(); c.moveTo(23, y); c.lineTo(17, y - 4); c.lineTo(17, y + 4); c.closePath(); c.fill();
    }
  } else if (barrierKinds.includes(cfg.kind)) {
    c.beginPath(); c.ellipse(14, 14, 9, 11, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(14, 5); c.lineTo(21, 10); c.lineTo(18, 22); c.lineTo(14, 24); c.lineTo(10, 22); c.lineTo(7, 10); c.closePath(); c.stroke();
  } else if (healKinds.includes(cfg.kind)) {
    c.fillRect(12, 6, 4, 16);
    c.fillRect(6, 12, 16, 4);
    c.beginPath(); c.ellipse(14, 14, 10, 10, 0, 0, Math.PI * 2); c.stroke();
  } else if (cfg.kind === "cone" || cfg.kind === "melee" || cfg.kind === "sci_fusion_beam" || cfg.kind === "sci_nova_beam") {
    c.beginPath(); c.arc(10, 18, 15, -1.2, 0.15); c.stroke();
    c.beginPath(); c.moveTo(9, 20); c.lineTo(22, 7); c.stroke();
  } else if (cfg.kind === "sword" || cfg.kind === "sci_energy_slash") {
    c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(8, 22); c.lineTo(21, 7); c.stroke(); // blade
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(5, 17); c.lineTo(15, 10); c.stroke(); // crossguard
    c.beginPath(); c.arc(7, 23, 2.5, 0, Math.PI * 2); c.fill(); // pommel
  } else if (cfg.kind === "shield" || cfg.kind === "sci_kinetic_wave") {
    c.beginPath();
    c.moveTo(14, 4); c.lineTo(22, 9); c.lineTo(22, 17); c.lineTo(14, 24); c.lineTo(6, 17); c.lineTo(6, 9); c.closePath();
    c.stroke();
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(14, 5); c.lineTo(14, 23); c.stroke();
    c.beginPath(); c.moveTo(7, 13); c.lineTo(21, 13); c.stroke();
  } else if (cfg.kind === "wrath") {
    c.lineWidth = 1.5;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 - Math.PI / 8;
      c.beginPath();
      c.moveTo(14 + Math.cos(a) * 5, 14 + Math.sin(a) * 5);
      c.lineTo(14 + Math.cos(a) * 12, 14 + Math.sin(a) * 12);
      c.stroke();
    }
    c.beginPath(); c.arc(14, 14, 3, 0, Math.PI * 2); c.fill();
  } else if (["storm", "time", "smoke", "sci_ion_storm", "sci_phase_pulse", "sci_ion_smoke", "sci_plasma_ring"].includes(cfg.kind)) {
    c.beginPath(); c.arc(12, 14, 6, 0, Math.PI * 1.5); c.stroke();
    c.beginPath(); c.arc(17, 14, 6, Math.PI, Math.PI * 2.5); c.stroke();
  } else if (["trap", "ground", "sci_mine_ring", "sci_overcharge_grid"].includes(cfg.kind)) {
    for (const [x, y] of [[9, 18], [14, 10], [19, 18]]) {
      c.beginPath(); c.moveTo(x - 4, y + 3); c.lineTo(x, y - 6); c.lineTo(x + 4, y + 3); c.stroke();
    }
  } else if (["dash", "vanish", "sci_afterimage"].includes(cfg.kind)) {
    c.fillRect(8, 8, 5, 5); c.fillRect(13, 13, 5, 5); c.fillRect(18, 18, 4, 4);
    c.beginPath(); c.moveTo(6, 20); c.lineTo(20, 6); c.stroke();
  } else if (cfg.kind === "cry" || cfg.kind === "sci_sonic_pulse") {
    c.beginPath(); c.moveTo(7, 16); c.lineTo(12, 11); c.lineTo(12, 21); c.closePath(); c.fill();
    c.beginPath(); c.arc(15, 16, 5, -0.8, 0.8); c.arc(18, 16, 8, -0.8, 0.8); c.stroke();
  } else {
    c.beginPath(); c.ellipse(14, 14, 8, 8, 0, 0, Math.PI * 2); c.fill();
  }

  c.globalAlpha = unlocked ? 0.42 : 0.18;
  c.fillStyle = cfg.accent || "#ffffff";
  c.fillRect(6, 6, 5, 2);
  c.globalAlpha = 1;
}

const SPELL_ICON_COLORS = {
  fireball: "#ff6b1a", fire_nova: "#ff8c00", inferno: "#ff3300",
  ice_shard: "#88ccff", frost_barrier: "#a0d8ef", blizzard: "#6ab0e0",
  arcane_bolt: "#c79cff", mana_shield: "#9966ff", time_warp: "#cc88ff",
  shield_bash: "#8899aa", divine_shield: "#ffe066", fortify: "#aabbcc",
  holy_strike: "#ffee88", consecration: "#ffd700", divine_wrath: "#ffcc44",
  healing_aura: "#66ff88", lay_on_hands: "#44dd66", battle_cry: "#ffaa44",
  precise_shot: "#88ff44", piercing_arrow: "#aaff66", rain_of_arrows: "#66dd22",
  caltrops: "#aaa066", evasion: "#ccbb44", camouflage: "#448844",
  multishot: "#88dd44", smoke_bomb: "#777766", volley: "#99cc44"
};

const SPELL_ANIMATION_CONFIG = {
  fireball: { kind: "bolt", color: "#ff6b1a", accent: "#ffd166", ttl: 760 },
  fire_nova: { kind: "burst", color: "#ff8c00", accent: "#ffd166", ttl: 900 },
  inferno: { kind: "cone", color: "#ff3300", accent: "#ffb347", ttl: 980 },
  ice_shard: { kind: "bolt", color: "#88ccff", accent: "#e6f8ff", ttl: 720 },
  frost_barrier: { kind: "barrier", color: "#a0d8ef", accent: "#e6f8ff", ttl: 1000 },
  blizzard: { kind: "storm", color: "#6ab0e0", accent: "#e6f8ff", ttl: 1200 },
  arcane_bolt: { kind: "bolt", color: "#c79cff", accent: "#fff0ff", ttl: 660 },
  mana_shield: { kind: "barrier", color: "#9966ff", accent: "#d9c4ff", ttl: 1050 },
  time_warp: { kind: "time", color: "#cc88ff", accent: "#5cc8ff", ttl: 1100 },
  shield_bash: { kind: "shield", color: "#8899aa", accent: "#d7e4ef", ttl: 620 },
  divine_shield: { kind: "barrier", color: "#ffe066", accent: "#ffffff", ttl: 1100 },
  fortify: { kind: "fortify", color: "#aabbcc", accent: "#edf3f7", ttl: 1000 },
  holy_strike: { kind: "sword", color: "#ffee88", accent: "#ffffff", ttl: 620 },
  consecration: { kind: "ground", color: "#ffd700", accent: "#ffee88", ttl: 5000 },
  divine_wrath: { kind: "wrath", color: "#ffcc44", accent: "#ffffff", ttl: 980 },
  healing_aura: { kind: "heal", color: "#66ff88", accent: "#d8ffd8", ttl: 1100 },
  lay_on_hands: { kind: "heal_big", color: "#44dd66", accent: "#ffffff", ttl: 1200 },
  battle_cry: { kind: "cry", color: "#ffaa44", accent: "#ffd166", ttl: 900 },
  precise_shot: { kind: "arrow", color: "#88ff44", accent: "#f4ead3", ttl: 680 },
  piercing_arrow: { kind: "pierce", color: "#aaff66", accent: "#f4ead3", ttl: 760 },
  rain_of_arrows: { kind: "arrow_rain", color: "#66dd22", accent: "#f4ead3", ttl: 1150 },
  caltrops: { kind: "trap", color: "#aaa066", accent: "#e8c86a", ttl: 900 },
  evasion: { kind: "dash", color: "#ccbb44", accent: "#fff3a0", ttl: 820 },
  camouflage: { kind: "vanish", color: "#448844", accent: "#9fe29f", ttl: 1000 },
  multishot: { kind: "multi_arrow", color: "#88dd44", accent: "#f4ead3", ttl: 760 },
  smoke_bomb: { kind: "smoke", color: "#777766", accent: "#c7c7b8", ttl: 1100 },
  volley: { kind: "volley", color: "#99cc44", accent: "#f4ead3", ttl: 980 }
};

const CLIENT_SPELL_COOLDOWN_MS = {
  fireball: 2000, fire_nova: 4000, inferno: 8000,
  ice_shard: 2000, frost_barrier: 12000, blizzard: 10000,
  arcane_bolt: 1500, mana_shield: 15000, time_warp: 20000,
  shield_bash: 4000, divine_shield: 30000, fortify: 20000,
  holy_strike: 2000, consecration: 8000, divine_wrath: 10000,
  healing_aura: 12000, lay_on_hands: 30000, battle_cry: 15000,
  precise_shot: 2000, piercing_arrow: 3000, rain_of_arrows: 8000,
  caltrops: 6000, evasion: 12000, camouflage: 20000,
  multishot: 3000, smoke_bomb: 8000, volley: 6000
};

/** Sci-fi sector: talent VFX use energy weapons, shields, and drones instead of fantasy motifs. */
const SCI_FI_SPELL_ANIMATION_CONFIG = {
  fireball: { kind: "sci_laser", color: "#ff6b35", accent: "#ffd166", ttl: 760 },
  fire_nova: { kind: "sci_plasma_ring", color: "#ff8c42", accent: "#ffe8a0", ttl: 900 },
  inferno: { kind: "sci_fusion_beam", color: "#ff3300", accent: "#ffb347", ttl: 980 },
  ice_shard: { kind: "sci_cryo_lance", color: "#7dd3fc", accent: "#e0f7ff", ttl: 720 },
  frost_barrier: { kind: "sci_hex_barrier", color: "#38bdf8", accent: "#bae6fd", ttl: 1000 },
  blizzard: { kind: "sci_ion_storm", color: "#60a5fa", accent: "#e0f2fe", ttl: 1200 },
  arcane_bolt: { kind: "sci_photon", color: "#c084fc", accent: "#f5d0fe", ttl: 660 },
  mana_shield: { kind: "sci_flux_shield", color: "#a78bfa", accent: "#ddd6fe", ttl: 1050 },
  time_warp: { kind: "sci_phase_pulse", color: "#67e8f9", accent: "#cffafe", ttl: 1100 },
  shield_bash: { kind: "sci_kinetic_wave", color: "#94a3b8", accent: "#e2e8f0", ttl: 620 },
  divine_shield: { kind: "sci_dome", color: "#fde047", accent: "#ffffff", ttl: 1100 },
  fortify: { kind: "sci_plate_stack", color: "#64748b", accent: "#cbd5e1", ttl: 1000 },
  holy_strike: { kind: "sci_energy_slash", color: "#67f0ff", accent: "#ffffff", ttl: 620 },
  consecration: { kind: "sci_overcharge_grid", color: "#fbbf24", accent: "#fef08a", ttl: 5000 },
  divine_wrath: { kind: "sci_nova_beam", color: "#f97316", accent: "#fff7ed", ttl: 980 },
  healing_aura: { kind: "sci_repair_field", color: "#4ade80", accent: "#bbf7d0", ttl: 1100 },
  lay_on_hands: { kind: "sci_repair_burst", color: "#22c55e", accent: "#ffffff", ttl: 1200 },
  battle_cry: { kind: "sci_sonic_pulse", color: "#fb923c", accent: "#fed7aa", ttl: 900 },
  precise_shot: { kind: "sci_rail_streak", color: "#a3e635", accent: "#ecfccb", ttl: 680 },
  piercing_arrow: { kind: "sci_pierce_beam", color: "#bef264", accent: "#f7fee7", ttl: 760 },
  rain_of_arrows: { kind: "sci_drone_rain", color: "#84cc16", accent: "#d9f99d", ttl: 1150 },
  caltrops: { kind: "sci_mine_ring", color: "#facc15", accent: "#fef9c3", ttl: 900 },
  evasion: { kind: "sci_afterimage", color: "#38bdf8", accent: "#e0f2fe", ttl: 820 },
  camouflage: { kind: "sci_cloak_hex", color: "#34d399", accent: "#a7f3d0", ttl: 1000 },
  multishot: { kind: "sci_tri_laser", color: "#86efac", accent: "#dcfce7", ttl: 760 },
  smoke_bomb: { kind: "sci_ion_smoke", color: "#94a3b8", accent: "#e2e8f0", ttl: 1100 },
  volley: { kind: "sci_pulse_volley", color: "#a3e635", accent: "#ecfccb", ttl: 980 }
};

function getSpellAnimationConfig(spellId) {
  if (isSciFiWorld() && SCI_FI_SPELL_ANIMATION_CONFIG[spellId]) {
    return SCI_FI_SPELL_ANIMATION_CONFIG[spellId];
  }
  return SPELL_ANIMATION_CONFIG[spellId] || { kind: "burst", color: "#c79cff", accent: "#ffffff", ttl: 900 };
}

const SABER_BLADE_EXTEND_MS = 380;
const IDLE_ANIM_START_MS = 18000;
const IDLE_ANIM_CYCLE_MS = 10000;

const IDLE_ANIM_KINDS = [
  "weapon_spin", "pushups", "jumping_jacks", "stretch_up", "lean_back",
  "look_around", "weapon_toss", "meditate", "arm_circles", "neck_roll",
  "foot_tap", "shadow_box", "one_knee", "weapon_inspect", "salute",
  "yawn", "flex", "squat_hold", "side_stretch", "hop",
  "weapon_wipe", "think", "pace", "star_jump", "plank",
  "knee_stretch", "wave_weapon", "sit_ups", "breath", "weapon_balance"
];

function pickIdleAnimKind(playerId, cycleIndex) {
  let hash = 0;
  const key = `${playerId}:${cycleIndex}`;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0;
  }
  return IDLE_ANIM_KINDS[Math.abs(hash) % IDLE_ANIM_KINDS.length];
}

function updatePlayerIdleAnim(player, dtMs) {
  const blocked =
    player.emote ||
    player.renderSwimming ||
    player.ship?.boarded ||
    (player.id === state.selfId && (state.benchSeatIndefinite || (state.benchSitUntil || 0) > performance.now()));

  if (player.renderMoving || blocked) {
    player.idleStillMs = 0;
    player.idleAnimKind = null;
    return;
  }

  player.idleStillMs = (player.idleStillMs || 0) + dtMs;
  if (player.idleStillMs < IDLE_ANIM_START_MS) {
    player.idleAnimKind = null;
    return;
  }

  const now = performance.now();
  const cycle = Math.floor((player.idleStillMs - IDLE_ANIM_START_MS) / IDLE_ANIM_CYCLE_MS);
  if (!player.idleAnimKind || player.idleAnimCycle !== cycle) {
    player.idleAnimKind = pickIdleAnimKind(player.id, cycle);
    player.idleAnimCycle = cycle;
    player.idleAnimStarted = now;
  }
  player.idleAnimPhase = (now - (player.idleAnimStarted || now)) / 1000;
}

function renderBags() {
  renderNearbyLoot();
  inventorySlots.replaceChildren();

  state.inventory.forEach((item, slot) => {
    const cell = document.createElement("div");
    cell.className = `inventory-slot ${item ? item.rarity || "common" : "empty"}`;
    cell.dataset.invSlot = String(slot);

    if (!item) {
      cell.textContent = slot + 1;
      inventorySlots.append(cell);
      return;
    }

    cell.draggable = true;
    cell.dataset.dragType = "inventory";
    cell.dataset.dragSlot = String(slot);
    cell.dataset.dragItemType = item.type || "";
    cell.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", JSON.stringify({ type: "inventory", slot, itemType: item.type }));
      e.dataTransfer.effectAllowed = "move";
    });

    const name = document.createElement("strong");
    name.textContent = displayItemName(item);

    const stats = document.createElement("span");
    stats.className = "item-stats";
    stats.textContent = formatItemStats(item);

    const actions = document.createElement("div");
    actions.className = "item-actions";
    if (item.type === "weapon" || item.type === "armor") {
      actions.append(itemActionButton("equip", slot, "Equip"));
    } else if (item.type === "ring") {
      actions.append(itemActionButton("equip", slot, "Ring 1", "ring1"));
      actions.append(itemActionButton("equip", slot, "Ring 2", "ring2"));
    }
    if (item.type === "potion") {
      actions.append(itemActionButton("use", slot, "Use"));
    }
    actions.append(itemActionButton("drop", slot, "Drop"));
    if (state.houseChestBuildingKey) {
      actions.append(itemActionButton("storeChest", slot, "Store"));
    }
    const info = document.createElement("div");
    info.className = "item-info";
    info.append(name, stats, actions);
    const body = document.createElement("div");
    body.className = "item-body";
    body.append(createItemIcon(item), info);
    cell.append(body);
    inventorySlots.append(cell);
  });
}

function renderHouseChestPanel() {
  if (!houseChestSlotsEl) {
    return;
  }
  houseChestSlotsEl.replaceChildren();
  const slots = Array.isArray(state.houseChestSlots)
    ? state.houseChestSlots.slice(0, HOUSE_CHEST_SLOTS)
    : [];
  while (slots.length < HOUSE_CHEST_SLOTS) {
    slots.push(null);
  }
  slots.forEach((item, slot) => {
    const cell = document.createElement("div");
    cell.className = `inventory-slot ${item ? item.rarity || "common" : "empty"}`;
    if (!item) {
      cell.textContent = slot + 1;
      houseChestSlotsEl.append(cell);
      return;
    }
    const name = document.createElement("strong");
    name.textContent = displayItemName(item);
    const stats = document.createElement("span");
    stats.className = "item-stats";
    stats.textContent = formatItemStats(item);
    const actions = document.createElement("div");
    actions.className = "item-actions";
    const takeBtn = document.createElement("button");
    takeBtn.type = "button";
    takeBtn.dataset.houseChestWithdraw = String(slot);
    takeBtn.textContent = "Take";
    actions.append(takeBtn);
    const info = document.createElement("div");
    info.className = "item-info";
    info.append(name, stats, actions);
    const body = document.createElement("div");
    body.className = "item-body";
    body.append(createItemIcon(item), info);
    cell.append(body);
    houseChestSlotsEl.append(cell);
  });
}

function renderHouseChestPanelIfOpen() {
  if (state.houseChestBuildingKey) {
    renderHouseChestPanel();
  }
}

function renderShipTerminal() {
  if (!shipTerminalPanel || !shipTerminalTitle || !shipTerminalPort || !shipTerminalList) {
    return;
  }

  if (!state.shipTerminal?.open) {
    shipTerminalPanel.classList.add("hidden");
    return;
  }

  const terminal = state.shipTerminal;
  shipTerminalTitle.textContent = `${terminal.stationName || "Station"} — Ship Terminal`;
  shipTerminalPort.textContent = "Station ship access";
  shipTerminalList.replaceChildren();

  if (!terminal.ships.length) {
    const empty = document.createElement("div");
    empty.className = "ship-terminal-empty";
    empty.textContent = "No ships registered to this account.";
    shipTerminalList.append(empty);
    return;
  }

  for (const ship of terminal.ships) {
    const row = document.createElement("div");
    row.className = `ship-terminal-row ${ship.active ? "active" : ""}`;

    const icon = createItemIcon({
      type: "ship",
      icon: "ship",
      rarity: ship.active ? "rare" : "common",
      color: ship.color
    });
    const info = document.createElement("div");
    info.className = "ship-terminal-info";

    const name = document.createElement("strong");
    name.textContent = ship.name || "Unnamed Ship";
    const stats = document.createElement("span");
    stats.className = "ship-terminal-stats";
    const status = ship.boarded
      ? "In flight"
      : ship.atTerminalPort
        ? "Ready"
        : "Stored";
    stats.textContent = [
      ship.hullClass || "ship",
      `crew ${ship.crewCapacity || 1}`,
      `hull ${Math.round(Number(ship.health) || 0)}/${Math.round(Number(ship.maxHealth) || 0)}`,
      `shield ${Math.round(Number(ship.shields) || 0)}/${Math.round(Number(ship.maxShields) || 0)}`,
      `speed ${Number(ship.speed || 0).toFixed(1)}`,
      `laser ${ship.laserTier || 1}`,
      `thrust ${ship.thrustTier || 1}`,
      status
    ].join(" · ");
    info.append(name, stats);

    const actions = document.createElement("div");
    actions.className = "ship-terminal-actions";
    const summon = document.createElement("button");
    summon.type = "button";
    summon.dataset.shipTerminalAction = "summon";
    summon.dataset.shipId = ship.id || "";
    summon.textContent = ship.atTerminalPort ? "Summoned" : "Summon";
    summon.disabled = Boolean(ship.atTerminalPort);
    const board = document.createElement("button");
    board.type = "button";
    board.dataset.shipTerminalAction = "board";
    board.dataset.shipId = ship.id || "";
    board.textContent = "Board";
    actions.append(summon, board);

    row.append(icon, info, actions);
    shipTerminalList.append(row);
  }

  const partyShips = Array.isArray(terminal.partyShips) ? terminal.partyShips : [];
  if (partyShips.length) {
    const header = document.createElement("div");
    header.className = "ship-terminal-section-header";
    header.textContent = "Party — Teleport to Crew";
    shipTerminalList.append(header);

    for (const offer of partyShips) {
      const row = document.createElement("div");
      row.className = "ship-terminal-row party";

      const icon = createItemIcon({
        type: "ship",
        icon: "ship",
        rarity: "uncommon",
        color: offer.color
      });
      const info = document.createElement("div");
      info.className = "ship-terminal-info";
      const name = document.createElement("strong");
      name.textContent = `${offer.shipName || "Ship"} — ${offer.ownerName || "Crewmate"}`;
      const stats = document.createElement("span");
      stats.className = "ship-terminal-stats";
      stats.textContent = [
        offer.hullClass || "ship",
        `crew ${offer.crewCapacity || 2}`,
        offer.deckMode ? "Interior" : "In flight"
      ].join(" · ");
      info.append(name, stats);

      const actions = document.createElement("div");
      actions.className = "ship-terminal-actions";
      const teleport = document.createElement("button");
      teleport.type = "button";
      teleport.dataset.shipTerminalAction = "boardParty";
      teleport.dataset.ownerId = offer.ownerId || "";
      teleport.textContent = "Teleport";
      actions.append(teleport);

      row.append(icon, info, actions);
      shipTerminalList.append(row);
    }
  }
}

function closeShipTerminal() {
  state.shipTerminal = null;
  shipTerminalPanel?.classList.add("hidden");
}

function showQuestOffer(payload) {
  if (!questOfferPanel) return;
  const quest = payload?.quest;
  if (!quest?.id || !quest.title) return;
  state.questOffer = { npcId: payload.npcId || null, quest };
  if (questOfferTitle) questOfferTitle.textContent = quest.title;
  if (questOfferGiver) questOfferGiver.textContent = payload.npcName ? `Offered by ${payload.npcName}` : "";
  if (questOfferSummary) {
    const line = typeof payload.offerLine === "string" ? payload.offerLine.trim() : "";
    if (line) {
      questOfferSummary.replaceChildren();
      const quote = document.createElement("em");
      quote.textContent = `“${line}”`;
      quote.style.display = "block";
      quote.style.marginBottom = "6px";
      quote.style.opacity = "0.92";
      const body = document.createElement("span");
      body.textContent = quest.summary || "";
      questOfferSummary.append(quote, body);
    } else {
      questOfferSummary.textContent = quest.summary || "";
    }
  }
  if (questOfferSteps) {
    questOfferSteps.replaceChildren();
    for (const step of quest.steps || []) {
      const li = document.createElement("li");
      li.textContent = step?.text || step?.type || "";
      questOfferSteps.append(li);
    }
  }
  if (questOfferRewards) {
    questOfferRewards.replaceChildren();
    if (Number(quest.rewardGold) > 0) {
      const g = document.createElement("span");
      g.textContent = `Reward: ${quest.rewardGold}g`;
      questOfferRewards.append(g);
    }
    if (Number(quest.rewardXp) > 0) {
      const x = document.createElement("span");
      x.textContent = `${quest.rewardXp} XP`;
      questOfferRewards.append(x);
    }
  }
  questOfferPanel.classList.remove("hidden");
}

function closeQuestOffer() {
  state.questOffer = null;
  questOfferPanel?.classList.add("hidden");
}

function showTeleportMenu(payload) {
  if (!teleportMenuPanel || !teleportMenuList) return;
  const destinations = Array.isArray(payload?.destinations) ? payload.destinations : [];
  state.teleportMenu = { open: true, destinations, fromFlight: Boolean(payload?.fromFlight) };
  if (teleportMenuTitle) teleportMenuTitle.textContent = payload?.title || "Teleport";
  teleportMenuList.replaceChildren();
  if (!destinations.length) {
    const empty = document.createElement("div");
    empty.className = "ship-terminal-empty";
    empty.textContent = "No destinations available from here.";
    teleportMenuList.append(empty);
  } else {
    for (const dest of destinations) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "teleport-menu-row";
      row.dataset.teleportKind = dest.kind || "";
      row.dataset.teleportId = dest.id || "";
      const swatch = document.createElement("span");
      swatch.className = "teleport-menu-swatch";
      swatch.style.background = dest.color || "#67f0ff";
      const label = document.createElement("div");
      label.className = "teleport-menu-label";
      const strong = document.createElement("strong");
      strong.textContent = dest.label || "Destination";
      const sub = document.createElement("span");
      sub.textContent = dest.sublabel || "";
      label.append(strong, sub);
      const dist = document.createElement("span");
      dist.className = "teleport-menu-dist";
      dist.textContent = Number.isFinite(Number(dest.dist)) && dest.dist > 0 ? `${dest.dist} tiles` : "";
      row.append(swatch, label, dist);
      teleportMenuList.append(row);
    }
  }
  teleportMenuPanel.classList.remove("hidden");
}

function closeTeleportMenu() {
  state.teleportMenu = null;
  teleportMenuPanel?.classList.add("hidden");
}

function renderShop() {
  if (!shopPanel || !shopBuyList || !shopSellList || !shopGold || !shopTitle) {
    return;
  }

  if (!state.shop?.open) {
    shopPanel.classList.add("hidden");
    return;
  }

  const gold = Number.isFinite(state.shop.gold) ? state.shop.gold : state.gold;
  shopTitle.textContent =
    state.shop.shopType === "ship"
      ? `${state.shop.buildingName || state.shop.name} — Shipworks`
      : state.shop.shopType === "arms"
        ? `${state.shop.buildingName || state.shop.name} — Armoury`
      : state.shop.shopType === "stims"
        ? `${state.shop.buildingName || state.shop.name} — Clinic`
      : state.shop.shopType === "parts"
        ? `${state.shop.buildingName || state.shop.name} — Parts`
      : state.shop.shopType === "furniture"
        ? `${state.shop.buildingName || state.shop.name} — Workshop`
      : state.shop.shopType === "trade"
        ? `${state.shop.buildingName || state.shop.name} — Bazaar`
        : state.shop.shopType === "pub"
          ? `${state.shop.buildingName || state.shop.name} — Lounge`
          : state.shop.isPub && state.shop.buildingName
        ? `${state.shop.buildingName} Taproom`
        : state.shop.buildingName
          ? `${state.shop.buildingName} Shelf`
          : state.shop.name;
  shopGold.textContent = `${gold || 0} gold`;
  shopBuyList.replaceChildren();
  shopSellList.replaceChildren();

  for (const item of state.shop.stock || []) {
    const row = createShopRow(item, `${item.price || 1}g`, "Buy");
    const button = row.querySelector("button");
    button.dataset.shopAction = "buy";
    button.dataset.templateId = item.templateId;
    button.disabled = (state.gold || 0) < (item.price || 1);
    shopBuyList.append(row);
  }

  if (!state.shop.stock?.length) {
    const empty = document.createElement("div");
    empty.className = "shop-row empty";
    empty.textContent = "No stock";
    shopBuyList.append(empty);
  }

  let sellCount = 0;
  state.inventory.forEach((item, slot) => {
    if (!item) {
      return;
    }
    sellCount += 1;
    const price = Math.max(1, Math.floor((Number(item.value) || 1) * 0.5));
    const row = createShopRow(item, `${price}g`, "Sell");
    const button = row.querySelector("button");
    button.dataset.shopAction = "sell";
    button.dataset.slot = String(slot);
    shopSellList.append(row);
  });

  if (!sellCount) {
    const empty = document.createElement("div");
    empty.className = "shop-row empty";
    empty.textContent = "Nothing to sell";
    shopSellList.append(empty);
  }
}

function createShopRow(item, priceText, actionText) {
  const row = document.createElement("div");
  row.className = `shop-row ${item.rarity || "common"}`;
  const name = document.createElement("strong");
  name.textContent = displayItemName(item);
  const stats = document.createElement("span");
  stats.className = "item-stats";
  stats.textContent = [formatItemStats(item), priceText].filter(Boolean).join(" · ");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = actionText;
  row.append(createItemIcon(item), name, stats, button);
  return row;
}

function closeShop() {
  state.shop = null;
  shopPanel?.classList.add("hidden");
}

function renderNearbyLoot() {
  const self = state.players.get(state.selfId);
  if (!self) {
    nearbyLoot.textContent = "Nothing nearby";
    return;
  }

  const nearbyItems = state.groundItems
    .filter((ground) => Math.hypot(ground.x - self.x, ground.y - self.y) <= 2.2)
    .slice(0, 3);
  const nearbyChests = state.chests
    .filter((chest) => !chest.opened && Math.hypot(chest.x - self.x, chest.y - self.y) <= 2.2)
    .slice(0, 2);

  nearbyLoot.replaceChildren();
  const label = document.createElement("span");
  label.textContent = "Nearby";
  nearbyLoot.append(label);

  if (nearbyChests.length === 0 && nearbyItems.length === 0) {
    const empty = document.createElement("strong");
    empty.textContent = "Nothing to pick up";
    nearbyLoot.append(empty);
    return;
  }

  for (const chest of nearbyChests) {
    const row = document.createElement("strong");
    row.textContent = `Chest ${Math.round(chest.x)}, ${Math.round(chest.y)}`;
    nearbyLoot.append(row);
  }
  for (const ground of nearbyItems) {
    const row = document.createElement("strong");
    row.textContent = displayItemName(ground.item) || "Loot";
    nearbyLoot.append(row);
  }
}

function createItemIcon(item) {
  const icon = document.createElement("span");
  icon.className = `item-icon ${displayItemIconClass(item)}`;
  icon.style.setProperty("--item-color", rarityIconColor(item.rarity));
  return icon;
}

function itemActionButton(action, slot, label, equipmentSlot = null) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.inventoryAction = action;
  button.dataset.slot = String(slot);
  if (equipmentSlot) {
    button.dataset.equipmentSlot = equipmentSlot;
  }
  button.textContent = label;
  return button;
}

function formatItemStats(item) {
  const labels = {
    damage: "dmg",
    strength: "str",
    armour: "arm",
    health: "hp",
    speed: "spd",
    healing: "heal"
  };
  return Object.entries(item.stats || {})
    .filter(([, value]) => value)
    .map(([key, value]) => `+${value} ${labels[key] || key}`)
    .join(" ");
}

function closeHouseChestSection() {
  state.houseChestSlots = null;
  state.houseChestBuildingKey = null;
  houseChestSection?.classList.add("hidden");
}

/** Close whichever window is open (one per press). Returns true if something was closed. */
function closeTopWindow() {
  if (state.teleportMenu) { closeTeleportMenu(); return true; }
  if (state.shipTerminal) { closeShipTerminal(); return true; }
  if (state.shop) { closeShop(); return true; }
  if (state.activeWindow === "craft") { closeCraftPanel(); return true; }
  if (state.activeWindow === "professions") { closeProfessionsPanel(); return true; }
  if (state.activeWindow === "groupDungeonOffer") { closeGroupDungeonOffer(); return true; }
  if (["equipment", "bags", "quests", "trader", "talent"].includes(state.activeWindow)) {
    setActiveGameWindow(null);
    return true;
  }
  return false;
}

function toggleGameWindow(windowName) {
  setActiveGameWindow(state.activeWindow === windowName ? null : windowName);
}

function setActiveGameWindow(windowName) {
  closeBuyHousePanel();
  if (windowName !== "bags") {
    closeHouseChestSection();
  }
  state.activeWindow = windowName;
  equipmentPanel.classList.toggle("hidden", windowName !== "equipment");
  bagsPanel.classList.toggle("hidden", windowName !== "bags");
  questPanel?.classList.toggle("hidden", windowName !== "quests");
  traderPanel.classList.toggle("hidden", windowName !== "trader");
  talentPanel.classList.toggle("hidden", windowName !== "talent");
  equipmentButton.classList.toggle("selected", windowName === "equipment");
  bagsButton.classList.toggle("selected", windowName === "bags");
  questsButton?.classList.toggle("selected", windowName === "quests");
  if (windowName === "equipment") renderEquipment();
  if (windowName === "talent") renderTalentPanel();
  if (windowName === "quests") renderQuestPanel();
  if (windowName !== "trader") {
    state.traderNpcId = null;
    state.traderItems = [];
  }
  if (!windowName) clearMovementInput();
}

function tryOpenTraderAtClick(worldX, worldY) {
  const self = state.players.get(state.selfId);
  if (!self) return false;
  for (const npc of state.npcs.values()) {
    if (!npc.isTrader || npc.wandersToPlayer) continue;
    const nx = Number.isFinite(npc.renderX) ? npc.renderX : npc.x;
    const ny = Number.isFinite(npc.renderY) ? npc.renderY : npc.y;
    if (Math.hypot(nx - worldX, ny - worldY) > TRADER_CLICK_HIT_RADIUS) continue;
    const sx = Number.isFinite(self.renderX) ? self.renderX : self.x;
    const sy = Number.isFinite(self.renderY) ? self.renderY : self.y;
    if (Math.hypot(nx - sx, ny - sy) > TRADER_CLICK_PLAYER_RADIUS) continue;
    send({ type: "traderOpen", npcId: npc.id });
    return true;
  }
  return false;
}

function renderQuestPanel() {
  if (!questList) return;
  questList.replaceChildren();
  const quests = Array.isArray(state.quests) ? state.quests : [];
  if (!quests.length) {
    const empty = document.createElement("div");
    empty.className = "quest-empty";
    empty.textContent = "No active quests. Speak to people marked with ! or contract officers on stations.";
    questList.append(empty);
    return;
  }
  const active = quests.filter((quest) => !quest.completed);
  const completed = quests.filter((quest) => quest.completed);
  for (const quest of [...active, ...completed]) {
    const card = document.createElement("section");
    card.className = `quest-card${quest.completed ? " completed" : ""}`;
    const head = document.createElement("div");
    head.className = "quest-card-head";
    const title = document.createElement("strong");
    title.textContent = quest.title || "Quest";
    const stateText = document.createElement("span");
    stateText.textContent = quest.completed ? "Complete" : "Active";
    head.append(title, stateText);

    const summary = document.createElement("p");
    summary.className = "quest-summary";
    summary.textContent = quest.summary || "";

    const objective = document.createElement("div");
    objective.className = "quest-objective";
    const obj = quest.objective;
    objective.textContent = quest.completed
      ? `Reward claimed: ${Number(quest.rewardXp) || 0} XP, ${Number(quest.rewardGold) || 0}g`
      : `${obj?.text || "Continue the quest"}${obj?.progressText ? ` (${obj.progressText})` : ""}`;

    card.append(head, summary, objective);
    if (!quest.completed) {
      const actions = document.createElement("div");
      actions.className = "quest-actions";
      const abandon = document.createElement("button");
      abandon.type = "button";
      abandon.className = "window-close";
      abandon.dataset.abandonQuest = quest.id;
      abandon.textContent = "Abandon";
      actions.append(abandon);
      card.append(actions);
    }
    questList.append(card);
  }
}

function renderTraderStock() {
  traderStock.replaceChildren();
  const self = state.players.get(state.selfId);
  const playerGold = self?.gold ?? 0;
  for (const entry of state.traderItems) {
    const row = document.createElement("div");
    row.className = `trader-item ${entry.item.rarity || "common"}${entry.sold ? " sold" : ""}`;

    const icon = createItemIcon(entry.item);
    const info = document.createElement("div");
    info.className = "trader-item-info";
    const name = document.createElement("strong");
    name.textContent = displayItemName(entry.item);
    const stats = document.createElement("span");
    stats.className = "item-stats";
    stats.textContent = formatItemStats(entry.item);
    info.append(name, stats);

    const right = document.createElement("div");
    right.style.display = "flex";
    right.style.alignItems = "center";
    right.style.gap = "8px";
    const price = document.createElement("span");
    price.className = "trader-item-price";
    price.textContent = `${entry.price}g`;
    right.append(price);

    if (!entry.sold) {
      const buyBtn = document.createElement("button");
      buyBtn.type = "button";
      buyBtn.dataset.traderBuy = String(entry.index);
      buyBtn.textContent = "Buy";
      buyBtn.disabled = playerGold < entry.price;
      buyBtn.className = "window-close";
      right.append(buyBtn);
    } else {
      const soldLabel = document.createElement("span");
      soldLabel.textContent = "Sold";
      soldLabel.style.color = "var(--muted)";
      right.append(soldLabel);
    }

    row.append(icon, info, right);
    traderStock.append(row);
  }
}

function renderTraderSellSlots() {
  traderSellSlots.replaceChildren();
  state.inventory.forEach((item, slot) => {
    const cell = document.createElement("div");
    cell.className = `inventory-slot ${item ? item.rarity || "common" : "empty"}`;
    if (!item) {
      cell.textContent = slot + 1;
      traderSellSlots.append(cell);
      return;
    }
    const icon = createItemIcon(item);
    const name = document.createElement("strong");
    name.textContent = displayItemName(item);
    const stats = document.createElement("span");
    stats.className = "item-stats";
    stats.textContent = formatItemStats(item);
    const sellPrice = document.createElement("span");
    sellPrice.className = "sell-price";
    sellPrice.textContent = `Sell: ${itemSellPrice(item)}g`;
    const actions = document.createElement("div");
    actions.className = "item-actions";
    const sellBtn = document.createElement("button");
    sellBtn.type = "button";
    sellBtn.dataset.traderSell = String(slot);
    sellBtn.textContent = "Sell";
    actions.append(sellBtn);
    cell.append(icon, name, stats, sellPrice, actions);
    traderSellSlots.append(cell);
  });
}

function itemSellPrice(item) {
  if (!item) return 0;
  return Math.max(1, Math.floor((Number(item.value) || 1) * 0.5));
}

function requestVisibleChunks() {
  if (!state.joined) {
    return;
  }

  const zoom = getEffectiveWorldZoom(state.players.get(state.selfId));
  const widthTiles = is3DActive() ? VIEW_3D_TILES * 2 : Math.ceil(canvas.width / (TILE_SIZE * zoom));
  const heightTiles = is3DActive() ? VIEW_3D_TILES * 2 : Math.ceil(canvas.height / (TILE_SIZE * zoom));
  const centerTileX = Math.floor(state.camera.x / TILE_SIZE);
  const centerTileY = Math.floor(state.camera.y / TILE_SIZE);
  const padChunks = isNauticalWorld() ? 5 : 1;
  const centerCx = Math.floor(centerTileX / CHUNK_SIZE);
  const centerCy = Math.floor(centerTileY / CHUNK_SIZE);
  const minCx = Math.floor((centerTileX - widthTiles / 2) / CHUNK_SIZE) - padChunks;
  const maxCx = Math.floor((centerTileX + widthTiles / 2) / CHUNK_SIZE) + padChunks;
  const minCy = Math.floor((centerTileY - heightTiles / 2) / CHUNK_SIZE) - padChunks;
  const maxCy = Math.floor((centerTileY + heightTiles / 2) / CHUNK_SIZE) + padChunks;
  const chunks = [];

  for (let cy = minCy; cy <= maxCy; cy += 1) {
    for (let cx = minCx; cx <= maxCx; cx += 1) {
      const key = chunkKey(cx, cy);
      if (!state.chunks.has(key) && !state.requestedChunks.has(key)) {
        chunks.push([cx, cy]);
      }
    }
  }

  if (chunks.length > 0) {
    chunks.sort((a, b) => {
      const da = Math.hypot(a[0] - centerCx, a[1] - centerCy);
      const db = Math.hypot(b[0] - centerCx, b[1] - centerCy);
      return da - db;
    });
    const request = chunks.slice(0, MAX_CHUNKS_PER_REQUEST);
    for (const [cx, cy] of request) {
      state.requestedChunks.add(chunkKey(cx, cy));
    }
    send({ type: "requestChunks", chunks: request });
  }
}

function drawWorldHoverTooltip() {
  const t = state.hoverTooltipText;
  if (!t) return;
  const px = state.hoverTooltipX;
  const py = state.hoverTooltipY;
  const small = state.hoverTooltipSmall;
  ctx.save();
  ctx.font = small ? "10px ui-sans-serif, system-ui" : "12px ui-sans-serif, system-ui";
  const padX = small ? 6 : 8;
  const padY = small ? 4 : 5;
  const h = small ? 18 : 22;
  const w = ctx.measureText(t).width + padX * 2;
  let bx = px + 14;
  let by = py + 18;
  if (bx + w > canvas.width - 4) bx = canvas.width - w - 4;
  if (by + h > canvas.height - 4) by = py - h - 10;
  bx = Math.max(4, bx);
  by = Math.max(4, by);
  ctx.fillStyle = "rgba(12, 18, 14, 0.92)";
  ctx.strokeStyle = "rgba(110, 207, 141, 0.65)";
  ctx.lineWidth = 1;
  roundedRect(bx, by, w, h, small ? 3 : 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#dff7e8";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(t, bx + padX, by + h / 2);
  ctx.restore();
}

function drawFountainTossFx(halfW, halfH) {
  const toss = state.fountainToss;
  if (!toss) return;
  const now = performance.now();
  if (now >= toss.until) {
    state.fountainToss = null;
    return;
  }
  const self = state.players.get(state.selfId);
  if (!self) return;
  const span = Math.max(120, toss.until - toss.start);
  const u = Math.min(1, (now - toss.start) / span);
  const sx = self.renderX * TILE_SIZE - state.camera.x + halfW;
  const sy = self.renderY * TILE_SIZE - state.camera.y + halfH - 18;
  const ex = toss.tx * TILE_SIZE - state.camera.x + halfW;
  const ey = toss.ty * TILE_SIZE - state.camera.y + halfH - 16;
  const x = sx + (ex - sx) * u;
  const y = sy + (ey - sy) * u - Math.sin(u * Math.PI) * 40;
  ctx.save();
  ctx.fillStyle = "#ffd166";
  ctx.strokeStyle = "rgba(40,30,10,0.55)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

const SHIP_RADAR_RANGE_TILES = 180;

function radarPoint(cx, cy, x, y, radius) {
  const dx = Number(x) - cx;
  const dy = Number(y) - cy;
  const dist = Math.hypot(dx, dy);
  const clamped = Math.min(dist, SHIP_RADAR_RANGE_TILES);
  const angle = Math.atan2(dy, dx);
  return {
    x: Math.cos(angle) * (clamped / SHIP_RADAR_RANGE_TILES) * radius,
    y: Math.sin(angle) * (clamped / SHIP_RADAR_RANGE_TILES) * radius,
    edge: dist > SHIP_RADAR_RANGE_TILES
  };
}

function drawGunnerMissileTarget() {
  const self = state.players.get(state.selfId);
  if (!self?.ship?.boarded || self.ship.stationRole !== "gunner") return;
  if (state.input.weaponMode !== "missile") return;

  // Find nearest mob visible on screen — prefer ship pirates.
  let target = null;
  let bestDist = Infinity;
  const sx = self.ship.worldX ?? self.x;
  const sy = self.ship.worldY ?? self.y;
  for (const mob of state.mobs.values()) {
    if (!mob) continue;
    const mx = mob.renderX ?? mob.x;
    const my = mob.renderY ?? mob.y;
    const d = Math.hypot(mx - sx, my - sy);
    if (target === null || (mob.isShipPirate && !target.isShipPirate) || d < bestDist) {
      target = mob;
      bestDist = d;
    }
  }
  if (!target) return;

  const pt = worldToScreenPoint(target.renderX ?? target.x, target.renderY ?? target.y);
  const now = performance.now();
  const pulse = 0.65 + Math.sin(now / 180) * 0.35;
  const r = 20 + Math.sin(now / 220) * 4;
  ctx.save();
  ctx.translate(pt.x, pt.y);
  ctx.globalAlpha = pulse;
  ctx.strokeStyle = "#ff7b3a";
  ctx.lineWidth = 2;
  // Diamond reticle
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r, 0);
  ctx.lineTo(0, r);
  ctx.lineTo(-r, 0);
  ctx.closePath();
  ctx.stroke();
  // Corner ticks
  const tick = 6;
  const g = r * 0.7;
  for (const [dx, dy] of [[-g, -g], [g, -g], [g, g], [-g, g]]) {
    ctx.beginPath();
    ctx.moveTo(dx - tick * Math.sign(dx), dy);
    ctx.lineTo(dx, dy);
    ctx.lineTo(dx, dy - tick * Math.sign(dy));
    ctx.stroke();
  }
  ctx.restore();
}

function drawRadarBlip(cx, cy, x, y, radius, draw) {
  if (!Number.isFinite(Number(x)) || !Number.isFinite(Number(y))) return;
  const p = radarPoint(cx, cy, Number(x), Number(y), radius);
  ctx.save();
  ctx.translate(p.x, p.y);
  if (p.edge) {
    ctx.globalAlpha = 0.72;
  }
  draw(p);
  ctx.restore();
}

function drawShipRadar() {
  const self = state.players.get(state.selfId);
  if (!self?.ship?.boarded || !isShipNavWorld()) return;
  const center = shipCenter(self.ship, self);
  const cx = Number(center.x);
  const cy = Number(center.y);
  if (!Number.isFinite(cx) || !Number.isFinite(cy)) return;

  const size = Math.max(132, Math.min(178, Math.floor(Math.min(canvas.width, canvas.height) * 0.23)));
  const pad = 14;
  const x = canvas.width - size - pad;
  const y = pad;
  const radius = size / 2 - 15;
  const now = performance.now();

  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(3, 10, 18, 0.78)";
  ctx.strokeStyle = "rgba(103, 240, 255, 0.55)";
  ctx.lineWidth = 1.5;
  roundedRect(0, 0, size, size, 8);
  ctx.fill();
  ctx.stroke();

  ctx.translate(size / 2, size / 2 + 4);
  ctx.strokeStyle = "rgba(103, 240, 255, 0.18)";
  ctx.lineWidth = 1;
  for (const rr of [0.33, 0.66, 1]) {
    ctx.beginPath();
    ctx.arc(0, 0, radius * rr, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-radius, 0);
  ctx.lineTo(radius, 0);
  ctx.moveTo(0, -radius);
  ctx.lineTo(0, radius);
  ctx.stroke();

  ctx.save();
  ctx.rotate(Number(self.ship.facing) || 0);
  ctx.fillStyle = "#67f0ff";
  ctx.strokeStyle = "rgba(2, 8, 14, 0.9)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, 0);
  ctx.lineTo(-7, -6);
  ctx.lineTo(-4, 0);
  ctx.lineTo(-7, 6);
  ctx.closePath();
  ctx.stroke();
  ctx.fill();
  ctx.restore();

  for (const obj of state.spaceObjects.values()) {
    const kind = obj?.kind || obj?.type;
    if (kind === "lane" || kind === "ship-port" || kind === "ship-console" || kind === "sci-shop-terminal") continue;
    drawRadarBlip(cx, cy, obj.x, obj.y, radius, () => {
      if (kind === "planet") {
        ctx.fillStyle = obj.color || obj.surfacePrimary || "#8bd346";
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      if (kind === "asteroid_field") {
        ctx.fillStyle = "rgba(190, 205, 220, 0.82)";
        ctx.fillRect(-2.5, -2.5, 5, 5);
        return;
      }
      if (kind === "station" || kind === "station-core" || kind === "station-plaza") {
        ctx.fillStyle = "#67f0ff";
        ctx.fillRect(-4, -4, 8, 8);
        return;
      }
      ctx.fillStyle = "rgba(126, 200, 255, 0.7)";
      ctx.fillRect(-2, -2, 4, 4);
    });
  }

  for (const mob of state.mobs.values()) {
    if (!mob?.isShipPirate) continue;
    drawRadarBlip(cx, cy, mob.renderX ?? mob.x, mob.renderY ?? mob.y, radius, () => {
      const pulse = 0.75 + Math.sin(now / 180) * 0.2;
      ctx.fillStyle = mob.isBoss ? "#ffcf6b" : `rgba(255, 107, 138, ${pulse})`;
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(5, 4);
      ctx.lineTo(-5, 4);
      ctx.closePath();
      ctx.fill();
    });
  }

  for (const player of state.players.values()) {
    if (!player || player.id === state.selfId || !player.ship?.boarded) continue;
    const pc = shipCenter(player.ship, player);
    drawRadarBlip(cx, cy, pc.x, pc.y, radius, () => {
      ctx.fillStyle = "#8fe388";
      ctx.beginPath();
      ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#d8fbff";
  ctx.font = "bold 10px ui-sans-serif, system-ui";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("RADAR", x + 10, y + 8);
  ctx.fillStyle = "rgba(216,251,255,0.72)";
  ctx.font = "9px ui-sans-serif, system-ui";
  ctx.fillText(`${SHIP_RADAR_RANGE_TILES} tiles`, x + 10, y + 22);
  ctx.restore();
}

function drawWarpHud() {
  if (!isSelfFlyingShip()) {
    state.warpButtonRect = null;
    return;
  }
  const self = state.players.get(state.selfId);
  const role = self?.ship?.stationRole;
  // Boats have no warp drive: on the ocean the button only answered "can't teleport here".
  if ((self?.ship?.deckMode && !isPilotShipRole(role)) || isNauticalHull(self?.ship?.hullClass)) {
    state.warpButtonRect = null;
    return;
  }

  const size = Math.max(132, Math.min(178, Math.floor(Math.min(canvas.width, canvas.height) * 0.23)));
  const pad = 14;
  const bx = canvas.width - size - pad;
  const by = size + pad + 10;
  const bw = size;
  const bh = 38;
  state.warpButtonRect = { x: bx, y: by, w: bw, h: bh };

  const now = performance.now();
  const pulse = 0.72 + Math.sin(now / 480) * 0.18;
  const charging = Boolean(state.warpAnimation && (now - state.warpAnimation.startedAt) < state.warpAnimation.duration * 0.5);

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  ctx.fillStyle = charging ? `rgba(180,120,255,${pulse * 0.95})` : `rgba(3,10,18,0.82)`;
  ctx.strokeStyle = charging ? "#cc88ff" : "rgba(103,240,255,0.70)";
  ctx.lineWidth = 2;
  roundedRect(bx, by, bw, bh, 7);
  ctx.fill();
  ctx.stroke();

  // Animated glow lines inside button
  if (!charging) {
    for (let i = 0; i < 3; i += 1) {
      const lx = bx + 10 + ((now / 320 + i * 28) % (bw - 20));
      ctx.strokeStyle = `rgba(103,240,255,${0.12 + i * 0.06})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lx, by + 10);
      ctx.lineTo(lx + 8, by + bh - 10);
      ctx.stroke();
    }
  }

  // Icon: three horizontal speed-lines converging to a point on right side
  const iconX = bx + 16;
  const iconY = by + bh / 2;
  ctx.strokeStyle = charging ? "#ffffff" : "rgba(103,240,255,0.85)";
  ctx.lineWidth = 1.5;
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.moveTo(iconX, iconY + i * 5);
    ctx.lineTo(iconX + 14, iconY);
    ctx.stroke();
  }

  ctx.font = "bold 14px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = charging ? "#ffffff" : `rgba(103,240,255,${pulse})`;
  ctx.strokeStyle = "rgba(2,6,14,0.9)";
  ctx.lineWidth = 3;
  const label = charging ? "WARPING…" : "WARP DRIVE";
  ctx.strokeText(label, bx + bw / 2 + 8, by + bh / 2);
  ctx.fillText(label, bx + bw / 2 + 8, by + bh / 2);

  ctx.restore();
}

function tryWarpButtonClick(event) {
  const rect = state.warpButtonRect;
  if (!rect) return false;
  const cx = event.clientX * (canvas.width / canvas.offsetWidth);
  const cy = event.clientY * (canvas.height / canvas.offsetHeight);
  if (cx < rect.x || cx > rect.x + rect.w || cy < rect.y || cy > rect.y + rect.h) return false;
  if (state.warpAnimation) return true; // button disabled while animating
  send({ type: "teleportMenuOpen", fromFlight: true });
  return true;
}

function drawWarpAnimation() {
  const anim = state.warpAnimation;
  if (!anim) return;

  const now = performance.now();
  const elapsed = now - anim.startedAt;
  const duration = Math.max(1200, Number(anim.duration) || 2200);
  const pct = Math.min(1, elapsed / duration);

  if (pct >= 1) {
    state.warpAnimation = null;
    return;
  }

  const color = anim.color || "#67f0ff";
  const rgb = hexToRgb(color);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  const chargeMs = 520;
  const emergeMs = 760;
  const tunnelStart = Math.min(chargeMs, duration * 0.32);
  const emergeStart = Math.max(tunnelStart + 1, duration - emergeMs);
  const chargeT = Math.min(1, elapsed / tunnelStart);
  const tunnelT = elapsed < tunnelStart ? 0 : elapsed < emergeStart ? 1 : Math.max(0, 1 - (elapsed - emergeStart) / Math.max(1, duration - emergeStart));
  const emergeT = elapsed < emergeStart ? 0 : Math.min(1, (elapsed - emergeStart) / Math.max(1, duration - emergeStart));

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  // Dark overlay builds up during charge
  const overlayAlpha = chargeT < 1 ? chargeT * 0.55 : 0.55 + emergeT * 0.45;
  ctx.fillStyle = `rgba(2,4,12,${overlayAlpha})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (tunnelT > 0 && emergeT < 1) {
    // Streaking star lines — speed increases in tunnel phase
    const streak = tunnelT < 1 ? tunnelT : Math.max(0, 1 - emergeT * 1.4);
    const numStars = 80;
    const rng = mulberry32(99271);
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (let i = 0; i < numStars; i += 1) {
      const angle = rng() * Math.PI * 2;
      const baseR = 20 + rng() * 180;
      const len = streak * (60 + rng() * 220);
      const alpha = streak * (0.35 + rng() * 0.55);
      const lineColor = rng() < 0.3 ? `rgba(${rgb},${alpha})` : `rgba(200,230,255,${alpha})`;
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 0.8 + rng() * 1.6;
      const ox = Math.cos(angle);
      const oy = Math.sin(angle);
      ctx.beginPath();
      ctx.moveTo(cx + ox * baseR, cy + oy * baseR);
      ctx.lineTo(cx + ox * (baseR + len), cy + oy * (baseR + len));
      ctx.stroke();
    }
    ctx.restore();

    // Tunnel rings
    const ringAlpha = streak * 0.7;
    ctx.strokeStyle = `rgba(${rgb},${ringAlpha})`;
    for (let i = 0; i < 5; i += 1) {
      const r = 40 + i * 55 + ((elapsed * 0.4) % 55);
      ctx.lineWidth = 2 - i * 0.3;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Bright core flash
    if (tunnelT > 0.3 && tunnelT < 0.85) {
      const flashPct = (tunnelT - 0.3) / 0.55;
      const flash = Math.sin(flashPct * Math.PI);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120 * flash);
      g.addColorStop(0, `rgba(255,255,255,${flash * 0.85})`);
      g.addColorStop(0.35, `rgba(${rgb},${flash * 0.55})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.globalCompositeOperation = "screen";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
    }
  }

  // Destination label fades in during emerge
  if (emergeT > 0.3) {
    const labelAlpha = Math.min(1, (emergeT - 0.3) / 0.5);
    ctx.font = "bold 22px ui-sans-serif, system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = `rgba(${rgb},${labelAlpha * 0.9})`;
    ctx.strokeStyle = `rgba(2,6,14,${labelAlpha * 0.85})`;
    ctx.lineWidth = 4;
    ctx.strokeText(anim.destinationName.toUpperCase(), cx, cy - 28);
    ctx.fillText(anim.destinationName.toUpperCase(), cx, cy - 28);
    ctx.font = "12px ui-sans-serif, system-ui";
    ctx.fillStyle = `rgba(200,240,255,${labelAlpha * 0.72})`;
    ctx.fillText("WARP COMPLETE", cx, cy - 6);
  }

  ctx.restore();
}

function mulberry32(seed) {
  let s = seed >>> 0;
  return function () {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function draw() {
  ctx.imageSmoothingEnabled = false;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  /** Solid fill so zoomed-out letterboxing matches the game frame (no “inner screen” seam). */
  ctx.fillStyle = state.worldTheme === SCI_FI_THEME
    ? "#02050d"
    : state.worldTheme === ALIEN_THEME
      ? "#07111a"
      : state.worldTheme === DUNGEON_THEME
        ? "#000000"
        : state.worldTheme === NAUTICAL_THEME
          ? "#1f5a82"
        : "#132118";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (!state.joined) {
    drawTitleWorld();
    drawDebugHud();
    return;
  }

  const selfForZoom = state.players.get(state.selfId);
  const zoom = getEffectiveWorldZoom(selfForZoom);
  const viewRotation = Number(state.camera.rotation) || 0;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  ctx.save();
  ctx.translate(halfW, halfH);
  ctx.scale(zoom, zoom);
  if (viewRotation) {
    ctx.rotate(viewRotation);
  }
  ctx.translate(-halfW, -halfH);

  drawWorld();
  drawPortals();
  drawWaypointObelisks();
  drawResourceNodes();
  drawCraftStations();
  drawCaravans();
  drawPlayers();
  drawUpperDeckLayer();
  drawFountainTossFx(halfW, halfH);
  drawTreeCanopies();
  drawCombatFx();
  drawTalentSpellFx();
  drawLevelUpFx();

  ctx.restore();
  // Lighting overlay runs in screen space so it always covers the full viewport,
  // even when the player has zoomed out and the scaled world doesn't fill the canvas.
  drawLighting();
  drawQuestHelperArrow();
  drawFletchingMinigameOverlay();
  drawGatherProgressOverlay();
  drawArrowCarryHud();
  drawPortalTransitionOverlay();
  drawPubPassoutOverlay();
  drawIntimateBlackoutOverlay();
  drawShipRadar();
  drawWarpHud();
  drawWarpAnimation();
  drawGunnerMissileTarget();
  drawWorldHoverTooltip();
  if (globalThis.BalathorMinigames) {
    BalathorMinigames.drawOverlay();
  }
  if (state.menuOpen) {
    syncMenuSessionInfo();
  }
  drawDebugHud();
}

function worldToScreenPoint(worldX, worldY) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const zoom = getEffectiveWorldZoom();
  const dx = worldX * TILE_SIZE - state.camera.x;
  const dy = worldY * TILE_SIZE - state.camera.y;
  const rotation = Number(state.camera.rotation) || 0;
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  return {
    x: (dx * cos - dy * sin) * zoom + halfW,
    y: (dx * sin + dy * cos) * zoom + halfH
  };
}

// Beyond this player->objective distance (tiles) the objective is treated as
// belonging to another world (worlds live in disjoint coordinate ranges), so
// the arrow is hidden rather than pointing in a meaningless direction.
const QUEST_ARROW_MAX_WORLD_DISTANCE = 1400;

// Resolve the world-space destination for a quest's active step. Talk steps
// prefer the live NPC position (givers can move) and fall back to the step's
// map marker; kill/location steps use the marker. Returns null when the step
// genuinely has no location (so the arrow can hide gracefully).
function questObjectiveDestination(quest) {
  const obj = quest?.objective;
  if (!obj) return null;
  if (obj.type === "talk" && obj.npcId) {
    const npc = state.npcs.get(obj.npcId);
    if (npc) {
      const nx = Number.isFinite(npc.renderX) ? npc.renderX : npc.x;
      const ny = Number.isFinite(npc.renderY) ? npc.renderY : npc.y;
      if (Number.isFinite(nx) && Number.isFinite(ny)) return { x: nx, y: ny };
    }
  }
  const target = obj.target;
  if (target && Number.isFinite(Number(target.x)) && Number.isFinite(Number(target.y))) {
    return { x: Number(target.x), y: Number(target.y) };
  }
  return null;
}

// Pick the nearest in-world quest objective with a usable destination. Picking
// the closest (instead of the first in the list) keeps the arrow pointed at the
// objective the player can actually reach in the current world, and the
// distance filter drops objectives that live in another world.
function getTrackedQuestObjective() {
  const quests = Array.isArray(state.quests) ? state.quests : [];
  const self = state.players.get(state.selfId);
  const px = self ? (Number.isFinite(self.renderX) ? self.renderX : self.x) : 0;
  const py = self ? (Number.isFinite(self.renderY) ? self.renderY : self.y) : 0;
  let best = null;
  let bestDist = Infinity;
  for (const quest of quests) {
    if (quest.completed) continue;
    const dest = questObjectiveDestination(quest);
    if (!dest) continue;
    const dist = Math.hypot(dest.x - px, dest.y - py);
    if (dist > QUEST_ARROW_MAX_WORLD_DISTANCE) continue;
    if (dist < bestDist) {
      bestDist = dist;
      best = { quest, dest };
    }
  }
  return best;
}

function drawQuestHelperArrow() {
  if (!state.joined || state.menuOpen) return;
  const tracked = getTrackedQuestObjective();
  if (!tracked) return;
  const { quest, dest } = tracked;

  const sx = Number(dest.x);
  const sy = Number(dest.y);
  const screen = worldToScreenPoint(sx, sy);
  const margin = 44;
  const inside =
    screen.x >= margin &&
    screen.x <= canvas.width - margin &&
    screen.y >= margin &&
    screen.y <= canvas.height - margin;

  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const dx = screen.x - halfW;
  const dy = screen.y - halfH;
  const angle = Math.atan2(dy, dx);
  const arrowX = inside ? screen.x : Math.max(margin, Math.min(canvas.width - margin, halfW + Math.cos(angle) * (halfW - margin)));
  const arrowY = inside ? screen.y : Math.max(margin, Math.min(canvas.height - margin, halfH + Math.sin(angle) * (halfH - margin)));

  ctx.save();
  ctx.translate(arrowX, arrowY);
  ctx.rotate(angle);
  ctx.fillStyle = inside ? "rgba(255, 209, 102, 0.36)" : "rgba(255, 209, 102, 0.92)";
  ctx.strokeStyle = "rgba(30, 18, 4, 0.85)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(-10, -10);
  ctx.lineTo(-5, 0);
  ctx.lineTo(-10, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (!inside) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = "11px ui-sans-serif, system-ui";
    ctx.fillStyle = "rgba(255, 245, 215, 0.95)";
    ctx.strokeStyle = "rgba(8, 6, 3, 0.88)";
    ctx.lineWidth = 3;
    const label = quest.objective?.type === "kill" ? "Quest hunt" : quest.objective?.type === "location" ? "Job site" : "Quest talk";
    ctx.strokeText(label, arrowX, arrowY + 18);
    ctx.fillText(label, arrowX, arrowY + 18);
    ctx.restore();
  }
}

function drawTitleWorld() {
  const time = performance.now() / 1000;
  for (let y = 0; y < canvas.height; y += TILE_SIZE) {
    for (let x = 0; x < canvas.width; x += TILE_SIZE) {
      const wx = Math.floor(x / TILE_SIZE);
      const wy = Math.floor(y / TILE_SIZE);
      const shimmer = hash2(wx, wy, 1) + Math.sin(time + wx * 0.2) * 0.04;
      const tile = shimmer > 0.72 ? TILE.TREE : shimmer > 0.66 ? TILE.FLOWERS : TILE.GRASS;
      drawTile(tile, x, y, wx, wy);
    }
  }
}

// Each cached chunk canvas is 512x512 RGBA (~1 MB). Keep only the most recently drawn ones:
// the cache used to grow with every chunk ever seen and could exhaust a phone's memory.
const MAX_CHUNK_CANVASES = 128;
// Chunk data far from the player is dropped (and re-requested if they come back).
const MAX_CACHED_CHUNKS = 1500;
const CHUNK_KEEP_RADIUS = 24;

function pruneFarChunks() {
  if (state.chunks.size <= MAX_CACHED_CHUNKS) return;
  const self = state.players.get(state.selfId);
  if (!self) return;
  const pcx = Math.floor(self.x / CHUNK_SIZE);
  const pcy = Math.floor(self.y / CHUNK_SIZE);
  for (const [key, chunk] of state.chunks) {
    if (Math.max(Math.abs(chunk.cx - pcx), Math.abs(chunk.cy - pcy)) > CHUNK_KEEP_RADIUS) {
      state.chunks.delete(key);
      invalidateTileChunkCache();
      chunkCanvasCache.delete(key);
    }
  }
}

function getChunkCanvas(cx, cy) {
  const key = `${cx},${cy}`;
  const cached = chunkCanvasCache.get(key);
  if (cached) {
    // Map order doubles as LRU order: move to the newest end.
    chunkCanvasCache.delete(key);
    chunkCanvasCache.set(key, cached);
    return cached;
  }
  while (chunkCanvasCache.size >= MAX_CHUNK_CANVASES) {
    chunkCanvasCache.delete(chunkCanvasCache.keys().next().value);
  }

  const oc = new OffscreenCanvas(CHUNK_SIZE * TILE_SIZE, CHUNK_SIZE * TILE_SIZE);
  const mainCtx = ctx;
  ctx = oc.getContext("2d", { alpha: false });
  ctx.imageSmoothingEnabled = false;
  for (let tly = 0; tly < CHUNK_SIZE; tly++) {
    for (let tlx = 0; tlx < CHUNK_SIZE; tlx++) {
      const wx = cx * CHUNK_SIZE + tlx;
      const wy = cy * CHUNK_SIZE + tly;
      const tile = getTile(wx, wy);
      drawTile(tile, tlx * TILE_SIZE, tly * TILE_SIZE, wx, wy);
    }
  }
  ctx = mainCtx;
  chunkCanvasCache.set(key, oc);
  return oc;
}

function drawRoadsideFeatures(minTileX, maxTileX, minTileY, maxTileY) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;

  /** Local-space bench after translate(cx, gy) + optional rotate(facing). */
  const drawBenchLocal = () => {
    ctx.fillStyle = "#4a3828";
    ctx.fillRect(-28, -8, 56, 10);
    ctx.fillStyle = "#6a5040";
    for (let i = 0; i < 5; i += 1) {
      const px = -24 + i * 10;
      ctx.fillRect(px, -18, 6, 12);
      ctx.strokeStyle = "rgba(30,22,14,0.45)";
      ctx.strokeRect(px, -18, 6, 12);
    }
    ctx.strokeStyle = "rgba(20,14,10,0.5)";
    ctx.strokeRect(-28, -8, 56, 10);
  };

  /** Upright market stall spanning `tilesWide` (hub uses 2). */
  const drawMarketStandLocal = (tilesWide = 2) => {
    const stallWpx = TILE_SIZE * Math.max(1, tilesWide);
    const pillarW = 6;
    const awningHalf = stallWpx / 2;
    drawEllipseShadow(-awningHalf + 10, 10, stallWpx + 8, 8, 0.2);
    ctx.fillStyle = "#4d3624";
    ctx.fillRect(-pillarW / 2, -2, pillarW, 10);
    ctx.fillRect(stallWpx / 2 - pillarW, -2, pillarW, 10);
    ctx.fillRect(-awningHalf + 2, -2, stallWpx - 4, 5);
    ctx.fillStyle = "#6a4830";
    const faceW = stallWpx - 8;
    ctx.fillRect(-faceW / 2, -20, faceW, 18);
    const stripe = Math.floor(faceW / 4);
    for (let si = 0; si < 4 && stripe > 3; si += 1) {
      ctx.fillStyle = si % 2 === 0 ? "#d4624a" : "#f7edd2";
      ctx.fillRect(-faceW / 2 + si * stripe, -20, stripe, 12);
    }
    ctx.strokeStyle = "rgba(24,14,10,0.45)";
    ctx.strokeRect(-faceW / 2, -20, faceW, 18);
    ctx.fillStyle = "rgba(120,92,62,0.35)";
    ctx.fillRect(-faceW / 2 + 4, -7, faceW - 8, 3);
  };

  const drawSmallTreeLocal = () => {
    drawEllipseShadow(-7, 8, 17, 5, 0.18);
    ctx.fillStyle = "#5a4028";
    ctx.fillRect(-2, -2, 4, 10);
    ctx.fillStyle = "#3d8348";
    ctx.beginPath();
    ctx.arc(0, -9, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(55,115,62,0.55)";
    ctx.beginPath();
    ctx.arc(-3, -12, 4, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawFountainSprite = (cx, gy, fwTiles = 4, fhTiles = 4) => {
    const wpx = Math.max(TILE_SIZE * 2, fwTiles * TILE_SIZE);
    const hpx = Math.max(TILE_SIZE * 2, fhTiles * TILE_SIZE);
    const rim = Math.min(22, Math.round(wpx * 0.08));
    ctx.save();
    drawEllipseShadow(cx - wpx / 2 + 6, gy + 4, wpx - 8, 14, 0.22);
    ctx.fillStyle = "#5a6278";
    ctx.beginPath();
    ctx.ellipse(cx, gy - hpx * 0.35, wpx / 2 - rim, hpx * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(26,34,52,0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "rgba(74,138,226,0.42)";
    ctx.beginPath();
    ctx.ellipse(cx, gy - hpx * 0.32, wpx / 2 - rim - 10, hpx * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(235,248,255,0.45)";
    ctx.fillRect(cx - wpx * 0.22, gy - hpx * 0.62, 5, hpx * 0.35);
    ctx.fillRect(cx + wpx * 0.14, gy - hpx * 0.58, 5, hpx * 0.3);
    ctx.fillStyle = "rgba(220,238,255,0.75)";
    ctx.beginPath();
    ctx.arc(cx, gy - hpx * 0.42, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(90,98,120,0.9)";
    for (const [ox, oy] of [
      [-wpx * 0.38, -hpx * 0.05],
      [wpx * 0.38, -hpx * 0.05],
      [-wpx * 0.38, -hpx * 0.52],
      [wpx * 0.38, -hpx * 0.52]
    ]) {
      ctx.fillRect(cx + ox - 5, gy + oy - 18, 10, 18);
    }
    ctx.restore();
  };

  /** Cute arrow-making workshop shed for the fletcher NPC. */
  const drawFletcherShedLocal = (fw = 4) => {
    const wpx = TILE_SIZE * fw;
    const half = Math.round(wpx / 2);
    const wallH = 62;
    const roofH = 30;

    // Ground shadow
    drawEllipseShadow(-half + 4, 10, wpx - 6, 14, 0.32);

    // ── Walls ────────────────────────────────────────────────────────────────
    // Back wall (plank texture)
    ctx.fillStyle = "#7a5230";
    ctx.fillRect(-half, -wallH, wpx, wallH);
    // Horizontal plank lines
    ctx.fillStyle = "#5c3d20";
    for (let row = 1; row < 5; row++) {
      ctx.fillRect(-half, -wallH + row * 13, wpx, 2);
    }
    // Subtle vertical grain highlights
    ctx.fillStyle = "rgba(255,190,110,0.07)";
    for (let col = 0; col < 7; col++) {
      ctx.fillRect(-half + 5 + col * 14, -wallH, 5, wallH);
    }

    // ── Door (left-centre) ────────────────────────────────────────────────────
    ctx.fillStyle = "#2e1a0a";
    ctx.fillRect(-18, -wallH + 14, 20, wallH - 14);
    ctx.fillStyle = "#4a2e10";
    ctx.fillRect(-17, -wallH + 15, 9, wallH - 16);
    ctx.fillStyle = "#c8a050";
    ctx.fillRect(-9, -wallH + 30, 3, 4); // door handle

    // ── Window (right) ────────────────────────────────────────────────────────
    const wx = half - 30;
    ctx.fillStyle = "#3a5c7a";
    ctx.fillRect(wx, -wallH + 14, 22, 18);
    ctx.fillStyle = "rgba(200,230,255,0.18)";
    ctx.fillRect(wx + 1, -wallH + 15, 20, 16);
    ctx.fillStyle = "#3a2818";
    ctx.fillRect(wx + 10, -wallH + 14, 2, 18); // cross
    ctx.fillRect(wx, -wallH + 22, 22, 2);

    // ── Roof (pitched) ────────────────────────────────────────────────────────
    ctx.fillStyle = "#3a2010";
    ctx.beginPath();
    ctx.moveTo(-half - 8, -wallH + 2);
    ctx.lineTo(0, -wallH - roofH);
    ctx.lineTo(half + 8, -wallH + 2);
    ctx.lineTo(half + 8, -wallH + 9);
    ctx.lineTo(0, -wallH - roofH + 7);
    ctx.lineTo(-half - 8, -wallH + 9);
    ctx.closePath();
    ctx.fill();
    // Roof shingle lines
    ctx.strokeStyle = "#281508";
    ctx.lineWidth = 1;
    for (let r = 1; r <= 3; r++) {
      const pct = r / 4;
      const lx = -half - 8 + (half + 8) * pct;
      const rx = half + 8 - (half + 8) * pct;
      const y = -wallH + 2 - (roofH - 2) * pct;
      ctx.beginPath();
      ctx.moveTo(lx, y + pct * 7);
      ctx.lineTo(rx, y + pct * 7);
      ctx.stroke();
    }
    // Ridge cap
    ctx.fillStyle = "#5c3a1c";
    ctx.fillRect(-6, -wallH - roofH - 1, 12, 4);

    // ── Sign above door ────────────────────────────────────────────────────────
    ctx.fillStyle = "#d4a052";
    ctx.fillRect(-22, -wallH - 2, 40, 11);
    ctx.strokeStyle = "#7a4c1a";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-22, -wallH - 2, 40, 11);
    ctx.fillStyle = "#3a1e08";
    ctx.font = "bold 7px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("FLETCHER", -2, -wallH + 3.5);

    // ── Workbench (front, left half) ──────────────────────────────────────────
    ctx.fillStyle = "#9a7040";
    ctx.fillRect(-half + 4, -16, Math.round(wpx * 0.48), 9);
    ctx.fillStyle = "#7a5428";
    ctx.fillRect(-half + 6, -7, 8, 8);
    ctx.fillRect(-half + 4 + Math.round(wpx * 0.48) - 10, -7, 8, 8);
    // Arrow shafts on workbench
    ctx.fillStyle = "#c8a856";
    ctx.fillRect(-half + 8, -20, 34, 2);
    ctx.fillRect(-half + 8, -17, 28, 2);
    ctx.fillStyle = "#3a2010";
    ctx.fillRect(-half + 8 + 34, -21, 5, 4);
    ctx.fillRect(-half + 8 + 28, -18, 5, 4);
    // Small tool/knife on bench
    ctx.fillStyle = "#888";
    ctx.fillRect(-half + 44, -20, 10, 2);
    ctx.fillStyle = "#5a3820";
    ctx.fillRect(-half + 52, -21, 5, 4);

    // ── Arrow bundle leaning on left wall ─────────────────────────────────────
    ctx.fillStyle = "#c8a856";
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(-half + 2 + i * 3, -48, 2, 34);
    }
    // Twine wrap
    ctx.fillStyle = "#8a5c28";
    ctx.fillRect(-half + 2, -38, 19, 3);
    ctx.fillRect(-half + 2, -26, 19, 3);
    // Arrowheads
    ctx.fillStyle = "#2a1a08";
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(-half + 2 + i * 3, -48, 2, 3);
    }

    // ── Barrel of arrow shafts (front-right) ──────────────────────────────────
    const bx = half - 18;
    const by = -3;
    ctx.fillStyle = "#6b4020";
    ctx.fillRect(bx, by - 18, 14, 18);
    ctx.fillStyle = "#4a2c10";
    ctx.fillRect(bx - 1, by - 20, 16, 3);
    ctx.fillRect(bx - 1, by - 10, 16, 2);
    ctx.fillRect(bx - 1, by - 3, 16, 2);
    // Arrow shafts sticking up
    ctx.fillStyle = "#c8a856";
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(bx + 1 + i * 2, by - 30, 1, 14);
    }
    ctx.fillStyle = "#2a1a08";
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(bx + 1 + i * 2, by - 31, 1, 2);
    }
  };

  const drawTableOutline = (cx, gy, w, shade) => {
    ctx.save();
    drawEllipseShadow(cx - w / 2, gy + 2, w + 8, 10, 0.24);
    ctx.fillStyle = shade;
    ctx.fillRect(cx - w / 2, gy - 10, w, 8);
    ctx.fillStyle = "#5c4030";
    ctx.fillRect(cx - w / 2 - 10, gy - 2, 6, 5);
    ctx.fillRect(cx + w / 2 + 6, gy - 2, 6, 5);
    ctx.restore();
  };

  for (const f of state.roadsides.values()) {
    const fw = Math.max(1, Math.floor(Number(f.footprintW) || 1));
    const fh = Math.max(1, Math.floor(Number(f.footprintH) || 1));
    if (f.x > maxTileX || f.y > maxTileY || f.x + fw - 1 < minTileX || f.y + fh - 1 < minTileY) {
      continue;
    }
    const gxCenterPx = (f.x + fw / 2) * TILE_SIZE - state.camera.x + halfW;
    const cx = Math.floor(gxCenterPx);
    const footRow = f.y + fh - 1;
    const gy = Math.floor(footRow * TILE_SIZE - state.camera.y + halfH) + TILE_SIZE - 10;
    const facing = Number.isFinite(f.facing) ? f.facing : 0;

    if (f.kind === "bench") {
      ctx.save();
      ctx.translate(cx, gy);
      /** Flip vertically so seat / legs read toward the ground tile. */
      ctx.scale(1, -1);
      ctx.translate(0, 12);
      drawBenchLocal();
      ctx.restore();
    } else if (f.kind === "market_stand") {
      const ftw = fw;
      ctx.save();
      ctx.translate(cx, gy - 2);
      ctx.rotate(facing);
      drawMarketStandLocal(ftw);
      ctx.restore();
    } else if (f.kind === "small_tree") {
      ctx.save();
      ctx.translate(cx, gy);
      drawSmallTreeLocal();
      ctx.restore();
    } else if (f.kind === "fountain") {
      drawFountainSprite(cx, gy - 4, fw, fh);
    } else if (f.kind === "table") {
      drawTableOutline(cx, gy, 38, "#7a5436");
    } else if (f.kind === "pub_table") {
      drawTableOutline(cx, gy, 44, "#6a4028");
      ctx.save();
      ctx.fillStyle = "rgba(255,220,160,0.35)";
      ctx.fillRect(cx - 8, gy - 16, 16, 5);
      ctx.restore();
    } else if (f.kind === "pub_chair") {
      ctx.save();
      drawEllipseShadow(cx - 8, gy + 2, 18, 6, 0.2);
      ctx.fillStyle = "#5a3820";
      ctx.fillRect(cx - 8, gy - 12, 16, 14);
      ctx.fillStyle = "#8a6040";
      ctx.fillRect(cx - 6, gy - 10, 12, 6);
      ctx.restore();
    } else if (f.kind === "lantern") {
      ctx.save();
      drawEllipseShadow(cx - 5, gy + 2, 12, 4, 0.22);
      const glow = 0.55 + Math.sin(performance.now() * 0.0026 + (f.x * 7 + f.y * 13)) * 0.25;
      ctx.fillStyle = "#3c2a1a";
      ctx.fillRect(cx - 2, gy - 30, 4, 32);
      ctx.fillStyle = "#2a1c10";
      ctx.fillRect(cx - 5, gy - 36, 10, 9);
      ctx.fillStyle = `rgba(255, 214, 130, ${glow.toFixed(2)})`;
      ctx.fillRect(cx - 3, gy - 34, 6, 5);
      const halo = ctx.createRadialGradient(cx, gy - 32, 1, cx, gy - 32, 16);
      halo.addColorStop(0, `rgba(255, 214, 130, ${(glow * 0.35).toFixed(2)})`);
      halo.addColorStop(1, "rgba(255, 214, 130, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(cx - 16, gy - 48, 32, 32);
      ctx.restore();
    } else if (f.kind === "flower_bed") {
      ctx.save();
      ctx.fillStyle = "#6b4a2c";
      roundedRect(cx - 14, gy - 10, 28, 12, 4);
      ctx.fill();
      ctx.strokeStyle = "#4a3018";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const blossomColors = ["#f48ab8", "#f2d46f", "#9ad1ff", "#ff9f7a", "#d8a6ff"];
      for (let i = 0; i < 5; i += 1) {
        const bx = cx - 10 + i * 5;
        const by = gy - 8 + ((i * 7 + f.x + f.y) % 3) * 2;
        ctx.fillStyle = blossomColors[(i + Math.abs(f.x + f.y)) % blossomColors.length];
        ctx.beginPath();
        ctx.arc(bx, by, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff7d8";
        ctx.fillRect(bx - 0.5, by - 0.5, 1.4, 1.4);
      }
      ctx.restore();
    } else if (f.kind === "hedge") {
      ctx.save();
      drawEllipseShadow(cx - 14, gy + 1, 30, 5, 0.18);
      ctx.fillStyle = "#3a7244";
      roundedRect(cx - 15, gy - 14, 30, 16, 7);
      ctx.fill();
      ctx.fillStyle = "rgba(110, 180, 110, 0.5)";
      ctx.beginPath();
      ctx.arc(cx - 7, gy - 11, 4, 0, Math.PI * 2);
      ctx.arc(cx + 5, gy - 12, 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(26, 56, 30, 0.6)";
      ctx.lineWidth = 1.5;
      roundedRect(cx - 15, gy - 14, 30, 16, 7);
      ctx.stroke();
      ctx.restore();
    } else if (f.kind === "planter") {
      ctx.save();
      drawEllipseShadow(cx - 7, gy + 1, 16, 4, 0.2);
      ctx.fillStyle = "#b06a3c";
      ctx.fillRect(cx - 7, gy - 8, 14, 9);
      ctx.fillStyle = "#8a4e28";
      ctx.fillRect(cx - 8, gy - 9, 16, 3);
      ctx.fillStyle = "#3d8348";
      ctx.beginPath();
      ctx.arc(cx, gy - 13, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ["#f48ab8", "#f2d46f", "#ff9f7a"][Math.abs(f.x * 3 + f.y) % 3];
      ctx.beginPath();
      ctx.arc(cx - 2, gy - 15, 2, 0, Math.PI * 2);
      ctx.arc(cx + 3, gy - 12, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (f.kind === "well") {
      ctx.save();
      drawEllipseShadow(cx - 20, gy + 2, 40, 9, 0.24);
      // Stone ring
      ctx.fillStyle = "#8a8478";
      ctx.beginPath();
      ctx.ellipse(cx, gy - 6, 19, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#2c4a66";
      ctx.beginPath();
      ctx.ellipse(cx, gy - 7, 12, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#5a554a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, gy - 6, 19, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Posts + little roof
      ctx.fillStyle = "#5a3a20";
      ctx.fillRect(cx - 16, gy - 34, 4, 28);
      ctx.fillRect(cx + 12, gy - 34, 4, 28);
      ctx.fillStyle = "#a3502e";
      ctx.beginPath();
      ctx.moveTo(cx - 22, gy - 32);
      ctx.lineTo(cx, gy - 44);
      ctx.lineTo(cx + 22, gy - 32);
      ctx.lineTo(cx + 18, gy - 28);
      ctx.lineTo(cx, gy - 39);
      ctx.lineTo(cx - 18, gy - 28);
      ctx.closePath();
      ctx.fill();
      // Rope + bucket
      ctx.strokeStyle = "#d8c8a0";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, gy - 38);
      ctx.lineTo(cx, gy - 18);
      ctx.stroke();
      ctx.fillStyle = "#6a4828";
      ctx.fillRect(cx - 4, gy - 18, 8, 6);
      ctx.restore();
    } else if (f.kind === "barrel") {
      ctx.save();
      drawEllipseShadow(cx - 7, gy + 1, 16, 5, 0.22);
      ctx.fillStyle = "#7a4e28";
      roundedRect(cx - 7, gy - 16, 14, 18, 3);
      ctx.fill();
      ctx.fillStyle = "#4a2c12";
      ctx.fillRect(cx - 8, gy - 13, 16, 2);
      ctx.fillRect(cx - 8, gy - 5, 16, 2);
      ctx.fillStyle = "rgba(255, 220, 160, 0.25)";
      ctx.fillRect(cx - 5, gy - 15, 3, 16);
      ctx.restore();
    }
  }
}

function drawPubPassoutOverlay() {
  const until = state.pubPassoutUntil || 0;
  const now = performance.now();
  if (until <= now) {
    return;
  }
  const span = until - now;
  const pulse = 0.72 + Math.sin(now / 120) * 0.06;
  const alpha = Math.min(0.9, 0.55 + (span > 2200 ? 0.28 : (3000 - span) / 3000 * 0.25));
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = `rgba(12, 10, 22, ${alpha * pulse})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(240, 232, 255, 0.72)";
  ctx.font = "600 15px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("The floor tilts…", canvas.width / 2, canvas.height * 0.42);
  ctx.font = "12px ui-sans-serif, system-ui";
  ctx.fillStyle = "rgba(240, 232, 255, 0.5)";
  ctx.fillText("…heavy boots and distant laughter …", canvas.width / 2, canvas.height * 0.48);
  ctx.restore();
}

function drawFletchingMinigameOverlay() {
  const game = state.fletchingGame;
  if (!game) return;

  const now = performance.now();
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H * 0.78;
  const barW = Math.min(280, W * 0.55);
  const barH = 24;
  const bx = cx - barW / 2;
  const by = cy - barH / 2;

  // Background panel
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "rgba(20,12,4,0.82)";
  roundRect(ctx, bx - 18, by - 34, barW + 36, barH + 56, 8);
  ctx.fill();
  ctx.strokeStyle = "#c89040";
  ctx.lineWidth = 1.5;
  roundRect(ctx, bx - 18, by - 34, barW + 36, barH + 56, 8);
  ctx.stroke();

  // Title
  ctx.fillStyle = "#e8c060";
  ctx.font = "bold 12px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const title = game.title || "Fletching";
  ctx.fillText(`${title} — step ${Math.min(game.shaft + 1, game.totalShafts)} / ${game.totalShafts}`, cx, by - 28);

  // Track background
  ctx.fillStyle = "#3a2008";
  ctx.fillRect(bx, by, barW, barH);

  // Green zone (middle window)
  const winFrac = game.windowMs / game.beatIntervalMs;
  const greenW = barW * winFrac;
  ctx.fillStyle = "rgba(60,200,80,0.55)";
  ctx.fillRect(bx + barW / 2 - greenW / 2, by, greenW, barH);
  // Perfect zone (middle half of window)
  ctx.fillStyle = "rgba(100,240,100,0.35)";
  ctx.fillRect(bx + barW / 2 - greenW / 4, by, greenW / 2, barH);

  // Needle — oscillates over beatIntervalMs
  const elapsed = now - game.beatStartedAt;
  const t = (elapsed % game.beatIntervalMs) / game.beatIntervalMs; // 0→1
  const needleX = bx + t * barW;
  ctx.fillStyle = "#fff";
  ctx.fillRect(needleX - 2, by - 2, 4, barH + 4);

  // Instruction
  ctx.fillStyle = "#c8a050";
  ctx.font = "10px monospace";
  ctx.fillText("Press [E] or [Space] in the green zone", cx, by + barH + 5);

  // Last result flash
  if (game.lastQuality) {
    const col = game.lastQuality === "perfect" ? "#80ff80" : game.lastQuality === "good" ? "#e8e060" : "#ff6060";
    const text = game.lastQuality === "perfect" ? `PERFECT! +${game.lastGold}g` : game.lastQuality === "good" ? `Good! +${game.lastGold}g` : "Miss…";
    ctx.fillStyle = col;
    ctx.font = "bold 13px monospace";
    ctx.fillText(text, cx, by - 14);
  }

  if (game.done) {
    ctx.fillStyle = "rgba(20,12,4,0.7)";
    ctx.fillRect(bx, by, barW, barH);
    ctx.fillStyle = "#80ff80";
    ctx.font = "bold 14px monospace";
    const product = game.product || "work";
    ctx.fillText(`Done! ${product} ready.`, cx, by + barH / 2 - 6);
  }

  ctx.restore();
}

function drawArrowCarryHud() {
  const self = state.players.get(state.selfId);
  if (!self || !(self.carryingArrows > 0)) return;

  const W = canvas.width;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "rgba(20,12,4,0.78)";
  const panelW = 170;
  const panelH = 28;
  const px = W / 2 - panelW / 2;
  const py = canvas.height * 0.88;
  roundRect(ctx, px, py, panelW, panelH, 6);
  ctx.fill();
  ctx.strokeStyle = "#c8a050";
  ctx.lineWidth = 1.2;
  roundRect(ctx, px, py, panelW, panelH, 6);
  ctx.stroke();

  // Arrow icon + count
  ctx.fillStyle = "#c88830";
  for (let ai = 0; ai < Math.min(self.carryingArrows, 5); ai++) {
    ctx.fillRect(px + 8 + ai * 7, py + 10, 2, 10);
    ctx.fillRect(px + 7 + ai * 7, py + 8, 4, 2);
  }
  ctx.fillStyle = "#e8c060";
  ctx.font = "bold 11px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(`${self.carryingArrows}x arrows — deliver to archers`, px + 48, py + panelH / 2);
  ctx.restore();
}

function roundRect(ctx2, x, y, w, h, r) {
  ctx2.beginPath();
  ctx2.moveTo(x + r, y);
  ctx2.lineTo(x + w - r, y);
  ctx2.arcTo(x + w, y, x + w, y + r, r);
  ctx2.lineTo(x + w, y + h - r);
  ctx2.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx2.lineTo(x + r, y + h);
  ctx2.arcTo(x, y + h, x, y + h - r, r);
  ctx2.lineTo(x, y + r);
  ctx2.arcTo(x, y, x + r, y, r);
  ctx2.closePath();
}

// ── House furniture rendering ─────────────────────────────────────────────────

/**
 * Draw a single furniture piece at screen pixel position (sx, sy).
 * fw/fh are tile footprint dimensions; tw/th are pixel sizes.
 */
function drawHouseFurniturePiece(kind, sx, sy, fw, fh) {
  const tw = fw * TILE_SIZE;
  const th = fh * TILE_SIZE;
  const cx = sx + tw / 2;
  const cy = sy + th / 2;
  ctx.save();
  switch (kind) {
    case "rug": {
      ctx.fillStyle = "#c8503a";
      ctx.fillRect(sx + 2, sy + 2, tw - 4, th - 4);
      ctx.strokeStyle = "#e8a878";
      ctx.lineWidth = 2;
      ctx.strokeRect(sx + 4, sy + 4, tw - 8, th - 8);
      ctx.strokeStyle = "#e8c098";
      ctx.lineWidth = 1;
      ctx.strokeRect(sx + 7, sy + 7, tw - 14, th - 14);
      break;
    }
    case "painting": {
      ctx.fillStyle = "#3a2a1a";
      ctx.fillRect(sx + 4, sy + 4, tw - 8, th - 8);
      ctx.fillStyle = "#6a9ad0";
      ctx.fillRect(sx + 7, sy + 7, tw - 14, th - 14);
      ctx.fillStyle = "#d8c050";
      ctx.fillRect(cx - 4, sy + 10, 8, 5);
      ctx.fillStyle = "#50a050";
      ctx.fillRect(cx - 6, sy + 14, 12, 6);
      break;
    }
    case "bed": {
      ctx.fillStyle = "#6a3820";
      ctx.fillRect(sx + 2, sy + 2, tw - 4, th - 4);
      ctx.fillStyle = "#d0c8a0";
      ctx.fillRect(sx + 4, sy + 6, tw - 8, th - 10);
      ctx.fillStyle = "#e8d8b0";
      ctx.fillRect(sx + 5, sy + 7, tw - 10, 6);
      ctx.fillStyle = "#c0a890";
      ctx.fillRect(sx + 5, sy + 15, tw - 10, th - 20);
      ctx.fillStyle = "#4a2810";
      ctx.fillRect(sx + 2, sy + 2, tw - 4, 5);
      break;
    }
    case "table": {
      ctx.fillStyle = "#7a4a1e";
      ctx.fillRect(sx + 3, sy + 4, tw - 6, th - 8);
      ctx.fillStyle = "#a06030";
      ctx.fillRect(sx + 4, sy + 4, tw - 8, 4);
      ctx.fillStyle = "#5a3410";
      ctx.fillRect(sx + 3, sy + th - 8, 4, 6);
      ctx.fillRect(sx + tw - 7, sy + th - 8, 4, 6);
      break;
    }
    case "chair": {
      ctx.fillStyle = "#6a3818";
      ctx.fillRect(sx + 6, sy + 6, tw - 12, th - 10);
      ctx.fillStyle = "#8a5030";
      ctx.fillRect(sx + 7, sy + 7, tw - 14, th - 18);
      ctx.fillStyle = "#4a2810";
      ctx.fillRect(sx + 6, sy + 6, tw - 12, 4);
      ctx.fillRect(sx + 6, sy + th - 8, 3, 6);
      ctx.fillRect(sx + tw - 9, sy + th - 8, 3, 6);
      break;
    }
    case "bookshelf": {
      ctx.fillStyle = "#5a3818";
      ctx.fillRect(sx + 3, sy + 3, tw - 6, th - 6);
      ctx.fillStyle = "#7a5030";
      ctx.fillRect(sx + 4, sy + 4, tw - 8, th - 8);
      const shelfColors = ["#c04040", "#4080c0", "#40a040", "#c09030", "#8040a0", "#c06030"];
      const spineW = 4;
      let bx = sx + 5;
      for (let bi = 0; bi < 5 && bx + spineW < sx + tw - 4; bi++) {
        ctx.fillStyle = shelfColors[bi % shelfColors.length];
        ctx.fillRect(bx, sy + 7, spineW, th - 18);
        bx += spineW + 1;
      }
      ctx.fillStyle = "#4a2810";
      ctx.fillRect(sx + 3, sy + Math.floor(th / 2) - 1, tw - 6, 2);
      break;
    }
    case "fireplace": {
      ctx.fillStyle = "#888078";
      ctx.fillRect(sx + 2, sy + 2, tw - 4, th - 4);
      ctx.fillStyle = "#2a1a0a";
      ctx.fillRect(sx + 6, sy + 6, tw - 12, th - 8);
      ctx.fillStyle = "#e84010";
      ctx.globalAlpha = 0.7 + Math.sin(performance.now() * 0.008) * 0.2;
      ctx.fillRect(sx + 8, sy + 10, tw - 16, th - 14);
      ctx.fillStyle = "#f8c000";
      ctx.globalAlpha = 0.5 + Math.sin(performance.now() * 0.012) * 0.3;
      ctx.fillRect(cx - 4, sy + 12, 8, th - 18);
      ctx.globalAlpha = 1;
      break;
    }
    case "plant": {
      ctx.fillStyle = "#6a4820";
      ctx.fillRect(cx - 6, sy + th - 10, 12, 8);
      ctx.fillStyle = "#2a7020";
      ctx.beginPath();
      ctx.ellipse(cx, sy + th - 12, 10, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#38a030";
      ctx.beginPath();
      ctx.ellipse(cx - 6, sy + th - 15, 6, 5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx + 6, sy + th - 15, 6, 5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx, sy + th - 18, 7, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "lantern": {
      ctx.strokeStyle = "#8a7040";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, sy + th - 5);
      ctx.lineTo(cx, sy + th - 16);
      ctx.stroke();
      ctx.fillStyle = "#a08040";
      ctx.fillRect(cx - 5, sy + 6, 10, 14);
      const glow = ctx.createRadialGradient(cx, sy + 13, 2, cx, sy + 13, 10);
      glow.addColorStop(0, "rgba(255,220,80,0.85)");
      glow.addColorStop(1, "rgba(255,160,20,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(cx - 12, sy + 2, 24, 22);
      ctx.fillStyle = "#f8e060";
      ctx.globalAlpha = 0.7 + Math.sin(performance.now() * 0.009) * 0.2;
      ctx.fillRect(cx - 3, sy + 8, 6, 10);
      ctx.globalAlpha = 1;
      break;
    }
    case "cabinet": {
      ctx.fillStyle = "#5a3818";
      ctx.fillRect(sx + 3, sy + 3, tw - 6, th - 6);
      ctx.fillStyle = "#7a5030";
      ctx.fillRect(sx + 4, sy + 4, tw - 8, th - 8);
      ctx.fillStyle = "#5a3818";
      ctx.fillRect(sx + 3, sy + Math.floor(th / 2) - 1, tw - 6, 2);
      ctx.fillStyle = "#c09850";
      ctx.fillRect(cx - 2, sy + Math.floor(th * 0.28), 4, 4);
      ctx.fillRect(cx - 2, sy + Math.floor(th * 0.68), 4, 4);
      break;
    }
    case "weapon_rack": {
      ctx.fillStyle = "#5a3818";
      ctx.fillRect(cx - 2, sy + 3, 4, th - 6);
      ctx.fillRect(sx + 4, sy + 6, tw - 8, 3);
      ctx.fillRect(sx + 4, sy + th - 10, tw - 8, 3);
      ctx.strokeStyle = "#b0b8c0";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx + 5, sy + 5);
      ctx.lineTo(sx + tw - 6, sy + th - 6);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(sx + tw - 6, sy + 5);
      ctx.lineTo(sx + 5, sy + th - 6);
      ctx.stroke();
      break;
    }
    case "trophy": {
      ctx.fillStyle = "#8a7040";
      ctx.fillRect(cx - 4, sy + th - 8, 8, 6);
      ctx.fillRect(cx - 7, sy + th - 10, 14, 3);
      ctx.fillStyle = "#d4a830";
      ctx.fillRect(cx - 2, sy + 10, 4, th - 18);
      ctx.beginPath();
      ctx.arc(cx, sy + 8, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f0c840";
      ctx.beginPath();
      ctx.arc(cx, sy + 7, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      ctx.fillStyle = "#888";
      ctx.fillRect(sx + 2, sy + 2, tw - 4, th - 4);
      ctx.fillStyle = "#fff";
      ctx.font = "9px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(kind.slice(0, 4), cx, cy);
    }
  }
  ctx.restore();
}

/**
 * Draw all placed furniture pieces for the current interior.
 * Called after the tile pass so furniture sits on top of the floor.
 */
function drawHouseFurniture() {
  const furniture = state.houseFurniture;
  const area = state.houseFurnitureArea;
  if (!area) return;
  const self = state.players.get(state.selfId);
  if (!self) return;
  const inside = self.x > area.x && self.x < area.x + area.w && self.y > area.y && self.y < area.y + area.h;
  if (!inside) return;

  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;

  for (const f of furniture || []) {
    const sx = Math.floor((area.x + f.lx) * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor((area.y + f.ly) * TILE_SIZE - state.camera.y + halfH);
    const fdef = getFurnitureDef(f.kind);
    drawHouseFurniturePiece(f.kind, sx, sy, fdef.fw || 1, fdef.fh || 1);
  }

  // Placement preview while decorating
  if (state.decorateMode && Number.isFinite(state.lastPointerWorldX)) {
    const piece = state.decorateMode.piece;
    const fw = piece.fw || 1;
    const fh = piece.fh || 1;
    const lx = Math.floor(state.lastPointerWorldX - area.x);
    const ly = Math.floor(state.lastPointerWorldY - area.y);
    const px = Math.floor((area.x + lx) * TILE_SIZE - state.camera.x + halfW);
    const py = Math.floor((area.y + ly) * TILE_SIZE - state.camera.y + halfH);
    ctx.save();
    ctx.globalAlpha = 0.55;
    drawHouseFurniturePiece(piece.kind, px, py, fw, fh);
    ctx.strokeStyle = "#e0d060";
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, fw * TILE_SIZE, fh * TILE_SIZE);
    ctx.globalAlpha = 1;
    ctx.restore();
  }
}

function drawTraderCaravans(minTileX, maxTileX, minTileY, maxTileY) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  let i = 0;
  for (const pos of TRADER_CARAVAN_SPOTS) {
    if (pos.x < minTileX || pos.x > maxTileX || pos.y < minTileY || pos.y > maxTileY) {
      i += 1;
      continue;
    }
    const sx = Math.floor(pos.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(pos.y * TILE_SIZE - state.camera.y + halfH);
    drawCaravanSprite(sx, sy, i % 2 === 0);
    i += 1;
  }
}

function drawCaravanSprite(sx, sy, facingRight) {
  const ox = facingRight ? 2 : -2;
  const baseX = sx + TILE_SIZE / 2 + ox;
  const groundY = sy + TILE_SIZE - 3;
  ctx.save();
  drawEllipseShadow(baseX - 22, groundY + 2, 48, 10, 0.28);

  ctx.fillStyle = "#2a2420";
  ctx.fillRect(baseX - 18, groundY - 6, 12, 12);
  ctx.fillRect(baseX + 8, groundY - 6, 12, 12);
  ctx.strokeStyle = "#0f0c0a";
  ctx.lineWidth = 1;
  ctx.strokeRect(baseX - 18, groundY - 6, 12, 12);
  ctx.strokeRect(baseX + 8, groundY - 6, 12, 12);

  ctx.fillStyle = "#6b4428";
  ctx.fillRect(baseX - 26, groundY - 22, 54, 18);
  ctx.strokeStyle = "#2e2018";
  ctx.strokeRect(baseX - 26, groundY - 22, 54, 18);

  ctx.fillStyle = facingRight ? "#8b5a3a" : "#7a5034";
  ctx.fillRect(baseX - 24, groundY - 36, 50, 15);
  ctx.strokeStyle = "#3d2818";
  ctx.strokeRect(baseX - 24, groundY - 36, 50, 15);

  ctx.fillStyle = "#c49a4f";
  ctx.fillRect(baseX - 28, groundY - 38, 56, 6);
  ctx.fillRect(baseX - 30, groundY - 42, 60, 5);
  ctx.strokeStyle = "#4a3020";
  ctx.strokeRect(baseX - 28, groundY - 38, 56, 6);

  ctx.fillStyle = "#4a2024";
  ctx.fillRect(baseX + (facingRight ? 14 : -22), groundY - 30, 10, 12);

  ctx.fillStyle = "#ddd8c8";
  ctx.fillRect(baseX - 10, groundY - 32, 8, 6);
  ctx.fillRect(baseX + 2, groundY - 32, 8, 6);

  ctx.restore();
}

function drawWorld() {
  const zoom = getEffectiveWorldZoom(state.players.get(state.selfId));
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const visHalfW = halfW / zoom;
  const visHalfH = halfH / zoom;
  const minChunkX = Math.floor((state.camera.x - visHalfW) / (CHUNK_SIZE * TILE_SIZE)) - 1;
  const maxChunkX = Math.ceil( (state.camera.x + visHalfW) / (CHUNK_SIZE * TILE_SIZE)) + 1;
  const minChunkY = Math.floor((state.camera.y - visHalfH) / (CHUNK_SIZE * TILE_SIZE)) - 1;
  const maxChunkY = Math.ceil( (state.camera.y + visHalfH) / (CHUNK_SIZE * TILE_SIZE)) + 1;

  for (let cy = minChunkY; cy <= maxChunkY; cy++) {
    for (let cx = minChunkX; cx <= maxChunkX; cx++) {
      if (!state.chunks.has(`${cx},${cy}`) && !isNauticalWorld()) continue;
      const chunkCanvas = getChunkCanvas(cx, cy);
      const sx = Math.floor(cx * CHUNK_SIZE * TILE_SIZE - state.camera.x + halfW);
      const sy = Math.floor(cy * CHUNK_SIZE * TILE_SIZE - state.camera.y + halfH);
      ctx.drawImage(chunkCanvas, sx, sy);
    }
  }

  const minTileX = minChunkX * CHUNK_SIZE - 1;
  const maxTileX = (maxChunkX + 1) * CHUNK_SIZE + 1;
  const minTileY = minChunkY * CHUNK_SIZE - 1;
  const maxTileY = (maxChunkY + 1) * CHUNK_SIZE + 1;
  drawWaterShimmer(minTileX, maxTileX, minTileY, maxTileY);
  if (state.worldTheme === SCI_FI_THEME) {
    drawSpaceBackdrop(minChunkX, maxChunkX, minChunkY, maxChunkY);
  } else if (state.worldTheme === ALIEN_THEME) {
    drawAlienAtmosphere(minChunkX, maxChunkX, minChunkY, maxChunkY);
  } else if (state.worldTheme === DUNGEON_THEME) {
    drawDungeonVoidBackdrop(minChunkX, maxChunkX, minChunkY, maxChunkY);
  }
  drawWorldAssets(minTileX, maxTileX, minTileY, maxTileY);
  drawCaveEntrances(minTileX, maxTileX, minTileY, maxTileY);
  drawSpaceObjects();
  drawWorldLoot();
  drawBuildingSprites(minTileX, maxTileX, minTileY, maxTileY);
  drawHouseFurniture();
  drawRoadsideFeatures(minTileX, maxTileX, minTileY, maxTileY);
  drawUpperDeckShadows(minTileX, maxTileX, minTileY, maxTileY);
  if (globalThis.BalathorMinigames) {
    BalathorMinigames.drawMinigameSites(minTileX, maxTileX, minTileY, maxTileY);
  }
  drawTraderCaravans(minTileX, maxTileX, minTileY, maxTileY);
}

function drawSpaceBackdrop(minChunkX, maxChunkX, minChunkY, maxChunkY, fillBackground = false) {
  if (fillBackground) {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#02050d");
    grad.addColorStop(0.45, "#08101f");
    grad.addColorStop(1, "#03050a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  const zoom = state.zoom || 1;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const minTileX = minChunkX * CHUNK_SIZE - 6;
  const maxTileX = (maxChunkX + 1) * CHUNK_SIZE + 6;
  const minTileY = minChunkY * CHUNK_SIZE - 6;
  const maxTileY = (maxChunkY + 1) * CHUNK_SIZE + 6;

  for (let y = minTileY; y <= maxTileY; y += 1) {
    for (let x = minTileX; x <= maxTileX; x += 1) {
      const wx = x * TILE_SIZE - state.camera.x + halfW;
      const wy = y * TILE_SIZE - state.camera.y + halfH;
      const star = hash2(x, y, 9901);
      if (star < 0.975) {
        continue;
      }
      const size = star > 0.995 ? 2 : 1;
      ctx.fillStyle = star > 0.995 ? "rgba(120,240,255,0.95)" : "rgba(240,248,255,0.72)";
      ctx.fillRect(wx, wy, size, size);
    }
  }

  const haze = ctx.createRadialGradient(halfW, halfH, 0, halfW, halfH, Math.max(canvas.width, canvas.height) * (0.32 + zoom * 0.06));
  haze.addColorStop(0, "rgba(99, 175, 255, 0.10)");
  haze.addColorStop(0.55, "rgba(8, 12, 24, 0.04)");
  haze.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawAlienAtmosphere(minChunkX, maxChunkX, minChunkY, maxChunkY) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const minTileX = minChunkX * CHUNK_SIZE - 4;
  const maxTileX = (maxChunkX + 1) * CHUNK_SIZE + 4;
  const minTileY = minChunkY * CHUNK_SIZE - 4;
  const maxTileY = (maxChunkY + 1) * CHUNK_SIZE + 4;
  const time = performance.now() * 0.00035;

  for (let y = minTileY; y <= maxTileY; y += 3) {
    for (let x = minTileX; x <= maxTileX; x += 3) {
      const haze = hash2(x, y, 4411);
      if (haze < 0.82) continue;
      const sx = x * TILE_SIZE - state.camera.x + halfW + Math.sin(time + x * 0.11) * 5;
      const sy = y * TILE_SIZE - state.camera.y + halfH + Math.cos(time + y * 0.09) * 5;
      ctx.fillStyle = haze > 0.96 ? "rgba(240,171,252,0.10)" : "rgba(103,240,255,0.06)";
      ctx.fillRect(sx, sy, TILE_SIZE * 3, TILE_SIZE * 2);
    }
  }
}

function drawSpaceObjects() {
  if (state.worldTheme !== SCI_FI_THEME && state.worldTheme !== ALIEN_THEME && state.worldTheme !== NAUTICAL_THEME) {
    return;
  }

  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const items = [...state.spaceObjects.values()].sort((a, b) => {
    const ao = spaceObjectDrawOrder(a);
    const bo = spaceObjectDrawOrder(b);
    if (ao !== bo) {
      return ao - bo;
    }
    return String(a.kind || a.type || "").localeCompare(String(b.kind || b.type || ""));
  });

  for (const obj of items) {
    if (!obj || !Number.isFinite(obj.x) || !Number.isFinite(obj.y)) {
      continue;
    }
    const sx = obj.x * TILE_SIZE - state.camera.x + halfW;
    const sy = obj.y * TILE_SIZE - state.camera.y + halfH;
    if (obj.kind === "alien_return_gate") {
      drawAlienReturnGateObject(obj, sx, sy);
    } else if (String(obj.kind || "").startsWith("alien_")) {
      drawAlienSurfaceObject(obj, sx, sy);
    } else if (obj.kind === "planet" || obj.type === "planet") {
      drawPlanetObject(obj, sx, sy);
    } else if (obj.kind === "asteroid_field") {
      drawAsteroidFieldObject(obj, sx, sy);
    } else if (obj.kind === "lane" || obj.type === "lane") {
      drawShipLaneObject(obj, halfW, halfH);
    } else if (obj.kind === "corridor") {
      drawCorridorObject(obj, sx, sy);
    } else if (obj.kind === "station-core") {
      drawStationCoreObject(obj, sx, sy);
    } else if (obj.kind === "core" || obj.kind === "command" || obj.kind === "quarters" || obj.kind === "reactor" || obj.kind === "docks") {
      drawStationRoomObject(obj, sx, sy);
    } else if (obj.kind === "ship-bay") {
      drawShipBayObject(obj, sx, sy);
    } else if (obj.kind === "sci-shop") {
      drawSciFiShopObject(obj, sx, sy);
    } else if (obj.kind === "sci-shop-terminal") {
      drawSciFiShopTerminalObject(obj, sx, sy);
    } else if (obj.kind === "station-module" || obj.kind === "station-kiosk") {
      drawStationModuleObject(obj, sx, sy);
    } else if (obj.kind === "defense-turret" || obj.kind === "orbital-cannon") {
      drawSciFiDefenseObject(obj, sx, sy);
    } else if (obj.kind === "cargo-crate" || obj.kind === "shipping-crate" || obj.kind === "container-box") {
      drawCargoCrateObject(obj, sx, sy);
    } else if (obj.kind === "shop-bay") {
      drawShopBayObject(obj, sx, sy);
    } else if (obj.kind === "harbour") {
      drawHarbourObject(obj, sx, sy);
    } else if (obj.kind === "harbour-pier") {
      drawHarbourPierObject(obj, sx, sy);
    } else if (obj.kind === "harbour-building") {
      drawHarbourBuildingObject(obj, sx, sy);
    } else if (obj.kind === "harbour-lighthouse") {
      drawHarbourLighthouseObject(obj, sx, sy);
    } else if (obj.kind === "harbour-prop") {
      drawHarbourPropObject(obj, sx, sy);
    } else if (obj.kind === "ship-shop") {
      drawHarbourChandleryObject(obj, sx, sy);
    } else if (obj.kind === "oceanus-decor") {
      drawOceanusDecorObject(obj, sx, sy);
    } else if (obj.kind === "ambient-sailing-ship") {
      drawAmbientSailingShip(obj, sx, sy);
    } else if (obj.kind === "ship-console") {
      drawShipConsoleObject(obj, sx, sy);
    } else if (obj.kind === "ship-port") {
      drawDockPortObject(obj, sx, sy);
    } else {
      drawStationObject(obj, sx, sy);
    }
  }
}

function spaceObjectDrawOrder(obj) {
  const kind = obj?.kind || obj?.type || "";
  if (kind === "lane") return 0;
  if (kind === "planet") return 1;
  if (kind === "asteroid_field") return 1;
  if (kind === "station") return 2;
  if (kind === "corridor" || kind === "station-core" || kind === "core" || kind === "command" || kind === "quarters" || kind === "reactor" || kind === "docks") return 3;
  if (kind === "ship-bay" || kind === "shop-bay" || kind === "ship-shop" || kind === "station-module") return 4;
  if (kind === "cargo-crate" || kind === "shipping-crate" || kind === "container-box") return 5;
  if (kind === "sci-shop" || kind === "station-kiosk") return 6;
  if (kind === "defense-turret" || kind === "orbital-cannon") return 6;
  if (kind === "harbour" || kind === "harbour-pier") return 2;
  if (kind === "harbour-building") return 3;
  if (kind === "harbour-lighthouse") return 4;
  if (kind === "harbour-prop") return 5;
  if (kind === "oceanus-decor") return 4;
  if (kind === "ambient-sailing-ship") return 5;
  if (kind === "ship-shop") return 6;
  if (kind === "ship-port") return 7;
  if (kind === "ship-console" || kind === "sci-shop-terminal") return 8;
  return 5;
}

function drawCorridorObject(obj, sx, sy) {
  const w = Math.max(4, Number(obj.w || 8)) * TILE_SIZE;
  const h = Math.max(3, Number(obj.h || 4)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  ctx.save();
  const longHorizontal = w >= h;
  ctx.fillStyle = "rgba(10, 18, 30, 0.58)";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(34, 48, 72, 0.48)";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
  ctx.fillStyle = "rgba(103, 240, 255, 0.08)";
  ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
  ctx.fillStyle = "rgba(8, 14, 22, 0.58)";
  if (longHorizontal) {
    ctx.fillRect(x + 10, y + h * 0.38, w - 20, h * 0.24);
    ctx.fillStyle = "rgba(103, 240, 255, 0.13)";
    ctx.fillRect(x + 10, y + h * 0.46, w - 20, 3);
    ctx.fillStyle = "rgba(255,255,255,0.045)";
    for (let i = 0; i < Math.max(3, Math.round(w / 60)); i += 1) {
      const px = x + 10 + i * (w - 20) / Math.max(1, Math.round(w / 60));
      ctx.fillRect(px, y + 6, 4, h - 12);
    }
  } else {
    ctx.fillRect(x + w * 0.38, y + 10, w * 0.24, h - 20);
    ctx.fillStyle = "rgba(103, 240, 255, 0.13)";
    ctx.fillRect(x + w * 0.46, y + 10, 3, h - 20);
    ctx.fillStyle = "rgba(255,255,255,0.045)";
    for (let i = 0; i < Math.max(2, Math.round(h / 60)); i += 1) {
      const py = y + 10 + i * (h - 20) / Math.max(1, Math.round(h / 60));
      ctx.fillRect(x + 6, py, w - 12, 4);
    }
  }
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(x + 8, y + 8, 8, 2);
  ctx.fillStyle = "rgba(103,240,255,0.20)";
  ctx.fillRect(x + w - 14, y + h - 14, 6, 6);
  ctx.strokeStyle = "rgba(103,240,255,0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function drawShopBayObject(obj, sx, sy) {
  const w = Math.max(4, Number(obj.w || 6)) * TILE_SIZE;
  const h = Math.max(3, Number(obj.h || 4)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  ctx.save();
  ctx.fillStyle = "rgba(12, 18, 31, 0.96)";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(103, 240, 255, 0.12)";
  ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
  ctx.fillStyle = "rgba(255, 216, 102, 0.92)";
  ctx.fillRect(x + 6, y + h - 9, w - 12, 3);
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillRect(x + w * 0.18, y + 8, w * 0.64, 4);
  ctx.fillStyle = "rgba(78, 207, 255, 0.2)";
  ctx.fillRect(x + 10, y + 12, w - 20, h - 22);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fillRect(x + 8, y + 14, 6, h - 26);
  ctx.fillRect(x + w - 14, y + 14, 6, h - 26);
  ctx.strokeStyle = "rgba(103,240,255,0.44)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function drawShipBayObject(obj, sx, sy) {
  const w = Math.max(6, Number(obj.w || 8)) * TILE_SIZE;
  const h = Math.max(4, Number(obj.h || 5)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  ctx.save();
  ctx.fillStyle = "rgba(8, 12, 22, 0.96)";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(103, 240, 255, 0.12)";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
  drawEllipseShadow(x + w * 0.48 - 6, y + h * 0.78, w * 0.36, 10, 0.2);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(x + 8, y + 8, w - 16, 4);
  ctx.fillStyle = "rgba(103, 240, 255, 0.25)";
  ctx.fillRect(x + 10, y + h * 0.62, w - 20, 4);
  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.fillRect(x + 6, y + h * 0.18, 6, h * 0.46);
  ctx.fillStyle = "#e9fbff";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.2, y + h * 0.65);
  ctx.lineTo(x + w * 0.54, y + h * 0.35);
  ctx.lineTo(x + w * 0.8, y + h * 0.47);
  ctx.lineTo(x + w * 0.72, y + h * 0.7);
  ctx.lineTo(x + w * 0.36, y + h * 0.78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(103,240,255,0.9)";
  ctx.fillRect(x + w * 0.48, y + h * 0.38, 5, h * 0.22);
  ctx.fillStyle = "rgba(103,240,255,0.3)";
  ctx.fillRect(x + w * 0.22, y + h * 0.58, w * 0.5, 4);
  ctx.restore();
}

function drawSciFiDefenseObject(obj, sx, sy) {
  const isCannon = obj.kind === "orbital-cannon";
  const t = performance.now() / 1000;
  const pulse = 0.55 + Math.sin(t * (isCannon ? 2.2 : 3.8) + sx * 0.01) * 0.18;
  ctx.save();
  drawEllipseShadow(sx - 18, sy + 14, 36, 10, 0.28);
  ctx.translate(sx, sy);
  ctx.fillStyle = isCannon ? "rgba(32, 24, 12, 0.96)" : "rgba(10, 22, 32, 0.96)";
  ctx.strokeStyle = isCannon ? "#ffd166" : "#67f0ff";
  ctx.lineWidth = 2;
  roundedRect(isCannon ? -18 : -12, isCannon ? -14 : -10, isCannon ? 36 : 24, isCannon ? 28 : 20, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = isCannon ? `rgba(255, 209, 102, ${pulse})` : `rgba(103, 240, 255, ${pulse})`;
  ctx.fillRect(isCannon ? -5 : -3, isCannon ? -22 : -17, isCannon ? 10 : 6, isCannon ? 28 : 22);
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.fillRect(isCannon ? -2 : -1, isCannon ? -24 : -19, isCannon ? 4 : 2, isCannon ? 8 : 6);
  ctx.strokeStyle = isCannon ? "rgba(255, 209, 102, 0.35)" : "rgba(103, 240, 255, 0.32)";
  ctx.beginPath();
  ctx.arc(0, 0, isCannon ? 24 : 17, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function sciFiShopAccent(shopType) {
  if (shopType === "ship") {
    return { main: "#67f0ff", glow: "rgba(103,240,255,0.28)", sign: "#d7fbff" };
  }
  if (shopType === "arms") {
    return { main: "#ff8f6b", glow: "rgba(255,143,107,0.24)", sign: "#fff0da" };
  }
  if (shopType === "stims") {
    return { main: "#82ffbb", glow: "rgba(130,255,187,0.24)", sign: "#e8fff1" };
  }
  if (shopType === "parts") {
    return { main: "#f7d86a", glow: "rgba(247,216,106,0.24)", sign: "#fff7cf" };
  }
  return { main: "#9fe7ff", glow: "rgba(159,231,255,0.22)", sign: "#e9fbff" };
}

function drawSciFiShopObject(obj, sx, sy) {
  const w = Math.max(6, Number(obj.w || 8)) * TILE_SIZE;
  const h = Math.max(4, Number(obj.h || 5)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  const accent = sciFiShopAccent(obj.shopType);
  const t = performance.now() / 1000;
  const pulse = 0.45 + Math.sin(t * 4 + sx * 0.01 + sy * 0.01) * 0.12;
  ctx.save();
  drawEllipseShadow(x - 4, y + h * 0.82, w + 8, 12, 0.26);
  ctx.fillStyle = "rgba(8, 14, 24, 0.97)";
  ctx.fillRect(x, y + 3, w, h - 3);
  ctx.fillStyle = "rgba(26, 40, 56, 0.98)";
  ctx.fillRect(x + 3, y + 7, w - 6, h - 10);
  ctx.fillStyle = accent.glow;
  ctx.fillRect(x + 5, y + 10, w - 10, h - 18);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(x + 7, y + 8, w - 14, 4);
  ctx.fillStyle = accent.main;
  ctx.fillRect(x + w * 0.18, y + 5, w * 0.64, 5);
  ctx.fillStyle = accent.sign;
  ctx.fillRect(x + w * 0.22, y + 6, w * 0.56, 2);
  ctx.fillStyle = "rgba(12, 18, 30, 0.92)";
  ctx.beginPath();
  ctx.moveTo(x + 2, y + h * 0.32);
  ctx.lineTo(x + w * 0.14, y + 10);
  ctx.lineTo(x + w * 0.88, y + 10);
  ctx.lineTo(x + w - 2, y + h * 0.32);
  ctx.lineTo(x + w - 8, y + h - 4);
  ctx.lineTo(x + 8, y + h - 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(x + 9, y + 15, w - 18, 3);
  ctx.fillStyle = "rgba(103,240,255,0.28)";
  ctx.fillRect(x + 8, y + h - 10, w - 16, 3);
  ctx.fillStyle = `rgba(255,255,255,${pulse})`;
  ctx.fillRect(x + w * 0.47, y + h - 14, w * 0.06, 6);
  drawSciFiShopDoors(obj, x, y, w, h, accent);
  ctx.strokeStyle = accent.main;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function drawSciFiShopDoors(obj, x, y, w, h, accent) {
  const openT = getStationShopDoorOpenFactor(obj);
  const fw = Math.max(1, Math.floor(Number(obj.w) || 1));
  const fh = Math.max(1, Math.floor(Number(obj.h) || 1));
  const tileW = w / fw;
  const tileH = h / fh;

  for (const door of stationShopDoorAnchors(obj)) {
    const side = door.side;
    const width = Math.max(1, Number(door.width) || 2);
    const span = width * (side === "bottom" ? tileW : tileH);
    const panelGap = Math.round(openT * Math.min(22, span * 0.34));
    ctx.save();
    ctx.shadowColor = accent.main;
    ctx.shadowBlur = 7 + openT * 8;
    ctx.fillStyle = "rgba(5, 10, 18, 0.92)";
    if (side === "bottom") {
      const localCenterX = (door.x - (Number(obj.x) - Math.floor(fw / 2))) * tileW;
      const dw = Math.max(28, span);
      const dh = 18;
      const dx = x + localCenterX - dw / 2;
      const dy = y + h - dh - 1;
      ctx.fillRect(dx, dy, dw, dh);
      ctx.strokeStyle = accent.main;
      ctx.lineWidth = 2;
      ctx.strokeRect(dx - 2, dy - 2, dw + 4, dh + 4);
      ctx.fillStyle = "rgba(103,240,255,0.18)";
      ctx.fillRect(dx + 3, dy + 3, dw - 6, dh - 6);
      ctx.fillStyle = accent.main;
      const half = Math.max(4, dw / 2 - 3);
      ctx.fillRect(dx + 2 - panelGap, dy + 2, half, dh - 4);
      ctx.fillRect(dx + dw / 2 + 1 + panelGap, dy + 2, half, dh - 4);
    } else {
      const minY = Number(obj.y) - Math.floor(fh / 2);
      const localCenterY = (door.y - minY) * tileH;
      const dw = 18;
      const dh = Math.max(30, span);
      const dx = side === "east" ? x + w - dw - 1 : x + 1;
      const dy = y + localCenterY - dh / 2;
      ctx.fillRect(dx, dy, dw, dh);
      ctx.strokeStyle = accent.main;
      ctx.lineWidth = 2;
      ctx.strokeRect(dx - 2, dy - 2, dw + 4, dh + 4);
      ctx.fillStyle = "rgba(103,240,255,0.18)";
      ctx.fillRect(dx + 3, dy + 3, dw - 6, dh - 6);
      ctx.fillStyle = accent.main;
      const half = Math.max(5, dh / 2 - 3);
      ctx.fillRect(dx + 2, dy + 2 - panelGap, dw - 4, half);
      ctx.fillRect(dx + 2, dy + dh / 2 + 1 + panelGap, dw - 4, half);
    }
    ctx.restore();
  }
}

function drawSciFiShopTerminalObject(obj, sx, sy) {
  const accent = sciFiShopAccent(obj.shopType);
  const t = performance.now() / 1000;
  const pulse = 0.55 + Math.sin(t * 5.2 + sx * 0.01) * 0.18;
  const w = 34;
  const h = 42;
  const x = sx - w / 2;
  const y = sy - h / 2;
  ctx.save();
  drawEllipseShadow(x - 4, y + h - 8, w + 8, 8, 0.24);
  ctx.fillStyle = "rgba(7, 11, 20, 0.96)";
  ctx.fillRect(x + 5, y + 8, w - 10, h - 8);
  ctx.fillStyle = "rgba(38, 53, 72, 0.98)";
  ctx.fillRect(x + 2, y + 2, w - 4, h - 14);
  ctx.fillStyle = accent.main;
  ctx.globalAlpha = 0.35 + pulse * 0.35;
  ctx.fillRect(x + 7, y + 7, w - 14, 14);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.fillRect(x + 10, y + 10, w - 20, 2);
  ctx.fillRect(x + 10, y + 15, w - 24, 2);
  ctx.fillStyle = accent.main;
  ctx.shadowColor = accent.main;
  ctx.shadowBlur = 6 + pulse * 6;
  ctx.fillRect(x + w / 2 - 3, y + h - 13, 6, 6);
  ctx.shadowBlur = 0;
  ctx.strokeStyle = accent.main;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 13);
  ctx.restore();
}

function drawStationModuleObject(obj, sx, sy) {
  const w = Math.max(5, Number(obj.w || 6)) * TILE_SIZE;
  const h = Math.max(4, Number(obj.h || 4)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  const accent = sciFiShopAccent(obj.shopType || "trade");
  const t = performance.now() / 1000;
  const pulse = 0.3 + Math.sin(t * 5 + sx * 0.008 + sy * 0.01) * 0.08;
  ctx.save();
  drawEllipseShadow(x - 3, y + h * 0.78, w + 6, 10, 0.22);
  ctx.fillStyle = "rgba(10, 16, 26, 0.96)";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(27, 39, 54, 0.98)";
  ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(x + 6, y + 6, w - 12, 3);
  ctx.fillStyle = accent.main;
  ctx.fillRect(x + w * 0.18, y + h * 0.18, w * 0.64, 4);
  ctx.fillStyle = accent.glow;
  ctx.fillRect(x + 5, y + 10, w - 10, h - 18);
  ctx.fillStyle = `rgba(255,255,255,${pulse})`;
  ctx.fillRect(x + w * 0.42, y + h * 0.4, w * 0.16, h * 0.2);
  ctx.strokeStyle = accent.main;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function drawCargoCrateObject(obj, sx, sy) {
  const kind = obj.kind || "cargo-crate";
  const w = Math.max(2, Number(obj.w || 2)) * TILE_SIZE;
  const h = Math.max(2, Number(obj.h || 2)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  const t = performance.now() / 1000;
  const pulse = 0.3 + Math.sin(t * 3.2 + sx * 0.01 + sy * 0.008) * 0.08;
  const palette =
    kind === "shipping-crate"
      ? { base: "#24303d", edge: "#f1cf64", glow: "rgba(241,207,100,0.24)", stripe: "rgba(255,245,200,0.65)" }
      : kind === "container-box"
        ? { base: "#1c2a37", edge: "#67f0ff", glow: "rgba(103,240,255,0.2)", stripe: "rgba(215,251,255,0.58)" }
        : { base: "#182430", edge: "#8cdcf5", glow: "rgba(140,220,245,0.18)", stripe: "rgba(255,255,255,0.5)" };
  ctx.save();
  drawEllipseShadow(x - 3, y + h * 0.84, w + 6, 8, 0.18);
  ctx.fillStyle = palette.base;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
  ctx.fillStyle = palette.glow;
  ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
  ctx.fillStyle = palette.edge;
  ctx.fillRect(x + 4, y + 4, w - 8, 2);
  ctx.fillRect(x + 4, y + h - 6, w - 8, 2);
  ctx.fillRect(x + 4, y + 4, 2, h - 8);
  ctx.fillRect(x + w - 6, y + 4, 2, h - 8);
  ctx.fillStyle = palette.stripe;
  if (w >= h) {
    ctx.fillRect(x + 5, y + h * 0.45, w - 10, 2);
  } else {
    ctx.fillRect(x + w * 0.45, y + 5, 2, h - 10);
  }
  ctx.fillStyle = `rgba(255,255,255,${pulse})`;
  ctx.fillRect(x + w * 0.24, y + h * 0.2, 3, 3);
  ctx.fillRect(x + w * 0.68, y + h * 0.66, 3, 3);
  ctx.strokeStyle = palette.edge;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function shipHullDimensions(hullClass) {
  if (hullClass === "galleon") return { w: 126, h: 60 };
  if (hullClass === "brig") return { w: 112, h: 54 };
  if (hullClass === "manowar") return { w: 142, h: 66 };
  if (hullClass === "sloop") return { w: 82, h: 44 };
  if (hullClass === "crew3" || hullClass === "cruiser") return { w: 108, h: 54 };
  if (hullClass === "crew2" || hullClass === "corvette") return { w: 96, h: 48 };
  if (hullClass === "crew4" || hullClass === "frigate") return { w: 122, h: 58 };
  // Exteriors stay modest so crew ships don't dwarf others in the shared view — the
  // size jump between tiers is felt inside (deckW/deckH), not from outside.
  if (hullClass === "crew4" || hullClass === "frigate") return { w: 116, h: 56 };
  if (hullClass === "crew3" || hullClass === "cruiser") return { w: 104, h: 50 };
  if (hullClass === "crew2" || hullClass === "corvette") return { w: 92, h: 44 };
  if (hullClass === "freighter") return { w: 82, h: 42 };
  if (hullClass === "hauler") return { w: 78, h: 40 };
  if (hullClass === "interceptor" || hullClass === "needle") return { w: 74, h: 28 };
  if (hullClass === "fighter") return { w: 70, h: 34 };
  if (hullClass === "yacht") return { w: 72, h: 38 };
  if (hullClass === "courier") return { w: 66, h: 32 };
  return { w: 64, h: 36 };
}

// Mirror of the server's drone helpers so the rendered orbit lines up with where
// the server fires bolts from (both keyed off Date.now()).
const SHIP_DRONE_ORBIT_SPEED = 0.55;

function getShipDroneCount(hullClass) {
  const cls = typeof hullClass === "string" ? hullClass : hullClass?.hullClass;
  if (cls === "crew4" || cls === "frigate" || cls === "freighter" || cls === "manowar") return 3;
  if (cls === "crew3" || cls === "cruiser" || cls === "galleon") return 2;
  return 1;
}

function getShipDroneOrbitRadius(hullClass) {
  const cls = typeof hullClass === "string" ? hullClass : hullClass?.hullClass;
  if (cls === "crew4" || cls === "frigate" || cls === "freighter" || cls === "manowar") return 3.0;
  if (cls === "crew3" || cls === "cruiser" || cls === "galleon") return 2.7;
  if (cls === "crew2" || cls === "corvette" || cls === "hauler" || cls === "yacht" || cls === "brig") return 2.4;
  return 2.0;
}

function shipDroneOffset(hullClass, index, count, now) {
  const radius = getShipDroneOrbitRadius(hullClass);
  const slots = Math.max(1, count);
  const angle = (Math.PI * 2 * index) / slots + (now / 1000) * SHIP_DRONE_ORBIT_SPEED;
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
}

// Draws the combat drones orbiting a ship's exterior hull. `cx/cy` is the ship
// center in world-unit screen space (inside the zoom transform).
function drawShipOrbitDrones(hullClass, cx, cy, color) {
  const count = getShipDroneCount(hullClass);
  const now = Date.now();
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < count; i += 1) {
    const off = shipDroneOffset(hullClass, i, count, now);
    const dx = off.x * TILE_SIZE;
    const dy = off.y * TILE_SIZE;
    ctx.fillStyle = "rgba(103,240,255,0.18)";
    ctx.beginPath();
    ctx.arc(dx, dy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(8,16,28,0.95)";
    ctx.beginPath();
    ctx.arc(dx, dy, 4.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Stub barrel pointing outward from the ship.
    const ang = Math.atan2(dy, dx);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(dx, dy);
    ctx.lineTo(dx + Math.cos(ang) * 6, dy + Math.sin(ang) * 6);
    ctx.stroke();
    ctx.fillStyle = "rgba(180,245,255,0.95)";
    ctx.beginPath();
    ctx.arc(dx, dy, 1.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function getShipLayout(shipOrClass = "skiff") {
  let hullClass = typeof shipOrClass === "string" ? shipOrClass : shipOrClass?.hullClass;
  if (isNauticalHull(hullClass)) {
    const large = hullClass === "galleon" || hullClass === "manowar";
    const deckW = hullClass === "manowar" ? 24 : hullClass === "galleon" ? 20 : hullClass === "brig" ? 16 : 12;
    const deckH = hullClass === "manowar" ? 9 : hullClass === "galleon" ? 8 : hullClass === "brig" ? 7 : 6;
    const halfW = deckW / 2;
    const sideY = Math.max(1.2, deckH / 2 - 2.0);
    const mastX = halfW - 4.7;
    const crewCapacity = hullClass === "manowar" ? 6 : hullClass === "galleon" ? 4 : hullClass === "brig" ? 3 : 2;
    return {
      crewCapacity,
      npcCrew: Math.max(1, crewCapacity - 1),
      deckW,
      deckH,
      entry: { x: -halfW + 2.0, y: 0 },
      // Boarding planks bridge over both rails amidships (matches the server).
      plank: { x: 0, y: deckH / 2 + 0.8, w: SHIP_PLANK_HALF_WIDTH * 2, h: SHIP_PLANK_REACH },
      planks: [
        { id: "plank_port", x: 0, side: -1 },
        { id: "plank_starboard", x: 0, side: 1 }
      ],
      teleporter: null,
      stations: [
        { id: "helm", role: "pilot", name: "Helm", x: halfW - 3.2, y: 0 },
        { id: "anchor", role: "engineer", name: "Anchor", x: -halfW + 3.4, y: 0, defaultShieldFacing: "back" },
        { id: "repair", role: "repair", name: "Repair", x: -halfW + 4.6, y: sideY, defaultShieldFacing: "back" },
        { id: "cannon_port", role: "gunner", name: "Port Cannons", x: -0.8, y: -sideY, droneIndex: 0 },
        ...(large ? [{ id: "cannon_starboard", role: "gunner", name: "Starboard Cannons", x: -0.8, y: sideY, droneIndex: 1 }] : []),
        { id: "sail_trim", role: "sail_trim", name: "Sail Trim", x: mastX, y: 0 },
        { id: "lookout", role: "lookout", name: "Lookout", x: -halfW + 3.4, y: -sideY }
      ],
      crewIdle: [
        { x: -halfW + 4.4, y: 0 },
        { x: -0.5, y: sideY },
        { x: halfW - 4.0, y: -1.1 },
        { x: halfW - 4.0, y: 1.1 }
      ],
      amenities: [
        { kind: "mast", x: mastX, y: 0 },
        { kind: "anchor", x: -halfW + 3.4, y: 0 },
        { kind: "parrot", x: halfW - 4.6, y: sideY },
        { kind: "table", x: -halfW + 5.2, y: 0 },
        { kind: "kitchen", x: -halfW + 5.6, y: sideY }
      ]
    };
  }
  if (hullClass === "sloop") hullClass = "skiff";
  if (hullClass === "brig") hullClass = "crew2";
  if (hullClass === "galleon") hullClass = "crew3";
  if (hullClass === "manowar") hullClass = "crew4";
  if (hullClass === "crew4" || hullClass === "frigate" || hullClass === "freighter") {
    return {
      crewCapacity: 4,
      npcCrew: 4,
      deckW: 30,
      deckH: 18,
      entry: { x: -13, y: 0 },
      teleporter: { x: -12, y: 0 },
      stations: [
        { id: "helm", role: "pilot", name: "Helm", x: 11.0, y: 0 },
        { id: "repair", role: "repair", name: "Repair", x: -10.0, y: 5.2, defaultShieldFacing: "back" },
        { id: "engineer_fwd", role: "engineer", name: "Fore Engineering", x: 4.0, y: -4.0, defaultShieldFacing: "front" },
        { id: "engineer_aft", role: "engineer", name: "Aft Engineering", x: 4.0, y: 4.0, defaultShieldFacing: "back" },
        { id: "engineer_port", role: "engineer", name: "Port Engineering", x: -8.0, y: -3.0, defaultShieldFacing: "left" },
        { id: "gunner_1", role: "gunner", name: "Gunner I", x: -2.0, y: -4.0, droneIndex: 0 },
        { id: "gunner_2", role: "gunner", name: "Gunner II", x: -2.0, y: 4.0, droneIndex: 1 },
        { id: "gunner_3", role: "gunner", name: "Gunner III", x: -8.0, y: 3.0, droneIndex: 2 }
      ],
      crewIdle: [
        { x: -10.0, y: -1.5 },
        { x: -10.0, y: 1.5 },
        { x: -5.0, y: -1.5 },
        { x: -5.0, y: 1.5 }
      ],
      amenities: [
        { kind: "bed", x: -11.0, y: -3.5 },
        { kind: "bed", x: -11.0, y: 3.5 },
        { kind: "kitchen", x: -6.5, y: -4.5 },
        { kind: "table", x: 0.5, y: 0 }
      ]
    };
  }
  if (hullClass === "crew3" || hullClass === "cruiser") {
    return {
      crewCapacity: 3,
      npcCrew: 2,
      deckW: 23,
      deckH: 14,
      entry: { x: -10, y: 0 },
      teleporter: { x: -8.5, y: 0 },
      stations: [
        { id: "helm", role: "pilot", name: "Helm", x: 8.5, y: 0 },
        { id: "repair", role: "repair", name: "Repair", x: -7.0, y: 4.0, defaultShieldFacing: "back" },
        { id: "engineer_fwd", role: "engineer", name: "Fore Engineering", x: 2.5, y: -3.0, defaultShieldFacing: "front" },
        { id: "engineer_aft", role: "engineer", name: "Aft Engineering", x: 2.5, y: 3.0, defaultShieldFacing: "back" },
        { id: "gunner_1", role: "gunner", name: "Gunner I", x: -4.0, y: -3.0, droneIndex: 0 },
        { id: "gunner_2", role: "gunner", name: "Gunner II", x: -4.0, y: 3.0, droneIndex: 1 }
      ],
      crewIdle: [
        { x: -6.5, y: -1.5 },
        { x: -6.5, y: 1.5 }
      ],
      amenities: [
        { kind: "bed", x: -8.0, y: -3.0 },
        { kind: "kitchen", x: -8.0, y: 3.0 }
      ]
    };
  }
  if (hullClass === "crew2" || hullClass === "corvette" || hullClass === "hauler" || hullClass === "yacht") {
    return {
      crewCapacity: 2,
      npcCrew: 1,
      deckW: 17,
      deckH: 11,
      entry: { x: -7, y: 0 },
      teleporter: { x: -6.0, y: -1.5 },
      stations: [
        { id: "helm", role: "pilot", name: "Helm", x: 6.0, y: 0 },
        { id: "repair", role: "repair", name: "Repair", x: -5.2, y: -2.4, defaultShieldFacing: "back" },
        { id: "engineer_main", role: "engineer", name: "Engineering", x: 0.5, y: -2.5, defaultShieldFacing: "front" },
        { id: "gunner_1", role: "gunner", name: "Gunner", x: -4.5, y: 2.0, droneIndex: 0 }
      ],
      crewIdle: [
        { x: -4.5, y: -2.0 }
      ],
      amenities: [
        { kind: "bed", x: -2.5, y: 2.5 },
        { kind: "kitchen", x: -6.0, y: 2.0 }
      ]
    };
  }
  return {
    crewCapacity: 1,
    npcCrew: 0,
    deckW: 8,
    deckH: 5,
    entry: { x: 0, y: 0 },
    stations: [{ id: "pilot", role: "pilot", name: "Pilot", x: 0, y: 0 }],
    crewIdle: [],
    amenities: []
  };
}

function isPilotShipRole(role) {
  return role === "pilot" || role === "captain" || role === "copilot";
}

const SHIP_PLANK_REACH = 1.6;
const SHIP_PLANK_HALF_WIDTH = 1.05;

// Raw server-authoritative center — used for deck-local math so positions stay
// consistent with the server's coordinate scheme.
function shipCenterRaw(ship, fallback) {
  return {
    x: Number.isFinite(Number(ship?.worldX)) ? Number(ship.worldX) : Number(ship?.dockX) || fallback?.x || 0,
    y: Number.isFinite(Number(ship?.worldY)) ? Number(ship.worldY) : Number(ship?.dockY) || fallback?.y || 0
  };
}

// Smoothed center for drawing/camera: hulls glide between snapshots instead of
// stepping. Falls back to the raw center until interpolation state exists.
function shipCenter(ship, fallback) {
  if (Number.isFinite(Number(ship?.renderWorldX)) && Number.isFinite(Number(ship?.renderWorldY))) {
    return { x: Number(ship.renderWorldX), y: Number(ship.renderWorldY) };
  }
  return shipCenterRaw(ship, fallback);
}

function shipRenderFacing(ship) {
  const facing = Number(ship?.renderFacing);
  return Number.isFinite(facing) ? facing : Number(ship?.facing) || 0;
}

function shipWorldToLocalClient(ship, wx, wy) {
  const center = shipCenterRaw(ship);
  const facing = Number(ship?.facing) || 0;
  const cos = Math.cos(facing);
  const sin = Math.sin(facing);
  const dx = wx - center.x;
  const dy = wy - center.y;
  return { x: cos * dx + sin * dy, y: -sin * dx + cos * dy };
}

function shipLocalToWorldClient(ship, localX, localY) {
  const center = shipCenterRaw(ship);
  const facing = Number(ship?.facing) || 0;
  const cos = Math.cos(facing);
  const sin = Math.sin(facing);
  return {
    x: center.x + cos * localX - sin * localY,
    y: center.y + sin * localX + cos * localY
  };
}

// Plank corridor (deck-local) covering a world point, or null.
function clientPlankZoneAt(ship, wx, wy, extraReach = 0) {
  if (!isNauticalHull(ship?.hullClass)) return null;
  const layout = getShipLayout(ship);
  const planks = Array.isArray(layout.planks) ? layout.planks : [];
  const local = shipWorldToLocalClient(ship, wx, wy);
  const railY = layout.deckH / 2;
  for (const plank of planks) {
    const side = plank.side >= 0 ? 1 : -1;
    const along = side * local.y;
    if (Math.abs(local.x - (Number(plank.x) || 0)) > SHIP_PLANK_HALF_WIDTH + 0.25) continue;
    if (along >= railY - 0.4 && along <= railY + SHIP_PLANK_REACH + extraReach) {
      return { ...plank, side, railY };
    }
  }
  return null;
}

function nearestShipStationForPlayer(player) {
  if (!player?.ship?.boarded || !player.ship.deckMode) return null;
  const layout = getShipLayout(player.ship);
  const center = shipCenter(player.ship, player);
  const px = Number.isFinite(player.renderX) ? player.renderX : player.x;
  const py = Number.isFinite(player.renderY) ? player.renderY : player.y;
  let best = null;
  let bestDist = Infinity;
  for (const station of layout.stations) {
    const wx = center.x + station.x;
    const wy = center.y + station.y;
    const dist = Math.hypot(px - wx, py - wy);
    if (dist <= SHIP_STATION_INTERACT_RADIUS && dist < bestDist) {
      bestDist = dist;
      best = { ...station, worldX: wx, worldY: wy };
    }
  }
  return best;
}

const SHIP_DOCK_PROMPT_RANGE = 8;
const SHIELD_HIT_GLOW_MS = 600;

function planetAtWorldPoint(wx, wy) {
  if (!state.spaceObjects) return null;
  let best = null;
  let bestDistSq = Infinity;
  for (const obj of state.spaceObjects.values()) {
    if (obj?.kind !== "planet") continue;
    const dx = wx - Number(obj.x);
    const dy = wy - Number(obj.y);
    const r = Number(obj.radius) || 30;
    const padded = r + 2;
    const distSq = dx * dx + dy * dy;
    if (distSq <= padded * padded && distSq < bestDistSq) {
      best = obj;
      bestDistSq = distSq;
    }
  }
  return best;
}

function tryRideCaravanAtClick(wx, wy) {
  if (!state.caravans?.size) return false;
  const self = state.players.get(state.selfId);
  if (!self) return false;
  if (self._caravanRiding) return false;
  // Player has to be within 4 tiles of the caravan to ride; click within 3
  // tiles of the wagon body to count as a "ride" click.
  let best = null;
  let bestDist = 3;
  for (const caravan of state.caravans.values()) {
    const cx = Number(caravan.x);
    const cy = Number(caravan.y);
    const clickDist = Math.hypot(wx - cx, wy - cy);
    if (clickDist > bestDist) continue;
    const selfX = Number.isFinite(self.renderX) ? self.renderX : self.x;
    const selfY = Number.isFinite(self.renderY) ? self.renderY : self.y;
    if (Math.hypot(cx - selfX, cy - selfY) > 4) continue;
    bestDist = clickDist;
    best = caravan;
  }
  if (!best) return false;
  send({ type: "caravanRide", caravanId: best.id });
  return true;
}

function tryTravelToPlanetAtClick(wx, wy) {
  if (!isSciFiWorld()) return false;
  const self = state.players.get(state.selfId);
  // Only piloting (or otherwise in space, not on a planet surface) can travel.
  if (!self?.ship?.boarded) return false;
  const planet = planetAtWorldPoint(wx, wy);
  if (!planet) return false;
  send({
    type: "travelToPlanet",
    planetId: planet.id,
    targetX: Number(planet.x),
    targetY: Number(planet.y)
  });
  appendChat({ kind: "system", name: "Realm", text: `Setting course for ${planet.name || "planet"}…` });
  return true;
}

/**
 * Draw a mount sprite (horse or hoverboard) centred at (x, y), oriented by facing.
 * Called from drawCharacter before the character body so the mount appears beneath.
 * Uses the same procedural pixel-art style as the rest of the codebase.
 */
function drawMount(x, y, s, facing, moving, phase, isSciFi) {
  const t = performance.now() / 1000;
  // Facing buckets: right ≈ 0, down ≈ π/2, left ≈ π, up ≈ -π/2
  const fx = Math.cos(facing);
  const fy = Math.sin(facing);
  const facingRight = fx > 0.4;
  const facingLeft  = fx < -0.4;
  // Vertical offset: mount sits below the rider
  const mountY = y + Math.round(s * 1.55);

  ctx.save();
  if (isSciFi) {
    // ── Hoverboard: a glowing flat board ──────────────────────────────────
    const bw = Math.round(s * 4.2);
    const bh = Math.round(s * 0.9);
    const bx = x - bw / 2;
    const by = mountY - bh;
    // Repulsor glow
    ctx.globalAlpha = 0.35 + Math.sin(t * 4.1) * 0.1;
    ctx.fillStyle = "#67f0ff";
    ctx.beginPath();
    ctx.ellipse(x, mountY + 2, bw * 0.55, bh * 1.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // Board body
    ctx.fillStyle = "#1a2a3a";
    ctx.fillRect(bx, by, bw, bh);
    // Top strip
    ctx.fillStyle = "#67f0ff";
    ctx.fillRect(bx + 2, by, bw - 4, Math.round(bh * 0.35));
    // Side detail
    ctx.fillStyle = "#4ad8f0";
    ctx.fillRect(bx, by + Math.round(bh * 0.35), 3, Math.round(bh * 0.4));
    ctx.fillRect(bx + bw - 3, by + Math.round(bh * 0.35), 3, Math.round(bh * 0.4));
    // Bounce hover animation
    const hoverBob = Math.round(Math.sin(t * 5.5) * 1.2);
    ctx.fillStyle = "rgba(103,240,255,0.18)";
    ctx.fillRect(bx + 4, mountY + 3 + hoverBob, bw - 8, 2);
  } else {
    // ── Horse: procedural pixel-art quadruped ─────────────────────────────
    const hs = Math.round(s * 1.0); // base scale unit
    const bodyW = hs * 5;
    const bodyH = hs * 2;
    const headW = hs * 2;
    const headH = hs * 2;
    const legH  = hs * 2;
    const walkBob = moving ? Math.round(Math.sin(phase * 5.2) * hs * 0.4) : 0;
    const bodyTop = mountY - bodyH - legH + walkBob;
    const bodyLeft = x - bodyW / 2 - (facingLeft ? hs : 0);

    // Shadow
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.ellipse(x, mountY + 2, bodyW * 0.7, hs * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Tail
    const tailX = facingLeft ? bodyLeft + bodyW + hs : bodyLeft - hs;
    ctx.fillStyle = "#5a3a1a";
    ctx.fillRect(tailX, bodyTop + hs, hs, hs * 2);

    // Legs (4 simple rectangles, animated with alternating phase)
    const legW = Math.max(2, hs);
    const legPositions = [0.5, 1.3, 2.2, 3.5];
    const legPhases = [0, Math.PI, Math.PI * 0.5, Math.PI * 1.5];
    ctx.fillStyle = "#5c3c1a";
    for (let i = 0; i < 4; i++) {
      const lx = bodyLeft + legPositions[i] * hs;
      const legOffset = moving ? Math.round(Math.sin(phase * 5.2 + legPhases[i]) * hs * 0.5) : 0;
      ctx.fillRect(Math.round(lx), bodyTop + bodyH + legOffset, legW, legH - legOffset);
    }

    // Body
    ctx.fillStyle = "#8B5E3C";
    ctx.fillRect(bodyLeft, bodyTop, bodyW, bodyH);
    // Body highlight
    ctx.fillStyle = "#a87050";
    ctx.fillRect(bodyLeft + 1, bodyTop + 1, bodyW - 2, 2);

    // Neck and head
    const neckX = facingLeft ? bodyLeft + bodyW - hs * 1.5 : bodyLeft;
    ctx.fillStyle = "#8B5E3C";
    ctx.fillRect(Math.round(neckX), bodyTop - hs, hs * 2, hs + 1);
    const headX = facingLeft ? neckX - hs : neckX - hs * 0.5;
    ctx.fillStyle = "#7a5030";
    ctx.fillRect(Math.round(headX), bodyTop - hs * 2, headW, headH);
    // Eye
    ctx.fillStyle = "#1a0a00";
    ctx.fillRect(Math.round(headX + (facingLeft ? hs * 0.3 : hs * 1.2)), bodyTop - hs * 1.5, 2, 2);
    // Mane
    ctx.fillStyle = "#3a2010";
    ctx.fillRect(Math.round(neckX + (facingLeft ? hs * 0.3 : hs * 0.3)), bodyTop - hs, hs * 1.4, hs * 0.5);
  }
  ctx.restore();
}

function drawShieldBuff(player, sx, sy) {
  const buff = player?.shieldBuff;
  if (!buff) return;
  const now = Date.now();
  if (!Number.isFinite(buff.expiresAt) || buff.expiresAt <= now) return;

  const color = typeof buff.color === "string" ? buff.color : "#a07bff";
  const t = performance.now() / 1000;
  const radius = TILE_SIZE * 1.35;
  // Soft breathing pulse so the bubble is always slightly visible
  const idleAlpha = 0.22 + Math.sin(t * 2.4) * 0.06;

  // Outer faint glow ring
  ctx.save();
  ctx.lineWidth = 2;
  ctx.strokeStyle = color;
  ctx.globalAlpha = idleAlpha;
  ctx.beginPath();
  ctx.arc(sx, sy - 6, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Inner crisper ring
  ctx.lineWidth = 1.2;
  ctx.globalAlpha = idleAlpha * 1.4;
  ctx.beginPath();
  ctx.arc(sx, sy - 6, radius * 0.9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Hit glow — bright arc on the side the damage came from
  const sinceHit = now - (Number(buff.lastHitAt) || 0);
  if (sinceHit >= 0 && sinceHit < SHIELD_HIT_GLOW_MS) {
    const fade = 1 - sinceHit / SHIELD_HIT_GLOW_MS;
    const dxh = Number(buff.lastHitDx) || 0;
    const dyh = Number(buff.lastHitDy) || 0;
    const angle = Math.atan2(dyh, dxh);
    ctx.save();
    ctx.translate(sx, sy - 6);
    // Radial glow centred on the impact point
    const impactX = Math.cos(angle) * radius;
    const impactY = Math.sin(angle) * radius;
    const glow = ctx.createRadialGradient(impactX, impactY, 0, impactX, impactY, radius * 0.9);
    glow.addColorStop(0, color);
    glow.addColorStop(0.5, hexToRgba(color, 0.45 * fade));
    glow.addColorStop(1, hexToRgba(color, 0));
    ctx.globalAlpha = Math.min(1, 0.85 * fade);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.05, 0, Math.PI * 2);
    ctx.fill();
    // Bright arc rim where the strike landed
    ctx.globalAlpha = Math.min(1, fade);
    ctx.lineWidth = 4;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, radius, angle - Math.PI / 3, angle + Math.PI / 3);
    ctx.stroke();
    ctx.restore();
  }
}

function hexToRgba(hex, alpha) {
  const v = String(hex || "").replace("#", "");
  const isShort = v.length === 3;
  const r = parseInt(isShort ? v[0] + v[0] : v.slice(0, 2), 16);
  const g = parseInt(isShort ? v[1] + v[1] : v.slice(2, 4), 16);
  const b = parseInt(isShort ? v[2] + v[2] : v.slice(4, 6), 16);
  return `rgba(${r || 0}, ${g || 0}, ${b || 0}, ${alpha})`;
}

// Runs `callback` in a transform that cancels the current camera rotation,
// so anything drawn stays at its un-rotated screen position. Used to keep
// the interior ship view and on-deck crew "stationary" while the rest of
// the world spins around them when the ship turns.
function withCameraUnrotated(callback) {
  const rotation = Number(state.camera.rotation) || 0;
  if (!rotation) {
    callback();
    return;
  }
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  ctx.save();
  ctx.translate(halfW, halfH);
  ctx.rotate(-rotation);
  ctx.translate(-halfW, -halfH);
  try {
    callback();
  } finally {
    ctx.restore();
  }
}

function isShipNearAnyDockPort(ship) {
  if (!ship) return false;
  const cx = Number.isFinite(ship.worldX) ? ship.worldX : ship.dockX;
  const cy = Number.isFinite(ship.worldY) ? ship.worldY : ship.dockY;
  if (!Number.isFinite(cx) || !Number.isFinite(cy)) return false;
  if (!state.spaceObjects) return false;
  for (const obj of state.spaceObjects.values()) {
    if (obj?.kind !== "ship-port") continue;
    const dx = Number(obj.x) - cx;
    const dy = Number(obj.y) - cy;
    if (Math.hypot(dx, dy) <= SHIP_DOCK_PROMPT_RANGE) return true;
  }
  return false;
}

function isEntityInsideAnyShipDeck(entity) {
  if (!entity || !state.players) return false;
  const px = Number.isFinite(entity.renderX) ? entity.renderX : entity.x;
  const py = Number.isFinite(entity.renderY) ? entity.renderY : entity.y;
  if (!Number.isFinite(px) || !Number.isFinite(py)) return false;
  for (const other of state.players.values()) {
    if (!other || other.id === entity.id) continue;
    const ship = other.ship;
    if (!ship?.boarded || !ship.deckMode) continue;
    const layout = getShipLayout(ship);
    const center = shipCenter(ship, other);
    if (Math.abs(px - center.x) <= layout.deckW / 2 && Math.abs(py - center.y) <= layout.deckH / 2) {
      return true;
    }
  }
  return false;
}

function findShipDeckInteractionAt(wx, wy) {
  if (!isShipNavWorld()) return null;
  const self = state.players.get(state.selfId);
  if (!self) return null;
  let best = null;
  let bestDist = Infinity;
  for (const player of state.players.values()) {
    const ship = player?.ship;
    if (!ship?.boarded || !ship.deckMode) continue;
    const layout = getShipLayout(ship);
    const center = shipCenter(ship, player);
    const isNautical = isNauticalHull(ship.hullClass);
    const plankZone = isNautical ? clientPlankZoneAt(ship, wx, wy, 1.2) : null;
    const plankInside = isNautical
      ? Boolean(plankZone)
      : (() => {
          const plank = layout.plank || { x: layout.entry?.x || -layout.deckW / 2, y: layout.entry?.y || 0, w: 2.4, h: 2.0 };
          return (
            Math.abs(wx - (center.x + plank.x)) <= (Number(plank.w) || 2.4) / 2 &&
            Math.abs(wy - (center.y + plank.y)) <= (Number(plank.h) || 2.0) / 2
          );
        })();
    const inside =
      wx >= center.x - layout.deckW / 2 - 0.5 &&
      wx <= center.x + layout.deckW / 2 + 0.5 &&
      wy >= center.y - layout.deckH / 2 - 0.5 &&
      wy <= center.y + layout.deckH / 2 + 0.5;
    if (!inside && !plankInside) continue;
    const selfOnThisShip = self.ship?.boarded && self.ship?.id === ship.id;
    const reachFromSelf = Math.hypot((self.renderX ?? self.x) - wx, (self.renderY ?? self.y) - wy);
    if (!selfOnThisShip && reachFromSelf > 42) continue;
    if (!selfOnThisShip && isNautical && !plankInside) continue;

    for (const station of layout.stations) {
      const sx = center.x + station.x;
      const sy = center.y + station.y;
      const d = Math.hypot(wx - sx, wy - sy);
      if (d <= 1.15 && d < bestDist) {
        bestDist = d;
        best = { x: sx, y: sy, label: `${station.name} - use`, kind: "station" };
      }
    }

    for (const amenity of layout.amenities || []) {
      const ax = center.x + amenity.x;
      const ay = center.y + amenity.y;
      const d = Math.hypot(wx - ax, wy - ay);
      if (d <= 1.2 && d < bestDist) {
        bestDist = d;
        const label = amenity.kind === "bed" ? "Ship bunk - use" : amenity.kind === "kitchen" ? "Galley - use" : "Ship fixture - use";
        best = { x: ax, y: ay, label, kind: "fixture" };
      }
    }

    if (!best && !selfOnThisShip) {
      const boardAt = isNautical && plankZone
        ? shipLocalToWorldClient(ship, Number(plankZone.x) || 0, plankZone.side * (plankZone.railY + 0.8))
        : { x: center.x + layout.entry.x, y: center.y + layout.entry.y };
      best = { x: boardAt.x, y: boardAt.y, label: `${ship.name || "Ship"} - board at plank`, kind: "ship" };
    } else if (!best && selfOnThisShip) {
      best = { x: wx, y: wy, label: "Ship deck", kind: "deck" };
    }
  }
  return best;
}

// Returns the NPC crew member near (wx,wy) on the ship the viewer is standing in,
// if the viewer is close enough to give them an order.
function findShipCrewAt(wx, wy) {
  if (!isShipNavWorld()) return null;
  const self = state.players.get(state.selfId);
  if (!self) return null;
  const sx = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const sy = Number.isFinite(self.renderY) ? self.renderY : self.y;
  for (const player of state.players.values()) {
    const ship = player?.ship;
    if (!ship?.boarded || !ship.deckMode || !Array.isArray(ship.crew) || !ship.crew.length) continue;
    const onThis = self.ship?.id === ship.id || self.aboardShipId === ship.id;
    if (!onThis) continue;
    const center = shipCenter(ship, player);
    for (const crew of ship.crew) {
      if (crew.overboard) continue; // mid-plank-walk, no more orders
      const cx = center.x + (Number(crew.localX) || 0);
      const cy = center.y + (Number(crew.localY) || 0);
      if (Math.hypot(wx - cx, wy - cy) > 1.8) continue;
      if (Math.hypot(sx - cx, sy - cy) > 4.2) continue;
      return { ship, crew, x: cx, y: cy };
    }
  }
  return null;
}

function shipStationTakenByOther(ship, stationId, exceptCrewId) {
  if (Array.isArray(ship.crew)) {
    for (const c of ship.crew) {
      if (c.id === exceptCrewId) continue;
      if (c.stationId === stationId) return true;
    }
  }
  const self = state.players.get(state.selfId);
  if (self?.ship?.id === ship.id && self.ship?.stationId === stationId) return true;
  return false;
}

function showShipCrewMenu(ship, crew) {
  const layout = getShipLayout(ship);
  state.npcContext = { kind: "ship_crew", crewId: crew.id, shipId: ship.id };
  const labelRole = crew.role === "gunner"
    ? "Gunner"
    : crew.role === "repair"
      ? "Repair"
    : crew.role === "engineer"
      ? "Engineering"
      : crew.role === "sail_trim"
        ? "Sail Trim"
        : crew.role === "fishing"
          ? "Fishing"
          : crew.role === "lookout"
            ? "Lookout"
      : crew.idleKind === "bed" ? "Bed" : crew.idleKind === "galley" ? "Galley" : "Chilling";
  if (npcContextMenuName) npcContextMenuName.textContent = `${crew.name || "Crew"} - ${labelRole}`;
  if (npcContextMenuButtons) {
    npcContextMenuButtons.replaceChildren();
    const roles = [
      { id: "gunner", label: "Gunner" },
      { id: "engineer", label: "Engineering" },
      { id: "sail_trim", label: "Sail Trim" },
      { id: "fishing", label: "Fishing" },
      { id: "lookout", label: "Lookout" }
    ];
    for (const role of roles) {
      const stations = layout.stations.filter((st) => st.role === role.id);
      if (!stations.length) continue;
      const available = stations.some((st) => !shipStationTakenByOther(ship, st.id, crew.id));
      if (!available && crew.role !== role.id) continue;
      const btn = document.createElement("button");
      btn.dataset.npcAction = `crew_role:${role.id}`;
      btn.textContent = (crew.role === role.id ? "* " : "") + role.label;
      npcContextMenuButtons.append(btn);
    }
    const chillBtn = document.createElement("button");
    chillBtn.dataset.npcAction = "crew_chill";
    chillBtn.textContent = (!crew.stationId && crew.idleKind !== "bed" && crew.idleKind !== "galley" ? "* " : "") + "Chilling";
    const galleyBtn = document.createElement("button");
    galleyBtn.dataset.npcAction = "crew_galley";
    galleyBtn.textContent = (crew.idleKind === "galley" ? "* " : "") + "Galley";
    const bedBtn = document.createElement("button");
    bedBtn.dataset.npcAction = "crew_bed";
    bedBtn.textContent = (crew.idleKind === "bed" ? "* " : "") + "Bed";
    npcContextMenuButtons.append(chillBtn, galleyBtn, bedBtn);
    // Captains can dismiss crew for good — they walk the plank and swim off.
    const self = state.players.get(state.selfId);
    const isOwner = Boolean(self?.ship?.id === ship.id && !self.aboardShipId);
    if (isOwner) {
      const dismissBtn = document.createElement("button");
      dismissBtn.dataset.npcAction = "crew_dismiss";
      dismissBtn.textContent = "Dismiss (overboard)";
      npcContextMenuButtons.append(dismissBtn);
    }
  }
  const center = shipCenter(ship, null);
  positionNpcContextMenu(center.x + (Number(crew.localX) || 0), center.y + (Number(crew.localY) || 0));
  npcContextMenu?.classList.remove("hidden");
}

function getShipHullPolygonClient(hullClass) {
  if (isNauticalHull(hullClass)) {
    return [[0.96,0],[0.64,-0.70],[-0.62,-0.58],[-0.92,-0.24],[-0.92,0.24],[-0.62,0.58],[0.64,0.70]];
  }
  if (hullClass === "crew2" || hullClass === "crew3" || hullClass === "crew4" ||
      hullClass === "corvette" || hullClass === "cruiser" || hullClass === "frigate") {
    return [[0.96,0],[0.55,-0.55],[-0.55,-0.62],[-0.90,-0.30],[-0.90,0.30],[-0.55,0.62],[0.55,0.55]];
  }
  if (hullClass === "hauler" || hullClass === "freighter") {
    return [[-0.90,0.24],[-0.60,-0.62],[0.56,-0.62],[0.94,-0.04],[0.56,0.62],[-0.60,0.62]];
  }
  if (hullClass === "fighter" || hullClass === "interceptor" || hullClass === "needle") {
    return [[-0.94,0],[-0.32,-0.70],[0.94,0],[-0.32,0.70]];
  }
  if (hullClass === "yacht") {
    const pts = [];
    const sample = (p0, p1, p2, p3, steps = 14) => {
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        const u = 1 - t;
        pts.push([
          u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0],
          u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]
        ]);
      }
    };
    pts.push([-0.86, 0.16]);
    sample([-0.86, 0.16], [-0.50,-0.90], [0.44,-0.90], [0.92, 0]);
    sample([0.92, 0],     [0.48, 0.94], [-0.56, 0.94], [-0.86, 0.16]);
    return pts;
  }
  return [[-0.82,0.36],[-0.50,-0.34],[0.20,-0.62],[0.88,0.04],[0.40,0.78],[-0.44,0.56]];
}

function clientPointInPolygon(px, py, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-9) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}

function clientProjectPointToPolygonEdge(px, py, polygon) {
  let bestX = polygon[0][0], bestY = polygon[0][1];
  let bestDist = Infinity;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const x1 = polygon[j][0], y1 = polygon[j][1];
    const x2 = polygon[i][0], y2 = polygon[i][1];
    const dx = x2 - x1, dy = y2 - y1;
    const len2 = dx * dx + dy * dy;
    let t = len2 > 0 ? ((px - x1) * dx + (py - y1) * dy) / len2 : 0;
    t = Math.max(0, Math.min(1, t));
    const projX = x1 + t * dx;
    const projY = y1 + t * dy;
    const d2 = (projX - px) * (projX - px) + (projY - py) * (projY - py);
    if (d2 < bestDist) {
      bestDist = d2;
      bestX = projX;
      bestY = projY;
    }
  }
  return [bestX, bestY];
}

function clampPointToShipDeck(ship, x, y) {
  const layout = getShipLayout(ship);
  const center = shipCenter(ship, { x, y });
  const halfW = Math.max(0.5, layout.deckW / 2);
  const halfH = Math.max(0.5, layout.deckH / 2);
  let nx = (x - center.x) / halfW;
  let ny = (y - center.y) / halfH;
  const polygon = getShipHullPolygonClient(ship?.hullClass || "skiff");
  const margin = 0.12;
  if (!clientPointInPolygon(nx, ny, polygon)) {
    const [ex, ey] = clientProjectPointToPolygonEdge(nx, ny, polygon);
    const len = Math.hypot(ex, ey) || 1;
    nx = ex - (ex / len) * margin;
    ny = ey - (ey / len) * margin;
  }
  return {
    x: center.x + nx * halfW,
    y: center.y + ny * halfH
  };
}

function buildShipHullPath(hullClass, x, y, w, h) {
  ctx.beginPath();
  if (isNauticalHull(hullClass)) {
    ctx.moveTo(x + w * 0.98, y + h * 0.50);
    ctx.lineTo(x + w * 0.82, y + h * 0.15);
    ctx.lineTo(x + w * 0.19, y + h * 0.21);
    ctx.lineTo(x + w * 0.04, y + h * 0.38);
    ctx.lineTo(x + w * 0.04, y + h * 0.62);
    ctx.lineTo(x + w * 0.19, y + h * 0.79);
    ctx.lineTo(x + w * 0.82, y + h * 0.85);
    ctx.closePath();
    return;
  }
  if (hullClass === "crew2" || hullClass === "crew3" || hullClass === "crew4" ||
      hullClass === "corvette" || hullClass === "cruiser" || hullClass === "frigate") {
    // Symmetric crew capsule: pointed bow (right), wide hull, flat stern (left).
    ctx.moveTo(x + w * 0.98, y + h * 0.50);
    ctx.lineTo(x + w * 0.775, y + h * 0.225);
    ctx.lineTo(x + w * 0.225, y + h * 0.19);
    ctx.lineTo(x + w * 0.05, y + h * 0.35);
    ctx.lineTo(x + w * 0.05, y + h * 0.65);
    ctx.lineTo(x + w * 0.225, y + h * 0.81);
    ctx.lineTo(x + w * 0.775, y + h * 0.775);
    ctx.closePath();
    return;
  }
  if (hullClass === "hauler" || hullClass === "freighter") {
    ctx.moveTo(x + w * 0.05, y + h * 0.62);
    ctx.lineTo(x + w * 0.20, y + h * 0.19);
    ctx.lineTo(x + w * 0.78, y + h * 0.19);
    ctx.lineTo(x + w * 0.97, y + h * 0.48);
    ctx.lineTo(x + w * 0.78, y + h * 0.81);
    ctx.lineTo(x + w * 0.20, y + h * 0.81);
  } else if (hullClass === "fighter" || hullClass === "interceptor" || hullClass === "needle") {
    ctx.moveTo(x + w * 0.03, y + h * 0.5);
    ctx.lineTo(x + w * 0.34, y + h * 0.15);
    ctx.lineTo(x + w * 0.97, y + h * 0.5);
    ctx.lineTo(x + w * 0.34, y + h * 0.85);
  } else if (hullClass === "yacht") {
    ctx.moveTo(x + w * 0.07, y + h * 0.58);
    ctx.bezierCurveTo(x + w * 0.25, y + h * 0.05, x + w * 0.72, y + h * 0.05, x + w * 0.96, y + h * 0.5);
    ctx.bezierCurveTo(x + w * 0.74, y + h * 0.97, x + w * 0.28, y + h * 0.97, x + w * 0.07, y + h * 0.58);
  } else {
    ctx.moveTo(x + w * 0.09, y + h * 0.68);
    ctx.lineTo(x + w * 0.25, y + h * 0.33);
    ctx.lineTo(x + w * 0.60, y + h * 0.19);
    ctx.lineTo(x + w * 0.94, y + h * 0.52);
    ctx.lineTo(x + w * 0.70, y + h * 0.89);
    ctx.lineTo(x + w * 0.28, y + h * 0.78);
  }
  ctx.closePath();
}

function drawAngledSail(cx, cy, w, h, sailAngle = 0, fill = "rgba(245, 230, 200, 0.92)") {
  const angle = clampValue(sailAngle * 0.8, -0.72, 0.72, 0);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.strokeStyle = "#2a1808";
  ctx.lineWidth = Math.max(2, h * 0.026);
  ctx.beginPath();
  ctx.moveTo(-w * 0.30, 0);
  ctx.lineTo(w * 0.30, 0);
  ctx.stroke();
  ctx.fillStyle = fill;
  ctx.strokeStyle = "rgba(42, 24, 8, 0.75)";
  ctx.lineWidth = Math.max(1.4, h * 0.018);
  ctx.beginPath();
  ctx.moveTo(-w * 0.20, -h * 0.19);
  ctx.quadraticCurveTo(w * 0.22, -h * 0.13, w * 0.25, -h * 0.02);
  ctx.quadraticCurveTo(w * 0.21, h * 0.13, -w * 0.20, h * 0.19);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "rgba(42, 24, 8, 0.32)";
  ctx.lineWidth = 1;
  for (let rib = -0.10; rib <= 0.10; rib += 0.05) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, h * rib);
    ctx.lineTo(w * 0.16, h * rib * 0.62);
    ctx.stroke();
  }
  ctx.restore();
}

// Draws a properly "boaty" sailing-ship exterior, seen from above with the bow
// pointing along +x (right). Layers, stern to bow: hull shell, planked deck,
// inner bulwark rails, hatches, masts with billowing sails + rigging, and a
// bowsprit. The number of masts scales with the hull class. `(x,y)` is the
// top-left of the w×h bounding box; the caller has already rotated to heading.
function drawSailShipShape(hullClass, x, y, w, h, color, sailAngle = 0) {
  const cx = x + w * 0.5;
  const cy = y + h * 0.5;

  // 1) Dark outer hull shell (waterline planking shows beneath the deck).
  ctx.fillStyle = "#2d1c0f";
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.fill();

  // 2) Raised wooden deck inset from the hull edge — the walkable area.
  ctx.save();
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.clip();
  const deckGrad = ctx.createLinearGradient(x, y + h * 0.2, x, y + h * 0.8);
  deckGrad.addColorStop(0, "#a9783f");
  deckGrad.addColorStop(0.5, "#8a5d30");
  deckGrad.addColorStop(1, "#6f4a26");
  ctx.fillStyle = deckGrad;
  ctx.fillRect(x + w * 0.04, y + h * 0.10, w * 0.92, h * 0.80);

  // Fore-and-aft deck planks (run the length of the ship).
  ctx.strokeStyle = "rgba(45, 26, 10, 0.45)";
  ctx.lineWidth = Math.max(1, h * 0.018);
  for (let p = 0.16; p <= 0.86; p += 0.105) {
    ctx.beginPath();
    ctx.moveTo(x + w * 0.07, y + h * p);
    ctx.lineTo(x + w * 0.93, y + h * p);
    ctx.stroke();
  }
  // Subtle caulking cross-seams.
  ctx.strokeStyle = "rgba(45, 26, 10, 0.22)";
  ctx.lineWidth = 1;
  for (let i = 0.16; i <= 0.86; i += 0.085) {
    ctx.beginPath();
    ctx.moveTo(x + w * i, y + h * 0.14);
    ctx.lineTo(x + w * i, y + h * 0.86);
    ctx.stroke();
  }
  ctx.restore();

  // 3) Inner bulwark rail (a lighter lip around the deck edge).
  ctx.strokeStyle = "#c79a5d";
  ctx.lineWidth = Math.max(2, h * 0.05);
  buildShipHullPath(hullClass, x + w * 0.025, y + h * 0.05, w * 0.95, h * 0.90);
  ctx.stroke();

  // 4) Painted hull trim along the very outside, in the ship's accent colour.
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2.5, h * 0.045);
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.stroke();

  // 5) Cargo hatch / cabin amidships-aft.
  ctx.fillStyle = "#5c3c20";
  ctx.fillRect(x + w * 0.18, y + h * 0.40, w * 0.12, h * 0.20);
  ctx.strokeStyle = "rgba(28, 16, 6, 0.7)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + w * 0.18, y + h * 0.40, w * 0.12, h * 0.20);

  // Stern cabin (raised quarterdeck) toward the bow side for the helm.
  ctx.fillStyle = "#7a5430";
  ctx.fillRect(x + w * 0.74, y + h * 0.34, w * 0.12, h * 0.32);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + w * 0.74, y + h * 0.34, w * 0.12, h * 0.32);

  // 6) Masts + sails. Tall ships get extra masts.
  const mastCount = hullClass === "manowar" ? 3 : hullClass === "galleon" ? 3 : hullClass === "brig" ? 2 : 1;
  const mastXs = mastCount === 3 ? [0.34, 0.55, 0.72]
    : mastCount === 2 ? [0.40, 0.66]
      : [0.56];
  const sailScale = mastCount === 1 ? 0.60 : mastCount === 2 ? 0.40 : 0.30;
  // Rigging lines fore/aft to the mast tops (drawn under the sails).
  ctx.strokeStyle = "rgba(30, 18, 8, 0.5)";
  ctx.lineWidth = 1;
  for (const mx of mastXs) {
    ctx.beginPath();
    ctx.moveTo(x + w * 0.02, cy);
    ctx.lineTo(x + w * mx, cy);
    ctx.lineTo(x + w * 0.97, cy);
    ctx.stroke();
  }
  for (const mx of mastXs) {
    drawAngledSail(x + w * mx, cy, w * sailScale, h * 0.66, sailAngle);
  }
  // Mast trunks drawn over the sails so they read as the spine.
  ctx.fillStyle = "#2a1808";
  for (const mx of mastXs) {
    const mw = Math.max(2.5, w * 0.02);
    ctx.fillRect(x + w * mx - mw / 2, y + h * 0.18, mw, h * 0.64);
  }

  // 7) Bowsprit jutting off the bow with a small jib sail.
  ctx.strokeStyle = "#2a1808";
  ctx.lineWidth = Math.max(2, w * 0.012);
  ctx.beginPath();
  ctx.moveTo(x + w * 0.90, cy);
  ctx.lineTo(x + w * 1.04, cy);
  ctx.stroke();
  ctx.fillStyle = "rgba(245, 230, 200, 0.85)";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.92, cy);
  ctx.lineTo(x + w * 1.03, cy - h * 0.09);
  ctx.lineTo(x + w * 1.03, cy + h * 0.09);
  ctx.closePath();
  ctx.fill();
}

function drawShipHullShape(hullClass, x, y, w, h, color, ship = null) {
  if (isNauticalHull(hullClass)) {
    drawSailShipShape(hullClass, x, y, w, h, color, Number(ship?.sailAngle) || 0);
    return;
  }
  ctx.fillStyle = "rgba(18, 30, 48, 0.96)";
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.fill();

  ctx.fillStyle = color;
  if (hullClass === "freighter" || hullClass === "hauler") {
    ctx.fillRect(x + w * 0.22, y + h * 0.21, w * 0.44, h * 0.17);
    ctx.fillRect(x + w * 0.22, y + h * 0.62, w * 0.44, h * 0.17);
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.fillRect(x + w * 0.73, y + h * 0.41, w * 0.12, h * 0.14);
  } else if (hullClass === "fighter" || hullClass === "interceptor" || hullClass === "needle") {
    ctx.fillRect(x + w * 0.38, y + h * 0.42, w * 0.42, h * 0.12);
    ctx.fillStyle = "rgba(255,255,255,0.78)";
    ctx.fillRect(x + w * 0.58, y + h * 0.34, w * 0.11, h * 0.15);
  } else {
    ctx.fillRect(x + w * 0.28, y + h * 0.33, w * 0.28, h * 0.31);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.fillRect(x + w * 0.38, y + h * 0.42, w * 0.09, h * 0.11);
  }

  ctx.fillStyle = "rgba(103,240,255,0.25)";
  ctx.fillRect(x + w * 0.12, y + h * 0.46, w * 0.76, h * 0.11);
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.strokeStyle = color;
  ctx.lineWidth = hullClass === "needle" ? 2 : 3;
  ctx.stroke();
}

function drawShipVehicleObject(obj, sx, sy, boarded = false, facing = 0, thrust = false) {
  const color = obj?.color || "#67f0ff";
  const hullClass = obj?.hullClass || obj?.templateId || "skiff";
  const { w, h } = shipHullDimensions(hullClass);
  ctx.save();
  ctx.translate(sx, sy);
  ctx.rotate(Number.isFinite(facing) ? facing : 0);
  const x = -w / 2;
  const y = -h / 2;
  if (boarded && !isNauticalHull(hullClass)) {
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
  }
  if (thrust && boarded) {
    if (isNauticalHull(hullClass)) {
      // Foamy V-shaped wake trailing off the stern (left, -x), plus bow spray.
      const t = performance.now() / 160;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 4; i += 1) {
        const ph = (t + i * 0.55) % 1;
        const len = w * (0.18 + ph * 0.85);
        const spread = h * (0.18 + ph * 0.55);
        const fade = (1 - ph) * 0.32;
        ctx.strokeStyle = `rgba(210, 240, 255, ${fade})`;
        ctx.lineWidth = Math.max(1.5, h * 0.05 * (1 - ph * 0.5));
        ctx.beginPath();
        ctx.moveTo(x - len, y + h * 0.5 - spread);
        ctx.lineTo(x + w * 0.08, y + h * 0.5);
        ctx.lineTo(x - len, y + h * 0.5 + spread);
        ctx.stroke();
      }
      const bowFlick = 0.4 + Math.sin(performance.now() / 90) * 0.2;
      ctx.fillStyle = `rgba(225, 245, 255, ${bowFlick * 0.5})`;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.96, y + h * 0.5, w * 0.07, h * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      const flick = 0.55 + Math.sin(performance.now() / 45) * 0.25;
      ctx.fillStyle = `rgba(255, 160, 80, ${flick})`;
      ctx.beginPath();
      ctx.moveTo(x - 4, y + h * 0.55);
      ctx.lineTo(x - 18 - flick * 10, y + h * 0.5);
      ctx.lineTo(x - 4, y + h * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(120, 200, 255, ${flick * 0.5})`;
      ctx.beginPath();
      ctx.moveTo(x - 2, y + h * 0.55);
      ctx.lineTo(x - 12 - flick * 6, y + h * 0.5);
      ctx.lineTo(x - 2, y + h * 0.44);
      ctx.closePath();
      ctx.fill();
    }
  }
  if (!isNauticalHull(hullClass)) {
    drawEllipseShadow(x - 6, y + h * 0.84, w + 12, 10, 0.22);
  }
  drawShipHullShape(hullClass, x, y, w, h, color, obj);
  ctx.restore();
  // Combat drones orbit sci-fi hulls when underway; sailing ships use deck cannons instead.
  if (boarded && !isNauticalHull(hullClass)) {
    drawShipOrbitDrones(hullClass, sx, sy, color);
  }
  if (obj?.hideName) return;
  ctx.save();
  ctx.translate(sx, sy);
  ctx.font = "bold 10px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(4,8,16,0.9)";
  ctx.fillStyle = color;
  const nameY = -h / 2 - 6;
  ctx.strokeText(obj?.name || "Ship", 0, nameY);
  ctx.fillText(obj?.name || "Ship", 0, nameY);
  ctx.restore();
}

function shieldFacingToAngle(facing) {
  if (facing === "right") return 0;
  if (facing === "back") return Math.PI / 2;
  if (facing === "left") return Math.PI;
  return -Math.PI / 2;
}

function defaultShipShieldSections(shipOrClass = "skiff") {
  const layout = getShipLayout(shipOrClass);
  const fallbackDirections = ["front", "back", "right", "left"];
  const sections = {};
  let index = 0;
  for (const station of layout.stations || []) {
    if (station.role !== "engineer") continue;
    sections[station.id] = station.defaultShieldFacing || fallbackDirections[index] || "front";
    index += 1;
  }
  return sections;
}

function shipShieldSections(ship, layout = getShipLayout(ship)) {
  const defaults = defaultShipShieldSections(ship);
  const source = ship?.shieldSections && typeof ship.shieldSections === "object" ? ship.shieldSections : {};
  const sections = {};
  for (const station of layout.stations || []) {
    if (station.role !== "engineer") continue;
    sections[station.id] = source[station.id] || defaults[station.id] || ship?.shieldFacing || "front";
  }
  return sections;
}

function stationShieldFacing(ship, station) {
  if (!station || station.role !== "engineer") return null;
  const sections = shipShieldSections(ship);
  return sections[station.id] || ship?.shieldFacing || station.defaultShieldFacing || "front";
}

function drawStationActiveRing(wx, wy, active, color, radius = 24) {
  if (!active) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(wx, wy, radius, 0, Math.PI * 2);
  ctx.stroke();
}

function drawPilotStation(wx, wy, active, color, isCaptain = false) {
  const width = isCaptain ? 38 : 26;
  const height = isCaptain ? 30 : 23;
  ctx.fillStyle = "rgba(8, 16, 28, 0.96)";
  ctx.strokeStyle = color;
  ctx.lineWidth = isCaptain ? 2.5 : 2;
  roundedRect(wx - width / 2, wy - height / 2, width, height, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = active ? "rgba(103,240,255,0.92)" : "rgba(44, 62, 86, 0.94)";
  roundedRect(wx - width * 0.26, wy - height * 0.18, width * 0.52, height * 0.42, 4);
  ctx.fill();

  ctx.strokeStyle = active ? "#06101c" : color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(wx - width * 0.22, wy + height * 0.08);
  ctx.lineTo(wx, wy + height * 0.22);
  ctx.lineTo(wx + width * 0.22, wy + height * 0.08);
  ctx.stroke();

  if (isCaptain) {
    ctx.fillStyle = active ? "#06101c" : "#ffd36d";
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const a = -Math.PI / 2 + i * (Math.PI * 2 / 10);
      const r = i % 2 === 0 ? 6 : 3;
      const px = wx + Math.cos(a) * r;
      const py = wy - 8 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  drawStationActiveRing(wx, wy, active, color, isCaptain ? 24 : 19);
}

function drawGunnerStation(wx, wy, active, color) {
  ctx.fillStyle = "rgba(12, 16, 24, 0.96)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  roundedRect(wx - 17, wy - 12, 34, 24, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = active ? color : "rgba(70, 78, 94, 0.96)";
  ctx.beginPath();
  ctx.arc(wx - 3, wy, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(wx + 3, wy - 3, 18, 6);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(wx + 14, wy - 1.5, 6, 3);

  ctx.strokeStyle = active ? "#ffe2d5" : color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(wx - 3, wy, 11, 0, Math.PI * 2);
  ctx.moveTo(wx - 3, wy - 15);
  ctx.lineTo(wx - 3, wy - 9);
  ctx.moveTo(wx - 3, wy + 9);
  ctx.lineTo(wx - 3, wy + 15);
  ctx.moveTo(wx - 17, wy);
  ctx.lineTo(wx - 11, wy);
  ctx.moveTo(wx + 6, wy);
  ctx.lineTo(wx + 12, wy);
  ctx.stroke();
  drawStationActiveRing(wx, wy, active, color, 20);
}

function drawEngineerStation(wx, wy, active, color, shieldFacing) {
  ctx.fillStyle = "rgba(6, 20, 22, 0.96)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  roundedRect(wx - 20, wy - 14, 40, 28, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = active ? "rgba(143,227,136,0.88)" : "rgba(39, 74, 64, 0.95)";
  roundedRect(wx - 15, wy - 9, 30, 14, 3);
  ctx.fill();
  ctx.fillStyle = active ? "#06150e" : "rgba(143,227,136,0.65)";
  ctx.fillRect(wx - 11, wy - 5, 9, 2);
  ctx.fillRect(wx - 11, wy - 1, 18, 2);
  ctx.fillRect(wx - 11, wy + 3, 13, 2);

  const angle = shieldFacingToAngle(shieldFacing);
  ctx.strokeStyle = active ? "#f2fff0" : color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(wx + 10, wy + 7, 6, angle - Math.PI / 4, angle + Math.PI / 4);
  ctx.stroke();
  drawStationActiveRing(wx, wy, active, color, 23);
}

function drawRepairStation(wx, wy, active, color) {
  ctx.fillStyle = "rgba(38, 24, 14, 0.96)";
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  roundedRect(wx - 21, wy - 14, 42, 28, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = active ? "#f5deb3" : "#8b6239";
  for (let i = 0; i < 3; i += 1) {
    ctx.fillRect(wx - 15 + i * 10, wy - 8 + i * 2, 8, 18);
  }
  ctx.strokeStyle = active ? "#2a1808" : "rgba(42,24,8,0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(wx - 14, wy + 8);
  ctx.lineTo(wx + 16, wy - 6);
  ctx.moveTo(wx - 9, wy - 10);
  ctx.lineTo(wx + 13, wy + 9);
  ctx.stroke();
  drawStationActiveRing(wx, wy, active, color, 23);
}

function drawShipStationObject(ship, station, wx, wy) {
  const active = ship?.stationId === station.id;
  if (isNauticalHull(ship?.hullClass)) {
    if (station.id === "helm" || station.role === "pilot") {
      drawPilotStation(wx, wy, active, "#f5deb3", true);
      return;
    }
    if (station.role === "gunner") {
      // Deck cannon: the barrel slews toward the aim point (world angle from
      // the server), drawn relative to the rotated deck frame.
      const worldAngle = Number(ship?.cannons?.[station.id]);
      const localAngle = Number.isFinite(worldAngle)
        ? worldAngle - shipRenderFacing(ship)
        : ((Number(station.y) || 0) >= 0 ? Math.PI / 2 : -Math.PI / 2);
      ctx.save();
      ctx.translate(wx, wy);
      // Carriage
      ctx.fillStyle = "#4a2f17";
      ctx.fillRect(-10, -8, 20, 16);
      ctx.strokeStyle = "#2a1808";
      ctx.lineWidth = 2;
      ctx.strokeRect(-10, -8, 20, 16);
      // Barrel
      ctx.rotate(localAngle);
      ctx.fillStyle = active ? "#1d1208" : "#2a1808";
      ctx.fillRect(-4, -5, 26, 10);
      ctx.fillStyle = "#0f0a05";
      ctx.fillRect(20, -6, 5, 12);
      ctx.restore();
      // Breech cap
      ctx.fillStyle = "#1d1208";
      ctx.beginPath();
      ctx.arc(wx, wy, 7, 0, Math.PI * 2);
      ctx.fill();
      drawStationActiveRing(wx, wy, active, "#ff8f6b", 22);
      return;
    }
    if (station.id === "anchor") {
      ctx.save();
      ctx.translate(wx, wy);
      ctx.strokeStyle = active ? "#f5deb3" : "#2a1808";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 2, 10, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.moveTo(0, -13);
      ctx.lineTo(0, 10);
      ctx.moveTo(-8, -7);
      ctx.lineTo(8, -7);
      ctx.stroke();
      ctx.restore();
      drawStationActiveRing(wx, wy, active, "#f5deb3", 18);
      return;
    }
    if (station.role === "sail_trim") {
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(Number(ship?.sailAngle) || 0);
      ctx.strokeStyle = active ? "#fff2cf" : "#2a1808";
      ctx.lineWidth = active ? 4 : 3;
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(22, 0);
      ctx.stroke();
      ctx.restore();
      drawStationActiveRing(wx, wy, active, "#f5deb3", 20);
      return;
    }
    if (station.role === "repair") {
      drawRepairStation(wx, wy, active, "#f5deb3");
      return;
    }
  }
  if (station.role === "gunner") {
    drawGunnerStation(wx, wy, active, "#ff8f6b");
    return;
  }
  if (station.role === "engineer") {
    drawEngineerStation(wx, wy, active, "#8fe388", stationShieldFacing(ship, station));
    return;
  }
  if (station.role === "repair") {
    drawRepairStation(wx, wy, active, "#f5deb3");
    return;
  }
  if (station.role === "sail_trim" || station.role === "fishing" || station.role === "lookout") {
    const color = station.role === "sail_trim" ? "#f5deb3" : station.role === "fishing" ? "#4ec5ff" : "#ffd166";
    drawEngineerStation(wx, wy, active, color, "front");
    return;
  }
  drawPilotStation(wx, wy, active, "#67f0ff", station.role === "captain");
}

function drawShipDeckObject(ship, sx, sy) {
  const layout = getShipLayout(ship);
  const color = ship?.color || "#67f0ff";
  const hullClass = ship?.hullClass || "skiff";
  const nautical = isNauticalHull(hullClass);
  // Interior size matches the player walkable area (deck tiles), so players have room to walk
  const w = layout.deckW * TILE_SIZE;
  const h = layout.deckH * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;

  ctx.save();
  if (!nautical) {
    drawEllipseShadow(x - 10, y + h * 0.82, w + 20, 14, 0.22);
  }

  // Boarding planks bridge over both rails — drawn first so the hull overlaps
  // their inboard ends and only the overhang reads outside the silhouette.
  if (nautical && Array.isArray(layout.planks)) {
    for (const plank of layout.planks) {
      const side = plank.side >= 0 ? 1 : -1;
      const plankW = SHIP_PLANK_HALF_WIDTH * 2 * TILE_SIZE;
      const px = sx + (Number(plank.x) || 0) * TILE_SIZE - plankW / 2;
      const yInner = sy + side * (layout.deckH / 2 - 0.9) * TILE_SIZE;
      const yOuter = sy + side * (layout.deckH / 2 + SHIP_PLANK_REACH) * TILE_SIZE;
      const py = Math.min(yInner, yOuter);
      const ph = Math.abs(yOuter - yInner);
      ctx.fillStyle = "#8b6239";
      ctx.fillRect(px, py, plankW, ph);
      ctx.strokeStyle = "#2a1808";
      ctx.lineWidth = 2;
      ctx.strokeRect(px, py, plankW, ph);
      ctx.strokeStyle = "rgba(42, 24, 8, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px + plankW / 2, py);
      ctx.lineTo(px + plankW / 2, py + ph);
      ctx.stroke();
    }
  }

  // Draw dark hull-shaped fill (silhouette matches the exterior)
  ctx.fillStyle = nautical ? "#3b2614" : "rgba(8, 15, 28, 0.96)";
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.fill();

  // Clip interior decorations to the hull silhouette
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.clip();

  // Interior floor
  ctx.fillStyle = nautical ? "#7b522e" : "rgba(28, 44, 64, 0.96)";
  ctx.fillRect(x + w * 0.04, y + h * 0.06, w * 0.92, h * 0.88);

  if (nautical) {
    ctx.strokeStyle = "rgba(45, 26, 10, 0.55)";
    ctx.lineWidth = 1;
    for (let i = 0.16; i <= 0.84; i += 0.055) {
      ctx.beginPath();
      ctx.moveTo(x + w * i, y + h * 0.13);
      ctx.lineTo(x + w * i, y + h * 0.87);
      ctx.stroke();
    }
  } else {
    // Bridge/cockpit highlight at the bow (right side)
    ctx.fillStyle = "rgba(103,240,255,0.10)";
    ctx.fillRect(x + w * 0.55, y + h * 0.12, w * 0.38, h * 0.76);
  }

  // Center walkway stripe
  ctx.fillStyle = nautical ? "rgba(245,222,179,0.16)" : "rgba(103,240,255,0.16)";
  ctx.fillRect(x + w * 0.12, y + h * 0.46, w * 0.76, h * 0.08);

  // Amenities (in tile-space, scaled by TILE_SIZE)
  for (const amenity of layout.amenities || []) {
    const ax = sx + amenity.x * TILE_SIZE;
    const ay = sy + amenity.y * TILE_SIZE;
    if (amenity.kind === "bed") {
      ctx.fillStyle = "rgba(20, 32, 48, 0.95)";
      ctx.fillRect(ax - 22, ay - 12, 44, 24);
      ctx.fillStyle = "rgba(150, 210, 255, 0.7)";
      ctx.fillRect(ax - 18, ay - 9, 16, 18);
      ctx.strokeStyle = "rgba(103,240,255,0.5)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(ax - 22, ay - 12, 44, 24);
    } else if (amenity.kind === "kitchen") {
      ctx.fillStyle = "rgba(14, 22, 34, 0.95)";
      ctx.fillRect(ax - 26, ay - 16, 52, 32);
      ctx.fillStyle = "rgba(255, 210, 110, 0.75)";
      ctx.fillRect(ax - 16, ay - 6, 32, 8);
      ctx.fillStyle = "rgba(103,240,255,0.55)";
      ctx.fillRect(ax - 12, ay + 4, 24, 4);
    } else if (amenity.kind === "mast") {
      ctx.fillStyle = "#2a1808";
      ctx.fillRect(ax - 5, ay - h * 0.38, 10, h * 0.76);
      drawAngledSail(ax, ay, w * 0.48, h * 0.46, Number(ship?.sailAngle) || 0, "rgba(245, 230, 200, 0.9)");
    } else if (amenity.kind === "anchor") {
      ctx.strokeStyle = "#2a1808";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(ax, ay + 2, 10, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.moveTo(ax, ay - 13);
      ctx.lineTo(ax, ay + 10);
      ctx.moveTo(ax - 8, ay - 7);
      ctx.lineTo(ax + 8, ay - 7);
      ctx.stroke();
    } else if (amenity.kind === "parrot") {
      ctx.save();
      ctx.translate(ax, ay);
      ctx.fillStyle = "#2a1808";
      ctx.fillRect(-12, 10, 24, 4);
      ctx.fillStyle = "#24a05a";
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 11, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d9273e";
      ctx.beginPath();
      ctx.arc(-2, -8, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.beginPath();
      ctx.moveTo(3, -9);
      ctx.lineTo(11, -6);
      ctx.lineTo(3, -4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#0b1012";
      ctx.beginPath();
      ctx.arc(0, -10, 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1f7fce";
      ctx.beginPath();
      ctx.moveTo(-6, 2);
      ctx.lineTo(-15, 7);
      ctx.lineTo(-8, -2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = "rgba(12, 22, 35, 0.95)";
      ctx.fillRect(ax - 26, ay - 14, 52, 28);
      ctx.strokeStyle = "rgba(103,240,255,0.4)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(ax - 26, ay - 14, 52, 28);
    }
  }

  // Teleporter pad — animated cyan disc; clicking it opens the teleport menu.
  if (layout.teleporter) {
    const tx = sx + Number(layout.teleporter.x) * TILE_SIZE;
    const ty = sy + Number(layout.teleporter.y) * TILE_SIZE;
    const t = performance.now() / 1000;
    const pulse = 0.55 + Math.sin(t * 2.4) * 0.18;
    ctx.save();
    // Floor pad
    ctx.fillStyle = "rgba(10, 18, 30, 0.95)";
    ctx.beginPath();
    ctx.arc(tx, ty, 18, 0, Math.PI * 2);
    ctx.fill();
    // Inner glow rings
    for (let i = 0; i < 3; i += 1) {
      ctx.strokeStyle = `rgba(103, 240, 255, ${pulse - i * 0.16})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tx, ty, 16 - i * 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Central beam
    const beam = ctx.createRadialGradient(tx, ty - 12, 0, tx, ty - 12, 12);
    beam.addColorStop(0, `rgba(180, 240, 255, ${pulse})`);
    beam.addColorStop(1, "rgba(103, 240, 255, 0)");
    ctx.fillStyle = beam;
    ctx.fillRect(tx - 12, ty - 24, 24, 24);
    // Label
    ctx.font = "bold 9px ui-sans-serif, system-ui";
    ctx.textAlign = "center";
    ctx.fillStyle = "#67f0ff";
    ctx.strokeStyle = "rgba(4,8,16,0.85)";
    ctx.lineWidth = 3;
    ctx.strokeText("TELEPORTER", tx, ty + 28);
    ctx.fillText("TELEPORTER", tx, ty + 28);
    ctx.restore();
  }

  // Stations - role-specific icons at full tile scale.
  for (const station of layout.stations) {
    const wx = sx + station.x * TILE_SIZE;
    const wy = sy + station.y * TILE_SIZE;
    drawShipStationObject(ship, station, wx, wy);
  }

  ctx.restore();
  ctx.save();

  // Shield arcs outside the hull clip. Each engineering station owns one shield section.
  const shieldSections = shipShieldSections(ship, layout);
  const shieldEntries = Object.entries(shieldSections);
  ctx.translate(sx, sy);
  const shieldColors = [
    "rgba(103, 240, 255, 0.68)",
    "rgba(143, 227, 136, 0.66)",
    "rgba(255, 211, 109, 0.62)",
    "rgba(255, 143, 107, 0.62)"
  ];
  if (!nautical && !shieldEntries.length) {
    shieldEntries.push(["ship", ship?.shieldFacing || "front"]);
  }
  if (!nautical) shieldEntries.forEach(([, facing], index) => {
    const shieldAngle = shieldFacingToAngle(facing);
    ctx.strokeStyle = shieldColors[index % shieldColors.length];
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(w, h) * (0.54 + index * 0.025), shieldAngle - Math.PI / 4, shieldAngle + Math.PI / 4);
    ctx.stroke();
  });
  ctx.restore();

  ctx.save();
  // Hull outline matches the exterior silhouette
  buildShipHullPath(hullClass, x, y, w, h);
  ctx.strokeStyle = color;
  ctx.lineWidth = hullClass === "needle" ? 3 : 4;
  ctx.stroke();

  if (!ship?.hideName) {
    // Ship name above hull
    ctx.fillStyle = color;
    ctx.font = "bold 12px ui-sans-serif, system-ui";
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(4,8,16,0.9)";
    ctx.strokeText(ship?.name || "Ship", sx, y - 8);
    ctx.fillText(ship?.name || "Ship", sx, y - 8);

    // Health/shield bars
    const hp = Math.max(0, Math.min(1, (Number(ship?.health) || 0) / Math.max(1, Number(ship?.maxHealth) || 1)));
    const shp = Math.max(0, Math.min(1, (Number(ship?.shields) || 0) / Math.max(1, Number(ship?.maxShields) || 1)));
    ctx.fillStyle = "rgba(2, 8, 14, 0.82)";
    ctx.fillRect(x + 10, y + h + 6, 80, 12);
    ctx.fillStyle = "#ef6461";
    ctx.fillRect(x + 12, y + h + 8, 36 * hp, 3);
    ctx.fillStyle = "#67f0ff";
    ctx.fillRect(x + 12, y + h + 13, 36 * shp, 3);
  }
  ctx.restore();
}

const NAUTICAL_HELM_SCREEN_ROTATION = -Math.PI / 2;

function withNauticalDeckRotation(shipSx, shipSy, rotation, callback) {
  ctx.save();
  ctx.translate(shipSx, shipSy);
  ctx.rotate(Number.isFinite(rotation) ? rotation : 0);
  callback();
  ctx.restore();
}

function withRotatedNauticalDeck(ship, shipSx, shipSy, callback) {
  withNauticalDeckRotation(shipSx, shipSy, shipRenderFacing(ship), callback);
}

function drawRotatedNauticalDeck(ship, shipSx, shipSy) {
  withRotatedNauticalDeck(ship, shipSx, shipSy, () => {
    drawShipDeckObject(ship, 0, 0);
    drawShipCrew(ship, 0, 0);
  });
}

function drawHelmNauticalDeck(ship, shipSx, shipSy) {
  withNauticalDeckRotation(shipSx, shipSy, NAUTICAL_HELM_SCREEN_ROTATION, () => {
    drawShipDeckObject(ship, 0, 0);
    drawShipCrew(ship, 0, 0);
  });
}

function ambientShipVisualCrew(ship) {
  const layout = getShipLayout(ship);
  const stations = layout.stations || [];
  const helm = stations.find((s) => s.role === "pilot") || { x: 0, y: 0 };
  const guns = stations.filter((s) => s.role === "gunner");
  const idle = layout.crewIdle || [];
  const crew = [
    { id: "helm", name: "Helm", color: "#f5deb3", localX: helm.x, localY: helm.y, facing: 0, role: "pilot", stationId: "helm" },
    ...guns.slice(0, 2).map((gun, i) => ({ id: `gun_${i}`, name: "Gunner", color: "#d8a35d", localX: gun.x, localY: gun.y, facing: i ? Math.PI / 2 : -Math.PI / 2, role: "gunner", stationId: gun.id })),
    ...idle.slice(0, 2).map((spot, i) => ({ id: `deck_${i}`, name: "Deckhand", color: i ? "#8fd1a8" : "#9cc7ff", localX: spot.x, localY: spot.y, facing: Math.PI, role: null, idleKind: "chill" }))
  ];
  return crew;
}

function drawAmbientShipCrew(ship, shipSx, shipSy) {
  const crew = ambientShipVisualCrew(ship);
  withRotatedNauticalDeck(ship, shipSx, shipSy, () => {
    for (const member of crew) {
      const cx = (Number(member.localX) || 0) * TILE_SIZE;
      const cy = (Number(member.localY) || 0) * TILE_SIZE;
      drawCharacter({
        id: `ambient_${ship.id}_${member.id}`,
        name: member.name,
        facing: member.facing,
        renderMoving: false,
        torsoColor: member.color,
        ship: { boarded: true, deckMode: true }
      }, cx, cy, true, { insideShipDeck: true, restingBench: Boolean(member.stationId) });
    }
  });
}

function drawCharacterOnNauticalDeckRotation(entity, center, shipSx, shipSy, rotation, isNpc, poseOpts = {}) {
  const localX = ((Number.isFinite(entity.renderX) ? entity.renderX : entity.x) - center.x) * TILE_SIZE;
  const localY = ((Number.isFinite(entity.renderY) ? entity.renderY : entity.y) - center.y) * TILE_SIZE;
  withNauticalDeckRotation(shipSx, shipSy, rotation, () => {
    drawCharacter(entity, localX, localY, isNpc, poseOpts);
  });
}

function drawCharacterOnRotatedNauticalDeck(entity, ship, center, shipSx, shipSy, isNpc, poseOpts = {}) {
  drawCharacterOnNauticalDeckRotation(entity, center, shipSx, shipSy, shipRenderFacing(ship), isNpc, poseOpts);
}

// Draws the bundled NPC crew standing at their posts (or idling) inside the
// interior deck. `shipSx/shipSy` is the screen position of the ship center.
function drawShipCrew(ship, shipSx, shipSy) {
  if (!Array.isArray(ship?.crew) || !ship.crew.length) return;
  for (const crew of ship.crew) {
    const cx = shipSx + (Number(crew.localX) || 0) * TILE_SIZE;
    const cy = shipSy + (Number(crew.localY) || 0) * TILE_SIZE;
    const entity = {
      id: `crew_${ship.id}_${crew.id}`,
      name: crew.name || "Crew",
      facing: Number(crew.facing) || 0,
      renderMoving: false,
      torsoColor: crew.color || "#5cc8ff",
      sciFiLook: "crew",
      ship: { boarded: true, deckMode: true }
    };
    if (crew.overboard) {
      // Dismissed: walking the plank, then splashing away until they vanish.
      const swimming = crew.overboard === "swim";
      if (swimming) {
        const t = performance.now() / 1000;
        ctx.save();
        ctx.strokeStyle = "rgba(190, 230, 255, 0.75)";
        ctx.lineWidth = 2;
        for (let i = 0; i < 2; i += 1) {
          const r = 8 + ((t * 18 + i * 9) % 18);
          ctx.globalAlpha = Math.max(0, 0.7 - r / 30);
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      drawCharacter({ ...entity, renderMoving: true, renderSwimming: swimming, swimming }, cx, cy, true, {
        insideShipDeck: !swimming
      });
      ctx.font = "9px ui-sans-serif, system-ui";
      ctx.textAlign = "center";
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(4,8,16,0.85)";
      ctx.fillStyle = "rgba(255, 196, 150, 0.95)";
      ctx.strokeText(`${crew.name || "Crew"} - dismissed`, cx, cy - 15);
      ctx.fillText(`${crew.name || "Crew"} - dismissed`, cx, cy - 15);
      continue;
    }
    drawCharacter(entity, cx, cy, true, {
      insideShipDeck: true,
      restingBench: Boolean(crew.stationId) || crew.idleKind === "galley",
      lyingBed: crew.idleKind === "bed",
      eating: crew.idleKind === "galley"
    });
    const status = crew.role === "gunner"
      ? "gunner"
      : crew.role === "repair"
        ? "repair"
      : crew.role === "engineer"
        ? "engineering"
        : crew.role === "sail_trim"
          ? "sail trim"
          : crew.role === "fishing"
            ? "fishing"
            : crew.role === "lookout"
              ? "lookout"
        : crew.idleKind === "bed" ? "bed" : crew.idleKind === "galley" ? "galley" : "chilling";
    const label = `${crew.name || "Crew"} - ${status}`;
    ctx.font = "9px ui-sans-serif, system-ui";
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(4,8,16,0.85)";
    ctx.fillStyle = crew.stationId ? "rgba(170,235,255,0.95)" : "rgba(190,200,215,0.85)";
    ctx.strokeText(label, cx, cy - 15);
    ctx.fillText(label, cx, cy - 15);
  }
}

function drawStationObject(obj, sx, sy) {
  const w = Math.max(12, Number(obj.w || 16)) * TILE_SIZE;
  const h = Math.max(10, Number(obj.h || 12)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  // Walkable stations (Orbital Square) are built from real tiles by the server; painting
  // the placeholder hull + vacuum haze on top hid every floor, wall and door. Only the
  // decorative procedural stations out in space get a drawn body.
  if (!obj.procedural) {
    drawStationNameLabel(obj, sx, y);
    return;
  }
  ctx.save();
  drawEllipseShadow(x - 8, y + h * 0.68, w + 16, 10, 0.26);
  if (state.worldTheme === SCI_FI_THEME) {
    drawStationVacuumBorder(x, y, w, h);
  }
  if (obj.id === "station_ringforge" || obj.id === "station_nova_dock") {
    drawSpaceStationSquare(x, y, w, h);
  } else if (obj.kind === "core" || obj.kind === "command" || obj.kind === "quarters" || obj.kind === "reactor" || obj.kind === "docks") {
    drawStationRoomObject(obj, sx, sy);
  } else {
    drawSpaceStationSquare(x, y, w, h);
  }
  ctx.restore();
  drawStationNameLabel(obj, sx, y);
}

function drawStationNameLabel(obj, sx, topY) {
  ctx.save();
  ctx.font = "bold 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.strokeStyle = "rgba(4,8,16,0.85)";
  ctx.lineWidth = 3;
  ctx.fillStyle = "#d2f6ff";
  ctx.strokeText(obj.name || "Station", sx, topY - 6);
  ctx.fillText(obj.name || "Station", sx, topY - 6);
  ctx.restore();
}

function drawAlienReturnGateObject(obj, sx, sy) {
  const primary = obj.primary || "#67f0ff";
  const accent = obj.accent || "#f0abfc";
  const t = performance.now() * 0.001;
  ctx.save();
  drawEllipseShadow(sx - 28, sy + 16, 56, 12, 0.32);
  ctx.translate(sx, sy);
  ctx.strokeStyle = hexToRgba(primary, 0.72);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(0, 2, 22, 30, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = hexToRgba(accent, 0.9);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 2, 13 + Math.sin(t * 2) * 2, 20 + Math.cos(t * 2.2) * 2, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = hexToRgba(primary, 0.12);
  ctx.beginPath();
  ctx.ellipse(0, 2, 16, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d8fbff";
  ctx.fillRect(-3, -31, 6, 6);
  ctx.fillRect(-3, 29, 6, 6);
  ctx.restore();
}

function drawAlienSurfaceObject(obj, sx, sy) {
  const kind = obj.kind || obj.type;
  const primary = obj.primary || "#67f0ff";
  const accent = obj.accent || "#f0abfc";
  const seed = Number(obj.seed) || 1;
  const w = Math.max(18, Number(obj.w || 2) * TILE_SIZE);
  const h = Math.max(24, Number(obj.h || 3) * TILE_SIZE);
  const t = performance.now() * 0.001 + seed;
  ctx.save();
  if (kind === "alien_crystal") {
    drawEllipseShadow(sx - w * 0.38, sy + h * 0.25, w * 0.76, 8, 0.26);
    ctx.translate(sx, sy);
    for (let i = 0; i < 3; i += 1) {
      const ox = (i - 1) * w * 0.18;
      const ph = h * (0.62 + hash2(seed, i, 7) * 0.34);
      ctx.fillStyle = i === 1 ? primary : accent;
      ctx.globalAlpha = 0.84;
      ctx.beginPath();
      ctx.moveTo(ox, -ph * 0.58);
      ctx.lineTo(ox + w * 0.16, -ph * 0.16);
      ctx.lineTo(ox + w * 0.08, ph * 0.42);
      ctx.lineTo(ox - w * 0.13, ph * 0.32);
      ctx.lineTo(ox - w * 0.18, -ph * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.42)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  } else if (kind === "alien_spire") {
    drawEllipseShadow(sx - w * 0.44, sy + h * 0.3, w * 0.88, 10, 0.3);
    ctx.translate(sx, sy);
    ctx.fillStyle = blend(primary, "#111827", 0.42);
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.62);
    ctx.lineTo(w * 0.3, h * 0.36);
    ctx.lineTo(-w * 0.24, h * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.5);
    ctx.lineTo(0, h * 0.28);
    ctx.stroke();
  } else if (kind === "alien_vent") {
    drawEllipseShadow(sx - w * 0.45, sy + h * 0.18, w * 0.9, 10, 0.28);
    ctx.translate(sx, sy);
    ctx.fillStyle = blend(primary, "#0f172a", 0.38);
    ctx.beginPath();
    ctx.ellipse(0, h * 0.18, w * 0.35, h * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 3; i += 1) {
      ctx.strokeStyle = hexToRgba(accent, 0.24 - i * 0.04);
      ctx.lineWidth = 5 - i;
      ctx.beginPath();
      ctx.arc(0, -i * 9 + Math.sin(t + i) * 2, 12 + i * 9, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
  } else if (kind === "alien_mushroom") {
    drawEllipseShadow(sx - w * 0.44, sy + h * 0.26, w * 0.88, 8, 0.24);
    ctx.translate(sx, sy);
    ctx.fillStyle = blend(primary, "#ffffff", 0.18);
    ctx.fillRect(-w * 0.08, -h * 0.04, w * 0.16, h * 0.42);
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.ellipse(0, -h * 0.13, w * 0.36, h * 0.2, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#d8fbff";
    ctx.fillRect(-w * 0.18, -h * 0.17, 4, 3);
    ctx.fillRect(w * 0.08, -h * 0.2, 4, 3);
  } else if (kind === "alien_coral") {
    drawEllipseShadow(sx - w * 0.42, sy + h * 0.24, w * 0.84, 8, 0.24);
    ctx.translate(sx, sy);
    ctx.strokeStyle = primary;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (let i = 0; i < 5; i += 1) {
      const ox = (i - 2) * w * 0.09;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.28);
      ctx.quadraticCurveTo(ox, -h * 0.05, ox * 1.35, -h * (0.25 + i * 0.03));
      ctx.stroke();
    }
    ctx.lineCap = "butt";
  } else {
    drawEllipseShadow(sx - w * 0.42, sy + h * 0.22, w * 0.84, 8, 0.22);
    ctx.translate(sx, sy);
    ctx.strokeStyle = primary;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (let i = 0; i < 4; i += 1) {
      const angle = -Math.PI / 2 + (i - 1.5) * 0.34 + Math.sin(t + i) * 0.05;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.28);
      ctx.quadraticCurveTo(Math.cos(angle) * w * 0.18, -h * 0.05, Math.cos(angle) * w * 0.32, -h * 0.36);
      ctx.stroke();
      ctx.fillStyle = i % 2 === 0 ? accent : primary;
      ctx.beginPath();
      ctx.ellipse(Math.cos(angle) * w * 0.34, -h * 0.38, 5, 8, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.lineCap = "butt";
  }
  ctx.restore();
}

function drawStationVacuumBorder(x, y, w, h) {
  const pad = Math.max(18, Math.round(Math.min(w, h) * 0.18));
  const bx = x - pad;
  const by = y - pad;
  const bw = w + pad * 2;
  const bh = h + pad * 2;
  const t = performance.now() / 1000;
  ctx.save();
  const outer = ctx.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * 0.22, x + w / 2, y + h / 2, Math.max(bw, bh) * 0.58);
  outer.addColorStop(0, "rgba(2, 6, 14, 0)");
  outer.addColorStop(0.7, "rgba(2, 6, 14, 0.18)");
  outer.addColorStop(1, "rgba(2, 6, 14, 0.82)");
  ctx.fillStyle = outer;
  ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = "rgba(7, 12, 22, 0.5)";
  ctx.fillRect(bx + 2, by + 2, bw - 4, bh - 4);

  for (let i = 0; i < 18; i += 1) {
    const rx = bx + ((hash2(Math.floor(x) + i * 11, Math.floor(y) - i * 7, 9123) * bw) | 0);
    const ry = by + ((hash2(Math.floor(x) - i * 5, Math.floor(y) + i * 13, 9011) * bh) | 0);
    const star = hash2(rx, ry, 7777 + i);
    if (star < 0.72) {
      continue;
    }
    const size = star > 0.96 ? 2 : 1;
    ctx.fillStyle = star > 0.96 ? "rgba(145, 242, 255, 0.92)" : "rgba(230, 242, 255, 0.72)";
    ctx.fillRect(rx, ry, size, size);
  }

  const nebula = ctx.createRadialGradient(x + w * 0.7, y + h * 0.32, 2, x + w * 0.7, y + h * 0.32, Math.max(w, h) * 0.72);
  nebula.addColorStop(0, "rgba(103, 240, 255, 0.10)");
  nebula.addColorStop(0.45, "rgba(69, 117, 188, 0.08)");
  nebula.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = nebula;
  ctx.fillRect(bx, by, bw, bh);

  ctx.strokeStyle = "rgba(103, 240, 255, 0.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(bx + 1, by + 1, bw - 2, bh - 2);
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 2, y - 2, w + 4, h + 4);

  const pulse = 0.2 + Math.sin(t * 2.5) * 0.05;
  ctx.fillStyle = `rgba(103,240,255,${pulse})`;
  ctx.fillRect(x - 1, y - 1, w + 2, 1);
  ctx.fillRect(x - 1, y + h, w + 2, 1);
  ctx.fillRect(x - 1, y - 1, 1, h + 2);
  ctx.fillRect(x + w, y - 1, 1, h + 2);
  ctx.restore();
}

function drawSpaceStationSquare(x, y, w, h) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  ctx.save();
  ctx.fillStyle = "#09111b";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#182635";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
  ctx.fillStyle = "rgba(103,240,255,0.08)";
  ctx.fillRect(x + 10, y + 10, w - 20, h - 20);
  ctx.strokeStyle = "rgba(103,240,255,0.42)";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i += 1) {
    const px = x + 10 + i * ((w - 20) / 5);
    ctx.beginPath();
    ctx.moveTo(px, y + 10);
    ctx.lineTo(px, y + h - 10);
    ctx.stroke();
  }
  for (let i = 0; i < 5; i += 1) {
    const py = y + 10 + i * ((h - 20) / 5);
    ctx.beginPath();
    ctx.moveTo(x + 10, py);
    ctx.lineTo(x + w - 10, py);
    ctx.stroke();
  }
  ctx.fillStyle = "#67f0ff";
  ctx.fillRect(cx - 4, cy - 4, 8, 8);
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.fillRect(cx - 1, cy - 1, 2, 2);
  ctx.fillStyle = "rgba(103,240,255,0.16)";
  ctx.fillRect(x + 6, y + 6, 10, 10);
  ctx.fillRect(x + w - 16, y + 6, 10, 10);
  ctx.fillRect(x + 6, y + h - 16, 10, 10);
  ctx.fillRect(x + w - 16, y + h - 16, 10, 10);
  ctx.restore();
}

function drawStationCoreObject(obj, sx, sy) {
  const w = Math.max(10, Number(obj.w || 14)) * TILE_SIZE;
  const h = Math.max(10, Number(obj.h || 14)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  const pulse = 0.55 + Math.sin(performance.now() / 380) * 0.22;
  ctx.save();
  const g = ctx.createRadialGradient(sx, sy, 4, sx, sy, Math.max(w, h) * 0.55);
  g.addColorStop(0, `rgba(180, 255, 255, ${0.45 + pulse * 0.35})`);
  g.addColorStop(0.35, "rgba(80, 200, 255, 0.22)");
  g.addColorStop(1, "rgba(4, 12, 28, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  // Light tint only: the plaza's energy-panel floor is real tiles underneath.
  ctx.fillStyle = "rgba(12, 22, 40, 0.18)";
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = `rgba(103, 240, 255, ${0.55 + pulse * 0.35})`;
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  ctx.restore();
}

function drawStationRoomObject(obj, sx, sy) {
  const w = Math.max(8, Number(obj.w || 10)) * TILE_SIZE;
  const h = Math.max(6, Number(obj.h || 8)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  const kind = obj.kind || "core";
  const palette =
    kind === "reactor"
      ? { base: "#16222f", mid: "#2f4256", glow: "#67f0ff", edge: "#d9fbff" }
      : kind === "quarters"
        ? { base: "#1c2835", mid: "#304559", glow: "#7ec8ff", edge: "#d9eefb" }
        : kind === "command"
          ? { base: "#15202b", mid: "#2d4156", glow: "#67f0ff", edge: "#f0fbff" }
          : kind === "docks"
            ? { base: "#17222f", mid: "#2c4054", glow: "#ffd27a", edge: "#f3f8ff" }
            : kind === "core"
              ? { base: "#121c27", mid: "#2f4254", glow: "#67f0ff", edge: "#d0f7ff" }
              : { base: "#16202c", mid: "#304255", glow: "#67f0ff", edge: "#d0f7ff" };
  ctx.save();
  drawEllipseShadow(x - 8, y + h * 0.72, w + 16, 10, 0.18);
  ctx.fillStyle = palette.base;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = palette.mid;
  ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
  ctx.fillStyle = "rgba(103,240,255,0.12)";
  ctx.fillRect(x + 10, y + 10, w - 20, h - 20);
  ctx.fillStyle = palette.glow;
  ctx.fillRect(x + 8, y + h / 2 - 2, w - 16, 4);
  ctx.fillRect(x + w / 2 - 2, y + 8, 4, h - 16);
  ctx.fillStyle = palette.edge;
  ctx.fillRect(x + 4, y + 4, 4, 4);
  ctx.fillRect(x + w - 8, y + 4, 4, 4);
  ctx.fillRect(x + 4, y + h - 8, 4, 4);
  ctx.fillRect(x + w - 8, y + h - 8, 4, 4);
  if (kind === "reactor") {
    ctx.fillStyle = "rgba(103,240,255,0.18)";
    ctx.fillRect(x + w / 2 - 10, y + h / 2 - 10, 20, 20);
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(x + 10, y + 10, 6, 6);
    ctx.fillRect(x + w - 16, y + h - 16, 6, 6);
  } else if (kind === "quarters") {
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(x + 12, y + 10, 10, 6);
    ctx.fillRect(x + w - 22, y + h - 16, 10, 6);
    ctx.fillStyle = "rgba(103,240,255,0.18)";
    ctx.fillRect(x + 12, y + h - 22, 12, 4);
  } else if (kind === "command") {
    ctx.fillStyle = "rgba(255,255,255,0.24)";
    ctx.fillRect(x + w / 2 - 12, y + 4, 24, 8);
    ctx.fillStyle = "rgba(103,240,255,0.85)";
    ctx.fillRect(x + 10, y + h - 16, 16, 6);
  } else if (kind === "docks") {
    ctx.fillStyle = "rgba(103,240,255,0.14)";
    ctx.fillRect(x + 8, y + 8, w - 16, 4);
    ctx.fillRect(x + 8, y + h - 12, w - 16, 4);
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(x + 12, y + 12, 12, 6);
    ctx.fillRect(x + w - 24, y + h - 24, 12, 6);
  }
  ctx.strokeStyle = "rgba(103,240,255,0.34)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function drawHarbourPierObject(obj, sx, sy) {
  const w = Math.max(3, Number(obj.w || 10)) * TILE_SIZE;
  const h = Math.max(3, Number(obj.h || 8)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  ctx.save();
  drawEllipseShadow(x - 4, y + h * 0.92, w + 8, 10, 0.18);
  ctx.fillStyle = "#6b5238";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#8b6f4a";
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(x + 4 + i * (w / 5), y + 4, 3, h - 8);
  }
  ctx.strokeStyle = "rgba(78,197,255,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

// A dockside town building: walls, gabled roof, door, windows, and a hanging
// sign with the building's name. `subKind` tweaks the trim/roof accents.
function drawHarbourBuildingObject(obj, sx, sy) {
  const w = Math.max(4, Number(obj.w || 6)) * TILE_SIZE;
  const h = Math.max(4, Number(obj.h || 5)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  const wall = obj.wallColor || "#7c6648";
  const roof = obj.roofColor || "#5a3b2a";
  ctx.save();
  drawEllipseShadow(x - 4, y + h * 0.98, w + 8, 12, 0.24);
  // Walls.
  ctx.fillStyle = wall;
  ctx.fillRect(x, y + h * 0.30, w, h * 0.70);
  // Plank texture.
  ctx.strokeStyle = "rgba(40, 26, 14, 0.28)";
  ctx.lineWidth = 1;
  for (let py = 0.42; py < 1; py += 0.18) {
    ctx.beginPath();
    ctx.moveTo(x, y + h * py);
    ctx.lineTo(x + w, y + h * py);
    ctx.stroke();
  }
  // Gabled roof.
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.06, y + h * 0.34);
  ctx.lineTo(sx, y - h * 0.04);
  ctx.lineTo(x + w * 1.06, y + h * 0.34);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(20, 12, 6, 0.5)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Door.
  ctx.fillStyle = "#3a2412";
  ctx.fillRect(sx - w * 0.10, y + h * 0.62, w * 0.20, h * 0.38);
  // Windows with warm light.
  ctx.fillStyle = "rgba(255, 214, 120, 0.92)";
  ctx.fillRect(x + w * 0.14, y + h * 0.44, w * 0.16, h * 0.16);
  ctx.fillRect(x + w * 0.70, y + h * 0.44, w * 0.16, h * 0.16);
  ctx.strokeStyle = "rgba(40, 26, 14, 0.6)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + w * 0.14, y + h * 0.44, w * 0.16, h * 0.16);
  ctx.strokeRect(x + w * 0.70, y + h * 0.44, w * 0.16, h * 0.16);
  // Hanging sign.
  if (obj.name) {
    ctx.font = "bold 10px ui-sans-serif, system-ui";
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(8,16,28,0.9)";
    ctx.fillStyle = "#ffe6a8";
    ctx.strokeText(obj.name, sx, y - h * 0.12);
    ctx.fillText(obj.name, sx, y - h * 0.12);
  }
  ctx.restore();
}

// A tapered lighthouse with red/white bands and a glowing lamp room.
function drawHarbourLighthouseObject(obj, sx, sy) {
  const w = Math.max(2, Number(obj.w || 3)) * TILE_SIZE;
  const h = w * 2.6;
  const x = sx - w / 2;
  const y = sy - h * 0.78;
  ctx.save();
  drawEllipseShadow(sx - w * 0.5, y + h, w * 1.2, 12, 0.26);
  // Tower body (tapered).
  ctx.beginPath();
  ctx.moveTo(x + w * 0.18, y + h);
  ctx.lineTo(x + w * 0.34, y + h * 0.12);
  ctx.lineTo(x + w * 0.66, y + h * 0.12);
  ctx.lineTo(x + w * 0.82, y + h);
  ctx.closePath();
  ctx.fillStyle = "#e8e2d6";
  ctx.fill();
  // Red bands.
  ctx.fillStyle = "#b8392c";
  for (let b = 0.25; b < 1; b += 0.32) {
    ctx.fillRect(x + w * 0.22, y + h * b, w * 0.56, h * 0.10);
  }
  // Lamp room + glow.
  ctx.fillStyle = "rgba(255, 226, 130, 0.95)";
  ctx.fillRect(x + w * 0.34, y + h * 0.02, w * 0.32, h * 0.12);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const pulse = 0.4 + Math.sin(performance.now() / 600) * 0.25;
  ctx.fillStyle = `rgba(255, 236, 160, ${pulse})`;
  ctx.beginPath();
  ctx.arc(sx, y + h * 0.07, w * 0.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Cap.
  ctx.fillStyle = "#3a2a18";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.30, y + h * 0.02);
  ctx.lineTo(sx, y - h * 0.06);
  ctx.lineTo(x + w * 0.70, y + h * 0.02);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Small dockside clutter: barrels, crates, lanterns, capstans, ropes, anchors,
// shore cannons — sprinkled around the quay to make the port feel lived-in.
function drawHarbourPropObject(obj, sx, sy) {
  const kind = String(obj.propKind || "barrel");
  ctx.save();
  drawEllipseShadow(sx - 11, sy + 8, 22, 7, 0.2);
  if (kind === "barrel") {
    ctx.fillStyle = "#7a4f28";
    ctx.beginPath();
    ctx.ellipse(sx, sy, 9, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#3a2410";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx - 9, sy - 4); ctx.lineTo(sx + 9, sy - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx - 9, sy + 4); ctx.lineTo(sx + 9, sy + 4); ctx.stroke();
  } else if (kind === "crate") {
    ctx.fillStyle = "#8a6438";
    ctx.fillRect(sx - 10, sy - 9, 20, 18);
    ctx.strokeStyle = "#4a2f16";
    ctx.lineWidth = 2;
    ctx.strokeRect(sx - 10, sy - 9, 20, 18);
    ctx.beginPath(); ctx.moveTo(sx - 10, sy - 9); ctx.lineTo(sx + 10, sy + 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx + 10, sy - 9); ctx.lineTo(sx - 10, sy + 9); ctx.stroke();
  } else if (kind === "lantern") {
    ctx.strokeStyle = "#3a2a18";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx, sy + 12); ctx.lineTo(sx, sy - 14); ctx.stroke();
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const pulse = 0.5 + Math.sin(performance.now() / 400 + sx) * 0.2;
    ctx.fillStyle = `rgba(255, 210, 110, ${pulse})`;
    ctx.beginPath(); ctx.arc(sx, sy - 10, 9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#ffd66e";
    ctx.beginPath(); ctx.arc(sx, sy - 10, 4, 0, Math.PI * 2); ctx.fill();
  } else if (kind === "capstan") {
    ctx.fillStyle = "#5c3c20";
    ctx.beginPath(); ctx.arc(sx, sy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#3a2410";
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i += 1) {
      const a = (Math.PI / 2) * i + 0.4;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * 14, sy + Math.sin(a) * 14); ctx.stroke();
    }
  } else if (kind === "rope") {
    ctx.strokeStyle = "#a98a5a";
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.arc(sx, sy, 5 + i * 3, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (kind === "anchor") {
    ctx.strokeStyle = "#566069";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx, sy - 11); ctx.lineTo(sx, sy + 9); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx - 9, sy + 2); ctx.quadraticCurveTo(sx, sy + 13, sx + 9, sy + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx - 6, sy - 8); ctx.lineTo(sx + 6, sy - 8); ctx.stroke();
    ctx.fillStyle = "#566069";
    ctx.beginPath(); ctx.arc(sx, sy - 11, 3, 0, Math.PI * 2); ctx.fill();
  } else if (kind === "cannon") {
    ctx.fillStyle = "#2c3138";
    ctx.fillRect(sx - 11, sy - 4, 20, 8);
    ctx.beginPath(); ctx.arc(sx - 11, sy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#5c3c20";
    ctx.fillRect(sx - 8, sy + 3, 14, 5);
  }
  ctx.restore();
}

function drawHarbourObject(obj, sx, sy) {
  const r = Math.max(24, Number(obj.radius || 40));
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#d4b87a";
  ctx.beginPath();
  ctx.ellipse(sx, sy, r, r * 0.82, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = "rgba(78,197,255,0.28)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.font = "bold 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.strokeStyle = "rgba(8,20,32,0.85)";
  ctx.lineWidth = 3;
  ctx.strokeText(obj.name || "Harbour", sx, sy - r - 8);
  ctx.fillText(obj.name || "Harbour", sx, sy - r - 8);
  ctx.restore();
}

function drawOceanusDecorObject(obj, sx, sy) {
  const kind = String(obj.decorKind || "tree");
  ctx.save();
  drawEllipseShadow(sx - 15, sy + 10, 30, 9, 0.2);
  if (kind === "rock") {
    ctx.fillStyle = "#657078";
    ctx.beginPath();
    ctx.ellipse(sx, sy + 3, 12, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === "flowers" || kind === "fern" || kind === "reeds") {
    const color = kind === "flowers" ? "#ff9ec8" : kind === "reeds" ? "#b7b56b" : "#5fae67";
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(sx + i * 5, sy + 10);
      ctx.lineTo(sx + i * 4, sy - 4 - Math.abs(i) * 2);
      ctx.stroke();
    }
  } else {
    const trunk = kind === "mangrove" ? "#684833" : "#80552f";
    const leaf = kind === "palm" ? "#3c9a55" : kind === "banana" ? "#62a94e" : kind === "mangrove" ? "#39774f" : "#438b4d";
    ctx.strokeStyle = trunk;
    ctx.lineWidth = kind === "mangrove" ? 6 : 5;
    ctx.beginPath();
    ctx.moveTo(sx, sy + 11);
    ctx.lineTo(sx, sy - 18);
    ctx.stroke();
    ctx.fillStyle = leaf;
    const spread = kind === "palm" || kind === "banana" ? 20 : 15;
    for (let i = 0; i < 5; i += 1) {
      const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.ellipse(sx + Math.cos(angle) * spread * 0.5, sy - 20 + Math.sin(angle) * spread * 0.35, spread, 6, angle, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawAmbientSailingShip(obj, sx, sy) {
  const t = performance.now() / 1000;
  const phase = Number(obj.phase) || 0;
  const heading = Number.isFinite(Number(obj.heading)) ? Number(obj.heading) : phase;
  const leg = Number(obj.routeRadius) || 42;
  const speed = Number(obj.speed) || 0.05;
  const cycle = ((t * speed + phase) % 1 + 1) % 1;
  const along = (cycle - 0.5) * leg * TILE_SIZE;
  const slowTurn = Math.sin(cycle * Math.PI * 2) * 0.16;
  const wobble = Math.sin(t * 0.35 + phase) * TILE_SIZE * 0.45;
  const travelAngle = heading + slowTurn;
  const sideAngle = travelAngle + Math.PI / 2;
  const x = sx + Math.cos(heading) * along + Math.cos(sideAngle) * wobble;
  const y = sy + Math.sin(heading) * along + Math.sin(sideAngle) * wobble;
  const ship = { ...obj, facing: travelAngle, hideName: true };
  drawRotatedNauticalDeck(ship, x, y);
  drawAmbientShipCrew(ship, x, y);
}

function drawHarbourChandleryObject(obj, sx, sy) {
  const w = Math.max(3, Number(obj.w || 4)) * TILE_SIZE;
  const h = Math.max(3, Number(obj.h || 4)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  ctx.save();
  drawEllipseShadow(x - 4, y + h * 0.9, w + 8, 10, 0.22);
  ctx.fillStyle = "#4a3018";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#8b6f4a";
  ctx.fillRect(x + 6, y + 8, w - 12, h - 16);
  ctx.fillStyle = "#f5deb3";
  ctx.beginPath();
  ctx.moveTo(x + w * 0.5, y + 10);
  ctx.lineTo(x + w * 0.72, y + h * 0.42);
  ctx.lineTo(x + w * 0.28, y + h * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#4ec5ff";
  ctx.font = "bold 9px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.fillText("SHOP", sx, y + h - 8);
  ctx.restore();
}

function drawShipConsoleObject(obj, sx, sy) {
  const w = Math.max(4, Number(obj.w || 6)) * TILE_SIZE;
  const h = Math.max(4, Number(obj.h || 4)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  const t = performance.now() / 1000;
  const pulse = 0.46 + Math.sin(t * 4.6 + sx * 0.01) * 0.16;
  ctx.save();
  if (isNauticalWorld()) {
    drawEllipseShadow(x - 6, y + h * 0.88, w + 12, 12, 0.24);

    const stoolX = sx - 8;
    const stoolY = y + h * 0.58;
    ctx.fillStyle = "#6f4a2a";
    ctx.fillRect(stoolX - 7, stoolY, 14, 4);
    ctx.strokeStyle = "#4b3118";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(stoolX - 5, stoolY + 4);
    ctx.lineTo(stoolX - 4, stoolY + 12);
    ctx.moveTo(stoolX + 5, stoolY + 4);
    ctx.lineTo(stoolX + 4, stoolY + 12);
    ctx.stroke();

    ctx.fillStyle = "#d8b08b";
    ctx.beginPath();
    ctx.arc(stoolX, stoolY - 12, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1f2d3a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(stoolX, stoolY - 7);
    ctx.lineTo(stoolX, stoolY + 2);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(stoolX, stoolY - 3);
    ctx.lineTo(stoolX - 6, stoolY + 2);
    ctx.moveTo(stoolX, stoolY - 3);
    ctx.lineTo(stoolX + 6, stoolY + 1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(stoolX, stoolY + 2);
    ctx.lineTo(stoolX - 5, stoolY + 10);
    ctx.moveTo(stoolX, stoolY + 2);
    ctx.lineTo(stoolX + 5, stoolY + 10);
    ctx.stroke();
    ctx.fillStyle = "#7b2f1e";
    ctx.fillRect(stoolX - 5, stoolY - 7, 10, 8);

    const signX = sx + 10;
    const signY = y + h * 0.18;
    ctx.strokeStyle = "#6f4a2a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(signX, signY + 2);
    ctx.lineTo(signX, signY + 26);
    ctx.stroke();
    ctx.fillStyle = "#efd8a6";
    ctx.fillRect(signX - 13, signY - 2, 26, 16);
    ctx.strokeStyle = "#7b5b34";
    ctx.lineWidth = 2;
    ctx.strokeRect(signX - 13, signY - 2, 26, 16);
    ctx.fillStyle = "#2f2012";
    ctx.font = "bold 8px ui-sans-serif, system-ui";
    ctx.textAlign = "center";
    ctx.fillText("BOAT", signX, signY + 9);
    ctx.restore();
    return;
  }
  drawEllipseShadow(x - 6, y + h * 0.88, w + 12, 12, 0.28);

  ctx.fillStyle = "rgba(7, 14, 24, 0.98)";
  ctx.fillRect(x + 5, y + h * 0.42, w - 10, h * 0.5);
  ctx.fillStyle = "#26384a";
  ctx.fillRect(x + 8, y + h * 0.48, w - 16, h * 0.34);
  ctx.fillStyle = "rgba(103,240,255,0.18)";
  ctx.fillRect(x + 12, y + h * 0.53, w - 24, h * 0.18);

  const screenW = w * 0.64;
  const screenH = h * 0.38;
  const screenX = x + (w - screenW) / 2;
  const screenY = y + h * 0.06;
  ctx.fillStyle = "#07131d";
  ctx.fillRect(screenX, screenY, screenW, screenH);
  ctx.strokeStyle = "#67f0ff";
  ctx.lineWidth = 3;
  ctx.strokeRect(screenX, screenY, screenW, screenH);
  ctx.fillStyle = `rgba(103,240,255,${pulse})`;
  ctx.fillRect(screenX + 6, screenY + 6, screenW - 12, screenH - 12);
  ctx.fillStyle = "rgba(255,255,255,0.58)";
  ctx.fillRect(screenX + 10, screenY + 10, screenW * 0.3, 4);
  ctx.fillRect(screenX + 10, screenY + 18, screenW * 0.52, 3);
  ctx.fillStyle = "#d9fbff";
  ctx.fillRect(screenX + screenW * 0.68, screenY + 10, 8, 8);
  ctx.fillRect(screenX + screenW * 0.68, screenY + 21, 16, 3);

  ctx.fillStyle = "#0a101a";
  ctx.fillRect(x + w * 0.26, y + h * 0.42, w * 0.48, 8);
  ctx.fillStyle = isNauticalWorld() ? "#4ec5ff" : "#67f0ff";
  for (let i = 0; i < 5; i += 1) {
    ctx.fillRect(x + w * 0.32 + i * 9, y + h * 0.44, 4, 3);
  }

  ctx.fillStyle = isNauticalWorld() ? "rgba(245,222,179,0.92)" : "rgba(217,251,255,0.88)";
  ctx.font = "bold 9px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.fillText(isNauticalWorld() ? "DOCK" : "SHIP", sx, y + h - 9);
  ctx.strokeStyle = isNauticalWorld() ? "rgba(78,197,255,0.52)" : "rgba(103,240,255,0.52)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + h * 0.42, w - 2, h * 0.5);
  ctx.restore();
}

function drawDockPortObject(obj, sx, sy) {
  // Nautical moorings (they carry a pier-head plank) render as a wooden
  // boarding plank reaching out over the water toward the moored boat.
  if (Number.isFinite(Number(obj.plankX)) && Number.isFinite(Number(obj.plankY))) {
    const dir = obj.facing === "north" ? { x: 0, y: -1 }
      : obj.facing === "west" ? { x: -1, y: 0 }
        : obj.facing === "east" ? { x: 1, y: 0 }
          : { x: 0, y: 1 };
    const tipSx = sx + (Number(obj.plankX) - Number(obj.x)) * TILE_SIZE;
    const tipSy = sy + (Number(obj.plankY) - Number(obj.y)) * TILE_SIZE;
    const reach = 2.1 * TILE_SIZE;
    const halfWidth = 0.55 * TILE_SIZE;
    ctx.save();
    ctx.translate(tipSx, tipSy);
    ctx.rotate(Math.atan2(dir.y, dir.x));
    ctx.fillStyle = "#8b6239";
    ctx.fillRect(-0.4 * TILE_SIZE, -halfWidth, reach, halfWidth * 2);
    ctx.strokeStyle = "#2a1808";
    ctx.lineWidth = 2;
    ctx.strokeRect(-0.4 * TILE_SIZE, -halfWidth, reach, halfWidth * 2);
    ctx.strokeStyle = "rgba(42, 24, 8, 0.5)";
    ctx.lineWidth = 1;
    for (let i = 1; i <= 3; i += 1) {
      const lx = -0.4 * TILE_SIZE + (reach / 4) * i;
      ctx.beginPath();
      ctx.moveTo(lx, -halfWidth);
      ctx.lineTo(lx, halfWidth);
      ctx.stroke();
    }
    // Mooring bollard at the pier head.
    ctx.fillStyle = "#4a2f17";
    ctx.beginPath();
    ctx.arc(-0.2 * TILE_SIZE, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  const w = Math.max(4, Number(obj.w || 6)) * TILE_SIZE;
  const h = Math.max(3, Number(obj.h || 4)) * TILE_SIZE;
  const x = sx - w / 2;
  const y = sy - h / 2;
  ctx.save();
  drawEllipseShadow(x - 2, y + h * 0.84, w + 4, 8, 0.14);
  ctx.fillStyle = "#121b27";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#2f4256";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
  ctx.fillStyle = "#67f0ff";
  ctx.fillRect(x + 8, y + 8, w - 16, 4);
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.fillRect(x + 8, y + h / 2 - 2, w - 16, 4);
  ctx.fillStyle = "#d9fbff";
  ctx.fillRect(x + w / 2 - 5, y + 12, 10, h - 24);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fillRect(x + 12, y + 10, 5, 5);
  ctx.fillRect(x + w - 17, y + 10, 5, 5);
  ctx.fillStyle = "rgba(103,240,255,0.22)";
  ctx.fillRect(x + 6, y + h - 10, w - 12, 4);
  ctx.strokeStyle = "rgba(103,240,255,0.42)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

function drawRusticStationCluster(x, y, w, h) {
  const cell = Math.min(w, h) / 5;
  ctx.save();
  ctx.fillStyle = "#101924";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#223447";
  ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
  const rooms = [
    [x + 10, y + 10, cell * 1.45, cell * 1.45],
    [x + w * 0.38, y + 10, cell * 1.55, cell * 1.45],
    [x + w - cell * 2.2, y + 10, cell * 1.45, cell * 1.45],
    [x + 10, y + h * 0.42, cell * 1.55, cell * 1.55],
    [x + w * 0.37, y + h * 0.42, cell * 1.65, cell * 1.55],
    [x + w - cell * 2.2, y + h * 0.42, cell * 1.45, cell * 1.55],
    [x + 10, y + h - cell * 1.95, cell * 1.55, cell * 1.45],
    [x + w * 0.39, y + h - cell * 1.95, cell * 1.6, cell * 1.45],
    [x + w - cell * 2.2, y + h - cell * 1.95, cell * 1.45, cell * 1.45]
  ];
  for (const [rx, ry, rw, rh] of rooms) {
    ctx.fillStyle = "#2f4256";
    ctx.fillRect(rx, ry, rw, rh);
    ctx.fillStyle = "#5f8394";
    ctx.fillRect(rx + 4, ry + 4, rw - 8, rh - 8);
    ctx.fillStyle = "rgba(103,240,255,0.12)";
    ctx.fillRect(rx + 8, ry + 8, rw - 16, rh - 16);
    ctx.strokeStyle = "rgba(103,240,255,0.24)";
    ctx.strokeRect(rx + 1, ry + 1, rw - 2, rh - 2);
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(rx + 8, ry + 8, 4, 4);
    ctx.fillRect(rx + rw - 12, ry + rh - 12, 4, 4);
  }
  const corridors = [
    [x + w * 0.33, y + h * 0.28, w * 0.34, 10],
    [x + w * 0.33, y + h * 0.58, w * 0.34, 10],
    [x + w * 0.28, y + h * 0.28, 10, h * 0.34],
    [x + w * 0.58, y + h * 0.28, 10, h * 0.34]
  ];
  ctx.fillStyle = "#1a2430";
  for (const [cx, cy, cw, ch] of corridors) {
    ctx.fillRect(cx, cy, cw, ch);
    ctx.fillStyle = "#314152";
    ctx.fillRect(cx + 2, cy + 2, cw - 4, ch - 4);
    ctx.fillStyle = "rgba(103,240,255,0.18)";
    ctx.fillRect(cx + 4, cy + 4, Math.max(2, cw - 8), Math.max(2, ch - 8));
    ctx.fillStyle = "#1a2430";
  }
  ctx.fillStyle = "rgba(103,240,255,0.26)";
  ctx.fillRect(x + 18, y + h / 2 - 3, w - 36, 6);
  ctx.fillRect(x + w / 2 - 3, y + 18, 6, h - 36);
  ctx.strokeStyle = "rgba(103,240,255,0.34)";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  ctx.restore();
}

function drawBarrelCluster(x, y, cols = 1, rows = 1, scale = 1) {
  const bw = Math.max(6, Math.round(6 * scale));
  const bh = Math.max(10, Math.round(10 * scale));
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const bx = x + col * (bw + 2);
      const by = y + row * (bh + 1);
      ctx.fillStyle = "#6d4528";
      ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = "#9d6a3d";
      ctx.fillRect(bx + 1, by + 1, bw - 2, 2);
      ctx.fillRect(bx + 1, by + bh - 3, bw - 2, 2);
      ctx.fillStyle = "#3b2414";
      ctx.fillRect(bx + Math.floor(bw / 2) - 1, by, 2, bh);
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.fillRect(bx + 2, by + 2, 2, 3);
    }
  }
}

function drawAsteroidFieldObject(obj, sx, sy) {
  const rocks = Array.isArray(obj?.rocks) ? obj.rocks : [];
  if (!rocks.length) return;
  const now = performance.now() * 0.001;
  for (const rock of rocks) {
    const asteroidState = rock?.id ? state.asteroidStates.get(String(rock.id)) : null;
    if (asteroidState?.destroyed) continue;
    const baseX = (rock.x - obj.x) * TILE_SIZE + sx;
    const baseY = (rock.y - obj.y) * TILE_SIZE + sy;
    const rr = Math.max(6, Number(rock.radius || 1) * TILE_SIZE);

    // Deterministic per-rock motion derived from its position — consistent across all clients.
    const hx = ((Math.round(rock.x * 41) * 17 + Math.round(rock.y * 41) * 31) & 0x7fff);
    const hy = ((Math.round(rock.x * 41) * 29 + Math.round(rock.y * 41) * 13) & 0x7fff);
    const driftAmp   = TILE_SIZE * (0.5 + (hx & 0x1f) / 31 * 1.2);
    const freqX      = 0.032 + ((hx >> 5) & 0x1f) / 31 * 0.045;
    const freqY      = 0.032 + ((hy >> 5) & 0x1f) / 31 * 0.045;
    const phaseX     = ((hx >> 10) & 0x1f) / 31 * Math.PI * 2;
    const phaseY     = ((hy >> 10) & 0x1f) / 31 * Math.PI * 2;
    const rotSpeed   = 0.06 + (hx % 53) / 53 * 0.28;

    const rsx = baseX + Math.sin(now * freqX + phaseX) * driftAmp;
    const rsy = baseY + Math.cos(now * freqY + phaseY) * driftAmp;
    const rotation = now * rotSpeed;

    ctx.save();
    ctx.translate(rsx, rsy);
    ctx.rotate(rotation);

    // Soft outer haze
    const halo = ctx.createRadialGradient(0, 0, rr * 0.4, 0, 0, rr * 1.5);
    halo.addColorStop(0, "rgba(140, 130, 120, 0.45)");
    halo.addColorStop(1, "rgba(60, 50, 40, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, rr * 1.5, 0, Math.PI * 2);
    ctx.fill();
    // Rock body
    ctx.fillStyle = "#574a3d";
    ctx.beginPath();
    ctx.arc(0, 0, rr, 0, Math.PI * 2);
    ctx.fill();
    // Highlight (rotates with rock, making spin visible)
    ctx.fillStyle = "#8a7763";
    ctx.beginPath();
    ctx.arc(-rr * 0.3, -rr * 0.3, rr * 0.5, 0, Math.PI * 2);
    ctx.fill();
    // Dark crater
    ctx.fillStyle = "#2c241c";
    ctx.beginPath();
    ctx.arc(rr * 0.2, rr * 0.25, rr * 0.25, 0, Math.PI * 2);
    ctx.fill();
    // Outline
    ctx.strokeStyle = "rgba(20, 18, 14, 0.7)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, rr, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }
}

function drawPlanetObject(obj, sx, sy) {
  // Space planets use a compact sprite radius so they read as orbit targets
  // from the cockpit instead of filling the whole screen with collision scale.
  const radius = Math.max(22, Math.min(76, Number(obj.radius || 48) * 1.15));
  const gradient = ctx.createRadialGradient(sx - radius * 0.28, sy - radius * 0.34, radius * 0.14, sx, sy, radius);
  const type = String(obj.type || "").toLowerCase();
  switch (type) {
    case "ice":
      gradient.addColorStop(0, "#f8fdff");
      gradient.addColorStop(0.52, "#9fd8ff");
      gradient.addColorStop(1, "#335a7d");
      break;
    case "desert":
      gradient.addColorStop(0, "#ffe0a6");
      gradient.addColorStop(0.52, "#d3a15b");
      gradient.addColorStop(1, "#7c4e2c");
      break;
    case "volcanic":
      gradient.addColorStop(0, "#ffe2a8");
      gradient.addColorStop(0.5, "#ef4444");
      gradient.addColorStop(1, "#3f1313");
      break;
    case "ocean":
      gradient.addColorStop(0, "#cdebff");
      gradient.addColorStop(0.55, "#2bb3ff");
      gradient.addColorStop(1, "#0b3b66");
      break;
    case "jungle":
      gradient.addColorStop(0, "#bbf7d0");
      gradient.addColorStop(0.5, "#16a34a");
      gradient.addColorStop(1, "#14532d");
      break;
    case "crystal":
      gradient.addColorStop(0, "#ede9fe");
      gradient.addColorStop(0.5, "#a78bfa");
      gradient.addColorStop(1, "#3a1d80");
      break;
    case "fungal":
      gradient.addColorStop(0, "#fce7f3");
      gradient.addColorStop(0.5, "#d946ef");
      gradient.addColorStop(1, "#3b0a45");
      break;
    case "barren":
      gradient.addColorStop(0, "#cbd5e1");
      gradient.addColorStop(0.5, "#64748b");
      gradient.addColorStop(1, "#1e293b");
      break;
    case "toxic":
      gradient.addColorStop(0, "#ecfccb");
      gradient.addColorStop(0.5, "#84cc16");
      gradient.addColorStop(1, "#2a3d10");
      break;
    case "aether":
      gradient.addColorStop(0, "#cffafe");
      gradient.addColorStop(0.5, "#22d3ee");
      gradient.addColorStop(1, "#0e3a47");
      break;
    case "ashland":
      gradient.addColorStop(0, "#fafaf9");
      gradient.addColorStop(0.5, "#a8a29e");
      gradient.addColorStop(1, "#1c1917");
      break;
    case "lush":
    default:
      gradient.addColorStop(0, "#daf7b0");
      gradient.addColorStop(0.45, "#7ecf8d");
      gradient.addColorStop(1, "#244d3b");
      break;
  }

  ctx.save();
  drawEllipseShadow(sx - radius, sy + radius * 0.78, radius * 2, 16, 0.3);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(sx, sy, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(sx, sy, radius - 2, 0, Math.PI * 2);
  ctx.clip();
  for (let i = -4; i <= 4; i += 1) {
    const bandY = sy - radius * 0.75 + (i + 4) * (radius * 0.16);
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)";
    ctx.fillRect(sx - radius, bandY, radius * 2, radius * 0.09);
  }
  for (let i = 0; i < 10; i += 1) {
    const px = sx - radius * 0.7 + hash2(i, obj.seed || 1, 1001) * radius * 1.4;
    const py = sy - radius * 0.7 + hash2(i, obj.seed || 1, 1002) * radius * 1.4;
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    ctx.fillRect(px, py, 5, 2);
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sx, sy, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.font = "bold 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.strokeStyle = "rgba(4,8,16,0.85)";
  ctx.lineWidth = 3;
  ctx.fillStyle = "#d2f6ff";
  ctx.strokeText(obj.name || "Planet", sx, sy + radius + 16);
  ctx.fillText(obj.name || "Planet", sx, sy + radius + 16);
  ctx.restore();
}

function drawShipLaneObject(obj, halfW, halfH) {
  const from = obj.from;
  const to = obj.to;
  if (!from || !to) {
    return;
  }
  const fx = from.x * TILE_SIZE - state.camera.x + halfW;
  const fy = from.y * TILE_SIZE - state.camera.y + halfH;
  const tx = to.x * TILE_SIZE - state.camera.x + halfW;
  const ty = to.y * TILE_SIZE - state.camera.y + halfH;
  const now = performance.now() / 1000;
  const travel = (Math.sin(now * 0.24 + hash2(from.x, to.y, 1003) * Math.PI * 2) + 1) / 2;
  const shipX = fx + (tx - fx) * travel;
  const shipY = fy + (ty - fy) * travel;

  ctx.save();
  ctx.strokeStyle = "rgba(103,240,255,0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.strokeStyle = "rgba(103,240,255,0.45)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(fx, fy);
  ctx.lineTo(tx, ty);
  ctx.stroke();
  ctx.fillStyle = "#dffaff";
  ctx.beginPath();
  ctx.arc(shipX, shipY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#67f0ff";
  ctx.beginPath();
  ctx.arc(shipX, shipY, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Building whose inner floor contains this world point (matches cutaway / interior rules). */
function findBuildingFootprintContaining(wx, wy) {
  for (const building of state.buildings.values()) {
    if (
      wx > building.x + 1 &&
      wx < building.x + building.w - 1 &&
      wy > building.y + 1 &&
      wy < building.y + building.h - 1
    ) {
      return building;
    }
  }
  return null;
}

function getPlayerBuilding() {
  const self = state.players.get(state.selfId);
  if (!self) return null;
  return findBuildingFootprintContaining(self.renderX, self.renderY);
}

/** Hide everyone except yourself when they are inside a house you are not in (roof occlusion). */
/**
 * Render layer for an entity: 1 = town sky promenade (bridges/balcony decks).
 * Entities standing on stair cells also render above the deck overlay so the
 * climb reads correctly.
 */
function effEntityLayer(entity) {
  if (entity.id === state.selfId) {
    if (state.predictedLayer === 1) return 1;
  } else if (entity.layer === 1) {
    return 1;
  }
  const wx = Number.isFinite(entity.renderX) ? entity.renderX : entity.x;
  const wy = Number.isFinite(entity.renderY) ? entity.renderY : entity.y;
  return isUpperStairsCell(Math.floor(wx), Math.floor(wy)) ? 1 : 0;
}

function entityHiddenByBuildingRoof(entity, viewerBuilding) {
  if (entity.id === state.selfId) {
    return false;
  }
  if (effEntityLayer(entity) === 1) {
    return false;
  }
  const wx = Number.isFinite(entity.renderX) ? entity.renderX : entity.x;
  const wy = Number.isFinite(entity.renderY) ? entity.renderY : entity.y;
  const entityBuilding = findBuildingFootprintContaining(wx, wy);
  if (!entityBuilding) {
    return false;
  }
  if (!viewerBuilding) {
    return true;
  }
  return entityBuilding.x !== viewerBuilding.x || entityBuilding.y !== viewerBuilding.y;
}

function drawPortals() {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  for (const portal of state.portals.values()) {
    const sx = Math.floor(portal.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(portal.y * TILE_SIZE - state.camera.y + halfH);
    drawPortal(sx, sy, portal.x, portal.y);
  }
}

/**
 * Draw waypoint obelisks at their world positions.
 * Unlocked obelisks glow purple; locked ones are dim grey.
 * Visibility check: only draw if on-screen.
 */
function drawWaypointObelisks() {
  if (!state.waypointNodes || !state.waypointNodes.length) return;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const worldTheme = state.worldTheme || "fantasy";
  const self = state.players.get(state.selfId);
  const unlocked = new Set(Array.isArray(self?.unlockedWaypoints) ? self.unlockedWaypoints : []);
  const t = performance.now() / 1000;

  for (const node of state.waypointNodes) {
    // Only draw in matching world
    const nodeWorld = node.worldId || "fantasy";
    const selfWorld = isSciFiWorld() ? "scifi" : isPlanetSurfaceWorld() ? `planet:${currentPlanetId()}` : "fantasy";
    if (!nodeWorld.startsWith(selfWorld.split(":")[0]) && nodeWorld !== selfWorld) continue;

    const sx = Math.floor(node.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(node.y * TILE_SIZE - state.camera.y + halfH);

    // Cull off-screen
    if (sx < -80 || sx > canvas.width + 80 || sy < -80 || sy > canvas.height + 80) continue;

    const isUnlocked = unlocked.has(node.id);
    const pulse = 0.55 + Math.sin(t * 2.8 + node.x * 0.31) * 0.2;
    const color = isUnlocked ? "#a855f7" : "#6b7280";
    const glowColor = isUnlocked ? "rgba(168,85,247,0.35)" : "rgba(107,114,128,0.2)";

    ctx.save();

    // Glow halo
    if (isUnlocked) {
      ctx.globalAlpha = pulse * 0.6;
      ctx.beginPath();
      ctx.arc(sx, sy - TILE_SIZE * 0.9, TILE_SIZE * 0.7, 0, Math.PI * 2);
      ctx.fillStyle = glowColor;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Base platform
    ctx.fillStyle = isUnlocked ? "#3b1a5c" : "#2a2a2a";
    ctx.fillRect(sx - 8, sy - 2, 16, 5);

    // Obelisk shaft
    ctx.fillStyle = isUnlocked ? "#5b2d8c" : "#3a3a3a";
    ctx.fillRect(sx - 4, sy - TILE_SIZE * 1.4, 8, TILE_SIZE * 1.4);

    // Obelisk cap / tip
    ctx.fillStyle = color;
    ctx.fillRect(sx - 3, sy - TILE_SIZE * 1.6, 6, TILE_SIZE * 0.2);
    ctx.fillRect(sx - 2, sy - TILE_SIZE * 1.75, 4, TILE_SIZE * 0.15);
    ctx.fillRect(sx - 1, sy - TILE_SIZE * 1.85, 2, TILE_SIZE * 0.12);

    // Rune glow on shaft
    if (isUnlocked) {
      ctx.globalAlpha = pulse * 0.8;
      ctx.fillStyle = "#d8b4fe";
      ctx.fillRect(sx - 2, sy - TILE_SIZE * 1.1, 4, 3);
      ctx.fillRect(sx - 2, sy - TILE_SIZE * 0.7, 4, 3);
      ctx.globalAlpha = 1;
    }

    // Name label
    ctx.globalAlpha = isUnlocked ? 0.92 : 0.5;
    ctx.fillStyle = isUnlocked ? "#e9d5ff" : "#9ca3af";
    ctx.font = "10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(node.name, sx, sy - TILE_SIZE * 1.95);
    if (isUnlocked) {
      ctx.fillStyle = "rgba(216,180,254,0.65)";
      ctx.font = "9px sans-serif";
      ctx.fillText("E to travel", sx, sy - TILE_SIZE * 2.1);
    }
    ctx.restore();
  }
}

// ── Resource node rendering ──────────────────────────────────────────────────

const RESOURCE_NODE_COLORS = {
  oak_tree:    { trunk: "#6b3f1a", canopy: "#2e7d32" },
  birch_tree:  { trunk: "#9e9e9e", canopy: "#66bb6a" },
  yew_tree:    { trunk: "#4a2c0a", canopy: "#1b5e20" },
  fern_clump:  { trunk: "#388e3c", canopy: "#81c784" },
  swamp_moss:  { trunk: "#4e6b3a", canopy: "#7cb342" },
  frost_herb:  { trunk: "#b3d9e8", canopy: "#e3f2fd" },
  oasis_bloom: { trunk: "#f48fb1", canopy: "#fce4ec" },
  copper_rock: { trunk: "#b87333", canopy: "#d4883a" },
  iron_rock:   { trunk: "#78909c", canopy: "#b0bec5" },
  ember_ore:   { trunk: "#bf360c", canopy: "#ff7043" },
  frost_ore:   { trunk: "#80d8ff", canopy: "#e1f5fe" },
};

function drawResourceNodes() {
  if (!state.resourceNodes || !state.resourceNodes.size) return;
  const now = performance.now();
  const camX = state.camera.x;
  const camY = state.camera.y;
  const zoom = state.zoom || 1;
  const hw = canvas.width / 2;
  const hh = canvas.height / 2;

  for (const node of state.resourceNodes.values()) {
    const sx = (node.x * TILE_SIZE - camX) * zoom + hw;
    const sy = (node.y * TILE_SIZE - camY) * zoom + hh;
    // Cull if off screen
    if (sx < -TILE_SIZE * 2 || sx > canvas.width + TILE_SIZE * 2) continue;
    if (sy < -TILE_SIZE * 2 || sy > canvas.height + TILE_SIZE * 2) continue;

    const colors = RESOURCE_NODE_COLORS[node.defId] || { trunk: "#888", canopy: "#4caf50" };
    const depleted = node.depleted;
    const ts = TILE_SIZE * zoom;

    ctx.save();
    ctx.globalAlpha = depleted ? 0.35 : 0.9;

    // Draw node based on type
    const isMining = node.defId.includes("rock") || node.defId.includes("ore");
    const isHerb = node.defId.includes("herb") || node.defId.includes("fern") || node.defId.includes("moss") || node.defId.includes("bloom");

    if (isMining) {
      // Rock / ore: chunky boulder silhouette
      ctx.fillStyle = colors.trunk;
      ctx.beginPath();
      ctx.ellipse(sx, sy - ts * 0.2, ts * 0.5, ts * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = colors.canopy;
      ctx.beginPath();
      ctx.ellipse(sx - ts * 0.1, sy - ts * 0.45, ts * 0.28, ts * 0.22, -0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (isHerb) {
      // Herb: small leafy clump
      ctx.fillStyle = colors.trunk;
      ctx.fillRect(sx - ts * 0.06, sy - ts * 0.25, ts * 0.12, ts * 0.25);
      ctx.fillStyle = colors.canopy;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.ellipse(sx + i * ts * 0.2, sy - ts * 0.35, ts * 0.18, ts * 0.14, i * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Tree: trunk + canopy
      ctx.fillStyle = colors.trunk;
      ctx.fillRect(sx - ts * 0.1, sy - ts * 0.7, ts * 0.2, ts * 0.7);
      ctx.fillStyle = colors.canopy;
      ctx.beginPath();
      ctx.arc(sx, sy - ts * 0.75, ts * 0.38, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gather prompt when nearby
    const self = state.players.get(state.selfId);
    if (self && !depleted && Math.hypot(node.x - self.x, node.y - self.y) <= 2.5) {
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = "#fff";
      ctx.font = `${Math.round(9 * zoom)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("E to gather", sx, sy - ts * 1.1);
    }

    ctx.restore();
  }
}

/** Draw craft stations (campfire / forge) on the world map. */
function drawCraftStations() {
  if (!state.craftStations || !state.craftStations.length) return;
  const camX = state.camera.x;
  const camY = state.camera.y;
  const zoom = state.zoom || 1;
  const hw = canvas.width / 2;
  const hh = canvas.height / 2;

  for (const station of state.craftStations) {
    const sx = (station.x * TILE_SIZE - camX) * zoom + hw;
    const sy = (station.y * TILE_SIZE - camY) * zoom + hh;
    if (sx < -TILE_SIZE * 2 || sx > canvas.width + TILE_SIZE * 2) continue;
    if (sy < -TILE_SIZE * 2 || sy > canvas.height + TILE_SIZE * 2) continue;

    const ts = TILE_SIZE * zoom;
    ctx.save();

    if (station.kind === "campfire") {
      // Campfire: log circle + flame
      ctx.fillStyle = "#5d3a1a";
      ctx.beginPath();
      ctx.ellipse(sx, sy, ts * 0.3, ts * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      // Flame
      const flicker = 1 + Math.sin(performance.now() / 200) * 0.15;
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = "#ff7f00";
      ctx.beginPath();
      ctx.moveTo(sx, sy - ts * 0.42 * flicker);
      ctx.lineTo(sx - ts * 0.15, sy - ts * 0.1);
      ctx.lineTo(sx + ts * 0.15, sy - ts * 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffff00";
      ctx.beginPath();
      ctx.moveTo(sx, sy - ts * 0.28 * flicker);
      ctx.lineTo(sx - ts * 0.08, sy - ts * 0.08);
      ctx.lineTo(sx + ts * 0.08, sy - ts * 0.08);
      ctx.closePath();
      ctx.fill();
    } else {
      // Forge: dark anvil shape
      ctx.fillStyle = "#1a1a1a";
      ctx.fillRect(sx - ts * 0.28, sy - ts * 0.35, ts * 0.56, ts * 0.35);
      ctx.fillStyle = "#555";
      ctx.fillRect(sx - ts * 0.38, sy - ts * 0.18, ts * 0.76, ts * 0.18);
      // Embers glow
      ctx.globalAlpha = 0.6 + Math.sin(performance.now() / 300) * 0.2;
      ctx.fillStyle = "#ff4500";
      ctx.beginPath();
      ctx.arc(sx, sy - ts * 0.12, ts * 0.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Label
    const self = state.players.get(state.selfId);
    const nearby = self && Math.hypot(station.x - self.x, station.y - self.y) <= 3.5;
    ctx.globalAlpha = nearby ? 0.95 : 0.6;
    ctx.fillStyle = "#ffe082";
    ctx.font = `${Math.round(9 * zoom)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(station.name, sx, sy - ts * 0.65);
    if (nearby) {
      ctx.fillStyle = "#fff";
      ctx.fillText("E to craft", sx, sy - ts * 0.8);
    }

    ctx.restore();
  }
}

/** Draw gathering progress bar centered on screen. */
function drawGatherProgressOverlay() {
  if (!state.gatherProgress) return;
  const now = performance.now();
  const { nodeName, startAt, durationMs } = state.gatherProgress;
  const pct = Math.min(1, (now - startAt) / durationMs);

  // Clear progress if done (server will have sent gatherComplete)
  if (pct >= 1) {
    state.gatherProgress = null;
    return;
  }

  const cw = canvas.width;
  const ch = canvas.height;
  const barW = Math.min(260, cw * 0.4);
  const barH = 18;
  const bx = (cw - barW) / 2;
  const by = ch * 0.72;

  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.roundRect(bx - 4, by - 20, barW + 8, barH + 28, 6);
  ctx.fill();

  ctx.fillStyle = "#4ade80";
  ctx.beginPath();
  ctx.roundRect(bx, by, barW * pct, barH, 4);
  ctx.fill();

  ctx.fillStyle = "#444";
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#555";
  ctx.beginPath();
  ctx.roundRect(bx, by, barW, barH, 4);
  ctx.stroke();

  ctx.globalAlpha = 1;
  ctx.fillStyle = "#fff";
  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`Gathering: ${nodeName}`, cw / 2, by - 6);
  ctx.restore();
}

/** Returns the current planet id string for world matching (best-effort from camera position). */
function currentPlanetId() {
  // Use the player's world position to identify the planet
  const self = state.players.get(state.selfId);
  if (!self) return "planet_rust";
  // Match against known planet surface coords
  if (state.waypointNodes) {
    for (const node of state.waypointNodes) {
      if (!node.worldId.startsWith("planet:")) continue;
      if (Math.hypot(self.x - node.x, self.y - node.y) < 200) return node.worldId.slice("planet:".length);
    }
  }
  return "planet_rust";
}

function drawCaveEntrances(minTileX, maxTileX, minTileY, maxTileY) {
  if (state.worldTheme !== "fantasy") return;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const pulse = 0.5 + Math.sin(performance.now() * 0.003) * 0.25;

  for (const cave of state.caveEntrances.values()) {
    if (cave.x < minTileX || cave.x > maxTileX || cave.y < minTileY || cave.y > maxTileY) continue;
    const sx = Math.floor(cave.x * TILE_SIZE + TILE_SIZE / 2 - state.camera.x + halfW);
    const sy = Math.floor(cave.y * TILE_SIZE + TILE_SIZE / 2 - state.camera.y + halfH);

    if (cave.isGroupDungeon) {
      drawGroupDungeonEntrance(sx, sy, cave, pulse);
    } else {
      drawSoloCaveEntrance(sx, sy, cave, pulse);
    }
  }
}

function drawSoloCaveEntrance(sx, sy, cave, pulse) {
  ctx.save();
  ctx.fillStyle = "#4a4035";
  ctx.beginPath();
  ctx.ellipse(sx, sy + 4, 22, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1a1410";
  ctx.beginPath();
  ctx.ellipse(sx, sy - 2, 14, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  const accent = cave.color || "#8b7355";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.45 + pulse * 0.35;
  ctx.beginPath();
  ctx.ellipse(sx, sy - 2, 16, 11, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 0.92;
  ctx.fillStyle = "#f0e6d0";
  ctx.font = "11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(cave.name || "Cave", sx, sy - 28);
  ctx.font = "10px sans-serif";
  ctx.fillStyle = "rgba(240,230,208,0.75)";
  ctx.fillText("Interact to enter", sx, sy - 16);
  ctx.restore();
}

function drawGroupDungeonEntrance(sx, sy, cave, pulse) {
  ctx.save();
  const accent = cave.color || "#4f9f5f";
  const ts = TILE_SIZE;

  // Stone arch base
  ctx.fillStyle = "#3a332b";
  ctx.fillRect(sx - ts * 0.6, sy - ts * 0.05, ts * 1.2, ts * 0.55);

  // Arch pillars
  ctx.fillStyle = "#5a5040";
  ctx.fillRect(sx - ts * 0.6, sy - ts * 0.9, ts * 0.25, ts * 1.0);
  ctx.fillRect(sx + ts * 0.35, sy - ts * 0.9, ts * 0.25, ts * 1.0);

  // Arch top
  ctx.fillStyle = "#4a4035";
  ctx.beginPath();
  ctx.arc(sx, sy - ts * 0.82, ts * 0.48, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Dark door portal inside arch
  ctx.fillStyle = "#0d0a08";
  ctx.beginPath();
  ctx.arc(sx, sy - ts * 0.78, ts * 0.32, Math.PI, 0);
  ctx.rect(sx - ts * 0.32, sy - ts * 0.78, ts * 0.64, ts * 0.52);
  ctx.fill();

  // Glowing accent border on arch
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.5 + pulse * 0.4;
  ctx.beginPath();
  ctx.arc(sx, sy - ts * 0.82, ts * 0.5, Math.PI, 0);
  ctx.stroke();

  // Banner / rune glow above arch
  ctx.globalAlpha = 0.7 + pulse * 0.25;
  ctx.fillStyle = accent;
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(cave.name || "Group Dungeon", sx, sy - ts * 1.05);

  ctx.globalAlpha = 0.75;
  ctx.fillStyle = "#e8d8b0";
  ctx.font = "10px sans-serif";
  ctx.fillText(`Rec. level ${cave.recLevel || "?"}  •  Party entry`, sx, sy - ts * 0.85);

  ctx.restore();
}

function drawDungeonVoidBackdrop(minChunkX, maxChunkX, minChunkY, maxChunkY) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const minTileX = minChunkX * CHUNK_SIZE - 2;
  const maxTileX = (maxChunkX + 1) * CHUNK_SIZE + 2;
  const minTileY = minChunkY * CHUNK_SIZE - 2;
  const maxTileY = (maxChunkY + 1) * CHUNK_SIZE + 2;

  ctx.fillStyle = "#000000";
  for (let y = minTileY; y <= maxTileY; y += 1) {
    for (let x = minTileX; x <= maxTileX; x += 1) {
      const tile = getTile(x, y);
      if (tile !== TILE.VOID) continue;
      const wx = x * TILE_SIZE - state.camera.x + halfW;
      const wy = y * TILE_SIZE - state.camera.y + halfH;
      ctx.fillRect(wx, wy, TILE_SIZE + 1, TILE_SIZE + 1);
    }
  }
}

function drawTile(tile, sx, sy, tx, ty) {
  if (isInteriorDrawTile(tile)) {
    drawInteriorTile(tile, sx, sy, tx, ty);
    return;
  }

  if (
    state.worldTheme === SCI_FI_THEME &&
    globalThis.TechDungeonSprites &&
    tile >= TILE.VOID &&
    tile <= TILE.ENERGY &&
    TechDungeonSprites.drawSciFiStationTile(ctx, tile, sx, sy, tx, ty)
  ) {
    return;
  }

  const colors = getTileColors(tile);
  ctx.fillStyle = colors[0];
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);

  if (tile === TILE.GRASS || tile === TILE.DARK_GRASS || tile === TILE.SAND || tile === TILE.SNOW) {
    drawGroundPatch(tile, sx, sy, tx, ty, colors);
    if (tile === TILE.SAND) {
      scatterPixels(sx, sy, tx + 7, ty - 3, colors[2], 2, 1);
    }
    if (tile === TILE.SNOW) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      ctx.fillRect(sx + 4, sy + 4, 9, 2);
      ctx.fillRect(sx + 20, sy + 18, 7, 2);
    }
    return;
  }

  if (tile === TILE.FLOWERS) {
    drawGroundPatch(TILE.GRASS, sx, sy, tx, ty, getTileColors(TILE.GRASS));
    drawFlowerPatch(sx, sy, tx, ty);
    return;
  }

  if (tile === TILE.PATH) {
    drawPath(sx, sy, tx, ty, colors);
    return;
  }

  if (tile === TILE.DIRT) {
    // Packed-earth lane: soft wheel ruts and pebbles.
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx + 6, sy, 3, TILE_SIZE);
    ctx.fillRect(sx + 22, sy, 3, TILE_SIZE);
    ctx.fillStyle = colors[1];
    for (let i = 0; i < 4; i += 1) {
      const px = sx + ((hash2(tx, ty, 81 + i) * 28) | 0);
      const py = sy + ((hash2(ty, tx, 91 + i) * 28) | 0);
      ctx.fillRect(px, py, 3, 2);
    }
    return;
  }

  if (tile === TILE.COBBLE) {
    // Rounded cobbles in an offset grid with mossy joints.
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
    for (let row = 0; row < 4; row += 1) {
      const offset = row % 2 === 0 ? 0 : 5;
      for (let col = -1; col < 4; col += 1) {
        const px = sx + offset + col * 10;
        const py = sy + row * 8;
        const shade = hash2(tx * 4 + col, ty * 4 + row, 77);
        ctx.fillStyle = shade > 0.66 ? colors[1] : colors[0];
        ctx.beginPath();
        ctx.ellipse(px + 5, py + 4, 4.6, 3.4, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (hash2(tx, ty, 78) > 0.86) {
      ctx.fillStyle = "rgba(94, 138, 80, 0.5)";
      ctx.fillRect(sx + ((hash2(ty, tx, 79) * 24) | 0), sy + ((hash2(tx, ty, 80) * 24) | 0), 4, 3);
    }
    return;
  }

  if (tile === TILE.STONE_ROAD) {
    // Grand flagstone avenue: big warm slabs with tight joints.
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
    const half = TILE_SIZE / 2;
    for (let qy = 0; qy < 2; qy += 1) {
      for (let qx = 0; qx < 2; qx += 1) {
        const shade = hash2(tx * 2 + qx, ty * 2 + qy, 83);
        ctx.fillStyle = shade > 0.55 ? colors[0] : colors[1];
        ctx.fillRect(sx + qx * half + 1, sy + qy * half + 1, half - 2, half - 2);
      }
    }
    if (hash2(tx, ty, 84) > 0.9) {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(sx + 4, sy + 4, half - 6, 3);
    }
    return;
  }

  if (tile === TILE.STONE) {
    ctx.fillStyle = colors[1];
    for (let row = 0; row < 4; row += 1) {
      const offset = row % 2 === 0 ? 0 : 8;
      for (let col = -1; col < 4; col += 1) {
        ctx.fillRect(sx + offset + col * 16, sy + row * 8, 14, 6);
      }
    }
    return;
  }

  if (tile === TILE.WATER) {
    drawWater(sx, sy, tx, ty, colors);
    return;
  }

  if (tile === TILE.LAVA) {
    ctx.fillStyle = colors[1];
    for (let i = 0; i < 4; i += 1) {
      const px = sx + ((hash2(tx, ty, i) * 24) | 0);
      const py = sy + 5 + i * 6;
      ctx.fillRect(px, py, 8, 2);
    }
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx + 9, sy + 13, 5, 3);
    ctx.fillRect(sx + 20, sy + 23, 4, 2);
    return;
  }

  if (tile === TILE.TREE) {
    drawForestFloor(sx, sy, tx, ty);
    return;
  }

  if (tile === TILE.WALL) {
    drawCoveredBuildingGround(sx, sy, tx, ty);
    return;
  }

  if (tile === TILE.FLOOR) {
    drawCoveredBuildingGround(sx, sy, tx, ty);
    return;
  }

  if (tile === TILE.DOOR) {
    drawCoveredBuildingGround(sx, sy, tx, ty);
    return;
  }

  if (tile === TILE.PORTAL) {
    drawGroundPatch(TILE.STONE, sx, sy, tx, ty, getTileColors(TILE.STONE));
    return;
  }
}

function isInteriorDrawTile(tile) {
  return tile === TILE.WALL ||
    tile === TILE.FLOOR ||
    tile === TILE.DOOR ||
    tile === TILE.CARPET ||
    tile === TILE.BED ||
    tile === TILE.TABLE ||
    tile === TILE.SHELF ||
    tile === TILE.FIREPLACE ||
    tile === TILE.CHAIR ||
    tile === TILE.CHEST ||
    tile === TILE.HOME_TREE ||
    tile === TILE.STAIRS;
}

function isNpcRestingOnBench(npc) {
  if (!npc || npc.renderMoving) return false;
  const px = Number.isFinite(npc.renderX) ? npc.renderX : npc.x;
  const py = Number.isFinite(npc.renderY) ? npc.renderY : npc.y;
  for (const f of state.roadsides.values()) {
    if (f.kind !== "bench") continue;
    if (Math.hypot(px - (f.x + 0.5), py - (f.y + 0.52)) < 1.08) return true;
  }
  return false;
}

function npcQuestMarkerKind(npc) {
  if (!npc?.questGiver) return null;
  const quests = Array.isArray(state.quests) ? state.quests : [];
  for (const quest of quests) {
    if (quest.completed) continue;
    if (quest.objective?.type === "talk" && quest.objective?.npcId === npc.id) {
      return "turnin";
    }
  }
  const questIds = Array.isArray(npc.questIds) ? npc.questIds : [];
  const known = new Set(quests.map((quest) => quest.id));
  if (questIds.some((questId) => !known.has(questId))) {
    return "available";
  }
  if (questIds.some((questId) => quests.some((quest) => quest.id === questId && !quest.completed))) {
    return "active";
  }
  return null;
}

function drawArcherAmmoBucket(entity, sx, sy) {
  const ammo = Number(entity.ammo);
  if (!Number.isFinite(ammo)) return;
  const ammoMax = Number(entity.ammoMax) || 24;
  // Scale 0–ammoMax to 0–5 displayed arrows
  const count = Math.min(5, Math.ceil((ammo / ammoMax) * 5));

  // Bucket positioned to the right of the character at ground level
  const bx = sx + 15;
  const by = sy + 4;
  const bw = 9;
  const bh = 7;

  ctx.save();
  // Bucket body (wood)
  ctx.fillStyle = "#6b4c28";
  ctx.fillRect(bx, by, bw, bh);
  // Bucket top rim
  ctx.fillStyle = "#4a3218";
  ctx.fillRect(bx - 1, by, bw + 2, 2);
  // Bucket bottom (slightly narrower)
  ctx.fillStyle = "#4a3218";
  ctx.fillRect(bx + 1, by + bh - 1, bw - 2, 1);
  // Metal band around middle
  ctx.fillStyle = "#888";
  ctx.fillRect(bx - 1, by + 3, bw + 2, 1);

  // Arrow shafts sticking up — always draw 5 slots, grey out empty ones
  const spacing = Math.floor(bw / 5);
  for (let i = 0; i < 5; i++) {
    const ax = bx + 1 + i * spacing;
    if (i < count) {
      // Shaft
      ctx.fillStyle = "#c8a856";
      ctx.fillRect(ax, by - 6, 1, 7);
      // Arrowhead tip
      ctx.fillStyle = "#3a2a14";
      ctx.fillRect(ax, by - 7, 1, 1);
    } else {
      // Empty slot hint
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(ax, by - 3, 1, 4);
    }
  }
  ctx.restore();
}

function drawQuestMarker(npc, sx, sy) {
  const kind = npcQuestMarkerKind(npc);
  if (!kind) return;
  const t = performance.now() / 1000;
  const y = sy - 48 + Math.sin(t * 3.4) * 2;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 22px ui-sans-serif, system-ui";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(20, 13, 4, 0.9)";
  ctx.fillStyle = kind === "turnin" ? "#74f29c" : kind === "available" ? "#ffd166" : "#b8c7ff";
  const mark = kind === "active" ? "?" : "!";
  ctx.strokeText(mark, sx, y);
  ctx.fillText(mark, sx, y);
  ctx.restore();
}

function drawCaravans() {
  if (!state.caravans?.size) return;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const self = state.players.get(state.selfId);
  const selfX = self ? (Number.isFinite(self.renderX) ? self.renderX : self.x) : 0;
  const selfY = self ? (Number.isFinite(self.renderY) ? self.renderY : self.y) : 0;

  for (const caravan of state.caravans.values()) {
    const cx = Number(caravan.x);
    const cy = Number(caravan.y);
    const sx = Math.floor(cx * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(cy * TILE_SIZE - state.camera.y + halfH);
    const angle = Number(caravan.facing) || 0;
    const color = caravan.color || "#d4a55b";

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(angle);

    // Shadow under the wagon
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(0, 14, 40, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ox / draft beast pulling the cart (out front along facing direction)
    ctx.fillStyle = "#6e4a2a";
    ctx.fillRect(28, -8, 14, 16);
    ctx.fillStyle = "#3a261b";
    ctx.fillRect(42, -4, 4, 8); // head
    ctx.fillStyle = "#1a120a";
    ctx.fillRect(46, -5, 2, 2); ctx.fillRect(46, 3, 2, 2); // horns
    // Yoke
    ctx.strokeStyle = "#3a261b";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(30, 0);
    ctx.stroke();

    // Wagon body
    ctx.fillStyle = "#2c1b0e";
    ctx.fillRect(-26, -14, 48, 28);
    ctx.fillStyle = color;
    ctx.fillRect(-22, -11, 40, 22);
    // Plank lines for wood texture
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    for (let i = -18; i < 18; i += 6) {
      ctx.fillRect(i, -10, 1, 20);
    }
    // Wheels
    ctx.fillStyle = "#1a0e06";
    ctx.beginPath(); ctx.arc(-16, 14, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(14, 14, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#5a3a1f";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-16, 14, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(14, 14, 7, 0, Math.PI * 2); ctx.stroke();

    // Canopy hint along top edge
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.fillRect(-22, -13, 40, 3);

    ctx.restore();

    // Hover prompt — show fare and a "click to ride" hint when nearby
    const dist = Math.hypot(cx - selfX, cy - selfY);
    if (dist <= 4 && self && !self._caravanRiding) {
      const label = `${caravan.name || "Caravan"}  •  Pay ${caravan.fare}g → ${caravan.destinationName || "?"}`;
      ctx.save();
      ctx.font = "bold 11px ui-sans-serif, system-ui";
      ctx.textAlign = "center";
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(4,8,16,0.9)";
      ctx.fillStyle = "#ffe6a8";
      ctx.strokeText(label, sx, sy - 26);
      ctx.fillText(label, sx, sy - 26);
      ctx.restore();
    }
  }
}

function drawPlayers() {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const buyInterior = getPlayerStandingBuyableHouseInterior();
  const self = state.players.get(state.selfId);
  const viewerBuilding = self ? findBuildingFootprintContaining(self.renderX, self.renderY) : null;

  const entities = [
    ...[...state.players.values()].map((p) => ({ entity: p, isNpc: false })),
    ...[...state.npcs.values()].map((n) => ({ entity: n, isNpc: true })),
    ...[...state.mobs.values()].map((m) => ({ entity: m, isMob: true })),
  ].sort((a, b) => a.entity.renderY - b.entity.renderY);

  // View rules:
  //   - If the viewer is sitting in a pilot/captain/copilot seat, they see their ship as the
  //     small exterior (interior hidden), with the camera zoomed out a bit.
  //   - If the viewer is walking around their deck (not piloting), they see the interior.
  //   - If the viewer was teleported aboard a party member's ship (aboardShipId), they always
  //     see the interior of that ship regardless of what the pilot is doing.
  //   - Everyone else (including other players) sees the small exterior view of any boarded ship.
  const selfShip = self?.ship?.boarded ? self.ship : null;
  const selfAboardShipId = typeof self?.aboardShipId === "string" ? self.aboardShipId : null;
  // The snapshot overrides ship.stationRole/stationId with the player's per-player
  // shipStationRole so this works for both ship owners and party-teleport passengers.
  const selfStationRole = self?.ship?.stationRole || null;
  const selfPiloting = Boolean(selfStationRole && isPilotShipRole(selfStationRole));
  // Gunners ride the exterior view too: they take over an orbiting drone and aim
  // out into space, so they need to see the hull and the battlefield around it.
  const selfControllingExterior = selfPiloting || selfStationRole === "gunner";
  let viewerInteriorShipId = null;
  if (selfControllingExterior && !(selfShip?.deckMode && isNauticalHull(selfShip.hullClass))) {
    // Sitting in a pilot or gunner seat — get the exterior view of the host ship.
    viewerInteriorShipId = null;
  } else if (selfAboardShipId) {
    viewerInteriorShipId = selfAboardShipId;
  } else if (selfShip && selfShip.deckMode) {
    viewerInteriorShipId = selfShip.id;
  }
  const renderedShips = new Set();

  for (const { entity, isNpc, isMob } of entities) {
    if (!isMob && !entity.ship?.boarded && effEntityLayer(entity) === 1) {
      // Sky-promenade entities draw above the deck overlay, not under it.
      _upperEntityQueue.push({ entity, isNpc });
      continue;
    }
    if (entityHiddenByBuildingRoof(entity, viewerBuilding)) {
      continue;
    }
    if (buyInterior) {
      const wx = Number.isFinite(entity.renderX) ? entity.renderX : entity.x;
      const wy = Number.isFinite(entity.renderY) ? entity.renderY : entity.y;
      if (isNpc || (isMob && worldPointInsideBuildingInterior(wx, wy, buyInterior))) {
        continue;
      }
    }
    const sx = Math.floor(entity.renderX * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(entity.renderY * TILE_SIZE - state.camera.y + halfH);
    if (isMob) {
      drawMob(entity, sx, sy);
    } else if (entity.ship?.boarded && entity.ship.deckMode) {
      const shipId = entity.ship.id;
      const nauticalDeck = isNauticalHull(entity.ship.hullClass);
      const sameAsViewer = shipId && shipId === viewerInteriorShipId;
      const viewerAtNauticalHelm = Boolean(sameAsViewer && nauticalDeck && selfPiloting);
      if (sameAsViewer || nauticalDeck) {
        // Viewer is inside this ship and not in a pilot seat — render the interior view once and the crew inside it.
        // The interior view stays "locked" to ship orientation — counter-rotate so the deck and crew don't spin
        // when the ship turns; only the world background rotates around them.
        if (!renderedShips.has(shipId)) {
          renderedShips.add(shipId);
          const center = shipCenter(entity.ship, entity);
          const shipSx = Math.floor(center.x * TILE_SIZE - state.camera.x + halfW);
          const shipSy = Math.floor(center.y * TILE_SIZE - state.camera.y + halfH);
          const drawDeck = () => {
            if (viewerAtNauticalHelm) {
              drawHelmNauticalDeck(entity.ship, shipSx, shipSy);
            } else if (nauticalDeck && !sameAsViewer) {
              drawRotatedNauticalDeck(entity.ship, shipSx, shipSy);
            } else {
              drawShipDeckObject(entity.ship, shipSx, shipSy);
              drawShipCrew(entity.ship, shipSx, shipSy);
            }
          };
          if (sameAsViewer) {
            withCameraUnrotated(drawDeck);
          } else {
            drawDeck();
          }
        }
        const seated = Boolean(entity.ship.stationRole);
        const drawDeckPlayer = () => {
          if (nauticalDeck && !sameAsViewer) {
            const centerSmooth = shipCenter(entity.ship, entity);
            const centerRaw = shipCenterRaw(entity.ship, entity);
            const shipSx = Math.floor(centerSmooth.x * TILE_SIZE - state.camera.x + halfW);
            const shipSy = Math.floor(centerSmooth.y * TILE_SIZE - state.camera.y + halfH);
            drawCharacterOnRotatedNauticalDeck(entity, entity.ship, centerRaw, shipSx, shipSy, isNpc, shipAmenityPoseOpts(entity, { restingBench: seated }));
          } else if (viewerAtNauticalHelm) {
            const centerSmooth = shipCenter(entity.ship, entity);
            const centerRaw = shipCenterRaw(entity.ship, entity);
            const shipSx = Math.floor(centerSmooth.x * TILE_SIZE - state.camera.x + halfW);
            const shipSy = Math.floor(centerSmooth.y * TILE_SIZE - state.camera.y + halfH);
            drawCharacterOnNauticalDeckRotation(entity, centerRaw, shipSx, shipSy, NAUTICAL_HELM_SCREEN_ROTATION, isNpc, shipAmenityPoseOpts(entity, { restingBench: seated }));
          } else {
            drawCharacter(entity, sx, sy, isNpc, shipAmenityPoseOpts(entity, { restingBench: seated }));
            drawShieldBuff(entity, sx, sy);
          }
        };
        if (sameAsViewer) {
          withCameraUnrotated(drawDeckPlayer);
        } else {
          drawDeckPlayer();
        }
      } else {
        // Viewer is outside this ship (or is piloting) — show only the small exterior hull.
        if (!renderedShips.has(shipId)) {
          renderedShips.add(shipId);
          const center = shipCenter(entity.ship, entity);
          const shipSx = Math.floor(center.x * TILE_SIZE - state.camera.x + halfW);
          const shipSy = Math.floor(center.y * TILE_SIZE - state.camera.y + halfH);
          const thrustOn = entity.id === state.selfId && state.input.up;
          drawShipVehicleObject(
            entity.ship,
            shipSx,
            shipSy,
            true,
            Number.isFinite(entity.facing) ? entity.facing : 0,
            Boolean(entity.moving || thrustOn)
          );
        }
        // Crew member is inside the hull — do not draw their character above the exterior.
      }
    } else if (entity.ship?.boarded) {
      const thrustOn = entity.id === state.selfId && state.input.up;
      drawShipVehicleObject(
        entity.ship,
        sx,
        sy,
        true,
        Number.isFinite(entity.facing) ? entity.facing : 0,
        Boolean(entity.moving || thrustOn)
      );
    } else {
      const restingBench = isNpc ? isNpcRestingOnBench(entity) : false;
      if (entity.ship && isShipNavWorld()) {
        const dockX = Number.isFinite(entity.ship.dockX) ? entity.ship.dockX : entity.x;
        const dockY = Number.isFinite(entity.ship.dockY) ? entity.ship.dockY : entity.y;
        const dockSx = Math.floor(dockX * TILE_SIZE - state.camera.x + halfW);
        const dockSy = Math.floor(dockY * TILE_SIZE - state.camera.y + halfH);
        if (Math.abs(dockSx - sx) < canvas.width && Math.abs(dockSy - sy) < canvas.height) {
          if (isNauticalHull(entity.ship.hullClass)) {
            drawRotatedNauticalDeck(entity.ship, dockSx, dockSy);
          } else {
            drawShipVehicleObject(entity.ship, dockSx, dockSy, false);
          }
        }
      }
      // Detect if this entity is standing inside a party member's ship deck so we shrink them too
      const insideShipDeck = !isMob && !isNpc && isEntityInsideAnyShipDeck(entity);
      // Only show party-mate characters in their interior if we're inside that same ship.
      if (insideShipDeck && entity.id !== state.selfId && !viewerInteriorShipId) {
        continue;
      }
      // Passengers and crew inside the viewer's ship interior keep their orientation locked to the deck.
      const lockToShip = insideShipDeck && viewerInteriorShipId;
      if (lockToShip) {
        withCameraUnrotated(() => {
          drawCharacter(entity, sx, sy, isNpc, shipAmenityPoseOpts(entity, { restingBench, insideShipDeck }));
          if (!isNpc) drawShieldBuff(entity, sx, sy);
        });
      } else {
        drawCharacter(entity, sx, sy, isNpc, shipAmenityPoseOpts(entity, { restingBench, insideShipDeck }));
        if (!isNpc) drawShieldBuff(entity, sx, sy);
      }
      if (isNpc) {
        drawQuestMarker(entity, sx, sy);
        if (typeof entity.ammo === "number") {
          drawArcherAmmoBucket(entity, sx, sy);
        }
      }
    }
  }
}

function shipAmenityPoseOpts(entity, base = {}) {
  const pose = entity?.shipAmenityPose;
  if (!pose || (Number(pose.until) || 0) <= Date.now()) return base;
  if (pose.kind === "sleep") return { ...base, lyingBed: true };
  if (pose.kind === "eat") return { ...base, restingBench: true, eating: true };
  return base;
}

function drawWorldLoot() {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const buyInterior = getPlayerStandingBuyableHouseInterior();

  for (const chest of state.chests) {
    if (chest.opened) {
      continue;
    }
    if (buyInterior && worldPointInsideBuildingInterior(chest.x, chest.y, buyInterior)) {
      continue;
    }
    const sx = Math.floor(chest.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(chest.y * TILE_SIZE - state.camera.y + halfH);
    if (sx < -40 || sy < -40 || sx > canvas.width + 40 || sy > canvas.height + 40) {
      continue;
    }
    drawChest(sx, sy);
  }

  for (const ground of state.groundItems) {
    if (buyInterior && worldPointInsideBuildingInterior(ground.x, ground.y, buyInterior)) {
      continue;
    }
    const sx = Math.floor(ground.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(ground.y * TILE_SIZE - state.camera.y + halfH);
    if (sx < -40 || sy < -40 || sx > canvas.width + 40 || sy > canvas.height + 40) {
      continue;
    }
    drawItemIcon(ground.item, sx, sy);
  }
}

function drawChest(x, y) {
  drawEllipseShadow(x - 11, y + 7, 22, 5, 0.22);
  ctx.fillStyle = "#6c4528";
  ctx.fillRect(x - 10, y - 5, 20, 12);
  ctx.fillStyle = "#9b6a3e";
  ctx.fillRect(x - 10, y - 10, 20, 7);
  ctx.fillStyle = "#ffd166";
  ctx.fillRect(x - 2, y - 8, 4, 13);
  ctx.fillStyle = "#3f291c";
  ctx.fillRect(x - 10, y - 2, 20, 2);
}

function drawItemIcon(item, x, y) {
  ctx.save();
  const color = rarityIconColor(item?.rarity);
  const glowColor = RARITY_GLOW_COLORS[item?.rarity];
  drawEllipseShadow(x - 8, y + 7, 16, 4, 0.18);
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = item?.rarity === "mythic" ? 10 : item?.rarity === "legendary" ? 8 : 6;
  }
  ctx.fillStyle = color;

  if (item?.icon === "potion") {
    ctx.fillStyle = "#d7e4ef";
    ctx.fillRect(x - 2, y - 10, 4, 4);
    ctx.fillStyle = "#f26d6d";
    ctx.fillRect(x - 5, y - 6, 10, 12);
    ctx.restore();
    return;
  }

  if (item?.type === "ship") {
    ctx.fillStyle = "#132131";
    ctx.beginPath();
    ctx.moveTo(x - 9, y + 4);
    ctx.lineTo(x - 1, y - 8);
    ctx.lineTo(x + 9, y - 4);
    ctx.lineTo(x + 5, y + 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = color;
    ctx.fillRect(x - 1, y - 6, 8, 5);
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.fillRect(x + 2, y - 4, 3, 2);
    ctx.fillStyle = "rgba(103,240,255,0.35)";
    ctx.fillRect(x - 8, y + 1, 16, 2);
    ctx.restore();
    return;
  }

  if (isNauticalWorld() && item?.type === "weapon") {
    if (item.weaponKind === "sword") {
      const style = item.visual?.weaponStyle || "";
      if (style === "mace" || style === "heavy") {
        ctx.strokeStyle = "#6b4528";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x - 1, y + 8);
        ctx.lineTo(x - 1, y - 7);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x + 2, y - 10, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = "#e7edf5";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x - 2, y + 8);
        ctx.lineTo(x + 5, y - 14);
        ctx.stroke();
        ctx.strokeStyle = "#8b5a34";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x - 6, y + 1);
        ctx.lineTo(x + 2, y + 3);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.fillRect(x - 3, y + 1, 3, 7);
      }
      ctx.restore();
      return;
    }
    if (item.weaponKind === "bow") {
      ctx.fillStyle = "#6b4528";
      ctx.fillRect(x - 8, y - 4, 16, 5);
      ctx.fillStyle = "#d7dde6";
      ctx.fillRect(x + 6, y - 5, 6, 7);
      ctx.fillStyle = color;
      ctx.fillRect(x - 10, y - 2, 5, 2);
      ctx.restore();
      return;
    }
    if (item.weaponKind === "staff") {
      ctx.strokeStyle = "#7a5737";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x, y + 8);
      ctx.lineTo(x, y - 6);
      ctx.stroke();
      ctx.fillStyle = "#d9a441";
      ctx.beginPath();
      ctx.arc(x, y - 9, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff1b8";
      ctx.fillRect(x - 2, y - 12, 4, 6);
      ctx.restore();
      return;
    }
  }

  if (isNauticalWorld() && item?.type === "armor") {
    ctx.fillStyle = "#7a2f1f";
    ctx.fillRect(x - 7, y - 8, 14, 16);
    ctx.fillStyle = "#d8c39a";
    ctx.fillRect(x - 4, y - 8, 8, 5);
    ctx.fillStyle = "#d4b06a";
    ctx.fillRect(x - 1, y - 3, 2, 11);
    ctx.restore();
    return;
  }

  if (isSciFiWorld() && item?.type === "weapon") {
    if (item.weaponKind === "sword") {
      const bladeColor = item.visual?.weaponColor || color || "#67f0ff";
      ctx.save();
      ctx.translate(x, y + 8);
      ctx.rotate(-0.18);
      ctx.strokeStyle = bladeColor;
      ctx.shadowColor = bladeColor;
      ctx.shadowBlur = 18;
      ctx.lineCap = "round";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.lineTo(0, -34);
      ctx.stroke();
      ctx.shadowBlur = 6;
      ctx.strokeStyle = "#f5ffff";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(0, -33);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#172532";
      ctx.fillRect(-3, -5, 6, 11);
      ctx.fillStyle = bladeColor;
      ctx.fillRect(-8, -8, 16, 3);
      ctx.fillStyle = "#d8fbff";
      ctx.fillRect(-2, -2, 4, 4);
      ctx.restore();
      ctx.restore();
      return;
    }
    if (item.weaponKind === "bow") {
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x - 1, y - 1, 9, -0.9, 0.9);
      ctx.stroke();
      ctx.fillStyle = "#eafcff";
      ctx.fillRect(x + 1, y - 9, 10, 3);
      ctx.fillStyle = "rgba(103,240,255,0.8)";
      ctx.fillRect(x + 6, y - 6, 4, 10);
      ctx.restore();
      return;
    }
    if (item.weaponKind === "staff") {
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, y + 8);
      ctx.lineTo(x, y - 10);
      ctx.stroke();
      ctx.fillStyle = "#dffaff";
      ctx.fillRect(x - 4, y - 10, 8, 4);
      ctx.fillStyle = "rgba(103,240,255,0.8)";
      ctx.fillRect(x - 6, y - 2, 12, 2);
      ctx.restore();
      return;
    }
  }

  if (item?.type === "armor") {
    const vstyle = item.visual?.torsoStyle || item.torsoStyle || "";
    const nm     = (item.name || "").toLowerCase();
    const isHeavy = vstyle === "armor"  || nm.includes("chestplate") || nm.includes("plate");
    const isRobe  = vstyle === "robe"   || nm.includes("robe");

    if (isSciFiWorld()) {
      ctx.fillStyle = color;
      ctx.fillRect(x - 7, y - 9, 14, 12);
      ctx.fillStyle = "rgba(103,240,255,0.25)";
      ctx.fillRect(x - 7, y - 9, 14, 3);
      ctx.fillRect(x - 7, y + 1, 14, 2);
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.fillRect(x - 2, y - 6, 4, 10);
      ctx.restore();
      return;
    }

    if (vstyle === "ascendant") {
      ctx.fillStyle = color;
      ctx.fillRect(x - 8, y - 10, 16, 14);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#67e8f9";
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 8, y - 10, 16, 14);
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(x - 8, y - 10, 16, 3);
      ctx.fillRect(x - 8, y + 2, 16, 3);
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.fillRect(x - 2, y - 7, 4, 10);
      ctx.restore();
      return;
    }

    if (isHeavy) {
      ctx.fillStyle = color;
      ctx.fillRect(x - 7, y - 9, 14, 12);
      ctx.fillRect(x - 9, y - 8,  4,  7);
      ctx.fillRect(x + 5, y - 8,  4,  7);
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillRect(x - 1, y - 9, 2, 12);
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.fillRect(x - 6, y - 8, 4, 2);
    } else if (isRobe) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x - 4, y - 10);
      ctx.lineTo(x + 4, y - 10);
      ctx.lineTo(x + 8, y + 3);
      ctx.lineTo(x - 8, y + 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(180,120,255,0.75)";
      ctx.fillRect(x - 4, y - 10, 8, 2);
      ctx.fillRect(x - 8, y + 1,  16, 2);
    } else {
      ctx.fillStyle = color;
      ctx.fillRect(x - 5, y - 8, 10, 11);
      ctx.strokeStyle = "rgba(0,0,0,0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x - 4, y - 6);
      ctx.lineTo(x + 4, y + 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.fillRect(x - 4, y - 7, 4, 2);
    }
    ctx.restore();
    return;
  }

  if (item?.type === "ring") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y - 2, 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#ffd166";
    ctx.fillRect(x - 2, y - 12, 4, 4);
    ctx.restore();
    return;
  }

  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 6);
  ctx.lineTo(x + 8, y - 10);
  ctx.stroke();
  ctx.restore();
}

/** Green cloak — anchored tight to the back; subtle motion only at the hem */
function drawModCape(px, py, scale, bob, dirX, dirY, moving, sinWalk) {
  const capeX = px + 1.25 * scale;
  const capeY = py + 1.6 * scale + bob;
  const t = performance.now() * 0.0038;
  const idleSway = Math.sin(t) * 0.28 * scale + Math.sin(t * 1.7 + dirX * 2) * 0.1 * scale;
  const walkBurst = moving
    ? sinWalk * 1.9 * Math.max(scale / 3, 1)
      + Math.sin(t * 2.8) * 0.65 * Math.max(scale / 3, 1)
      + dirX * 0.55 * scale
    : 0;
  const skew = idleSway + walkBurst;

  ctx.fillStyle = "#0f4d32";
  ctx.fillRect(
    Math.round(capeX - scale + skew * 0.08),
    capeY,
    9 * scale,
    8 * scale
  );
  ctx.fillStyle = "#198f55";
  ctx.fillRect(
    Math.round(capeX - 0.45 * scale + skew * 0.12),
    capeY + 2.5 * scale,
    8.2 * scale,
    11 * scale
  );
  ctx.fillStyle = "#20965d";
  ctx.fillRect(
    Math.round(capeX - 0.9 * scale + skew * 0.22),
    capeY + 5.5 * scale,
    9 * scale + Math.min(4, Math.abs(skew) * 0.35),
    6 * scale
  );
  ctx.fillStyle = "#4dd68c";
  const fold = moving ? Math.abs(sinWalk) * scale * 0.55 : Math.abs(skew) * 0.06;
  ctx.fillRect(Math.round(capeX + 4 * scale + skew * 0.12), capeY + 4 * scale, Math.max(scale * 1.4, fold), 8 * scale);
  ctx.fillStyle = "#9fecc0";
  ctx.fillRect(capeX - 0.9 * scale, capeY, 9 * scale, Math.max(1.1 * scale, 2));
}

function drawModHood(hx, hy, scale, dirX) {
  ctx.fillStyle = "#4f5c6a";
  ctx.fillRect(hx - scale, hy - scale, 7 * scale, 6 * scale);
  ctx.fillStyle = "#323943";
  ctx.fillRect(hx, hy, 5 * scale, 4 * scale);
  ctx.fillStyle = "#9aaebf";
  ctx.fillRect(hx + scale + Math.max(0, dirX) * scale, hy + scale, 3 * scale, 2 * scale);
  ctx.fillStyle = "#6b7f92";
  ctx.fillRect(hx + scale + Math.max(0, dirX) * scale, hy + scale + scale, 3 * scale, scale);
  ctx.fillStyle = "#263240";
  ctx.fillRect(hx + scale + Math.max(0, dirX) * scale, hy + scale, scale, scale);
  ctx.fillRect(hx + 3 * scale + Math.max(0, dirX) * scale, hy + scale, scale, scale);
  ctx.fillStyle = "#74c896";
  ctx.fillRect(hx - scale, hy - scale, 7 * scale, Math.max(scale, 2));
}

function drawSciFiHelmet(hx, hy, scale, shellColor, visorColor, dirX) {
  const visorShift = Math.max(0, Math.round(dirX)) * scale;
  ctx.fillStyle = blend(shellColor, "#000000", 0.26);
  ctx.fillRect(hx - scale, hy - scale, 7 * scale, 6 * scale);
  ctx.fillStyle = shellColor;
  ctx.fillRect(hx, hy, 5 * scale, 4 * scale);
  ctx.fillStyle = blend(shellColor, "#ffffff", 0.12);
  ctx.fillRect(hx + scale, hy - scale, 3 * scale, scale);
  ctx.fillStyle = visorColor;
  ctx.fillRect(hx + scale + visorShift, hy + scale, 3 * scale, 2 * scale);
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillRect(hx + scale + visorShift, hy + scale, 2 * scale, scale);
  ctx.fillStyle = "rgba(103,240,255,0.25)";
  ctx.fillRect(hx - scale, hy - scale, 7 * scale, Math.max(scale, 2));
}

function drawAlienHead(hx, hy, scale, shellColor, visorColor, dirX) {
  const eyeShift = Math.max(0, Math.round(dirX)) * scale;
  ctx.fillStyle = blend(shellColor, "#102028", 0.18);
  ctx.fillRect(hx - scale, hy - 2 * scale, 7 * scale, 7 * scale);
  ctx.fillStyle = shellColor;
  ctx.fillRect(hx, hy - scale, 5 * scale, 5 * scale);
  ctx.fillStyle = blend(shellColor, "#ffffff", 0.18);
  ctx.fillRect(hx + scale, hy - 2 * scale, 3 * scale, scale);
  ctx.fillStyle = visorColor;
  ctx.fillRect(hx + scale + eyeShift, hy + scale, scale, scale);
  ctx.fillRect(hx + 3 * scale + eyeShift, hy + scale, scale, scale);
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.fillRect(hx + scale + eyeShift, hy + scale, Math.max(1, scale - 1), Math.max(1, scale - 1));
  ctx.fillRect(hx + 3 * scale + eyeShift, hy + scale, Math.max(1, scale - 1), Math.max(1, scale - 1));
  ctx.fillStyle = blend(shellColor, "#000000", 0.35);
  ctx.fillRect(hx + 2 * scale, hy + 3 * scale, 2 * scale, scale);
}

/**
 * Procedural idle poses when standing still (cycles through ~30 activities).
 * Returns arm anchor overrides or null to use default walk pose.
 */
function computeIdleCharacterArms(kind, phase, bx, by, s) {
  const t = phase;
  const sinT = Math.sin(t * 2.4);
  const cosT = Math.cos(t * 2.1);
  const base = { lAX: bx - 6 * s, lAY: by - 2 * s, rAX: bx + 4 * s, rAY: by - 2 * s, extraBob: 0 };

  switch (kind) {
    case "weapon_spin": {
      const spin = t * 5.5;
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 4 * s + Math.round(Math.cos(spin) * 4 * s),
        rAY: by - 6 * s + Math.round(Math.sin(spin) * 4 * s),
        extraBob: 0
      };
    }
    case "pushups":
      return {
        lAX: bx - 8 * s, lAY: by + 2 * s,
        rAX: bx + 6 * s, rAY: by + 2 * s,
        extraBob: Math.round(Math.abs(Math.sin(t * 4.2)) * 3 * s)
      };
    case "jumping_jacks": {
      const j = Math.sin(t * 3.8);
      return {
        lAX: bx - 9 * s - Math.round(j * 2 * s), lAY: by - 7 * s,
        rAX: bx + 7 * s + Math.round(j * 2 * s), rAY: by - 7 * s,
        extraBob: Math.round(Math.abs(j) * 2 * s)
      };
    }
    case "stretch_up":
      return {
        lAX: bx - 8 * s, lAY: by - 9 * s,
        rAX: bx + 6 * s, rAY: by - 9 * s,
        extraBob: -Math.round(s)
      };
    case "lean_back":
      return {
        lAX: bx - 5 * s, lAY: by - 1 * s,
        rAX: bx + 3 * s, rAY: by - 1 * s,
        extraBob: Math.round(Math.sin(t * 1.2) * s)
      };
    case "look_around": {
      const look = Math.sin(t * 1.6);
      return {
        lAX: bx - 6 * s + Math.round(look * s), lAY: by - 3 * s,
        rAX: bx + 4 * s, rAY: by - 4 * s,
        extraBob: 0
      };
    }
    case "weapon_toss": {
      const toss = Math.sin(t * 2.8);
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 4 * s, rAY: by - 10 * s + Math.round(toss * 5 * s),
        extraBob: 0
      };
    }
    case "meditate":
      return {
        lAX: bx - 4 * s, lAY: by + 1 * s,
        rAX: bx + 2 * s, rAY: by + 1 * s,
        extraBob: Math.round(Math.sin(t * 0.8) * 0.5 * s)
      };
    case "arm_circles": {
      const c = t * 2.2;
      return {
        lAX: bx - 7 * s + Math.round(Math.cos(c) * 2 * s),
        lAY: by - 6 * s + Math.round(Math.sin(c) * 2 * s),
        rAX: bx + 5 * s + Math.round(Math.cos(c + Math.PI) * 2 * s),
        rAY: by - 6 * s + Math.round(Math.sin(c + Math.PI) * 2 * s),
        extraBob: 0
      };
    }
    case "neck_roll":
      return { ...base, extraBob: Math.round(Math.sin(t * 2) * 0.6 * s) };
    case "foot_tap":
      return { ...base, extraBob: Math.round(Math.abs(Math.sin(t * 5)) * s) };
    case "shadow_box": {
      const p = Math.sin(t * 6);
      return {
        lAX: bx - 7 * s, lAY: by - 4 * s,
        rAX: bx + 6 * s + Math.round(p * 3 * s), rAY: by - 5 * s,
        extraBob: 0
      };
    }
    case "one_knee":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 4 * s, rAY: by - 1 * s,
        extraBob: Math.round(s * 0.5)
      };
    case "weapon_inspect":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 2 * s, rAY: by - 7 * s,
        extraBob: 0
      };
    case "salute":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 4 * s, rAY: by - 9 * s,
        extraBob: 0
      };
    case "yawn":
      return {
        lAX: bx - 7 * s, lAY: by - 3 * s,
        rAX: bx + 3 * s + Math.round(Math.sin(t * 1.4) * s),
        rAY: by - 8 * s,
        extraBob: Math.round(Math.sin(t * 1.4) * s)
      };
    case "flex":
      return {
        lAX: bx - 9 * s, lAY: by - 5 * s,
        rAX: bx + 7 * s, rAY: by - 5 * s,
        extraBob: 0
      };
    case "squat_hold":
      return {
        lAX: bx - 6 * s, lAY: by + 1 * s,
        rAX: bx + 4 * s, rAY: by + 1 * s,
        extraBob: Math.round(2 * s)
      };
    case "side_stretch": {
      const side = Math.sin(t * 2);
      return {
        lAX: bx - 9 * s, lAY: by - 5 * s + Math.round(side * s),
        rAX: bx + 4 * s, rAY: by - 2 * s,
        extraBob: 0
      };
    }
    case "hop":
      return { ...base, extraBob: -Math.round(Math.abs(Math.sin(t * 4.5)) * 3 * s) };
    case "weapon_wipe":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 4 * s, rAY: by - 5 * s + Math.round(sinT * s),
        extraBob: 0
      };
    case "think":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 2 * s, rAY: by - 8 * s,
        extraBob: 0
      };
    case "pace":
      return {
        lAX: bx - 6 * s + Math.round(sinT * s), lAY: by - 2 * s,
        rAX: bx + 4 * s - Math.round(sinT * s), rAY: by - 2 * s,
        extraBob: Math.round(Math.abs(sinT) * 0.5 * s)
      };
    case "star_jump": {
      const st = Math.sin(t * 3.2);
      return {
        lAX: bx - 9 * s, lAY: by - 6 * s + Math.round(st * s),
        rAX: bx + 7 * s, rAY: by - 6 * s - Math.round(st * s),
        extraBob: -Math.round(Math.abs(st) * 2 * s)
      };
    }
    case "plank":
      return {
        lAX: bx - 8 * s, lAY: by + 2 * s,
        rAX: bx + 6 * s, rAY: by + 2 * s,
        extraBob: Math.round(2 * s)
      };
    case "knee_stretch":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 4 * s, rAY: by - 6 * s + Math.round(cosT * s),
        extraBob: 0
      };
    case "wave_weapon":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 5 * s, rAY: by - 7 * s + Math.round(Math.sin(t * 5) * 2 * s),
        extraBob: 0
      };
    case "sit_ups": {
      const su = Math.sin(t * 3.6);
      return {
        lAX: bx - 7 * s, lAY: by + Math.round(su * s),
        rAX: bx + 5 * s, rAY: by + Math.round(su * s),
        extraBob: Math.round((1 - Math.abs(su)) * 2 * s)
      };
    }
    case "breath":
      return { ...base, extraBob: Math.round(Math.sin(t * 1.1) * 0.8 * s) };
    case "weapon_balance":
      return {
        lAX: bx - 6 * s, lAY: by - 2 * s,
        rAX: bx + 4 * s, rAY: by - 10 * s + Math.round(Math.sin(t * 2.2) * s),
        extraBob: 0
      };
    default:
      return null;
  }
}

/**
 * Maps a fantasy armor torso style to its world-appropriate visual equivalent.
 * Preserves the tier/richness but swaps the silhouette & palette vocabulary.
 *
 * Fantasy → Nautical (pirate/naval):
 *   Heavy plate → naval greatcoat (cloak)
 *   Knightplate  → naval coat (rangercloak)
 *   Chainmail    → leather jerkin (leather)
 *   Scale        → studded leather (battle)
 *   Robe/wizardrobe → ship mage coat (robe)
 *   Ascendant    → legendary naval coat (legendary)
 *   Rangercloak  → stays as cloak
 *   Legendary    → stays as legendary (treasure hunter's coat)
 *   Otherwise    → cloth tunic stays, leather stays
 *
 * Fantasy → Sci-fi (orbital sector):
 *   Knightplate  → sciFi plate (sciFi)
 *   Plate/battle → sciFi plate (sciFi)
 *   Robe/wizardrobe/ascendant → sciFi bodysuit (sciFi)
 *   Chainmail/scale → sciFi (sciFi)
 *   Legendary/crystal/fire/frost/runic/shadowweave/ascendant → sciFi
 *   Rangercloak/cloak/leather → leather (scout suit — unchanged, already slim)
 *   Otherwise    → sciFi
 */
function getWorldThemedTorsoStyle(style, classId) {
  if (isSciFiWorld()) {
    // Everything reads as sci-fi tech in the orbital sector.
    // Scout/ranger classes keep their slim silhouette as a scout jumpsuit.
    if (style === "rangercloak" || style === "cloak" || style === "leather") {
      return style; // lightweight scout gear survives unchanged
    }
    // Base unarmored cloth → jumpsuit (sciFi style)
    return "sciFi";
  }
  if (isNauticalWorld()) {
    // Heavy plate → flowing naval greatcoat (cloak silhouette)
    if (style === "knightplate" || style === "plate" || style === "battle" || style === "armor") {
      return "cloak"; // naval greatcoat — wide flowing shoulders
    }
    if (style === "chainmail" || style === "scale") {
      return "leather"; // studded leather vest — practical sailor's kit
    }
    if (style === "wizardrobe" || style === "ascendant" || style === "robe") {
      return "robe"; // sea-witch/navigator coat — long but with maritime trim
    }
    if (style === "crystal" || style === "shadowweave" || style === "runic" ||
        style === "fire" || style === "frost") {
      return "rangercloak"; // weathered corsair duster
    }
    if (style === "legendary") {
      return "legendary"; // ornate captain's coat — gold-trimmed, high-tier
    }
    // Base cloth / tunic → striped sailor shirt
    if (style === "cloth" || style === "tunic") {
      return "cloth"; // keep cloth style but colour will be set to nautical palette
    }
    // rangercloak, leather, cloak, legendary: unchanged
    return style;
  }
  return style; // fantasy world — unchanged
}

/**
 * Sci-fi world headgear: visored tech helmet whose silhouette scales with rarity rank.
 * Mage  → glowing psi-visor (wizard hat becomes a flat glowing visor band with antenna);
 * Knight → glasses-with-wires (lens frames + trailing wire cables);
 * Ranger → recon visor with side earpiece.
 * Glow (shadowBlur) is intentional sci-fi design — not a rarity aura.
 */
function drawWorldThemedHelmet_SciFi(hx, hy, s, helColor, visorCol, fx, rank, classId) {
  const vH = Math.round(5 * s);
  const vW = Math.round(5 * s);
  const vX = hx - Math.round(0.5 * s);
  const vY = hy - Math.round(1.5 * s);

  if (classId === "mage") {
    // Glowing psi-visor: flat forehead band with a wide glowing lens strip.
    // Higher rank → wider/brighter visor + taller antenna array.
    const bandH = Math.round(s * 1.8);
    const bandY = hy - Math.round(0.5 * s);
    // Dark headband base
    ctx.fillStyle = blend(helColor, "#050810", 0.7);
    ctx.fillRect(hx - Math.round(s), bandY, Math.round(7 * s), bandH);
    // Glowing visor lens (full-width glow bar)
    ctx.save();
    ctx.shadowColor = visorCol;
    ctx.shadowBlur = rank >= 3 ? 10 : 6;
    ctx.fillStyle = rank >= 4 ? blend(visorCol, "#ffffff", 0.3) : visorCol;
    ctx.fillRect(hx - Math.round(s * 0.5), bandY + Math.round(s * 0.3), Math.round(6 * s), Math.round(s * 1.2));
    ctx.shadowBlur = 0;
    ctx.restore();
    // Trim stripe
    ctx.fillStyle = rank >= 4 ? "#ffd700" : blend(helColor, "#aaccff", 0.4);
    ctx.fillRect(hx - Math.round(s), bandY, Math.round(7 * s), Math.max(2, Math.round(s * 0.4)));
    // Psi antenna above headband
    const antH = Math.round((2 + rank * 0.7) * s);
    const antX = hx + Math.round(2.5 * s);
    ctx.fillStyle = rank >= 4 ? "#ffd700" : blend(helColor, "#aaccff", 0.5);
    ctx.fillRect(antX, bandY - antH, Math.max(2, Math.round(s * 0.6)), antH);
    // Antenna tip glow bulb
    ctx.save();
    ctx.shadowColor = visorCol;
    ctx.shadowBlur = 8;
    ctx.fillStyle = visorCol;
    ctx.beginPath();
    ctx.arc(antX + Math.round(s * 0.3), bandY - antH, Math.max(2, Math.round(s * 0.8)), 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
    // High-rank: second side antenna
    if (rank >= 4) {
      const ant2X = hx + Math.round(s);
      const ant2H = Math.round((1.5 + rank * 0.4) * s);
      ctx.fillStyle = "#ffd700";
      ctx.fillRect(ant2X, bandY - ant2H, Math.max(2, Math.round(s * 0.5)), ant2H);
      ctx.save();
      ctx.shadowColor = "#ffd700";
      ctx.shadowBlur = 7;
      ctx.fillStyle = "#ffd700";
      ctx.beginPath();
      ctx.arc(ant2X + Math.round(s * 0.25), bandY - ant2H, Math.max(2, Math.round(s * 0.6)), 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    }
    return;
  }

  if (classId === "knight") {
    // Glasses-with-wires: dual lens frames + wire cables trailing to sides.
    // Higher rank → thicker frames, more wires, gold accent.
    const glassY = hy + Math.round(s * 1.5); // eye level
    const lensR = Math.max(3, Math.round(s * 1.1));
    const lLensX = hx + Math.round(s);
    const rLensX = hx + Math.round(3.2 * s);
    const frameCol = rank >= 4 ? "#ffd700" : blend(helColor, "#888888", 0.3);

    // Lens rims (left)
    ctx.strokeStyle = frameCol;
    ctx.lineWidth = Math.max(2, Math.round(s * 0.7));
    ctx.beginPath();
    ctx.arc(lLensX, glassY, lensR, 0, Math.PI * 2);
    ctx.stroke();
    // Lens rims (right)
    ctx.beginPath();
    ctx.arc(rLensX, glassY, lensR, 0, Math.PI * 2);
    ctx.stroke();
    // Bridge between lenses
    ctx.beginPath();
    ctx.moveTo(lLensX + lensR, glassY);
    ctx.lineTo(rLensX - lensR, glassY);
    ctx.stroke();
    // Glowing lens fill
    ctx.save();
    ctx.shadowColor = visorCol;
    ctx.shadowBlur = rank >= 3 ? 8 : 4;
    ctx.fillStyle = `rgba(${hexToRgb(visorCol)},${rank >= 3 ? "0.55" : "0.35"})`;
    ctx.beginPath();
    ctx.arc(lLensX, glassY, lensR - Math.max(1, Math.round(s * 0.3)), 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(rLensX, glassY, lensR - Math.max(1, Math.round(s * 0.3)), 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
    // Wire cables trailing from sides of glasses
    const wireCol = blend(helColor, "#333333", 0.55);
    ctx.strokeStyle = wireCol;
    ctx.lineWidth = Math.max(1, Math.round(s * 0.5));
    // Left wire — curves down to shoulder
    ctx.beginPath();
    ctx.moveTo(lLensX - lensR, glassY);
    ctx.bezierCurveTo(
      lLensX - lensR - Math.round(3 * s), glassY,
      lLensX - lensR - Math.round(4 * s), glassY + Math.round(3 * s),
      lLensX - lensR - Math.round(5 * s), glassY + Math.round(5 * s)
    );
    ctx.stroke();
    // Right wire — curves down to right shoulder
    ctx.beginPath();
    ctx.moveTo(rLensX + lensR, glassY);
    ctx.bezierCurveTo(
      rLensX + lensR + Math.round(2 * s), glassY,
      rLensX + lensR + Math.round(3 * s), glassY + Math.round(3 * s),
      rLensX + lensR + Math.round(4 * s), glassY + Math.round(5 * s)
    );
    ctx.stroke();
    // Glowing wire tips
    ctx.save();
    ctx.shadowColor = visorCol;
    ctx.shadowBlur = 5;
    ctx.fillStyle = rank >= 4 ? "#ffd700" : visorCol;
    ctx.beginPath();
    ctx.arc(lLensX - lensR - Math.round(5 * s), glassY + Math.round(5 * s), Math.max(2, Math.round(s * 0.6)), 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(rLensX + lensR + Math.round(4 * s), glassY + Math.round(5 * s), Math.max(2, Math.round(s * 0.6)), 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.restore();
    // High-rank: additional wire across forehead
    if (rank >= 4) {
      ctx.strokeStyle = rank >= 5 ? "#ffd700" : wireCol;
      ctx.lineWidth = Math.max(1, Math.round(s * 0.4));
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + Math.round(5 * s), hy);
      ctx.stroke();
      ctx.save();
      ctx.shadowColor = visorCol;
      ctx.shadowBlur = 6;
      ctx.fillStyle = visorCol;
      ctx.fillRect(hx + Math.round(2 * s), hy - Math.round(s * 0.5), Math.max(2, Math.round(s * 0.8)), Math.max(2, Math.round(s * 0.8)));
      ctx.shadowBlur = 0;
      ctx.restore();
    }
    return;
  }

  // Ranger — recon visor with side earpiece (and improved glowing lens)
  // Base helmet shell
  ctx.fillStyle = helColor;
  ctx.fillRect(vX, vY, vW, vH);
  // Visor band
  const visH = rank >= 3 ? Math.round(s * 1.5) : Math.round(s);
  ctx.save();
  ctx.shadowColor = visorCol;
  ctx.shadowBlur = rank >= 3 ? 7 : 4;
  ctx.fillStyle = visorCol;
  ctx.fillRect(vX + Math.round(s * 0.5), vY + Math.round(s * 1.5), vW - s, visH);
  ctx.shadowBlur = 0;
  ctx.restore();
  // Trim stripe
  ctx.fillStyle = rank >= 4 ? "#ffd700" : blend(helColor, "#ffffff", 0.35);
  ctx.fillRect(vX, vY, vW, Math.max(2, Math.round(s * 0.5)));
  // Side earpiece
  ctx.fillStyle = blend(helColor, "#000000", 0.25);
  ctx.fillRect(vX + vW, vY + Math.round(s), Math.round(s * 1.2), Math.round(s * 2));
  // Earpiece lens dot (glowing)
  ctx.save();
  ctx.shadowColor = visorCol;
  ctx.shadowBlur = 5;
  ctx.fillStyle = visorCol;
  ctx.beginPath();
  ctx.arc(vX + vW + Math.round(s * 0.6), vY + Math.round(s * 2), Math.max(2, Math.round(s * 0.5)), 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.restore();
  // Rank stripe
  if (rank >= 3) {
    ctx.fillStyle = rank >= 4 ? "#ffd700" : visorCol;
    ctx.fillRect(vX, vY + vH - Math.round(s * 1.5), vW, Math.max(2, Math.round(s * 0.5)));
  }
}

/**
 * Draws a cybernetic robot arm overlay on one arm for sci-fi world players.
 * Called after the base arm rect is drawn. Overlays segmented metal panels + glowing joint.
 * ax/ay is the top-left of the arm rect (2s wide × 4s tall).
 */
function drawSciFiRobotArm(ax, ay, s, torsoColor, visorCol, rank) {
  const aw = Math.round(2 * s);
  const ah = Math.round(4 * s);
  const metalCol = blend(torsoColor, "#1a2030", 0.55);
  const shineCol = blend(torsoColor, "#aaccdd", 0.45);

  // Upper segment
  ctx.fillStyle = metalCol;
  ctx.fillRect(ax, ay, aw, Math.round(ah * 0.45));
  ctx.fillStyle = shineCol;
  ctx.fillRect(ax, ay, aw, Math.max(2, Math.round(s * 0.4)));

  // Elbow joint glow
  const jy = ay + Math.round(ah * 0.45);
  ctx.save();
  ctx.shadowColor = visorCol;
  ctx.shadowBlur = rank >= 3 ? 8 : 5;
  ctx.fillStyle = rank >= 4 ? "#ffd700" : visorCol;
  ctx.fillRect(ax, jy, aw, Math.max(2, Math.round(s * 0.55)));
  ctx.shadowBlur = 0;
  ctx.restore();

  // Lower segment
  ctx.fillStyle = metalCol;
  ctx.fillRect(ax, jy + Math.round(s * 0.55), aw, Math.round(ah * 0.45));
  ctx.fillStyle = shineCol;
  ctx.fillRect(ax, jy + Math.round(s * 0.55), aw, Math.max(2, Math.round(s * 0.4)));

  // Visible wire along outer edge
  ctx.strokeStyle = rank >= 4 ? "#ffd700" : blend(visorCol, "#000000", 0.2);
  ctx.lineWidth = Math.max(1, Math.round(s * 0.35));
  ctx.beginPath();
  ctx.moveTo(ax + aw - 1, ay + Math.max(2, Math.round(s * 0.5)));
  ctx.lineTo(ax + aw - 1, ay + ah - Math.max(2, Math.round(s * 0.5)));
  ctx.stroke();
}

/** Helper: parse a hex color "#rrggbb" into "r,g,b" string for rgba(). */
function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r},${g},${b}`;
}

/**
 * Nautical/pirate world headgear — replaces fantasy headgear with ocean-themed equivalents.
 * Mage → tricorne hat (pointed brim, feather plume); Knight → captain's bicorne with epaulette trim;
 * Ranger → cloth bandana with tied knot. Tier reads through hat decoration richness.
 */
function drawWorldThemedHelmet_Nautical(hx, hy, s, helColor, trimColor, fx, rank, classId, torsoColor) {
  if (classId === "mage") {
    // Tricorne hat — three-cornered brim + dome
    const brimW = Math.round(11 * s);
    const brimH = Math.round(2 * s);
    const brimX = hx - Math.round(3 * s);
    const brimY = hy - Math.round(1.5 * s);
    const domeH = Math.round((3 + rank * 0.8) * s);
    ctx.fillStyle = blend(torsoColor, "#2a1408", 0.55); // dark navy/charcoal
    // Brim ellipse
    ctx.beginPath();
    ctx.ellipse(hx + Math.round(2.5 * s), brimY + brimH, brimW / 2, brimH, 0, 0, Math.PI * 2);
    ctx.fill();
    // Dome (trapezoid)
    ctx.fillStyle = blend(torsoColor, "#2a1408", 0.55);
    ctx.beginPath();
    ctx.moveTo(brimX + s, brimY + brimH);
    ctx.lineTo(brimX + brimW - s, brimY + brimH);
    ctx.lineTo(hx + Math.round(3.5 * s), brimY - domeH);
    ctx.lineTo(hx + Math.round(1.5 * s), brimY - domeH);
    ctx.closePath();
    ctx.fill();
    // Trim band
    ctx.fillStyle = rank >= 4 ? "#ffd700" : trimColor;
    ctx.fillRect(brimX + s, brimY + brimH - Math.round(2 * s), brimW - 2 * s, Math.max(2, Math.round(s * 0.7)));
    // Feather plume (taller with rank)
    const featherH = Math.round((2 + rank) * s);
    ctx.fillStyle = rank >= 4 ? "#ffd700" : blend(trimColor, "#ffffff", 0.2);
    ctx.fillRect(hx + Math.round(2 * s), brimY - domeH - featherH, Math.max(2, Math.round(s * 0.7)), featherH);
    ctx.fillRect(hx + Math.round(s), brimY - domeH - featherH, Math.max(2, Math.round(2.5 * s)), Math.max(2, s));
  } else if (classId === "knight") {
    // Captain's bicorne — flat oval brim with front-back peaks
    const brimW = Math.round(9 * s);
    const brimH = Math.round(1.8 * s);
    const brimX = hx - Math.round(2 * s);
    const brimY = hy - Math.round(s);
    const domeH = Math.round((2.5 + rank * 0.7) * s);
    ctx.fillStyle = blend(helColor, "#1a2030", 0.6);
    ctx.beginPath();
    ctx.ellipse(hx + Math.round(2.5 * s), brimY + brimH, brimW / 2, brimH, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(brimX + s, brimY - domeH + brimH, brimW - 2 * s, domeH);
    // Gold trim braid
    ctx.fillStyle = rank >= 4 ? "#ffd700" : blend(trimColor, "#c8a828", 0.4);
    ctx.fillRect(brimX + s, brimY + brimH - Math.round(1.5 * s), brimW - 2 * s, Math.max(2, Math.round(s * 0.6)));
    // Epaulette-style cockade button
    ctx.fillStyle = rank >= 4 ? "#ffd700" : trimColor;
    ctx.beginPath();
    ctx.arc(hx + Math.round(2.5 * s), brimY + brimH - Math.round(1.5 * s), Math.max(2, Math.round(s * 0.8)), 0, Math.PI * 2);
    ctx.fill();
    // High-rank: extra cross-anchor emblem on dome
    if (rank >= 4) {
      ctx.fillStyle = "#ffd700";
      ctx.fillRect(hx + Math.round(2 * s), brimY - domeH + brimH + Math.round(s * 0.5), Math.max(2, s), Math.round(domeH * 0.5));
      ctx.fillRect(hx + Math.round(s), brimY - domeH + brimH + Math.round(domeH * 0.25), Math.round(3 * s), Math.max(2, Math.round(s * 0.5)));
    }
  } else if (classId === "ranger") {
    // Cloth bandana — wrapped over head with tied knot at back
    const bandH = Math.round(3 * s);
    const bandY = hy - Math.round(0.5 * s);
    ctx.fillStyle = blend(torsoColor, "#5a2e10", 0.45);
    ctx.fillRect(hx - Math.round(s), bandY, Math.round(7 * s), bandH);
    // Folded top edge
    ctx.fillStyle = blend(torsoColor, "#3a1e08", 0.55);
    ctx.fillRect(hx - Math.round(s), bandY, Math.round(7 * s), Math.round(s * 0.7));
    // Trim stripe
    ctx.fillStyle = rank >= 4 ? "#ffd700" : trimColor;
    ctx.fillRect(hx - Math.round(s), bandY + Math.round(s * 0.7), Math.round(7 * s), Math.max(2, Math.round(s * 0.4)));
    // Knot on back
    ctx.fillStyle = blend(torsoColor, "#3a1e08", 0.55);
    ctx.fillRect(hx + Math.round(5 * s), bandY + Math.round(s), Math.round(2.5 * s), Math.round(1.5 * s));
    // Rank: coin / medallion accent on front
    if (rank >= 3) {
      ctx.fillStyle = rank >= 4 ? "#ffd700" : trimColor;
      ctx.beginPath();
      ctx.arc(hx + Math.round(s), bandY + Math.round(s * 1.5), Math.max(2, Math.round(s * 0.7)), 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Default: simple cloth bandana for unrecognized classes
    ctx.fillStyle = blend(torsoColor, "#2a1408", 0.5);
    ctx.fillRect(hx - Math.round(s), hy - Math.round(s), Math.round(7 * s), Math.round(3 * s));
    ctx.fillStyle = rank >= 4 ? "#ffd700" : trimColor;
    ctx.fillRect(hx - Math.round(s), hy - Math.round(s), Math.round(7 * s), Math.max(2, Math.round(s * 0.5)));
  }
}

function drawCharacter(entity, x, y, isNpc = false, poseOpts = null) {
  const isMod = !!entity.isMod;
  // Declared up front: the sci-fi robot arm (drawn before the head) also reads it, and a
  // later declaration threw a TDZ ReferenceError that aborted every frame in sci-fi worlds.
  const equipRarityRank = Number(entity.equipRarityRank) || 0;
  // Players appear smaller when walking around inside a ship deck so the interior feels spacious
  const onShipDeck = Boolean(entity?.ship?.boarded && entity.ship?.deckMode) || Boolean(poseOpts?.insideShipDeck);
  const deckScale = onShipDeck ? 0.55 : 1;
  const sizeScale = Math.min(1.3, Math.max(0.75, Number(entity.sizeScale) || 1));
  const s = (isMod ? 3 * 1.2 : 3) * deckScale * sizeScale;
  const phase  = entity.walkPhase || 0;
  const moving = Boolean(entity.renderMoving);
  const facing = Number.isFinite(entity.facing) ? entity.facing : Math.PI / 2;
  const dirX = Math.cos(facing);
  const dirY = Math.sin(facing);
  const sideX = -dirY;
  const sideY =  dirX;

  const emoteKind = entity.emote || null;
  const t = emoteKind ? performance.now() / 1000 : 0;
  const dancing  = emoteKind === "dance";
  const waving   = emoteKind === "wave";
  const laughing = emoteKind === "laugh";
  const cheering = emoteKind === "cheer";
  const crying   = emoteKind === "cry";
  const bowing   = emoteKind === "bow";

  const lyingBedPose = !!(poseOpts && poseOpts.lyingBed);
  const restingBenchPose = !!(poseOpts && poseOpts.restingBench);
  const eatingPose = !!(poseOpts && poseOpts.eating);
  const selfBenchSit =
    !isNpc &&
    entity.id === state.selfId &&
    ((state.benchSeatIndefinite || false) || (state.benchSitUntil || 0) > performance.now());
  const benchSeatPose = restingBenchPose || eatingPose || selfBenchSit;
  const compressLowerBody = benchSeatPose || lyingBedPose;
  const swimming = Boolean(entity.renderSwimming) && !compressLowerBody && !entity.ship?.boarded;

  const wf   = dancing ? 4.0 : swimming ? 3.05 : 2.6;
  const swimAnim = swimming && !dancing;
  const sin1 = (moving || dancing || swimAnim) ? Math.sin(dancing ? t * wf : phase * wf) : 0;
  const cos1 = (moving || dancing || swimAnim) ? Math.cos(dancing ? t * wf : phase * wf) : 0;

  let rawBob;
  if (dancing)       rawBob = Math.abs(Math.cos(t * 4.0)) * 4 - 0.4 + Math.sin(t * 2.1) * 2;
  else if (laughing) rawBob = Math.sin(t * 13) * 2;
  else if (crying)   rawBob = Math.sin(t * 1.8) * 1;
  else if (bowing)   rawBob = 0;
  else if (swimming) rawBob = 0;
  else               rawBob = moving ? Math.abs(cos1) * 1.5 - 0.4 : 0;

  const homeCasting =
    !isNpc &&
    entity.id === state.selfId &&
    state.pendingHomeTeleportUntil > performance.now();

  const idleKind =
    !isNpc && !moving && !emoteKind && !benchSeatPose && !lyingBedPose && !swimming && !homeCasting
      ? entity.idleAnimKind
      : null;
  const idlePhase = idleKind ? (entity.idleAnimPhase || 0) : 0;
  const idlePose = idleKind ? computeIdleCharacterArms(idleKind, idlePhase, x, y, s) : null;

  const bob = dancing ? rawBob : Math.round(rawBob + (idlePose?.extraBob || 0));

  const fx   = Math.round(dirX);
  const fy   = Math.round(dirY * 0.6);

  const sciFiNpc = !!(isNpc && (entity.npcTheme === SCI_FI_THEME || entity.sciFiLook));
  const sciFiLook = entity.sciFiLook || "";
  const torsoColor  = isMod ? "#697987" : (entity.torsoColor || entity.primary || "#5cc8ff");
  const weaponColor = entity.weaponColor || entity.accent || "#ffd166";
  const torsoStyle  = isMod ? "robe" : sciFiNpc ? "sciFi" : (entity.torsoStyle || "tunic");
  const skinColor   = sciFiNpc ? "#bfd8ea" : (entity.skinColor || "#f0c9a2");
  const skinShadow  = sciFiNpc ? "#6f91a7" : blend(skinColor, "#000000", 0.2);
  // World-appropriate leg/boot colours for player characters
  const pantColor = isMod ? "#454e5c"
    : sciFiNpc ? blend(torsoColor, "#000000", 0.22)
    : (!isNpc && isSciFiWorld()) ? blend(torsoColor, "#0a1020", 0.38)
    : (!isNpc && isNauticalWorld()) ? "#3a2010"   // dark breeches
    : "#2a3044";
  const bootColor = isMod ? "#2f3641"
    : sciFiNpc ? blend(torsoColor, "#000000", 0.38)
    : (!isNpc && isSciFiWorld()) ? blend(torsoColor, "#000020", 0.55)
    : (!isNpc && isNauticalWorld()) ? "#1a0e08"   // tall dark leather boots
    : "#1a1e2c";
  const helmetColor = entity.helmetColor || blend(torsoColor, "#ffffff", 0.08);
  const visorColor = entity.visorColor || "#67f0ff";

  /** Negative nudge draws the torso higher so the character reads as sitting on the plank, not under it. */
  const sitBumpPx = lyingBedPose ? 11 : benchSeatPose ? -13 : 0;
  const headSitNudge = benchSeatPose ? Math.round(s * 0.85) : lyingBedPose ? Math.round(s * 0.42) : 0;

  const swimSink = swimming ? Math.round(2.1 * s) : 0;
  const bx = x;
  const by = y + bob + sitBumpPx + swimSink;

  // Draw mount below the character (horse in fantasy/oceanus/default, hoverboard in sci-fi/planet)
  const entityMounted = Boolean(entity.mounted) && !swimming && !benchSeatPose && !lyingBedPose;
  if (entityMounted) {
    drawMount(x, y, s, facing, moving, phase, isSciFiWorld() || isPlanetSurfaceWorld());
  }

  if (!lyingBedPose) {
    if (isMod) {
      drawEllipseShadow(x - 14, y + 13, 29, 7, 0.28);
    } else {
      drawEllipseShadow(x - 12, y + 12, 24, 6, 0.28);
    }
  } else {
    drawEllipseShadow(x + 2, y + 14, 30, 5, 0.22);
  }

  if (lyingBedPose) {
    ctx.save();
    ctx.translate(x + 10, by + s * 2);
    ctx.rotate(-Math.PI / 2 + 0.06);
    ctx.translate(-(x + 10), -(by + s * 2));
  }
  if (swimming) {
    ctx.save();
    ctx.translate(bx, by - s);
    ctx.rotate(Math.PI / 2 - facing);
    ctx.translate(-bx, -(by - s));
  }

  if (isMod) {
    drawModCape(bx - 5.2 * s, by - 3.6 * s, s, bob, dirX, dirY, moving, sin1);
  }

  // Tiny stump legs (RotMG style) — compressed when seated on benches; scissor kick when swimming
  const legWalk = moving && !swimming ? Math.round(sin1 * 2) : 0;
  const swimKick = swimming ? Math.round(Math.sin(phase * 3.15) * 2.2) : 0;
  ctx.fillStyle = pantColor;
  if (compressLowerBody) {
    ctx.fillRect(bx - 4 * s, by + 3 * s, 8 * s, 2 * s);
    ctx.fillStyle = bootColor;
    ctx.fillRect(bx - 4 * s - 1, by + 4 * s, 5 * s, 2 * s);
    ctx.fillRect(bx + 0 * s, by + 4 * s, 5 * s, 2 * s);
  } else if (swimming) {
    ctx.fillRect(bx - 5 * s - swimKick, by + 3 * s, 3 * s, 2 * s);
    ctx.fillRect(bx + 2 * s + swimKick, by + 3 * s, 3 * s, 2 * s);
    ctx.fillStyle = bootColor;
    ctx.fillRect(bx - 5 * s - 1, by + 5 * s, 4 * s, 2 * s);
    ctx.fillRect(bx + 2 * s, by + 5 * s, 4 * s, 2 * s);
  } else {
    ctx.fillRect(bx - 4 * s,     by + 3 * s - legWalk, 3 * s, 2 * s);
    ctx.fillRect(bx +     s,     by + 3 * s + legWalk, 3 * s, 2 * s);
    ctx.fillStyle = bootColor;
    ctx.fillRect(bx - 4 * s - 1, by + 5 * s,           4 * s, 2 * s);
    ctx.fillRect(bx +     s,     by + 5 * s + legWalk,  4 * s, 2 * s);
  }

  // Torso — apply world-theme visual remapping so armor reads as world-appropriate
  const themedTorsoStyle = getWorldThemedTorsoStyle(torsoStyle, entity.classId);
  drawTorso2(bx - 4 * s, by - 3 * s, s, themedTorsoStyle, torsoColor, weaponColor, entity.classId, fx, fy);

  if (isNpc && entity.romanceSilhouette === "soft_curves" && !lyingBedPose && !compressLowerBody) {
    const bustTint = blend(torsoColor, "#ffd6e8", 0.42);
    ctx.fillStyle = bustTint;
    ctx.beginPath();
    ctx.ellipse(bx - 1.4 * s, by - 1.15 * s, 2.35 * s, 1.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(bx + 1.25 * s, by - 1.1 * s, 2.15 * s, 1.42 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Short arms (raised + glowing while channeling home teleport)
  ctx.fillStyle = isMod ? torsoColor : sciFiNpc ? blend(torsoColor, "#ffffff", 0.02) : skinColor;
  let lAX;
  let lAY;
  let rAX;
  let rAY;
  const nowArm = performance.now();
  if (homeCasting && !lyingBedPose) {
    const tw = Math.sin(nowArm / 95);
    const tw2 = Math.sin(nowArm / 72 + 1.1);
    const lift = 4 * s;
    const wave = Math.round(tw * 2 * s);
    const wave2 = Math.round(tw2 * 2 * s);
    lAX = bx - 7 * s - wave;
    lAY = by - 6 * s - lift - Math.round(Math.abs(tw2) * s);
    rAX = bx + 3 * s + wave2;
    rAY = by - 6 * s - lift - Math.round(Math.abs(tw) * s);
    const lw = Math.max(2, Math.round(2 * s));
    const lh = Math.round(5 * s);
    ctx.save();
    ctx.shadowColor = "rgba(255, 230, 160, 0.95)";
    ctx.shadowBlur = 16;
    ctx.fillRect(lAX, lAY, lw, lh);
    ctx.fillRect(rAX, rAY, lw, lh);
    ctx.shadowBlur = 0;
    ctx.restore();
  } else if (eatingPose && !lyingBedPose) {
    const chew = Math.round(Math.sin(nowArm / 135) * s);
    lAX = bx - 6 * s;
    lAY = by - 2 * s;
    rAX = bx + 3 * s;
    rAY = by - 5 * s + chew;
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 4 * s);
    ctx.save();
    ctx.fillStyle = "#f7d86a";
    ctx.fillRect(rAX + 1 * s, rAY + 1 * s, Math.max(2, 2 * s), Math.max(2, 2 * s));
    ctx.fillStyle = "rgba(103, 240, 255, 0.6)";
    ctx.fillRect(bx - 3 * s, by + 1 * s, 6 * s, Math.max(2, s));
    ctx.restore();
  } else if (poseOpts && poseOpts.companionReachOut && isNpc) {
    const wig = Math.round(Math.sin(nowArm / 118) * (1.6 * s));
    lAX = bx - 9 * s + wig;
    lAY = by - 7 * s + Math.abs(wig) * 0.35;
    rAX = bx + 3 * s + wig;
    rAY = by - 9 * s;
    ctx.fillRect(lAX, lAY, 2 * s, 5 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 5 * s);
  } else if (dancing) {
    const da = Math.round(Math.sin(t * 4.0) * 3 * s);
    lAX = bx - 7 * s; lAY = by - 3 * s - da;
    rAX = bx + 4 * s; rAY = by - 3 * s + da;
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 4 * s);
  } else if (waving) {
    const wv = Math.round(Math.sin(t * 5) * 2 * s);
    lAX = bx - 6 * s; lAY = by - 2 * s;
    rAX = bx + 4 * s; rAY = by - 6 * s + wv;
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 3 * s);
  } else if (cheering) {
    const cv = Math.round(Math.sin(t * 3) * s);
    lAX = bx - 8 * s + cv; lAY = by - 7 * s;
    rAX = bx + 5 * s - cv; rAY = by - 7 * s;
    ctx.fillRect(lAX, lAY, 2 * s, 5 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 5 * s);
  } else if (crying) {
    lAX = bx - 6 * s; lAY = by - s;
    rAX = bx + 4 * s; rAY = by - s;
    ctx.fillRect(lAX, lAY, 2 * s, 5 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 5 * s);
  } else if (laughing) {
    const la = Math.round(Math.sin(t * 13) * s);
    lAX = bx - 6 * s + la; lAY = by - 2 * s;
    rAX = bx + 4 * s - la; rAY = by - 2 * s;
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 4 * s);
  } else if (bowing) {
    lAX = bx - 4 * s; lAY = by + s;
    rAX = bx + 3 * s; rAY = by + s;
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 4 * s);
  } else if (swimming) {
    if (moving) {
      // Alternating crawl stroke: arms cycle from reaching past the head (forward in
      // swim direction after the body rotation) to pulling back past the hips.
      const strokeL = Math.sin(phase * 2.0);
      lAX = bx - 7 * s;
      lAY = by - 2 * s + Math.round(strokeL * 5 * s);
      rAX = bx + 5 * s;
      rAY = by - 2 * s - Math.round(strokeL * 5 * s);
    } else {
      const tr = Math.round(Math.sin(phase * 2.15) * s);
      lAX = bx - 7 * s + tr;
      lAY = by - 3 * s;
      rAX = bx + 4 * s - tr;
      rAY = by - 3 * s;
    }
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 4 * s);
  } else if (idlePose) {
    lAX = idlePose.lAX;
    lAY = idlePose.lAY;
    rAX = idlePose.rAX;
    rAY = idlePose.rAY;
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 4 * s);
  } else {
    const armSwing = moving ? Math.round(sin1 * 2) : 0;
    lAX = bx - 6 * s;
    lAY = by - 2 * s - armSwing;
    rAX = bx + 4 * s;
    rAY = by - 2 * s + armSwing;
    ctx.fillRect(lAX, lAY, 2 * s, 4 * s);
    ctx.fillRect(rAX, rAY, 2 * s, 4 * s);
  }

  // Sci-fi world: overlay one cybernetic robot arm on top of the drawn skin arm.
  // Applied to players only (sciFiNpc already has a full sci-fi look authored).
  if (isSciFiWorld() && !sciFiNpc && !isMod && !lyingBedPose && !swimming) {
    drawSciFiRobotArm(rAX, rAY, s, torsoColor, visorColor, equipRarityRank);
  }

  // Held arrow bundle for player carrying arrows
  if (!isNpc && Number(entity.carryingArrows) > 0) {
    const bundleCount = Math.min(7, Math.max(1, Math.ceil(Number(entity.carryingArrows) / 2)));
    const bundleY = by - 2 * s;
    ctx.save();
    for (let i = 0; i < bundleCount; i++) {
      const yo = Math.round((i - (bundleCount - 1) / 2) * (s + 1));
      ctx.fillStyle = "#d4a840";
      ctx.fillRect(bx - 8 * s, bundleY + yo, 14 * s, Math.max(1, s - 1));
      ctx.fillStyle = "#4a2a10";
      ctx.fillRect(bx + 6 * s, bundleY + yo - 1, Math.round(2 * s), Math.max(2, s + 1));
      ctx.fillStyle = "#e8c060";
      ctx.fillRect(bx - 10 * s, bundleY + yo, Math.round(2 * s), Math.max(1, s - 1));
    }
    ctx.restore();
  }

  // Held arrow bundle for courier NPCs
  if (isNpc && entity.isArrowCourier && Number(entity.carryAmount) > 0) {
    const bundleCount = Math.min(7, Math.max(1, Math.ceil(Number(entity.carryAmount) / 3)));
    const bundleY = by - 2 * s;
    ctx.save();
    for (let i = 0; i < bundleCount; i++) {
      const yo = Math.round((i - (bundleCount - 1) / 2) * (s + 1));
      ctx.fillStyle = "#c8a856";
      ctx.fillRect(bx - 7 * s, bundleY + yo, 13 * s, Math.max(1, s - 1));
      ctx.fillStyle = "#3a2a14";
      ctx.fillRect(bx + 6 * s, bundleY + yo - 1, Math.round(2 * s), Math.max(2, s + 1));
      ctx.fillStyle = entity.accent || "#d2885a";
      ctx.fillRect(bx - 9 * s, bundleY + yo, Math.round(2 * s), Math.max(1, s - 1));
    }
    ctx.restore();
  }

  // Head / hood
  const bowHeadNudge = bowing ? Math.round(3 * s) : 0;
  const hx = bx - 2 * s + fx * s + (bowing ? Math.round(s) : 0);
  const hy = by - 7 * s + fy + headSitNudge + bowHeadNudge;
  if (sciFiNpc) {
    if (sciFiLook === "alien") {
      drawAlienHead(hx, hy, s, helmetColor, visorColor, fx);
    } else {
      drawSciFiHelmet(hx, hy, s, helmetColor, visorColor, fx);
    }
  } else if (isMod) {
    drawModHood(hx, hy, s, dirX);
  } else {
    ctx.fillStyle = skinColor;
    ctx.fillRect(hx, hy, 5 * s, 4 * s);
    ctx.fillStyle = skinShadow;
    ctx.fillRect(hx, hy + 3 * s, 5 * s, s);
    // Hair / hat stripe
    ctx.fillStyle = entity.hairColor || weaponColor;
    ctx.fillRect(hx, hy, 5 * s, s + 1);

    // World-theme headgear remapping — same rarity tier reads through material quality, not glow.
    // Applied at rank 0+ so even unarmored players look world-appropriate.
    if (isSciFiWorld() && !sciFiNpc) {
      // Sci-fi visor helmet — replaces all fantasy headgear for players in the orbital sector
      drawWorldThemedHelmet_SciFi(hx, hy, s, helmetColor, visorColor, fx, equipRarityRank, entity.classId);
    } else if (isNauticalWorld() && !sciFiNpc) {
      // Nautical/pirate headgear — tricorne for mages, bandana for rangers, captain hat for knights
      drawWorldThemedHelmet_Nautical(hx, hy, s, helmetColor, weaponColor, fx, equipRarityRank, entity.classId, torsoColor);
    } else

    // Class-specific headgear — scales in complexity with equipRarityRank (0-5)
    if (entity.classId === "mage" && (entity.torsoStyle === "wizardrobe" || entity.torsoStyle === "robe" || entity.torsoStyle === "ascendant" || equipRarityRank >= 1)) {
      // Big pointed wizard hat: brim + cone; tier shown through hat height, band gems, star decoration
      const hatColor   = entity.torsoColor || weaponColor;
      const hatTrimCol = weaponColor;
      const brimW  = Math.round(9 * s);
      const brimH  = Math.round(2.2 * s);
      const coneH  = Math.round((7 + equipRarityRank * 1.5) * s);
      const brimX  = hx - 2 * s;
      const brimY  = hy - brimH + s;
      const hatLite = blend(hatColor, "#ffffff", 0.22);
      const hatDark = blend(hatColor, "#000000", 0.3);
      // Brim (with a darker underside lip for depth)
      ctx.fillStyle = hatDark;
      ctx.beginPath();
      ctx.ellipse(hx + 2.5 * s, brimY + brimH + Math.max(1, Math.round(s * 0.4)), brimW / 2, brimH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = hatColor;
      ctx.beginPath();
      ctx.ellipse(hx + 2.5 * s, brimY + brimH, brimW / 2, brimH, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cone body — gently bent tip for a characterful wizard hat.
      const baseL = brimX + 1 * s;
      const baseR = brimX + brimW - s;
      const tipX  = hx + Math.round(2.5 * s) - Math.round(coneH * 0.16); // lean tip to the side
      const tipY  = brimY + brimH - coneH;
      ctx.fillStyle = hatColor;
      ctx.beginPath();
      ctx.moveTo(baseL, brimY + brimH);
      ctx.lineTo(baseR, brimY + brimH);
      ctx.quadraticCurveTo(hx + Math.round(3 * s), brimY + brimH - coneH * 0.5, tipX + Math.round(s * 0.6), tipY + 3);
      ctx.lineTo(tipX - Math.round(s * 0.6), tipY + 3);
      ctx.quadraticCurveTo(hx + Math.round(2 * s), brimY + brimH - coneH * 0.5, baseL, brimY + brimH);
      ctx.closePath();
      ctx.fill();
      // Shaded right flank of the cone for volume.
      ctx.fillStyle = hatDark;
      ctx.beginPath();
      ctx.moveTo(baseR, brimY + brimH);
      ctx.quadraticCurveTo(hx + Math.round(3 * s), brimY + brimH - coneH * 0.5, tipX + Math.round(s * 0.6), tipY + 3);
      ctx.lineTo(tipX, tipY + 3);
      ctx.lineTo(hx + Math.round(3 * s), brimY + brimH - coneH * 0.5);
      ctx.lineTo(hx + Math.round(2 * s), brimY + brimH);
      ctx.closePath();
      ctx.fill();
      // Lit left edge.
      ctx.fillStyle = hatLite;
      ctx.fillRect(baseL, brimY + brimH - Math.round(s * 1.4), Math.max(1, Math.round(s * 0.7)), Math.round(s * 1.2));
      // Bent tip cap.
      ctx.fillStyle = hatColor;
      ctx.fillRect(tipX - Math.round(s * 0.5), tipY, Math.max(2, s), Math.max(3, s));
      // Hat band trim
      ctx.fillStyle = hatTrimCol;
      ctx.fillRect(brimX + s, brimY + brimH - Math.round(2.5 * s), brimW - 2 * s, Math.max(2, Math.round(s * 0.9)));
      // Rarity gem on hat band — size and color indicates tier, no glow
      if (equipRarityRank >= 2) {
        ctx.fillStyle = equipRarityRank >= 4 ? "#ffd700" : equipRarityRank >= 3 ? "#c4b5fd" : "#67e8f9";
        ctx.beginPath();
        ctx.arc(hx + Math.round(2.5 * s), brimY + brimH - Math.round(2.5 * s), Math.max(2, Math.round(s * 0.9)), 0, Math.PI * 2);
        ctx.fill();
      }
      // High-tier extra decoration: second gem + star at cone tip (no glow)
      if (equipRarityRank >= 4) {
        ctx.fillStyle = equipRarityRank >= 5 ? "#e879f9" : "#ffd700";
        ctx.beginPath();
        ctx.arc(hx + Math.round(2 * s), brimY + brimH - coneH + Math.round(s * 1.5), Math.max(1, Math.round(s * 0.6)), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (entity.classId === "mage") {
      // Low-rarity mage: small pointed cap with a stubby brim.
      const capCol = entity.torsoColor || entity.hairColor || weaponColor;
      ctx.fillStyle = blend(capCol, "#000000", 0.25);
      ctx.fillRect(hx - Math.round(s * 0.5), hy - Math.round(s * 0.5), 6 * s, Math.max(2, Math.round(s * 0.9)));
      ctx.fillStyle = capCol;
      ctx.beginPath();
      ctx.moveTo(hx + Math.round(0.5 * s), hy);
      ctx.lineTo(hx + Math.round(4.5 * s), hy);
      ctx.lineTo(hx + Math.round(2.2 * s), hy - Math.round(3.5 * s));
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = weaponColor;
      ctx.fillRect(hx + Math.round(0.5 * s), hy - Math.round(s * 0.4), 4 * s, Math.max(1, Math.round(s * 0.5)));
    } else if (entity.classId === "knight" && equipRarityRank >= 2) {
      // Full knight great-helm: domed steel skull, crested ridge, hinged visor with
      // breathing slots, riveted cheek guards and gorget. Tier reads through plume
      // height, crest ridge and trim richness.
      const helColor  = entity.torsoColor || "#7a8899";
      const plumeCol  = weaponColor;
      const steelLite = blend(helColor, "#ffffff", 0.32);
      const steelDark = blend(helColor, "#0a0e16", 0.4);
      const steelMid  = blend(helColor, "#000000", 0.16);
      const trimCol   = equipRarityRank >= 4 ? "#ffd700" : equipRarityRank >= 3 ? "#d9dde6" : blend(helColor, "#ffffff", 0.2);
      const vW = Math.round(6 * s);
      const vH = Math.round(6 * s);
      const vX = hx - Math.round(s);
      const vY = hy - Math.round(1.6 * s);
      const cx = vX + vW / 2;

      // Domed skull (rounded top) so the helm doesn't read as a flat box.
      ctx.fillStyle = helColor;
      ctx.beginPath();
      ctx.moveTo(vX, vY + Math.round(2 * s));
      ctx.quadraticCurveTo(vX, vY - Math.round(0.6 * s), cx, vY - Math.round(0.6 * s));
      ctx.quadraticCurveTo(vX + vW, vY - Math.round(0.6 * s), vX + vW, vY + Math.round(2 * s));
      ctx.lineTo(vX + vW, vY + vH - Math.round(1.4 * s));
      ctx.lineTo(vX, vY + vH - Math.round(1.4 * s));
      ctx.closePath();
      ctx.fill();
      // Shaded right side for volume + lit left highlight.
      ctx.fillStyle = steelDark;
      ctx.fillRect(vX + vW - Math.round(1.2 * s), vY, Math.round(1.2 * s), vH - Math.round(1.4 * s));
      ctx.fillStyle = steelLite;
      ctx.fillRect(vX + Math.round(0.6 * s), vY, Math.max(1, Math.round(s * 0.7)), vH - Math.round(2.2 * s));

      // Visor band (raised brow guard) above the eye slit.
      ctx.fillStyle = steelMid;
      ctx.fillRect(vX, vY + Math.round(1.5 * s), vW, Math.round(1.1 * s));
      // Eye slit (dark) with a thin riser between the two eye openings.
      ctx.fillStyle = "rgba(4,6,10,0.82)";
      ctx.fillRect(vX + Math.round(0.6 * s), vY + Math.round(2.4 * s), vW - Math.round(1.2 * s), Math.max(2, Math.round(s * 1.0)));
      ctx.fillStyle = steelLite;
      ctx.fillRect(cx - Math.max(1, Math.round(s * 0.3)), vY + Math.round(2.4 * s), Math.max(1, Math.round(s * 0.6)), Math.max(2, Math.round(s * 1.0)));
      // Breathing slots on the lower visor (vertical vents).
      ctx.fillStyle = "rgba(4,6,10,0.6)";
      for (let i = -1; i <= 1; i += 1) {
        ctx.fillRect(cx + i * Math.round(1.2 * s) - Math.max(1, Math.round(s * 0.2)), vY + Math.round(3.9 * s), Math.max(1, Math.round(s * 0.45)), Math.max(2, Math.round(s * 0.9)));
      }

      // Cheek/jaw guards angle inward toward the chin.
      ctx.fillStyle = steelMid;
      ctx.beginPath();
      ctx.moveTo(vX, vY + Math.round(3 * s));
      ctx.lineTo(vX + Math.round(1.4 * s), vY + Math.round(3 * s));
      ctx.lineTo(cx - Math.round(0.4 * s), vY + vH);
      ctx.lineTo(cx - Math.round(1.6 * s), vY + vH);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(vX + vW, vY + Math.round(3 * s));
      ctx.lineTo(vX + vW - Math.round(1.4 * s), vY + Math.round(3 * s));
      ctx.lineTo(cx + Math.round(0.4 * s), vY + vH);
      ctx.lineTo(cx + Math.round(1.6 * s), vY + vH);
      ctx.closePath();
      ctx.fill();

      // Riveted brow trim (gold/silver per tier).
      ctx.fillStyle = trimCol;
      ctx.fillRect(vX, vY + Math.round(1.5 * s), vW, Math.max(2, Math.round(s * 0.55)));
      ctx.fillStyle = blend(trimCol, "#000000", 0.25);
      for (let i = 0; i < 3; i += 1) {
        ctx.fillRect(vX + Math.round((1 + i * 2) * s), vY + Math.round(1.6 * s), Math.max(1, Math.round(s * 0.4)), Math.max(1, Math.round(s * 0.4)));
      }

      // Crest ridge running over the dome (grows with tier).
      const ridgeH = Math.round((0.8 + equipRarityRank * 0.25) * s);
      ctx.fillStyle = blend(helColor, "#ffffff", 0.18);
      ctx.fillRect(cx - Math.max(1, Math.round(s * 0.4)), vY - Math.round(0.4 * s), Math.max(2, Math.round(s * 0.8)), ridgeH + Math.round(1.2 * s));

      // Plume: a horsehair crest mounted on the dome that sweeps up and back. The old
      // version drew a vertical bar capped with a horizontal crossbar, which read as a
      // stick/flag poking straight out of the top of the helmet.
      const plumeH = Math.round((3 + equipRarityRank * 0.8) * s);
      const sweep = fx > 0 ? -1 : 1; // arc opposite the facing nudge so it trails behind
      const plumeBaseY = vY - Math.round(0.2 * s);
      const plumeTipX = cx + sweep * Math.round(2.6 * s);
      const plumeTipY = plumeBaseY - plumeH + Math.round(1.4 * s);
      ctx.fillStyle = plumeCol;
      ctx.beginPath();
      ctx.moveTo(cx - sweep * Math.round(1.5 * s), plumeBaseY);                         // front root
      ctx.quadraticCurveTo(cx + sweep * Math.round(0.4 * s), plumeBaseY - plumeH, plumeTipX, plumeTipY); // crown → swept tip
      ctx.quadraticCurveTo(cx + sweep * Math.round(1.2 * s), plumeBaseY - Math.round(plumeH * 0.45), cx + sweep * Math.round(1.4 * s), plumeBaseY); // back root
      ctx.closePath();
      ctx.fill();
      // Lighter inner strand for a touch of sheen.
      ctx.fillStyle = blend(plumeCol, "#ffffff", 0.32);
      ctx.beginPath();
      ctx.moveTo(cx - sweep * Math.round(0.5 * s), plumeBaseY);
      ctx.quadraticCurveTo(cx + sweep * Math.round(0.4 * s), plumeBaseY - Math.round(plumeH * 0.82), plumeTipX - sweep * Math.round(0.6 * s), plumeTipY + Math.round(0.6 * s));
      ctx.quadraticCurveTo(cx + sweep * Math.round(0.6 * s), plumeBaseY - Math.round(plumeH * 0.4), cx + sweep * Math.round(0.5 * s), plumeBaseY);
      ctx.closePath();
      ctx.fill();

      // High-tier: layered cheek plates + gorget rim for extra silhouette.
      if (equipRarityRank >= 4) {
        ctx.fillStyle = blend(helColor, "#ffd700", 0.3);
        ctx.fillRect(vX - Math.round(s * 0.5), vY + Math.round(2 * s), Math.round(s * 0.5), Math.round(3 * s));
        ctx.fillRect(vX + vW, vY + Math.round(2 * s), Math.round(s * 0.5), Math.round(3 * s));
        ctx.fillStyle = trimCol;
        ctx.fillRect(vX - Math.round(0.5 * s), vY + vH - Math.round(0.4 * s), vW + s, Math.max(2, Math.round(s * 0.6)));
      }
    } else if (entity.classId === "ranger" && equipRarityRank >= 2) {
      // Peaked ranger hood; tier reads through trim color and leaf-pattern detail
      const hoodCol  = entity.torsoColor || "#2d4a32";
      const hoodTrim = weaponColor;
      const hoodW = Math.round(6 * s);
      const hoodH = Math.round(6 * s);
      const hoodX = hx - s;
      const hoodY = hy - Math.round(2 * s);
      // Hood main shape — rounded crown that wraps over the head.
      const hoodMid = hx + hoodW / 2 - s;
      ctx.fillStyle = hoodCol;
      ctx.beginPath();
      ctx.moveTo(hoodX, hoodY + hoodH);
      ctx.lineTo(hoodX, hoodY + Math.round(1.5 * s));
      ctx.quadraticCurveTo(hoodX, hoodY - Math.round(1.2 * s), hoodMid, hoodY - Math.round(1.2 * s));
      ctx.quadraticCurveTo(hoodX + hoodW, hoodY - Math.round(1.2 * s), hoodX + hoodW, hoodY + Math.round(1.5 * s));
      ctx.lineTo(hoodX + hoodW, hoodY + hoodH);
      ctx.closePath();
      ctx.fill();
      // Curved peak sweeping forward.
      ctx.beginPath();
      ctx.moveTo(hoodMid - Math.round(0.6 * s), hoodY - Math.round(0.6 * s));
      ctx.quadraticCurveTo(hoodMid + Math.round(2.5 * s), hoodY - Math.round(4 * s), hoodMid + Math.round(4 * s), hoodY - Math.round(2.4 * s));
      ctx.quadraticCurveTo(hoodMid + Math.round(2 * s), hoodY - Math.round(1.4 * s), hoodMid + Math.round(1.2 * s), hoodY - Math.round(0.6 * s));
      ctx.closePath();
      ctx.fill();
      // Inner face shadow — the face recedes into the cowl.
      ctx.fillStyle = blend(skinColor, "#0a0e10", 0.55);
      ctx.fillRect(hoodX + Math.round(s), hy + Math.round(0.6 * s), hoodW - Math.round(2 * s), Math.round(2.6 * s));
      // Shadow / depth on the right side of the hood.
      ctx.fillStyle = blend(hoodCol, "#000000", 0.3);
      ctx.fillRect(hoodX + hoodW - s, hoodY, s, hoodH);
      // Cowl drape at shoulders
      ctx.fillStyle = hoodCol;
      ctx.fillRect(hoodX - s, hy, Math.round(2 * s), Math.round(3 * s));
      ctx.fillRect(hoodX + hoodW, hy, Math.round(2 * s), Math.round(3 * s));
      // Trim edge — gold at rank 4+
      ctx.fillStyle = equipRarityRank >= 4 ? "#c8a828" : hoodTrim;
      ctx.fillRect(hoodX, hoodY, hoodW, Math.max(2, Math.round(s * 0.6)));
      // High-tier: leaf-stitch detail strip on cowl sides (no glow)
      if (equipRarityRank >= 4) {
        ctx.fillStyle = blend(hoodTrim, "#c8a828", 0.5);
        ctx.fillRect(hoodX - s, hy + Math.round(s * 0.5), Math.round(2 * s), Math.max(2, Math.round(s * 0.6)));
        ctx.fillRect(hoodX + hoodW, hy + Math.round(s * 0.5), Math.round(2 * s), Math.max(2, Math.round(s * 0.6)));
      }
    } else {
      // Default low-rarity mage stub (no class-specific hat needed for knight/ranger below rank 2)
    }

    if (entity.longHair && entity.classId !== "knight") {
      ctx.fillStyle = weaponColor;
      ctx.fillRect(hx - 1 * s, hy - 3 * s, 2 * s, 5 * s);
      ctx.fillRect(hx + 4 * s, hy - 2 * s, 2 * s, 4 * s);
      ctx.fillRect(hx + s, hy - 4 * s, 3 * s, 2 * s);
      ctx.fillRect(hx + 2 * s, hy - 5 * s, 2 * s, 2 * s);
    }
    // Eyes (skip when the full-face fantasy knight great-helm covers them — the
    // nautical bicorne / sci-fi glasses leave the face open, so eyes still show).
    const fantasyFullHelm =
      entity.classId === "knight" &&
      equipRarityRank >= 2 &&
      !(isSciFiWorld() && !sciFiNpc) &&
      !(isNauticalWorld() && !sciFiNpc);
    if (!fantasyFullHelm) {
      ctx.fillStyle = "#1d2430";
      const eyeY = hy + 2 * s;
      const eo   = Math.max(0, fx) * s;
      ctx.fillRect(hx +     s + eo, eyeY, s, s);
      ctx.fillRect(hx + 3 * s + eo, eyeY, s, s);
    }
  }

  // Weapon / equipment (stash weapon while channeling home / sitting / swimming)
  if (!isNpc && !homeCasting && !benchSeatPose && !lyingBedPose && !swimming) {
    drawClassEquipment(entity, bx, by, dirX, dirY, sideX, sideY, weaponColor,
      rAX + s, rAY + 2 * s,
      lAX + s, lAY + 2 * s, moving, sin1, s);
  }

  if (lyingBedPose) {
    ctx.restore();
  }
  if (swimming) {
    ctx.restore();
  }

  const flirtLine =
    poseOpts && typeof poseOpts.ambientLine === "string" ? poseOpts.ambientLine.trim() : "";

  // Name tag
  ctx.font = "11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(8,12,18,0.82)";
  ctx.fillStyle = sciFiNpc ? "#9fefff" : isNpc ? "#ffd27a" : entity.isMod ? "#b8efd0" : "#f7f3df";
  const nameLift = entity.isMod ? 38 : 28;
  const name = typeof entity.name === "string" && entity.name.trim() ? entity.name : "Crew";
  ctx.strokeText(name, x, y - nameLift);
  ctx.fillText(name, x, y - nameLift);

  if (flirtLine) {
    const ly = lyingBedPose ? y - 12 : y - 40;
    ctx.font = "10px ui-sans-serif, system-ui";
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(12,14,26,0.88)";
    ctx.fillStyle = "rgba(255,225,238,0.92)";
    ctx.strokeText(flirtLine, x, ly);
    ctx.fillText(flirtLine, x, ly);
  }

  if (!isNpc && Number.isFinite(entity.hp) && Number.isFinite(entity.maxHp)) {
    const barW = entity.isMod ? 38 : 32;
    const barXOff = entity.isMod ? Math.round(barW / 2) : 16;
    drawHealthBar(x - barXOff, y - (entity.isMod ? 26 : 22), barW, 3, entity.hp, entity.maxHp);
  }

  drawSpeechBubble(entity, x, y - (entity.isMod ? 52 : 44));
}

function drawLeg(lx, ly, s, pantColor, bootColor, dirX, dirY, moving, sinVal, side) {
  ctx.fillStyle = pantColor;
  ctx.fillRect(lx, ly, 3 * s, 2 * s);
  ctx.fillStyle = bootColor;
  ctx.fillRect(lx - 1, ly + 2 * s, 4 * s, 2 * s);
}

function drawTorso2(tx, ty, s, style, torsoColor, trimColor, classId, fx, fy) {
  const w = 8 * s;
  const h = 6 * s;

  if (style === "legendary") {
    // Rich gold trim top and bottom — no glow
    ctx.fillStyle = torsoColor;
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = "#ffd166";
    ctx.fillRect(tx, ty,         w, s);
    ctx.fillRect(tx, ty + h - s, w, s);
    // Side gold piping
    ctx.fillRect(tx, ty + s, s, h - 2 * s);
    ctx.fillRect(tx + w - s, ty + s, s, h - 2 * s);
    // Center engraving
    ctx.fillStyle = blend(torsoColor, "#ffffff", 0.18);
    ctx.fillRect(tx + (w >> 1) - s, ty + s, 2 * s, h - 2 * s);
    return;
  }

  if (style === "ascendant") {
    // Royal vestment — ornate silhouette with contrasting panel, no glow
    ctx.fillStyle = torsoColor;
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = "#fde68a";
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty + h - s, w, s);
    ctx.fillStyle = "#67e8f9";
    ctx.fillRect(tx, ty + s, s, h - 2 * s);
    ctx.fillRect(tx + w - s, ty + s, s, h - 2 * s);
    // Center stripe
    ctx.fillStyle = "rgba(255,255,255,0.42)";
    ctx.fillRect(tx + (w >> 1) - Math.max(1, s >> 1), ty + s, Math.max(2, s), h - 2 * s);
    // Extra decorative cross on chest
    ctx.fillStyle = "#fde68a";
    ctx.fillRect(tx + (w >> 1) - 1, ty + Math.round(h * 0.3), Math.max(2, s), Math.round(h * 0.4));
    ctx.fillRect(tx + (w >> 1) - Math.round(s * 1.2), ty + Math.round(h * 0.47), Math.round(s * 2.4), Math.max(2, s));
    return;
  }

  if (style === "armor") {
    // Chestplate — boxy, metallic
    ctx.fillStyle = "#5a6577";
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = "#7c8c9a";
    ctx.fillRect(tx + s, ty + s, w - 2 * s, h - 2 * s);
    ctx.fillStyle = "#d4dae2";
    ctx.fillRect(tx + 2 * s, ty + s, w - 4 * s, s);
    ctx.fillRect(tx + (w >> 1) - 1, ty, 2, h);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty + h - s, w, s);
    return;
  }

  if (style === "robe") {
    // Flowing robe — coloured, wider skirt
    ctx.fillStyle = torsoColor;
    ctx.fillRect(tx, ty, w, h + 2 * s);
    ctx.fillStyle = blend(torsoColor, "#000000", 0.22);
    ctx.fillRect(tx, ty + h, w, 2 * s);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx,         ty, s, h + 2 * s);
    ctx.fillRect(tx + w - s, ty, s, h + 2 * s);
    ctx.fillStyle = blend(torsoColor, "#ffffff", 0.1);
    ctx.fillRect(tx + (w >> 1) - s, ty + s, 2 * s, h - 2 * s);
    return;
  }

  if (style === "sciFi") {
    // Jumpsuit / exo-plate base
    ctx.fillStyle = blend(torsoColor, "#0a1018", 0.08);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#000000", 0.18);
    ctx.fillRect(tx + s, ty + s, w - 2 * s, h - 2 * s);
    // Top/bottom trim bars
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx + s, ty, w - 2 * s, s);
    ctx.fillRect(tx + s, ty + h - s, w - 2 * s, s);
    // Central glowing power conduit
    ctx.save();
    ctx.shadowColor = "rgba(103,240,255,0.9)";
    ctx.shadowBlur = 5;
    ctx.fillStyle = "rgba(103,240,255,0.92)";
    ctx.fillRect(tx + (w >> 1) - Math.max(1, s >> 1), ty + s, Math.max(2, s), h - 2 * s);
    ctx.shadowBlur = 0;
    ctx.restore();
    // Chest panel highlight
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(tx + s, ty + s, w - 2 * s, s);
    // Side wire/cable lines running vertically on the suit flanks
    ctx.save();
    ctx.shadowColor = "rgba(103,240,255,0.6)";
    ctx.shadowBlur = 4;
    ctx.fillStyle = "rgba(103,240,255,0.60)";
    ctx.fillRect(tx + Math.round(s * 1.5), ty + Math.round(s * 1.5), Math.max(1, Math.round(s * 0.5)), h - Math.round(s * 2));
    ctx.fillRect(tx + w - Math.round(s * 2), ty + Math.round(s * 1.5), Math.max(1, Math.round(s * 0.5)), h - Math.round(s * 2));
    ctx.shadowBlur = 0;
    ctx.restore();
    // Tech panel squares (shoulder modules)
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(tx + 2 * s, ty + 2 * s, 2 * s, 2 * s);
    ctx.fillRect(tx + w - 4 * s, ty + 2 * s, 2 * s, 2 * s);
    return;
  }

  if (style === "plate") {
    ctx.fillStyle = blend(torsoColor, "#708090", 0.55);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#c8d4dc", 0.35);
    ctx.fillRect(tx + s, ty + s, w - 2 * s, h - 2 * s);
    ctx.fillStyle = blend(torsoColor, "#e0e8f0", 0.25);
    ctx.fillRect(tx + (w >> 1) - s, ty, 2 * s, h);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty, s, h);
    ctx.fillRect(tx + w - s, ty, s, h);
    return;
  }

  if (style === "chainmail") {
    ctx.fillStyle = "#383e4a";
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#aabbcc", 0.5);
    const cw = Math.max(2, Math.round(w / 5));
    const ch = Math.max(2, Math.round(h / 4));
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const ox = (row % 2) * Math.round(cw / 2);
        ctx.fillRect(tx + col * cw + ox, ty + row * ch, cw - 1, ch - 1);
      }
    }
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty + h - s, w, s);
    return;
  }

  if (style === "leather") {
    ctx.fillStyle = blend(torsoColor, "#3e2208", 0.45);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#c08040", 0.35);
    for (let i = 1; i <= 3; i++) {
      ctx.fillRect(tx + s, ty + Math.round(i * h / 4) - 1, w - 2 * s, Math.max(1, s - 1));
    }
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx + 2 * s, ty, w - 4 * s, s);
    ctx.fillRect(tx + 2 * s, ty + h - s, w - 4 * s, s);
    return;
  }

  if (style === "cloak") {
    ctx.fillStyle = torsoColor;
    ctx.fillRect(tx - s, ty, w + 2 * s, h + 3 * s);
    ctx.fillStyle = blend(torsoColor, "#000000", 0.22);
    ctx.fillRect(tx - s, ty + h, w + 2 * s, 3 * s);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx - s, ty, s, h + 3 * s);
    ctx.fillRect(tx + w, ty, s, h + 3 * s);
    ctx.fillStyle = blend(torsoColor, "#ffffff", 0.12);
    ctx.fillRect(tx + (w >> 1) - s, ty + s, 2 * s, h);
    return;
  }

  if (style === "scale") {
    ctx.fillStyle = blend(torsoColor, "#000000", 0.3);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = torsoColor;
    const sw = Math.max(2, Math.round(w / 4));
    const sh = Math.max(2, Math.round(h / 4));
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const ox = (row % 2) * Math.round(sw / 2);
        ctx.fillRect(tx + col * sw + ox, ty + row * sh, sw - 1, sh - 1);
      }
    }
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    return;
  }

  if (style === "battle") {
    ctx.fillStyle = blend(torsoColor, "#4a5568", 0.5);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#8899aa", 0.4);
    ctx.fillRect(tx + s, ty + s, w - 2 * s, h - 2 * s);
    ctx.fillStyle = blend(torsoColor, "#ffffff", 0.15);
    ctx.fillRect(tx + s, ty, 3 * s, h);
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.fillRect(tx + 3 * s, ty + s, 2, h - 2 * s);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty + h - s, w, s);
    return;
  }

  if (style === "cloth") {
    ctx.fillStyle = blend(torsoColor, "#ffffff", 0.2);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#000000", 0.08);
    ctx.fillRect(tx, ty + h - s, w, s);
    ctx.fillRect(tx + s, ty + Math.round(h / 2), w - 2 * s, Math.max(1, s >> 1));
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx + s, ty, w - 2 * s, s);
    return;
  }

  if (style === "shadowweave") {
    // Dark fabric with contrasting seam lines — no glow
    ctx.fillStyle = blend(torsoColor, "#000000", 0.72);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#cc88ff", 0.35);
    ctx.fillRect(tx + s, ty + s, w - 2 * s, s);
    ctx.fillRect(tx + (w >> 1) - s, ty + 2 * s, 2 * s, h - 3 * s);
    // Subtle purple side hem
    ctx.fillStyle = blend(torsoColor, "#9900ff", 0.22);
    ctx.fillRect(tx, ty, s, h);
    ctx.fillRect(tx + w - s, ty, s, h);
    return;
  }

  if (style === "crystal") {
    // Faceted crystal plate — prismatic panels, no glow
    ctx.fillStyle = blend(torsoColor, "#ffffff", 0.4);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fillRect(tx + s, ty, s, h);
    ctx.fillStyle = blend(torsoColor, "#000000", 0.12);
    ctx.fillRect(tx + 3 * s, ty, w - 5 * s, h);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty + h - s, w, s);
    // Extra facet lines
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(tx + 5 * s, ty + s, s, h - 2 * s);
    return;
  }

  if (style === "fire") {
    // Flame-motif armor — warm gradient, embered trim, no glow
    ctx.fillStyle = blend(torsoColor, "#cc3300", 0.45);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#ffaa00", 0.35);
    ctx.fillRect(tx + s, ty + s, w - 2 * s, h - 2 * s);
    ctx.fillStyle = "#ffcc44";
    ctx.fillRect(tx + 2 * s, ty, w - 4 * s, s);
    // Jagged flame teeth at top (pixel art style)
    ctx.fillStyle = "#ff8800";
    ctx.fillRect(tx + s, ty - s, Math.max(2, s), s);
    ctx.fillRect(tx + 3 * s, ty - s, Math.max(2, s), s);
    ctx.fillRect(tx + 5 * s, ty - s, Math.max(2, s), s);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty + h - s, w, s);
    return;
  }

  if (style === "frost") {
    ctx.fillStyle = blend(torsoColor, "#99ddff", 0.45);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = blend(torsoColor, "#ffffff", 0.35);
    ctx.fillRect(tx + s, ty, w - 2 * s, s);
    ctx.fillRect(tx + s, ty + h - s, w - 2 * s, s);
    ctx.fillStyle = "rgba(200,240,255,0.5)";
    ctx.fillRect(tx + 2 * s, ty + s, 2 * s, h - 2 * s);
    ctx.fillRect(tx + w - 4 * s, ty + s, 2 * s, h - 2 * s);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx + (w >> 1) - s, ty, 2 * s, h);
    return;
  }

  if (style === "runic") {
    // Dark cloth with etched rune-lines — no glow
    ctx.fillStyle = blend(torsoColor, "#0a0a1e", 0.6);
    ctx.fillRect(tx, ty, w, h);
    ctx.fillStyle = "#ffdd44";
    ctx.fillRect(tx + 2 * s, ty + s, w - 4 * s, Math.max(1, s >> 1));
    ctx.fillRect(tx + 2 * s, ty + h - 2 * s, w - 4 * s, Math.max(1, s >> 1));
    ctx.fillRect(tx + (w >> 1) - 1, ty + 2 * s, 2, h - 4 * s);
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty + h - s, w, s);
    return;
  }

  if (style === "wizardrobe") {
    // Wide flowing arcane robe; richer silhouette differentiates from plain robe — no glow
    const lightCol = blend(torsoColor, "#ffffff", 0.25);
    ctx.fillStyle = torsoColor;
    ctx.fillRect(tx - s, ty, w + 2 * s, h + 3 * s);  // wider/longer robe skirt
    // Robe depth shading
    ctx.fillStyle = blend(torsoColor, "#000000", 0.28);
    ctx.fillRect(tx - s, ty + h + s, w + 2 * s, 2 * s);
    // Contrasting side stripe panels (no glow — just lighter fill)
    ctx.fillStyle = lightCol;
    ctx.fillRect(tx - s,            ty, s,              h + 3 * s);
    ctx.fillRect(tx + w,            ty, s,              h + 3 * s);
    ctx.fillRect(tx + (w >> 1) - 1, ty + s, Math.max(2, s), h);
    // Collar trim
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty + h + s, w, s);
    // Rune dot pattern (physical detail, no glow)
    ctx.fillStyle = blend(trimColor, "#ffffff", 0.3);
    ctx.fillRect(tx + 2 * s, ty + 2 * s, Math.max(2, s >> 1), Math.max(2, s >> 1));
    ctx.fillRect(tx + w - 3 * s, ty + 2 * s, Math.max(2, s >> 1), Math.max(2, s >> 1));
    ctx.fillRect(tx + 2 * s, ty + 4 * s, Math.max(2, s >> 1), Math.max(2, s >> 1));
    return;
  }

  if (style === "knightplate") {
    // Broad chunky warplate with wide pauldrons and chest emblem — no glow
    const plateCol = blend(torsoColor, "#708090", 0.42);
    const shineCol = blend(torsoColor, "#e0e8f0", 0.3);
    ctx.fillStyle = plateCol;
    ctx.fillRect(tx, ty, w, h);
    // Chest plate inner panel
    ctx.fillStyle = shineCol;
    ctx.fillRect(tx + s, ty + s, w - 2 * s, h - 2 * s);
    // Wide pauldrons (shoulder guards) — stick out wider than normal torso
    ctx.fillStyle = plateCol;
    ctx.fillRect(tx - 2 * s, ty, 3 * s, Math.round(h * 0.55));   // left shoulder
    ctx.fillRect(tx + w - s, ty, 3 * s, Math.round(h * 0.55));   // right shoulder
    // Pauldron shine
    ctx.fillStyle = shineCol;
    ctx.fillRect(tx - 2 * s, ty, Math.round(s * 0.7), Math.round(h * 0.4));
    ctx.fillRect(tx + w - s, ty, Math.round(s * 0.7), Math.round(h * 0.4));
    // Center vertical ridge
    ctx.fillStyle = blend(torsoColor, "#c8d4dc", 0.4);
    ctx.fillRect(tx + (w >> 1) - s, ty, 2 * s, h);
    // Gold trim top/bottom
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx, ty, w, s);
    ctx.fillRect(tx, ty, s, h);
    ctx.fillRect(tx + w - s, ty, s, h);
    ctx.fillRect(tx, ty + h - s, w, s);
    // Chest emblem (small cross)
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx + (w >> 1) - 1, ty + Math.round(h * 0.35), Math.max(2, s), Math.round(h * 0.3));
    ctx.fillRect(tx + (w >> 1) - Math.round(s * 1.2), ty + Math.round(h * 0.47), Math.round(s * 2.4), Math.max(2, s));
    return;
  }

  if (style === "rangercloak") {
    // Hooded forest cloak with earthy tones and subtle stitching
    const cloakCol   = torsoColor;
    const innerCol   = blend(torsoColor, "#000000", 0.3);
    const stitchCol  = blend(torsoColor, "#c08040", 0.4);
    ctx.fillStyle = cloakCol;
    ctx.fillRect(tx - s, ty, w + 2 * s, h + 4 * s);   // flowing outer cloak
    ctx.fillStyle = innerCol;
    ctx.fillRect(tx, ty + s, w, h + 2 * s);            // inner darker body
    // Cloak edge panels
    ctx.fillStyle = cloakCol;
    ctx.fillRect(tx - s, ty, s + Math.round(s * 0.5), h + 4 * s);
    ctx.fillRect(tx + w - Math.round(s * 0.5), ty, s + Math.round(s * 0.5), h + 4 * s);
    // Stitching detail stripes
    ctx.fillStyle = stitchCol;
    for (let i = 1; i <= 3; i++) {
      ctx.fillRect(tx + s, ty + Math.round(i * h / 4) - 1, w - 2 * s, Math.max(1, s - 1));
    }
    // Clasps / buttons
    ctx.fillStyle = trimColor;
    ctx.fillRect(tx + (w >> 1) - 1, ty + s, Math.max(2, s >> 1), Math.max(3, s));
    ctx.fillRect(tx + (w >> 1) - 1, ty + 3 * s, Math.max(2, s >> 1), Math.max(3, s));
    // Hood drape at top (darker strip)
    ctx.fillStyle = blend(cloakCol, "#000000", 0.18);
    ctx.fillRect(tx, ty, w, s);
    return;
  }

  // Default tunic
  ctx.fillStyle = torsoColor;
  ctx.fillRect(tx, ty, w, h);
  ctx.fillStyle = blend(torsoColor, "#000000", 0.2);
  ctx.fillRect(tx, ty + h - s, w, s);
  ctx.fillStyle = trimColor;
  ctx.fillRect(tx + 2 * s, ty, w - 4 * s, s);
  ctx.fillStyle = blend(torsoColor, "#ffffff", 0.12);
  ctx.fillRect(tx + (w >> 1) - s, ty + s, 2 * s, h - 2 * s);
}

function drawSpeechBubble(entity, x, y) {
  const bubble = state.speechBubbles.get(entity.id);
  const now = performance.now();
  if (!bubble) {
    return;
  }
  if (bubble.expiresAt <= now) {
    state.speechBubbles.delete(entity.id);
    return;
  }

  ctx.font = "12px ui-sans-serif, system-ui";
  const lines = wrapBubbleText(bubble.text, 24).slice(0, 3);
  const width = Math.min(190, Math.max(58, ...lines.map((line) => ctx.measureText(line).width + 18)));
  const height = 16 + lines.length * 14;
  const left = Math.round(x - width / 2);
  const top = Math.round(y - height);

  const isMod = entity.isMod;
  ctx.save();
  ctx.globalAlpha = Math.min(1, (bubble.expiresAt - now) / 500);
  ctx.fillStyle = isMod ? "rgba(200, 240, 214, 0.96)" : "rgba(247, 243, 223, 0.94)";
  ctx.strokeStyle = isMod ? "rgba(25, 80, 52, 0.95)" : "rgba(28, 34, 46, 0.88)";
  ctx.lineWidth = 2;
  roundedRect(left, top, width, height, 6);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x - 5, top + height - 1);
  ctx.lineTo(x, top + height + 7);
  ctx.lineTo(x + 5, top + height - 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isMod ? "#123d28" : "#1d2430";
  ctx.font = "12px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  lines.forEach((line, index) => {
    ctx.fillText(line, x, top + 8 + index * 14);
  });
  ctx.restore();
}

function wrapBubbleText(text, maxChars) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) {
    lines.push(line);
  }
  return lines.length > 0 ? lines : [String(text).slice(0, maxChars)];
}

function roundedRect(x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
}

function drawHeldLightsaber(rHandX, rHandY, dirX, dirY, sideX, sideY, bladeColor, ks = 1, heavy = false, bladeExtended = true) {
  const bladeLength = (heavy ? 58 : 52) * ks;
  const start = 7 * ks;
  const hiltLength = 13 * ks;
  const guard = 8 * ks;
  const baseWidth = (heavy ? 8.5 : 7) * Math.min(ks, 1.35);
  const coreWidth = Math.max(2.5, baseWidth * 0.36);
  const hiltBaseX = rHandX - dirX * (hiltLength * 0.44);
  const hiltBaseY = rHandY - dirY * (hiltLength * 0.44);
  const bladeStartX = rHandX + dirX * start;
  const bladeStartY = rHandY + dirY * start;
  const bladeTipX = rHandX + dirX * bladeLength;
  const bladeTipY = rHandY + dirY * bladeLength;

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (bladeExtended) {
    ctx.strokeStyle = bladeColor;
    ctx.shadowColor = bladeColor;
    ctx.shadowBlur = 22 * Math.min(ks, 1.2);
    ctx.lineWidth = baseWidth;
    ctx.beginPath();
    ctx.moveTo(bladeStartX, bladeStartY);
    ctx.lineTo(bladeTipX, bladeTipY);
    ctx.stroke();

    ctx.shadowBlur = 10 * Math.min(ks, 1.2);
    ctx.strokeStyle = "rgba(245, 255, 255, 0.98)";
    ctx.lineWidth = coreWidth;
    ctx.beginPath();
    ctx.moveTo(bladeStartX, bladeStartY);
    ctx.lineTo(bladeTipX, bladeTipY);
    ctx.stroke();
  } else {
    // Idle hilt — faint emitter glow only
    ctx.shadowColor = bladeColor;
    ctx.shadowBlur = 6 * Math.min(ks, 1.1);
    ctx.fillStyle = hexToRgba(bladeColor, 0.35);
    ctx.beginPath();
    ctx.arc(rHandX + dirX * (3 * ks), rHandY + dirY * (3 * ks), Math.max(1.4, 2 * ks), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  ctx.strokeStyle = "#172532";
  ctx.lineWidth = Math.max(4, 5 * ks);
  ctx.beginPath();
  ctx.moveTo(hiltBaseX, hiltBaseY);
  ctx.lineTo(rHandX + dirX * (hiltLength * 0.56), rHandY + dirY * (hiltLength * 0.56));
  ctx.stroke();

  ctx.strokeStyle = bladeColor;
  ctx.lineWidth = Math.max(2, 2.5 * ks);
  ctx.beginPath();
  ctx.moveTo(rHandX - sideX * guard, rHandY - sideY * guard);
  ctx.lineTo(rHandX + sideX * guard, rHandY + sideY * guard);
  ctx.stroke();

  ctx.fillStyle = "rgba(232, 252, 255, 0.9)";
  ctx.beginPath();
  ctx.arc(rHandX - dirX * (2 * ks), rHandY - dirY * (2 * ks), Math.max(1.6, 2.1 * ks), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawClassEquipment(entity, x, y, dirX, dirY, sideX, sideY, accent, rHandX, rHandY, lHandX, lHandY, moving = false, walkSin = 0, eqS = 3) {
  const style = entity.weaponStyle || "classic";
  const weaponKind = entity.weaponKind || (entity.classId === "mage" ? "staff" : entity.classId === "knight" ? "sword" : "bow");
  if (!weaponKind) {
    return;
  }
  const ornateWeapon = [
    "ornate",
    "legendary",
    "ascendant",
    "crystal",
    "dark",
    "runic",
    "spectral",
    "frost",
    "fire",
    "saber",
    "pulse",
    "ion",
    "plasma",
    "rail",
    "wizard",
    "recurve",
    "crossbow",
    "knightsword"
  ].includes(style);
  const isLegendary = style === "legendary";
  const isAscendant = style === "ascendant";
  const isWizard    = style === "wizard";
  const isRecurve   = style === "recurve";
  const isCrossbow  = style === "crossbow";
  const isKnightSword = style === "knightsword";
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // No character-enveloping weapon glow — spectral still gets transparency for its ethereal look
  if (style === "spectral") {
    ctx.save(); ctx.globalAlpha = (ctx.globalAlpha || 1) * 0.78;
  }

  const ks = eqS / 3;

  if (isNauticalWorld()) {
    if (weaponKind === "staff") {
      const lanternX = rHandX + dirX * (12 * ks);
      const lanternY = rHandY + dirY * (12 * ks) - 10 * ks;
      ctx.strokeStyle = "#7a5737";
      ctx.lineWidth = 4 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX, rHandY);
      ctx.lineTo(lanternX, lanternY + 10 * ks);
      ctx.stroke();
      ctx.fillStyle = ornateWeapon ? accent : "#d3a24f";
      ctx.fillRect(lanternX - 5 * ks, lanternY - 2 * ks, 10 * ks, 12 * ks);
      ctx.fillStyle = "#fff3b8";
      ctx.fillRect(lanternX - 3 * ks, lanternY, 6 * ks, 8 * ks);
      ctx.strokeStyle = "#3b2414";
      ctx.lineWidth = 2;
      ctx.strokeRect(lanternX - 5 * ks, lanternY - 2 * ks, 10 * ks, 12 * ks);
      ctx.restore();
      return;
    }

    if (weaponKind === "sword") {
      if (style === "mace" || style === "heavy") {
        ctx.strokeStyle = "#6d4528";
        ctx.lineWidth = 5 * Math.min(ks, 1.2);
        ctx.beginPath();
        ctx.moveTo(rHandX, rHandY);
        ctx.lineTo(rHandX + dirX * (18 * ks), rHandY + dirY * (18 * ks));
        ctx.stroke();
        ctx.fillStyle = ornateWeapon ? accent : "#8f7458";
        ctx.beginPath();
        ctx.arc(rHandX + dirX * (24 * ks), rHandY + dirY * (24 * ks), 6 * Math.min(ks, 1.2), 0, Math.PI * 2);
        ctx.fill();
      } else {
        const tipX = rHandX + dirX * (30 * ks) + sideX * (2 * ks);
        const tipY = rHandY + dirY * (30 * ks) + sideY * (2 * ks);
        ctx.strokeStyle = ornateWeapon ? accent : "#edf3f7";
        ctx.lineWidth = 3 * Math.min(ks, 1.15);
        ctx.beginPath();
        ctx.moveTo(rHandX, rHandY);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();
        ctx.strokeStyle = "#8b5a34";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(rHandX - sideX * (5 * ks), rHandY - sideY * (5 * ks));
        ctx.lineTo(rHandX + sideX * (5 * ks), rHandY + sideY * (5 * ks));
        ctx.stroke();
        ctx.fillStyle = accent;
        ctx.fillRect(rHandX - 1.5 * ks, rHandY - 1.5 * ks, 3 * ks, 8 * ks);
      }
      ctx.restore();
      return;
    }

    if (weaponKind === "bow") {
      const gunX = rHandX + dirX * (14 * ks);
      const gunY = rHandY + dirY * (14 * ks) - 5 * ks;
      ctx.fillStyle = "#6b4528";
      ctx.fillRect(gunX - 10 * ks, gunY - 2 * ks, 20 * ks, 5 * ks);
      ctx.fillStyle = "#d7dde6";
      ctx.fillRect(gunX + 6 * ks, gunY - 3 * ks, 6 * ks, 7 * ks);
      ctx.fillStyle = ornateWeapon ? accent : "#c9a36d";
      ctx.fillRect(gunX - 9 * ks, gunY + 3 * ks, 6 * ks, 5 * ks);
      ctx.restore();
      return;
    }
  }

  if (isSciFiWorld()) {
    if (weaponKind === "staff") {
      ctx.strokeStyle = ornateWeapon ? accent : "#9edfff";
      ctx.lineWidth = 5 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(lHandX - dirX * (8 * ks), lHandY - (8 + dirY * 8) * ks);
      ctx.lineTo(rHandX + dirX * (14 * ks), rHandY + (6 + dirY * 14) * ks);
      ctx.stroke();
      ctx.fillStyle = ornateWeapon ? accent : "#67f0ff";
      ctx.fillRect(Math.round(rHandX + dirX * (10 * ks)), Math.round(rHandY + dirY * (10 * ks) - 2), 18 * ks, 5 * ks);
      ctx.fillStyle = "#effcff";
      ctx.fillRect(Math.round(rHandX + dirX * (22 * ks)), Math.round(rHandY + dirY * (22 * ks) - 4), 6 * ks, 9 * ks);
      ctx.fillStyle = accent;
      ctx.fillRect(Math.round(rHandX + dirX * (28 * ks)), Math.round(rHandY + dirY * (28 * ks) - 3), 3 * ks, 7 * ks);
      ctx.restore();
      return;
    }

    if (weaponKind === "sword") {
      const saberExtended =
        performance.now() - (entity.lastMeleeSwingAt || 0) < SABER_BLADE_EXTEND_MS;
      drawHeldLightsaber(
        rHandX, rHandY, dirX, dirY, sideX, sideY,
        ornateWeapon ? accent : "#67f0ff", ks, style === "heavy", saberExtended
      );
      ctx.restore();
      return;
    }

    if (weaponKind === "bow") {
      ctx.strokeStyle = ornateWeapon ? accent : "#a0d8ff";
      ctx.lineWidth = 5 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(lHandX - dirX * (12 * ks), lHandY - (12 + dirY * 12) * ks);
      ctx.quadraticCurveTo(
        lHandX + sideX * (9 * ks),
        lHandY + sideY * (9 * ks),
        lHandX + dirX * (12 * ks),
        lHandY + (6 + dirY * 12) * ks
      );
      ctx.stroke();
      ctx.fillStyle = "#dffaff";
      ctx.fillRect(Math.round(rHandX + dirX * (10 * ks)), Math.round(rHandY + dirY * (10 * ks) - 2), 18 * ks, 5 * ks);
      ctx.fillStyle = accent;
      ctx.fillRect(Math.round(rHandX + dirX * (22 * ks)), Math.round(rHandY + dirY * (22 * ks) - 3), 5 * ks, 7 * ks);
      ctx.restore();
      return;
    }
  }

  if (weaponKind === "staff") {
    // Straight vertical shaft with body; orb centered on shaft top — whole column sways subtly with gait.
    const s = eqS;
    const groundY = y + 7 * s + 6;
    const gait = moving ? walkSin : 0;
    /** Staff held in right hand — same silhouette as before; horizontal anchor follows hand, not torso center. */
    const cx = rHandX + (moving ? gait * s * 0.45 : 0);
    // Wizard style: staff extends taller than character (head-height + crown above)
    const shaftTipY = isWizard ? y - 17 * s - 18 : y - 13 * s - 14;
    const shaftW = style === "heavy" ? Math.max(6, Math.round(s + 2)) : Math.round(s + 1.8);
    const orn = ornateWeapon ? (isAscendant ? "#67e8f9" : isWizard ? accent : "#c79cff") : "#ff7a45";
    const orbR = isWizard ? 9 * Math.min(ks, 1.2) : (style === "heavy" ? 8 : 7) * Math.min(ks, 1.2);
    const orbCy = shaftTipY - orbR;
    const shaftTopJoin = orbCy + orbR - 1;

    const face = Number.isFinite(entity.facing) ? entity.facing : Math.atan2(dirY, dirX);

    ctx.strokeStyle = ornateWeapon ? accent : "#6b4428";
    ctx.lineWidth = shaftW;
    ctx.beginPath();
    ctx.moveTo(cx, groundY);
    ctx.lineTo(cx, shaftTopJoin);
    ctx.stroke();

    // Wizard staff: ornate flanges / cross-piece near top
    if (isWizard) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(2, Math.round(s * 0.85));
      // Upper cross-arm
      ctx.beginPath();
      ctx.moveTo(cx - 5 * ks, orbCy + orbR + 4 * ks);
      ctx.lineTo(cx + 5 * ks, orbCy + orbR + 4 * ks);
      ctx.stroke();
      // Lower cross-arm
      ctx.beginPath();
      ctx.moveTo(cx - 3.5 * ks, orbCy + orbR + 8 * ks);
      ctx.lineTo(cx + 3.5 * ks, orbCy + orbR + 8 * ks);
      ctx.stroke();
    }

    // Glowing orb
    ctx.fillStyle = orn;
    ctx.beginPath();
    ctx.arc(cx, orbCy, orbR, 0, Math.PI * 2);
    ctx.fill();
    // Orb highlight
    ctx.fillStyle = blend(orn, "#ffffff", 0.4);
    ctx.beginPath();
    ctx.arc(cx - orbR * 0.28, orbCy - orbR * 0.28, orbR * 0.4, 0, Math.PI * 2);
    ctx.fill();

    if (isWizard) {
      // Inner orb core — glowing bright heart
      ctx.fillStyle = "rgba(255,255,255,0.72)";
      ctx.beginPath();
      ctx.arc(cx, orbCy, orbR * 0.38, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = isAscendant ? "#fde68a" : "#ffd166";
      ctx.fillRect(Math.round(cx) - 3, Math.round(orbCy) - 4, 6, 6);
    }

    const gripBlend = ornateWeapon ? blend(accent, "#2a1810", 0.52) : "#4a3424";
    ctx.strokeStyle = gripBlend;
    ctx.lineWidth = Math.max(3, shaftW - 3);
    ctx.beginPath();
    ctx.moveTo(cx, groundY + (shaftTipY - groundY) * 0.43);
    ctx.lineTo(cx, groundY + (shaftTipY - groundY) * 0.62);
    ctx.stroke();

    ctx.fillStyle = "rgba(34,24,16,0.32)";
    ctx.beginPath();
    ctx.ellipse(cx + dirX * 0.4, groundY + 3, 6, 2.4, face, 0, Math.PI * 2);
    ctx.fill();
  } else if (weaponKind === "sword") {
    if (style === "curved") {
      // Scimitar — curved arc blade
      ctx.strokeStyle = ornateWeapon ? accent : "#e0c890";
      ctx.lineWidth = 5 * Math.min(ks, 1.25);
      ctx.beginPath();
      ctx.moveTo(rHandX, rHandY);
      ctx.quadraticCurveTo(
        rHandX + dirX * (20 * ks) + sideX * (12 * ks),
        rHandY + dirY * (20 * ks) + sideY * (12 * ks),
        rHandX + dirX * (30 * ks) + sideX * (4 * ks),
        rHandY + dirY * (30 * ks) + sideY * (4 * ks)
      );
      ctx.stroke();
      ctx.strokeStyle = "#7b532f";
      ctx.lineWidth = 4 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX - sideX * (5 * ks), rHandY - sideY * (5 * ks));
      ctx.lineTo(rHandX + sideX * (5 * ks), rHandY + sideY * (5 * ks));
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(lHandX - 2 * ks, lHandY - 12 * ks, 4 * ks, 18 * ks);
    } else if (style === "dagger") {
      // Short wide blade
      ctx.strokeStyle = ornateWeapon ? accent : "#c8d8e8";
      ctx.lineWidth = 7 * Math.min(ks, 1.25);
      ctx.beginPath();
      ctx.moveTo(rHandX, rHandY);
      ctx.lineTo(rHandX + dirX * (16 * ks) + sideX * (4 * ks), rHandY + dirY * (16 * ks) + sideY * (4 * ks));
      ctx.stroke();
      ctx.strokeStyle = "#7b532f";
      ctx.lineWidth = 4 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX - sideX * (7 * ks), rHandY - sideY * (7 * ks));
      ctx.lineTo(rHandX + sideX * (7 * ks), rHandY + sideY * (7 * ks));
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(lHandX - 2 * ks, lHandY - 10 * ks, 4 * ks, 16 * ks);
    } else if (style === "spear") {
      // Long thin spear / glaive
      ctx.strokeStyle = ornateWeapon ? accent : "#c8bca0";
      ctx.lineWidth = 3 * Math.min(ks, 1.1);
      ctx.beginPath();
      ctx.moveTo(rHandX, rHandY);
      ctx.lineTo(rHandX + dirX * (40 * ks) + sideX * (3 * ks), rHandY + dirY * (40 * ks) + sideY * (3 * ks));
      ctx.stroke();
      ctx.strokeStyle = ornateWeapon ? accent : "#edf3f7";
      ctx.lineWidth = 5 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX + dirX * (30 * ks), rHandY + dirY * (30 * ks));
      ctx.lineTo(rHandX + dirX * (42 * ks) + sideX * (3 * ks), rHandY + dirY * (42 * ks) + sideY * (3 * ks));
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(lHandX - 2 * ks, lHandY - 14 * ks, 4 * ks, 18 * ks);
    } else if (style === "mace") {
      // Short handle + large round head
      ctx.strokeStyle = "#7b532f";
      ctx.lineWidth = 4 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX, rHandY);
      ctx.lineTo(rHandX + dirX * (18 * ks), rHandY + dirY * (18 * ks));
      ctx.stroke();
      ctx.fillStyle = ornateWeapon ? accent : "#8899aa";
      ctx.beginPath();
      ctx.arc(
        rHandX + dirX * (24 * ks),
        rHandY + dirY * (24 * ks),
        7 * Math.min(ks, 1.2),
        0, Math.PI * 2
      );
      ctx.fill();
      ctx.strokeStyle = blend(ornateWeapon ? accent : "#8899aa", "#ffffff", 0.3);
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(lHandX - 2 * ks, lHandY - 12 * ks, 4 * ks, 18 * ks);
    } else if (isKnightSword) {
      // Crusader Greatsword — thick blade, wide ornate crossguard, pommel jewel, big shield in off-hand
      // Blade
      const swordTipX = rHandX + dirX * (36 * ks) + sideX * (6 * ks);
      const swordTipY = rHandY - 12 * ks + dirY * (36 * ks) + sideY * (6 * ks);
      ctx.strokeStyle = blend(accent, "#e0e8f0", 0.4);
      ctx.lineWidth = 8 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX, rHandY);
      ctx.lineTo(swordTipX, swordTipY);
      ctx.stroke();
      // Blade fuller (center groove)
      ctx.strokeStyle = blend(accent, "#ffffff", 0.5);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rHandX + dirX * 2, rHandY + dirY * 2);
      ctx.lineTo(swordTipX - dirX * 4, swordTipY - dirY * 4);
      ctx.stroke();
      // Wide crossguard
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX - sideX * (9 * ks), rHandY - sideY * (9 * ks));
      ctx.lineTo(rHandX + sideX * (9 * ks), rHandY + sideY * (9 * ks));
      ctx.stroke();
      // Pommel
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(rHandX - dirX * (5 * ks), rHandY - dirY * (5 * ks), 4 * Math.min(ks, 1.1), 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.beginPath();
      ctx.arc(rHandX - dirX * (5 * ks), rHandY - dirY * (5 * ks), 1.8 * Math.min(ks, 1.1), 0, Math.PI * 2);
      ctx.fill();
      // Shield in left hand (big kite shield silhouette)
      ctx.fillStyle = blend(entity.torsoColor || "#7a8899", "#374151", 0.3);
      ctx.beginPath();
      ctx.moveTo(lHandX - sideX * (9 * ks), lHandY - 16 * ks);
      ctx.lineTo(lHandX + sideX * (9 * ks), lHandY - 16 * ks);
      ctx.lineTo(lHandX + sideX * (7 * ks), lHandY + 6 * ks);
      ctx.lineTo(lHandX,                     lHandY + 12 * ks);
      ctx.lineTo(lHandX - sideX * (7 * ks), lHandY + 6 * ks);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(2, 2 * ks);
      ctx.stroke();
      // Shield emblem
      ctx.strokeStyle = blend(accent, "#ffffff", 0.35);
      ctx.lineWidth = Math.max(1.5, 1.5 * ks);
      ctx.beginPath();
      ctx.moveTo(lHandX, lHandY - 14 * ks);
      ctx.lineTo(lHandX, lHandY + 10 * ks);
      ctx.moveTo(lHandX - 6 * ks, lHandY - 6 * ks);
      ctx.lineTo(lHandX + 6 * ks, lHandY - 6 * ks);
      ctx.stroke();
    } else {
      // classic / heavy / ornate / crystal / dark / runic / spectral + default
      const swordTipX = rHandX + dirX * (28 * ks) + sideX * (6 * ks);
      const swordTipY = rHandY - 10 * ks + dirY * (28 * ks) + sideY * (6 * ks);
      ctx.strokeStyle = ornateWeapon ? accent : "#edf3f7";
      ctx.lineWidth = style === "heavy" ? 7 : 5 * Math.min(ks, 1.25);
      ctx.beginPath();
      ctx.moveTo(rHandX, rHandY);
      ctx.lineTo(swordTipX, swordTipY);
      ctx.stroke();
      ctx.strokeStyle = "#7b532f";
      ctx.lineWidth = 4 * Math.min(ks, 1.2);
      ctx.beginPath();
      ctx.moveTo(rHandX - sideX * (6 * ks), rHandY - sideY * (6 * ks));
      ctx.lineTo(rHandX + sideX * (6 * ks), rHandY + sideY * (6 * ks));
      ctx.stroke();
      ctx.fillStyle = style === "heavy" ? "#2f3744" : "#3f4b5e";
      ctx.beginPath();
      ctx.ellipse(lHandX, lHandY - 4 * ks, 10 * ks, 14 * ks, entity.facing || 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d4dae2";
      ctx.lineWidth = Math.max(2, 2 * ks);
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.fillRect(lHandX - 2 * ks, lHandY - 14 * ks, 4 * ks, 20 * ks);
      if (ornateWeapon) {
        ctx.fillRect(lHandX - 7 * ks, lHandY - 6 * ks, 14 * ks, 4 * ks);
      }
    }
  } else if (isRecurve) {
    // Recurve bow — elegant curves with distinct limb tips, glowing string, quiver
    // Upper limb — curved outward from hand
    ctx.strokeStyle = ornateWeapon ? accent : "#8b5a34";
    ctx.lineWidth = 4 * Math.min(ks, 1.25);
    ctx.beginPath();
    ctx.moveTo(lHandX, lHandY);
    ctx.quadraticCurveTo(
      lHandX + sideX * (12 * ks),
      lHandY + sideY * (12 * ks) - 4 * ks,
      lHandX - dirX * (14 * ks),
      lHandY - (14 + dirY * 14) * ks
    );
    ctx.stroke();
    // Lower limb — mirrored
    ctx.beginPath();
    ctx.moveTo(lHandX, lHandY);
    ctx.quadraticCurveTo(
      lHandX + sideX * (12 * ks),
      lHandY + sideY * (12 * ks) + 4 * ks,
      lHandX + dirX * (14 * ks),
      lHandY + (8 + dirY * 14) * ks
    );
    ctx.stroke();
    // Bowstring — glowing line tip to tip
    ctx.strokeStyle = ornateWeapon ? blend(accent, "#ffffff", 0.4) : "#f4ead3";
    ctx.lineWidth = Math.max(1, 1.5 * ks);
    ctx.beginPath();
    ctx.moveTo(lHandX - dirX * (14 * ks), lHandY - (14 + dirY * 14) * ks);
    ctx.lineTo(lHandX + dirX * (14 * ks), lHandY + (8 + dirY * 14) * ks);
    ctx.stroke();
    // Limb tips — small accent nocks
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(lHandX - dirX * (14 * ks), lHandY - (14 + dirY * 14) * ks, 2.5 * ks, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lHandX + dirX * (14 * ks), lHandY + (8 + dirY * 14) * ks, 2.5 * ks, 0, Math.PI * 2);
    ctx.fill();
    // Nocked arrow
    ctx.strokeStyle = accent;
    ctx.lineWidth = style === "heavy" ? 4 * ks : Math.max(2, 3 * ks);
    ctx.beginPath();
    ctx.moveTo(rHandX, rHandY);
    ctx.lineTo(rHandX + dirX * (18 * ks), rHandY + (-14 + dirY * 18) * ks);
    ctx.stroke();
    // Arrowhead
    ctx.fillStyle = blend(accent, "#e0e8f0", 0.3);
    ctx.fillRect(
      Math.round(rHandX + dirX * (16 * ks)) - 2,
      Math.round(rHandY + (-16 + dirY * 16) * ks) - 2,
      Math.max(3, Math.round(4 * ks)), Math.max(3, Math.round(4 * ks))
    );
    // Quiver (small rectangle at lower back — cosmetic detail)
    ctx.fillStyle = blend(entity.torsoColor || "#4a3424", "#000000", 0.2);
    ctx.fillRect(lHandX + Math.round(3 * ks), lHandY + Math.round(4 * ks), Math.max(4, Math.round(4 * ks)), Math.max(8, Math.round(8 * ks)));
    ctx.fillStyle = accent;
    ctx.fillRect(lHandX + Math.round(3.5 * ks), lHandY + Math.round(2 * ks), Math.max(3, Math.round(3 * ks)), Math.max(2, Math.round(s * 0.7)));
  } else if (isCrossbow) {
    // Crossbow — horizontal stock, prod (bow), string, bolt groove
    const cbX = rHandX + dirX * (10 * ks);
    const cbY = rHandY + dirY * (10 * ks);
    // Stock (body) — along firing direction
    ctx.strokeStyle = "#5a3a1e";
    ctx.lineWidth = 5 * Math.min(ks, 1.2);
    ctx.beginPath();
    ctx.moveTo(rHandX, rHandY);
    ctx.lineTo(rHandX + dirX * (26 * ks), rHandY + dirY * (26 * ks));
    ctx.stroke();
    // Prod (horizontal bow perpendicular to stock)
    ctx.strokeStyle = ornateWeapon ? accent : "#8b5a34";
    ctx.lineWidth = 4 * Math.min(ks, 1.2);
    ctx.beginPath();
    ctx.moveTo(cbX - sideX * (11 * ks), cbY - sideY * (11 * ks));
    ctx.lineTo(cbX + sideX * (11 * ks), cbY + sideY * (11 * ks));
    ctx.stroke();
    // Prod tips accent
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(cbX - sideX * (11 * ks), cbY - sideY * (11 * ks), 2.5 * ks, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cbX + sideX * (11 * ks), cbY + sideY * (11 * ks), 2.5 * ks, 0, Math.PI * 2);
    ctx.fill();
    // Crossbow string
    ctx.strokeStyle = "#f4ead3";
    ctx.lineWidth = Math.max(1, 1.5 * ks);
    ctx.beginPath();
    ctx.moveTo(cbX - sideX * (11 * ks), cbY - sideY * (11 * ks));
    ctx.lineTo(cbX + dirX * (6 * ks), cbY + dirY * (6 * ks));
    ctx.lineTo(cbX + sideX * (11 * ks), cbY + sideY * (11 * ks));
    ctx.stroke();
    // Bolt on groove
    ctx.strokeStyle = "#d4a840";
    ctx.lineWidth = Math.max(2, 2.5 * ks);
    ctx.beginPath();
    ctx.moveTo(cbX + dirX * (4 * ks), cbY + dirY * (4 * ks));
    ctx.lineTo(cbX + dirX * (22 * ks), cbY + dirY * (22 * ks));
    ctx.stroke();
    // Trigger / tiller detail
    ctx.strokeStyle = "#3a2412";
    ctx.lineWidth = Math.max(2, 2 * ks);
    ctx.beginPath();
    ctx.moveTo(rHandX + dirX * (4 * ks), rHandY + dirY * (4 * ks) + 4 * ks);
    ctx.lineTo(rHandX + dirX * (7 * ks), rHandY + dirY * (7 * ks));
    ctx.stroke();
  } else {
    ctx.strokeStyle = ornateWeapon ? accent : "#8b5a34";
    ctx.lineWidth = style === "heavy" ? 7 : 5 * Math.min(ks, 1.25);
    ctx.beginPath();
    ctx.moveTo(lHandX - dirX * (12 * ks), lHandY - (12 + dirY * 12) * ks);
    ctx.quadraticCurveTo(
      lHandX + sideX * (8 * ks),
      lHandY + sideY * (8 * ks),
      lHandX + dirX * (12 * ks),
      lHandY + (6 + dirY * 12) * ks
    );
    ctx.stroke();
    ctx.strokeStyle = style === "heavy" ? "#d7e4ef" : "#f4ead3";
    ctx.lineWidth = Math.max(2, 2 * ks);
    ctx.beginPath();
    ctx.moveTo(lHandX - dirX * (12 * ks), lHandY - (12 + dirY * 12) * ks);
    ctx.lineTo(lHandX + dirX * (12 * ks), lHandY + (6 + dirY * 12) * ks);
    ctx.stroke();
    ctx.strokeStyle = accent;
    ctx.lineWidth = style === "heavy" ? 4 * ks : Math.max(2, 3 * ks);
    ctx.beginPath();
    ctx.moveTo(rHandX, rHandY);
    ctx.lineTo(rHandX + dirX * (16 * ks), rHandY + (-14 + dirY * 16) * ks);
    ctx.stroke();
  }

  if (style === "spectral") {
    ctx.restore();
  }

  ctx.restore();
}

function drawMob(entity, x, y) {
  const faction = entity.faction;
  if (entity.isCritter && entity.biome === "nautical") return drawOceanusCritter(entity, x, y);
  if (entity.isShipPirate)     return drawMobShipPirate(entity, x, y);
  if (entity.megaBoss)         return drawMobMegaBoss(entity, x, y);
  if (faction === "dragon" || entity.isDragon) return drawMobDragon(entity, x, y);
  if (faction === "undead")    return drawMobUndead(entity, x, y);
  if (faction === "demon")     return drawMobDemon(entity, x, y);
  if (faction === "golem")     return drawMobGolem(entity, x, y);
  if (faction === "bandit")    return drawMobBandit(entity, x, y);
  drawMobSludge(entity, x, y);
}

function drawOceanusCritter(entity, x, y) {
  const name = String(entity.name || "Critter");
  const primary = entity.primary || "#7ea66c";
  const accent = entity.accent || "#d9e7b5";
  ctx.save();
  drawEllipseShadow(x - 14, y + 5, 28, 7, 0.2);
  ctx.fillStyle = primary;
  if (name.includes("Snake")) {
    ctx.strokeStyle = primary;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x - 15, y + 3);
    ctx.quadraticCurveTo(x - 4, y - 8, x + 5, y + 1);
    ctx.quadraticCurveTo(x + 12, y + 8, x + 18, y - 4);
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.fillRect(x + 14, y - 8, 4, 3);
  } else if (name.includes("Turtle")) {
    ctx.beginPath();
    ctx.ellipse(x, y, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x + 16, y, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.ellipse(x, y, 11, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x + 8, y - 7, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  _mobLabel(entity, x, y - 18, "#e9f3dd", 10);
}

function drawMobShipPirate(entity, x, y) {
  const hullClass = typeof entity.hullClass === "string" ? entity.hullClass : "fighter";
  const color = entity.primary || "#ff6b8a";
  const { w, h } = shipHullDimensions(hullClass);
  const facing = Number.isFinite(entity.facing) ? entity.facing : 0;
  const maxShield = Math.max(0, Number(entity.maxShieldHp) || 0);
  const shield = Math.max(0, Number(entity.shieldHp) || 0);
  const shieldPct = maxShield > 0 ? Math.max(0, Math.min(1, shield / maxShield)) : 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(facing);
  drawEllipseShadow(-w / 2 - 4, h * 0.36, w + 8, 8, 0.28);
  drawShipHullShape(hullClass, -w / 2, -h / 2, w, h, color, entity);
  ctx.restore();
  if (maxShield > 0 && shield > 0) {
    const recentHit = performance.now() - (Number(entity.lastShieldHitAt) || 0) < 420;
    const radiusX = w * 0.57 + 6;
    const radiusY = h * 0.62 + 6;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(recentHit ? Math.atan2(entity.lastShieldHitDy || 0, entity.lastShieldHitDx || -1) : facing);
    ctx.globalAlpha = recentHit ? 0.95 : 0.42 + shieldPct * 0.28;
    ctx.strokeStyle = recentHit ? "#d7fbff" : "#67f0ff";
    ctx.lineWidth = recentHit ? 4 : 2;
    ctx.setLineDash(recentHit ? [] : [8, 6]);
    ctx.beginPath();
    ctx.ellipse(0, 0, radiusX, radiusY, 0, recentHit ? -0.9 : -Math.PI, recentHit ? 0.9 : Math.PI);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }
  // Hostile name label below the hull
  ctx.save();
  ctx.font = "bold 10px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(4,8,16,0.9)";
  ctx.fillStyle = entity.isCapitalShip ? "#ffd166" : "#ff8aa6";
  const label = `Lv ${entity.level || 1} ${entity.name || "Pirate"}`;
  ctx.strokeText(label, x, y - h / 2 - 6);
  ctx.fillText(label, x, y - h / 2 - 6);
  if (entity.isCapitalShip) {
    ctx.font = "bold 9px ui-sans-serif, system-ui";
    ctx.strokeText("CAPITAL", x, y - h / 2 - 18);
    ctx.fillText("CAPITAL", x, y - h / 2 - 18);
  }
  ctx.restore();
  // HP bar
  const hpPct = Math.max(0, Math.min(1, (entity.hp || 0) / Math.max(1, entity.maxHp || 1)));
  const barW = entity.isCapitalShip ? 58 : 44;
  if (hpPct < 1 || maxShield > 0) {
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(x - barW / 2, y + h / 2 + 4, barW, 4);
    ctx.fillStyle = "#ff5d6e";
    ctx.fillRect(x - barW / 2 + 1, y + h / 2 + 5, (barW - 2) * hpPct, 2);
    if (maxShield > 0) {
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fillRect(x - barW / 2, y + h / 2 + 9, barW, 3);
      ctx.fillStyle = "#67f0ff";
      ctx.fillRect(x - barW / 2 + 1, y + h / 2 + 10, (barW - 2) * shieldPct, 1.5);
    }
  }
}

function _mobLabel(entity, x, nameY, labelColor, fontSize) {
  ctx.font = `${fontSize}px ui-sans-serif, system-ui`;
  ctx.textAlign = "center";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(8,12,18,0.85)";
  ctx.fillStyle = labelColor;
  const label = Number.isFinite(entity.level) ? `Lv ${entity.level} ${entity.name}` : entity.name;
  ctx.strokeText(label, x, nameY);
  ctx.fillText(label, x, nameY);
}

// ── Sludge / nature creatures (green blobs) ────────────────────────────────
function drawMobSludge(entity, x, y) {
  const phase   = entity.walkPhase || 0;
  const primary = entity.primary || "#4f9f5f";
  const accent  = entity.accent  || "#d8f0a0";
  const isBoss  = Boolean(entity.isBoss);
  const isCritter = Boolean(entity.isCritter);
  const sc      = isBoss ? 2.0 : isCritter ? 0.65 : 1.0;
  const bW = Math.round(22 * sc), bH = Math.round(9 * sc);
  const hW = Math.round(18 * sc), hH = Math.round(11 * sc);
  const legW = Math.round(6 * sc), legH = Math.round(4 * sc);
  const bounce = Math.round(Math.sin(phase * 3) * (isCritter ? 1.5 : 1));
  const nameY  = y - (isBoss ? 42 : isCritter ? 20 : 28);
  const barW   = isBoss ? 48 : isCritter ? 22 : 30;
  const barY   = y - (isBoss ? 35 : isCritter ? 14 : 22);
  drawEllipseShadow(x - bW / 2, y + 8, bW, Math.round(isBoss ? 9 : isCritter ? 3 : 5), isCritter ? 0.18 : 0.28);
  if (!isCritter) {
    ctx.fillStyle = blend(primary, "#000000", 0.38);
    const legY = Math.round(y + bH / 2 + bounce);
    ctx.fillRect(x - legW - 1, legY, legW, legH);
    ctx.fillRect(x + 1, legY, legW, legH);
  }
  ctx.fillStyle = blend(primary, "#000000", 0.22);
  ctx.fillRect(x - bW / 2, Math.round(y - bH / 2 + bounce), bW, bH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - bW / 2, Math.round(y - bH / 2 + bounce), bW, bH - 2);
  const headY = Math.round(y - bH / 2 - hH + bounce);
  ctx.fillStyle = primary;
  ctx.fillRect(x - hW / 2, headY, hW, hH);
  ctx.fillStyle = blend(primary, "#ffffff", 0.18);
  ctx.fillRect(x - hW / 2, headY, hW, 3);
  ctx.fillStyle = accent;
  if (isCritter) {
    const eW = Math.round(hW * 0.22), eH = Math.round(hH * 0.5);
    ctx.fillRect(x - Math.round(hW * 0.38), headY - eH + 2, eW, eH);
    ctx.fillRect(x + Math.round(hW * 0.16), headY - eH + 2, eW, eH);
  } else {
    const eyeSz = Math.max(2, Math.round(3 * sc)), eyeY = headY + Math.round(hH * 0.38);
    ctx.fillRect(x - Math.round(hW * 0.3), eyeY, eyeSz, eyeSz);
    ctx.fillRect(x + Math.round(hW * 0.08), eyeY, eyeSz, eyeSz);
  }
  if (isBoss) {
    ctx.fillStyle = "#ffd166";
    ctx.fillRect(x - 14, headY - 8, 6, 8); ctx.fillRect(x - 3, headY - 12, 6, 12); ctx.fillRect(x + 8, headY - 8, 6, 8);
  }
  _mobLabel(entity, x, nameY, isBoss ? "#ffd166" : isCritter ? "#d8eec8" : "#ffc0a0", isBoss ? 13 : isCritter ? 10 : 11);
  drawHealthBar(x - barW / 2, barY, barW, isCritter ? 3 : 4, entity.hp, entity.maxHp);
}

// ── Bandits (armoured humans) ──────────────────────────────────────────────
function drawMobBandit(entity, x, y) {
  const phase   = entity.walkPhase || 0;
  const primary = entity.primary || "#4a3f5e";
  const accent  = entity.accent  || "#c0b8e0";
  const isBoss  = Boolean(entity.isBoss);
  const sc      = isBoss ? 2.0 : 1.0;
  const bounce  = Math.round(Math.sin(phase * 2.8) * 1);
  // Proportions — taller/thinner than sludge
  const bW = Math.round(16 * sc), bH = Math.round(14 * sc);
  const hW = Math.round(13 * sc), hH = Math.round(10 * sc);
  const legW = Math.round(5 * sc), legH = Math.round(6 * sc);
  const nameY = y - (isBoss ? 50 : 34), barW = isBoss ? 48 : 30, barY = y - (isBoss ? 43 : 28);
  drawEllipseShadow(x - bW / 2, y + 9, bW + 4, isBoss ? 9 : 5, 0.28);
  // Boots
  ctx.fillStyle = blend(primary, "#000000", 0.55);
  const legY = Math.round(y + bH / 2 + bounce);
  ctx.fillRect(x - legW - 1, legY, legW, legH); ctx.fillRect(x + 2, legY, legW, legH);
  // Tabard / body armour
  ctx.fillStyle = blend(primary, "#000000", 0.3);
  ctx.fillRect(x - bW / 2, Math.round(y - bH / 2 + bounce), bW, bH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - bW / 2 + 1, Math.round(y - bH / 2 + bounce), bW - 2, bH - 3);
  // Belt stripe
  ctx.fillStyle = blend(accent, "#000000", 0.3);
  ctx.fillRect(x - bW / 2, Math.round(y + bounce), bW, 2);
  // Weapon arm (sword hilt sticking up on right)
  ctx.fillStyle = blend(accent, "#000000", 0.1);
  ctx.fillRect(x + Math.round(bW / 2) + 1, Math.round(y - bH / 4 + bounce), 3, Math.round(bH * 0.7));
  ctx.fillStyle = accent;
  ctx.fillRect(x + Math.round(bW / 2) + 0, Math.round(y - bH / 2 + bounce - 4), 5, 3);
  // Head / helmet
  const headY = Math.round(y - bH / 2 - hH + bounce);
  ctx.fillStyle = blend(primary, "#000000", 0.4);
  ctx.fillRect(x - hW / 2, headY, hW, hH);
  ctx.fillStyle = blend(primary, "#ffffff", 0.12);
  ctx.fillRect(x - hW / 2, headY, hW, 3);
  // Visor slit (dark band across helmet)
  ctx.fillStyle = blend(primary, "#000000", 0.7);
  ctx.fillRect(x - hW / 2 + 2, headY + Math.round(hH * 0.35), hW - 4, 3);
  // Eyes glinting through visor
  ctx.fillStyle = accent;
  const eyeY = headY + Math.round(hH * 0.38);
  ctx.fillRect(x - Math.round(hW * 0.28), eyeY, 2, 2);
  ctx.fillRect(x + Math.round(hW * 0.1), eyeY, 2, 2);
  if (isBoss) {
    ctx.fillStyle = "#e8c060";
    ctx.fillRect(x - 14, headY - 10, 5, 10); ctx.fillRect(x - 3, headY - 14, 6, 14); ctx.fillRect(x + 9, headY - 10, 5, 10);
  }
  _mobLabel(entity, x, nameY, isBoss ? "#e8c060" : "#d8c8ff", isBoss ? 13 : 11);
  drawHealthBar(x - barW / 2, barY, barW, 4, entity.hp, entity.maxHp);
}

// ── Dragons ────────────────────────────────────────────────────────────────
function drawMobDragon(entity, x, y) {
  const phase   = entity.walkPhase || 0;
  const primary = entity.primary || "#8b1a1a";
  const accent  = entity.accent  || "#ffd700";
  const isBoss  = Boolean(entity.isBoss);
  const sc      = isBoss ? 2.2 : 1.45;
  const bW = Math.round(22 * sc), bH = Math.round(9 * sc);
  const hW = Math.round(18 * sc), hH = Math.round(11 * sc);
  const legW = Math.round(6 * sc), legH = Math.round(4 * sc);
  const bounce = Math.round(Math.sin(phase * 3) * 1);
  const nameY = y - (isBoss ? 52 : 38), barW = isBoss ? 56 : 40, barY = y - (isBoss ? 44 : 30);
  drawEllipseShadow(x - bW * 0.8, y + 8, bW * 1.6, isBoss ? 11 : 7, 0.3);
  // Wings behind body
  const wingW = Math.round(bW * 1.1), wingH = Math.round(bH * 1.6);
  const wingY = Math.round(y - bH / 2 + bounce) - 3;
  ctx.fillStyle = blend(primary, "#000000", 0.5);
  ctx.fillRect(x - bW / 2 - wingW, wingY, wingW, wingH);
  ctx.fillRect(x + bW / 2, wingY, wingW, wingH);
  ctx.fillStyle = blend(primary, "#000000", 0.32);
  ctx.fillRect(x - bW / 2 - wingW + 2, wingY + 2, wingW - 4, wingH - 4);
  ctx.fillRect(x + bW / 2 + 2, wingY + 2, wingW - 4, wingH - 4);
  // Wing membrane veins
  ctx.fillStyle = blend(primary, "#000000", 0.65);
  ctx.fillRect(x - bW / 2 - wingW + 3, wingY + 3, 2, wingH - 8);
  ctx.fillRect(x + bW / 2 + wingW - 5, wingY + 3, 2, wingH - 8);
  // Legs
  const legY = Math.round(y + bH / 2 + bounce);
  ctx.fillStyle = blend(primary, "#000000", 0.38);
  ctx.fillRect(x - legW - 1, legY, legW, legH); ctx.fillRect(x + 1, legY, legW, legH);
  // Body
  ctx.fillStyle = blend(primary, "#000000", 0.22);
  ctx.fillRect(x - bW / 2, Math.round(y - bH / 2 + bounce), bW, bH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - bW / 2, Math.round(y - bH / 2 + bounce), bW, bH - 2);
  // Belly scales (lighter stripe)
  ctx.fillStyle = blend(primary, "#ffffff", 0.15);
  ctx.fillRect(x - Math.round(bW * 0.22), Math.round(y - bH / 2 + bounce) + 1, Math.round(bW * 0.44), bH - 4);
  // Head
  const headY = Math.round(y - bH / 2 - hH + bounce);
  ctx.fillStyle = primary;
  ctx.fillRect(x - hW / 2, headY, hW, hH);
  ctx.fillStyle = blend(primary, "#ffffff", 0.1);
  ctx.fillRect(x - hW / 2, headY, hW, 3);
  // Snout extension
  ctx.fillStyle = blend(primary, "#000000", 0.15);
  ctx.fillRect(x + Math.round(hW * 0.3), headY + Math.round(hH * 0.3), Math.round(hW * 0.35), Math.round(hH * 0.5));
  // Glowing eyes
  ctx.fillStyle = accent;
  const eyeY = headY + Math.round(hH * 0.35);
  ctx.fillRect(x - Math.round(hW * 0.32), eyeY, Math.max(2, Math.round(3 * sc)), Math.max(2, Math.round(3 * sc)));
  ctx.fillRect(x + Math.round(hW * 0.06), eyeY, Math.max(2, Math.round(3 * sc)), Math.max(2, Math.round(3 * sc)));
  // Horns
  ctx.fillStyle = accent;
  ctx.fillRect(x - Math.round(hW * 0.38), headY - Math.round(8 * sc / 1.45), Math.round(3 * sc / 1.45), Math.round(8 * sc / 1.45));
  ctx.fillRect(x + Math.round(hW * 0.25), headY - Math.round(8 * sc / 1.45), Math.round(3 * sc / 1.45), Math.round(8 * sc / 1.45));
  if (isBoss) {
    ctx.fillStyle = accent;
    ctx.fillRect(x - 16, headY - 14, 6, 14); ctx.fillRect(x - 3, headY - 20, 6, 20); ctx.fillRect(x + 10, headY - 14, 6, 14);
  }
  _mobLabel(entity, x, nameY, isBoss ? "#ff9900" : "#ffd700", isBoss ? 14 : 12);
  drawHealthBar(x - barW / 2, barY, barW, 4, entity.hp, entity.maxHp);
}

// ── Undead (skeletons / wights) ────────────────────────────────────────────
function drawMobUndead(entity, x, y) {
  const phase   = entity.walkPhase || 0;
  const primary = entity.primary || "#c8c8b4";
  const accent  = entity.accent  || "#8b2fb8";
  const isBoss  = Boolean(entity.isBoss);
  const sc      = isBoss ? 2.0 : 1.0;
  // Floaty hover instead of bounce
  const hover   = Math.round(Math.sin(phase * 2.2) * 2);
  const nameY   = y - (isBoss ? 52 : 36), barW = isBoss ? 48 : 30, barY = y - (isBoss ? 44 : 29);
  // Thin leg bones
  const legW = Math.round(2 * sc), legH = Math.round(7 * sc);
  ctx.fillStyle = blend(primary, "#000000", 0.25);
  const legY = Math.round(y + 2 + hover);
  ctx.fillRect(x - Math.round(5 * sc), legY, legW, legH);
  ctx.fillRect(x + Math.round(3 * sc), legY, legW, legH);
  // Foot bones
  ctx.fillRect(x - Math.round(7 * sc), legY + legH, Math.round(5 * sc), Math.round(2 * sc));
  ctx.fillRect(x + Math.round(2 * sc), legY + legH, Math.round(5 * sc), Math.round(2 * sc));
  // Ribcage body — narrow with ribs
  const bW = Math.round(12 * sc), bH = Math.round(14 * sc);
  const bodyY = Math.round(y - bH / 2 + hover);
  ctx.fillStyle = blend(primary, "#000000", 0.2);
  ctx.fillRect(x - bW / 2, bodyY, bW, bH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - bW / 2, bodyY, bW, bH - 2);
  // Rib lines
  ctx.fillStyle = blend(primary, "#000000", 0.45);
  for (let r = 0; r < 4; r++) {
    const ry = bodyY + Math.round(2 + r * (bH - 4) / 4);
    ctx.fillRect(x - bW / 2 + 1, ry, bW - 2, 1);
  }
  // Arm bones
  ctx.fillStyle = primary;
  ctx.fillRect(x - bW / 2 - Math.round(5 * sc), bodyY + Math.round(2 * sc), Math.round(4 * sc), Math.round(10 * sc));
  ctx.fillRect(x + bW / 2 + Math.round(1 * sc), bodyY + Math.round(2 * sc), Math.round(4 * sc), Math.round(10 * sc));
  // Skull head — wider than body, hollow eyes
  const hW = Math.round(16 * sc), hH = Math.round(12 * sc);
  const headY = Math.round(y - bH / 2 - hH + hover);
  ctx.fillStyle = primary;
  ctx.fillRect(x - hW / 2, headY, hW, hH);
  ctx.fillStyle = blend(primary, "#ffffff", 0.2);
  ctx.fillRect(x - hW / 2, headY, hW, 2);
  // Hollow eye sockets (dark)
  ctx.fillStyle = blend(accent, "#000000", 0.3);
  const eyeW = Math.round(4 * sc), eyeH = Math.round(4 * sc);
  const eyeY = headY + Math.round(hH * 0.28);
  ctx.fillRect(x - Math.round(hW * 0.38), eyeY, eyeW, eyeH);
  ctx.fillRect(x + Math.round(hW * 0.12), eyeY, eyeW, eyeH);
  // Glowing pupils in sockets
  ctx.fillStyle = accent;
  ctx.fillRect(x - Math.round(hW * 0.32), eyeY + 1, Math.round(eyeW * 0.5), Math.round(eyeH * 0.5));
  ctx.fillRect(x + Math.round(hW * 0.18), eyeY + 1, Math.round(eyeW * 0.5), Math.round(eyeH * 0.5));
  // Jaw / teeth marks
  ctx.fillStyle = blend(primary, "#000000", 0.4);
  ctx.fillRect(x - Math.round(hW * 0.3), headY + hH - 3, Math.round(hW * 0.6), 3);
  if (isBoss) {
    // Lich crown
    ctx.fillStyle = accent;
    ctx.fillRect(x - 14, headY - 10, 5, 10); ctx.fillRect(x - 3, headY - 14, 6, 14); ctx.fillRect(x + 9, headY - 10, 5, 10);
    // Glow aura hint
    ctx.fillStyle = blend(accent, "#000000", 0.6);
    ctx.fillRect(x - hW / 2 - 2, headY - 2, hW + 4, hH + 4);
    ctx.fillStyle = primary;
    ctx.fillRect(x - hW / 2, headY, hW, hH);
  }
  drawEllipseShadow(x - Math.round(bW * 0.7), y + 8, Math.round(bW * 1.4), isBoss ? 8 : 4, 0.2);
  _mobLabel(entity, x, nameY, isBoss ? "#c060ff" : "#d0a8ff", isBoss ? 13 : 11);
  drawHealthBar(x - barW / 2, barY, barW, 4, entity.hp, entity.maxHp);
}

// ── Demons ─────────────────────────────────────────────────────────────────
function drawMobDemon(entity, x, y) {
  const phase   = entity.walkPhase || 0;
  const primary = entity.primary || "#1a0a2e";
  const accent  = entity.accent  || "#ff5500";
  const isBoss  = Boolean(entity.isBoss);
  const sc      = isBoss ? 2.0 : 1.0;
  const bounce  = Math.round(Math.sin(phase * 2.6) * 1);
  // Wide shoulders — trapezoidal body
  const bWTop = Math.round(28 * sc), bWBot = Math.round(16 * sc), bH = Math.round(14 * sc);
  const hW = Math.round(14 * sc), hH = Math.round(10 * sc);
  const nameY = y - (isBoss ? 52 : 38), barW = isBoss ? 48 : 34, barY = y - (isBoss ? 44 : 30);
  drawEllipseShadow(x - bWBot / 2, y + 8, bWTop, isBoss ? 10 : 6, 0.32);
  // Tail
  ctx.fillStyle = blend(primary, "#ffffff", 0.1);
  ctx.fillRect(x + Math.round(bWBot / 2) - 1, Math.round(y + bounce) + 2, Math.round(4 * sc), Math.round(5 * sc));
  ctx.fillRect(x + Math.round(bWBot / 2) + Math.round(2 * sc), Math.round(y + bounce) + 6, Math.round(3 * sc), Math.round(4 * sc));
  // Legs
  ctx.fillStyle = blend(primary, "#000000", 0.25);
  const legY = Math.round(y + bH / 2 + bounce);
  ctx.fillRect(x - Math.round(7 * sc), legY, Math.round(6 * sc), Math.round(5 * sc));
  ctx.fillRect(x + Math.round(1 * sc), legY, Math.round(6 * sc), Math.round(5 * sc));
  // Body (trapezoid via overlapping rects)
  ctx.fillStyle = blend(primary, "#000000", 0.25);
  const bodyY = Math.round(y - bH / 2 + bounce);
  ctx.fillRect(x - bWTop / 2, bodyY, bWTop, Math.round(bH * 0.45));
  ctx.fillRect(x - bWBot / 2, bodyY + Math.round(bH * 0.45), bWBot, Math.round(bH * 0.55));
  ctx.fillStyle = primary;
  ctx.fillRect(x - bWTop / 2, bodyY, bWTop, Math.round(bH * 0.45) - 1);
  ctx.fillRect(x - bWBot / 2, bodyY + Math.round(bH * 0.45), bWBot, Math.round(bH * 0.55) - 2);
  // Glowing chest rune
  ctx.fillStyle = accent;
  ctx.fillRect(x - Math.round(2 * sc), bodyY + Math.round(bH * 0.25), Math.round(4 * sc), Math.round(4 * sc));
  // Claw marks on sides
  ctx.fillStyle = blend(accent, "#000000", 0.3);
  for (let c = 0; c < 3; c++) {
    ctx.fillRect(x - bWTop / 2 - Math.round(3 * sc), bodyY + Math.round(c * 3 * sc), Math.round(3 * sc), Math.round(1.5 * sc));
    ctx.fillRect(x + bWTop / 2, bodyY + Math.round(c * 3 * sc), Math.round(3 * sc), Math.round(1.5 * sc));
  }
  // Head
  const headY = Math.round(y - bH / 2 - hH + bounce);
  ctx.fillStyle = blend(primary, "#ffffff", 0.08);
  ctx.fillRect(x - hW / 2, headY, hW, hH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - hW / 2, headY, hW, hH - 2);
  // Glowing ember eyes
  ctx.fillStyle = accent;
  const eyeY = headY + Math.round(hH * 0.35);
  ctx.fillRect(x - Math.round(hW * 0.35), eyeY, Math.round(4 * sc), Math.round(3 * sc));
  ctx.fillRect(x + Math.round(hW * 0.1), eyeY, Math.round(4 * sc), Math.round(3 * sc));
  // Large curved horns
  const hornH = Math.round(12 * sc);
  ctx.fillStyle = blend(primary, "#ffffff", 0.2);
  ctx.fillRect(x - Math.round(hW * 0.42), headY - hornH, Math.round(4 * sc), hornH);
  ctx.fillRect(x - Math.round(hW * 0.42) - Math.round(3 * sc), headY - hornH, Math.round(3 * sc), Math.round(hornH * 0.5));
  ctx.fillRect(x + Math.round(hW * 0.26), headY - hornH, Math.round(4 * sc), hornH);
  ctx.fillRect(x + Math.round(hW * 0.26) + Math.round(3 * sc), headY - hornH, Math.round(3 * sc), Math.round(hornH * 0.5));
  if (isBoss) {
    ctx.fillStyle = accent;
    ctx.fillRect(x - 18, headY - hornH - 6, 6, 6);
    ctx.fillRect(x + 12, headY - hornH - 6, 6, 6);
  }
  _mobLabel(entity, x, nameY, isBoss ? "#ff2200" : "#ff8844", isBoss ? 13 : 11);
  drawHealthBar(x - barW / 2, barY, barW, 4, entity.hp, entity.maxHp);
}

// ── Golems (stone constructs) ──────────────────────────────────────────────
function drawMobGolem(entity, x, y) {
  const phase   = entity.walkPhase || 0;
  const primary = entity.primary || "#5a5a6e";
  const accent  = entity.accent  || "#00ffcc";
  const isBoss  = Boolean(entity.isBoss);
  const sc      = isBoss ? 2.0 : 1.0;
  // Golems have almost no movement — heavy thud
  const stomp   = Math.abs(Math.sin(phase * 1.5)) > 0.85 ? Math.round(2 * sc) : 0;
  const nameY   = y - (isBoss ? 54 : 38), barW = isBoss ? 52 : 36, barY = y - (isBoss ? 46 : 30);
  // Very thick chunky legs
  const legW = Math.round(8 * sc), legH = Math.round(6 * sc);
  ctx.fillStyle = blend(primary, "#000000", 0.45);
  const legY = Math.round(y + 5 + stomp);
  ctx.fillRect(x - legW - 1, legY, legW, legH); ctx.fillRect(x + 2, legY, legW, legH);
  drawEllipseShadow(x - Math.round(20 * sc), y + 10, Math.round(40 * sc), isBoss ? 11 : 7, 0.35);
  // Square body — taller than wide
  const bW = Math.round(24 * sc), bH = Math.round(18 * sc);
  const bodyY = Math.round(y - bH / 2 + stomp);
  ctx.fillStyle = blend(primary, "#000000", 0.35);
  ctx.fillRect(x - bW / 2, bodyY, bW, bH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - bW / 2, bodyY, bW, bH - 2);
  // Stone crack lines on body
  ctx.fillStyle = blend(primary, "#000000", 0.5);
  ctx.fillRect(x - Math.round(3 * sc), bodyY + 2, 1, Math.round(bH * 0.6));
  ctx.fillRect(x - Math.round(7 * sc), bodyY + Math.round(bH * 0.3), Math.round(8 * sc), 1);
  ctx.fillRect(x + Math.round(2 * sc), bodyY + Math.round(bH * 0.55), Math.round(6 * sc), 1);
  // Glowing core gem
  const gemW = Math.round(6 * sc), gemH = Math.round(6 * sc);
  ctx.fillStyle = blend(accent, "#000000", 0.2);
  ctx.fillRect(x - gemW / 2 - 1, bodyY + Math.round(bH * 0.38) - 1, gemW + 2, gemH + 2);
  ctx.fillStyle = accent;
  ctx.fillRect(x - gemW / 2, bodyY + Math.round(bH * 0.38), gemW, gemH);
  ctx.fillStyle = blend(accent, "#ffffff", 0.5);
  ctx.fillRect(x - gemW / 2 + 1, bodyY + Math.round(bH * 0.38) + 1, Math.round(gemW * 0.4), Math.round(gemH * 0.4));
  // Blocky arms
  const armW = Math.round(6 * sc), armH = Math.round(14 * sc);
  ctx.fillStyle = blend(primary, "#000000", 0.3);
  ctx.fillRect(x - bW / 2 - armW, bodyY + Math.round(2 * sc), armW, armH);
  ctx.fillRect(x + bW / 2, bodyY + Math.round(2 * sc), armW, armH);
  ctx.fillStyle = blend(primary, "#ffffff", 0.06);
  ctx.fillRect(x - bW / 2 - armW, bodyY + Math.round(2 * sc), armW, 2);
  ctx.fillRect(x + bW / 2, bodyY + Math.round(2 * sc), armW, 2);
  // Square head (sits directly on body — no neck)
  const hW = Math.round(20 * sc), hH = Math.round(12 * sc);
  const headY = Math.round(y - bH / 2 - hH + stomp);
  ctx.fillStyle = blend(primary, "#000000", 0.3);
  ctx.fillRect(x - hW / 2, headY, hW, hH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - hW / 2, headY, hW, hH - 2);
  ctx.fillStyle = blend(primary, "#000000", 0.5);
  ctx.fillRect(x - Math.round(4 * sc), headY + 2, 1, Math.round(hH * 0.5));
  // Glowing eye slits
  ctx.fillStyle = accent;
  ctx.fillRect(x - Math.round(hW * 0.35), headY + Math.round(hH * 0.35), Math.round(6 * sc), Math.round(2 * sc));
  ctx.fillRect(x + Math.round(hW * 0.06), headY + Math.round(hH * 0.35), Math.round(6 * sc), Math.round(2 * sc));
  if (isBoss) {
    ctx.fillStyle = accent;
    ctx.fillRect(x - 16, headY - 8, 6, 8); ctx.fillRect(x - 3, headY - 12, 6, 12); ctx.fillRect(x + 10, headY - 8, 6, 8);
  }
  _mobLabel(entity, x, nameY, isBoss ? "#00ffff" : "#a0fff0", isBoss ? 13 : 11);
  drawHealthBar(x - barW / 2, barY, barW, 4, entity.hp, entity.maxHp);
}

// ── Mega Boss (colossus-tier, any faction) ─────────────────────────────────
function drawMobMegaBoss(entity, x, y) {
  const faction = entity.faction;
  const primary = entity.primary || "#5a0808";
  const accent  = entity.accent  || "#ff9900";
  const phase   = entity.walkPhase || 0;
  const stomp   = Math.abs(Math.sin(phase * 1.2)) > 0.8 ? 3 : 0;
  const sc      = 3.2;
  const bW = Math.round(22 * sc), bH = Math.round(14 * sc);
  const hW = Math.round(18 * sc), hH = Math.round(13 * sc);
  const nameY = y - 88, barW = 80, barY = y - 78;
  drawEllipseShadow(x - Math.round(bW * 0.7), y + 10, Math.round(bW * 1.4), 14, 0.4);
  // Dragon mega boss gets wings
  if (faction === "dragon" || entity.isDragon) {
    const wingW = Math.round(bW * 1.3), wingH = Math.round(bH * 1.8);
    const wingY = Math.round(y - bH / 2 + stomp) - 4;
    ctx.fillStyle = blend(primary, "#000000", 0.5);
    ctx.fillRect(x - bW / 2 - wingW, wingY, wingW, wingH);
    ctx.fillRect(x + bW / 2, wingY, wingW, wingH);
    ctx.fillStyle = blend(primary, "#000000", 0.3);
    ctx.fillRect(x - bW / 2 - wingW + 3, wingY + 3, wingW - 6, wingH - 6);
    ctx.fillRect(x + bW / 2 + 3, wingY + 3, wingW - 6, wingH - 6);
  }
  // Golem mega boss gets massive arms
  if (faction === "golem") {
    ctx.fillStyle = blend(primary, "#000000", 0.3);
    ctx.fillRect(x - bW / 2 - 22, Math.round(y - bH / 2 + stomp) + 4, 20, 40);
    ctx.fillRect(x + bW / 2 + 2,  Math.round(y - bH / 2 + stomp) + 4, 20, 40);
    ctx.fillStyle = accent;
    const gemY = Math.round(y - bH / 2 + stomp) + 10;
    ctx.fillRect(x - 7, gemY, 14, 14);
    ctx.fillStyle = blend(accent, "#ffffff", 0.5);
    ctx.fillRect(x - 4, gemY + 2, 6, 5);
  }
  // Demon mega boss gets massive horns
  if (faction === "demon") {
    ctx.fillStyle = blend(primary, "#ffffff", 0.25);
    ctx.fillRect(x - Math.round(hW * 0.46), Math.round(y - bH / 2 + stomp) - hH - 28, 10, 28);
    ctx.fillRect(x - Math.round(hW * 0.46) - 9, Math.round(y - bH / 2 + stomp) - hH - 18, 9, 14);
    ctx.fillRect(x + Math.round(hW * 0.26), Math.round(y - bH / 2 + stomp) - hH - 28, 10, 28);
    ctx.fillRect(x + Math.round(hW * 0.26) + 10, Math.round(y - bH / 2 + stomp) - hH - 18, 9, 14);
  }
  // Legs
  const legW2 = Math.round(10 * sc / 2), legH2 = Math.round(6 * sc / 2);
  ctx.fillStyle = blend(primary, "#000000", 0.42);
  const legY = Math.round(y + bH / 2 + stomp);
  ctx.fillRect(x - legW2 - 2, legY, legW2, legH2); ctx.fillRect(x + 2, legY, legW2, legH2);
  // Body
  ctx.fillStyle = blend(primary, "#000000", 0.25);
  ctx.fillRect(x - bW / 2, Math.round(y - bH / 2 + stomp), bW, bH);
  ctx.fillStyle = primary;
  ctx.fillRect(x - bW / 2, Math.round(y - bH / 2 + stomp), bW, bH - 3);
  // Glowing core / chest mark
  ctx.fillStyle = accent;
  ctx.fillRect(x - 7, Math.round(y - bH / 4 + stomp), 14, 10);
  ctx.fillStyle = blend(accent, "#ffffff", 0.5);
  ctx.fillRect(x - 4, Math.round(y - bH / 4 + stomp) + 2, 7, 5);
  // Head
  const headY = Math.round(y - bH / 2 - hH + stomp);
  ctx.fillStyle = primary;
  ctx.fillRect(x - hW / 2, headY, hW, hH);
  ctx.fillStyle = blend(primary, "#ffffff", 0.12);
  ctx.fillRect(x - hW / 2, headY, hW, 4);
  // Massive glowing eyes
  ctx.fillStyle = accent;
  const eyeY = headY + Math.round(hH * 0.38);
  ctx.fillRect(x - Math.round(hW * 0.32), eyeY, 10, 7);
  ctx.fillRect(x + Math.round(hW * 0.08), eyeY, 10, 7);
  ctx.fillStyle = blend(accent, "#ffffff", 0.6);
  ctx.fillRect(x - Math.round(hW * 0.3), eyeY + 1, 4, 3);
  ctx.fillRect(x + Math.round(hW * 0.1), eyeY + 1, 4, 3);
  // Crown
  ctx.fillStyle = "#ffd700";
  ctx.fillRect(x - 22, headY - 14, 9, 14); ctx.fillRect(x - 5, headY - 20, 10, 20); ctx.fillRect(x + 13, headY - 14, 9, 14);
  ctx.fillStyle = accent;
  ctx.fillRect(x - 18, headY - 17, 5, 5); ctx.fillRect(x, headY - 23, 5, 5); ctx.fillRect(x + 14, headY - 17, 5, 5);
  // [COLOSSUS] label in red above name
  ctx.font = "bold 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.strokeStyle = "rgba(8,12,18,0.9)";
  ctx.lineWidth = 3;
  ctx.fillStyle = "#ff2200";
  ctx.strokeText("⚠ COLOSSUS", x, nameY - 14);
  ctx.fillText("⚠ COLOSSUS", x, nameY - 14);
  _mobLabel(entity, x, nameY, "#ffd700", 14);
  drawHealthBar(x - barW / 2, barY, barW, 6, entity.hp, entity.maxHp);
}

function drawCombatFx() {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const now = performance.now();

  for (const fx of state.combatFx) {
    const age = now - fx.createdAt;
    const pct = age / fx.ttl;
    const sx = Math.floor(fx.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(fx.y * TILE_SIZE - state.camera.y + halfH);
    const angle = fx.facing || 0;

    if (fx.kind === "projectile") {
      drawProjectileFx(fx, sx, sy, pct, halfW, halfH);
      drawDamageFx(fx, pct, halfW, halfH);
      continue;
    }

    if (fx.heal) {
      drawDamageFx(fx, pct, halfW, halfH);
      continue;
    }

    const reach = 28 + pct * 8;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(angle);
    ctx.globalAlpha = 1 - pct;
    if (fx.weaponStyle === "saber") {
      // Lightsaber swing — bright glowing arc in the weapon's color
      const color = typeof fx.weaponColor === "string" ? fx.weaponColor : "#67f0ff";
      ctx.lineCap = "round";
      // Outer halo
      ctx.strokeStyle = hexToRgba(color, 0.45);
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(16, 0, reach, -0.6, 0.6);
      ctx.stroke();
      // Mid blade glow
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(16, 0, reach, -0.55, 0.55);
      ctx.stroke();
      // Hot core
      ctx.strokeStyle = "rgba(255,255,255,0.95)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(16, 0, reach, -0.5, 0.5);
      ctx.stroke();
      ctx.lineCap = "butt";
    } else {
      ctx.strokeStyle = fx.hit ? "#ffd166" : "rgba(255, 255, 255, 0.75)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(16, 0, reach, -0.5, 0.5);
      ctx.stroke();
    }
    ctx.restore();

    drawDamageFx(fx, pct, halfW, halfH);
  }
}

function drawProjectileFx(fx, sx, sy, pct, halfW, halfH) {
  const endWorldX = Number.isFinite(fx.endX) ? fx.endX : fx.x + Math.cos(fx.facing || 0) * (fx.range || 6);
  const endWorldY = Number.isFinite(fx.endY) ? fx.endY : fx.y + Math.sin(fx.facing || 0) * (fx.range || 6);
  const endX = endWorldX * TILE_SIZE - state.camera.x + halfW;
  const endY = endWorldY * TILE_SIZE - state.camera.y + halfH;
  const travel = Math.min(1, pct * 1.25);
  const px = sx + (endX - sx) * travel;
  const py = sy + (endY - sy) * travel;
  const angle = Math.atan2(endY - sy, endX - sx);

  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(angle);

  if (fx.projectileKind === "ship_missile") {
    ctx.globalAlpha = Math.max(0, 1 - pct * 0.2);
    // Exhaust trail
    const trailLen = 28;
    const trail = ctx.createLinearGradient(-trailLen, 0, 0, 0);
    trail.addColorStop(0, "rgba(255, 123, 58, 0)");
    trail.addColorStop(0.6, "rgba(255, 200, 80, 0.7)");
    trail.addColorStop(1, "rgba(255, 255, 200, 0.9)");
    ctx.strokeStyle = trail;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-trailLen, 0);
    ctx.lineTo(0, 0);
    ctx.stroke();
    // Missile body
    ctx.fillStyle = "#ff7b3a";
    ctx.fillRect(0, -3, 14, 6);
    ctx.fillStyle = "#ffcf6b";
    ctx.fillRect(10, -2, 6, 4);
    // Nose
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(10, -3);
    ctx.lineTo(10, 3);
    ctx.closePath();
    ctx.fill();
    ctx.lineCap = "butt";
  } else if (fx.projectileKind === "cannonball") {
    ctx.globalAlpha = Math.max(0, 1 - pct * 0.15);
    ctx.fillStyle = "#211b18";
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#75655a";
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (fx.projectileKind === "laser_bolt") {
    const boltColor = typeof fx.weaponColor === "string" ? fx.weaponColor : "#67f0ff";
    const style = fx.weaponStyle || "";
    // Pulse / plasma → fat short bolt. Ion → thinner with crackle. Rail → long streak.
    const length = style === "rail" ? 26 : style === "ion" ? 20 : 18;
    const thick = style === "plasma" ? 6 : style === "rail" ? 3 : 4;
    ctx.globalAlpha = Math.max(0, 1 - pct * 0.25);
    // Outer halo for the bolt
    const halo = ctx.createLinearGradient(-length, 0, length, 0);
    halo.addColorStop(0, hexToRgba(boltColor, 0));
    halo.addColorStop(0.5, hexToRgba(boltColor, 0.9));
    halo.addColorStop(1, hexToRgba(boltColor, 0));
    ctx.strokeStyle = halo;
    ctx.lineWidth = thick + 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-length, 0);
    ctx.lineTo(length, 0);
    ctx.stroke();
    // Core bolt
    ctx.strokeStyle = boltColor;
    ctx.lineWidth = thick;
    ctx.beginPath();
    ctx.moveTo(-length + 4, 0);
    ctx.lineTo(length, 0);
    ctx.stroke();
    // Bright tip
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = Math.max(1, thick - 2);
    ctx.beginPath();
    ctx.moveTo(-length + 8, 0);
    ctx.lineTo(length - 2, 0);
    ctx.stroke();
    ctx.fillStyle = hexToRgba(boltColor, 0.9);
    ctx.beginPath();
    ctx.arc(length - 2, 0, thick - 1, 0, Math.PI * 2);
    ctx.fill();
    if (style === "ion") {
      // Crackle sparks along the bolt
      ctx.strokeStyle = "rgba(255,255,255,0.7)";
      ctx.lineWidth = 1;
      for (let i = -length + 4; i < length - 4; i += 5) {
        const jitter = (Math.sin(i * 17.3 + performance.now() * 0.04) * 3);
        ctx.beginPath();
        ctx.moveTo(i, jitter);
        ctx.lineTo(i + 3, -jitter);
        ctx.stroke();
      }
    }
    ctx.lineCap = "butt";
  } else if (fx.projectileKind === "fireball") {
    const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, 18);
    glow.addColorStop(0, "rgba(255, 209, 102, 0.95)");
    glow.addColorStop(0.45, "rgba(255, 122, 69, 0.72)");
    glow.addColorStop(1, "rgba(255, 69, 44, 0)");
    ctx.globalAlpha = Math.max(0, 1 - pct * 0.35);
    ctx.fillStyle = glow;
    ctx.fillRect(-18, -18, 36, 36);
    ctx.fillStyle = "#ffd166";
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff5d2d";
    ctx.fillRect(-13, -3, 10, 6);
  } else {
    ctx.globalAlpha = 1 - Math.max(0, pct - 0.75) * 4;
    ctx.strokeStyle = "#f4ead3";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(10, 0);
    ctx.stroke();
    ctx.fillStyle = "#d7e4ef";
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(6, -4);
    ctx.lineTo(6, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#8b5a34";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -3);
    ctx.lineTo(-17, 0);
    ctx.lineTo(-12, 3);
    ctx.stroke();
  }

  ctx.restore();

  if (fx.hit && pct > 0.72) {
    ctx.globalAlpha = 1 - pct;
    ctx.strokeStyle = fx.projectileKind === "fireball" ? "#ffb347" : "#ffd166";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(endX, endY - 4, fx.projectileKind === "fireball" ? 22 * pct : 12 * pct, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

function drawDamageFx(fx, pct, halfW, halfH) {
  if (!fx.hit || !fx.targetId) {
    return;
  }

  const target = state.mobs.get(fx.targetId) || state.players.get(fx.targetId);
  const tx = Number.isFinite(fx.endX) ? fx.endX * TILE_SIZE - state.camera.x + halfW : target?.renderX * TILE_SIZE - state.camera.x + halfW;
  const ty = Number.isFinite(fx.endY) ? fx.endY * TILE_SIZE - state.camera.y + halfH : target?.renderY * TILE_SIZE - state.camera.y + halfH;
  if (!Number.isFinite(tx) || !Number.isFinite(ty)) {
    return;
  }

  ctx.globalAlpha = 1 - pct;
  ctx.font = "13px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  if (fx.heal && Number.isFinite(fx.healAmount) && fx.healAmount > 0) {
    ctx.fillStyle = "#86ffb8";
    ctx.fillText(`+${fx.healAmount}`, tx, ty - 22 - pct * 18);
    ctx.globalAlpha = 1;
    return;
  }
  if (fx.shieldHit && Number.isFinite(fx.shieldDamage) && fx.shieldDamage > 0) {
    ctx.fillStyle = "#9ef7ff";
    ctx.fillText(`shield -${fx.shieldDamage}`, tx, ty - 22 - pct * 18);
  } else {
    ctx.fillStyle = fx.blocked ? "#b9d7ff" : "#ffdf7a";
    ctx.fillText(fx.blocked ? `blocked -${fx.damage}` : `-${fx.damage}`, tx, ty - 22 - pct * 18);
  }
  ctx.globalAlpha = 1;
}

function drawSciFiLaserBolt(x, y, angle, pct, cfg, distance) {
  const travel = Math.min(1, pct * 1.25);
  const px = x + Math.cos(angle) * distance * travel;
  const py = y + Math.sin(angle) * distance * travel - 10;
  ctx.strokeStyle = hexToRgba(cfg.color, 0.35);
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(angle) * 12, y + Math.sin(angle) * 12 - 10);
  ctx.lineTo(px, py);
  ctx.stroke();
  ctx.strokeStyle = cfg.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(angle) * 12, y + Math.sin(angle) * 12 - 10);
  ctx.lineTo(px, py);
  ctx.stroke();
  ctx.fillStyle = cfg.color;
  ctx.beginPath();
  ctx.arc(px, py, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineCap = "butt";
}

function drawSciFiRailStreak(x, y, angle, pct, cfg, distance) {
  const travel = Math.min(1, pct * 1.4);
  const px = x + Math.cos(angle) * distance * travel;
  const py = y + Math.sin(angle) * distance * travel - 10;
  const len = 42 + pct * 24;
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(-len, 0, 8, 0);
  grad.addColorStop(0, hexToRgba(cfg.color, 0));
  grad.addColorStop(0.55, cfg.color);
  grad.addColorStop(1, cfg.accent);
  ctx.strokeStyle = grad;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-len, 0);
  ctx.lineTo(8, 0);
  ctx.stroke();
  ctx.fillStyle = cfg.accent;
  ctx.fillRect(4, -2, 6, 4);
  ctx.restore();
}

function drawSciFiHexBarrier(x, y, pct, cfg, rings) {
  for (let i = 0; i < rings; i += 1) {
    const r = 20 + i * 9 + Math.sin(pct * Math.PI + i) * 5;
    ctx.strokeStyle = i % 2 === 0 ? cfg.color : cfg.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let v = 0; v < 6; v += 1) {
      const a = (v / 6) * Math.PI * 2 + pct * 0.4;
      const px = x + Math.cos(a) * r;
      const py = y - 8 + Math.sin(a) * r * 0.72;
      if (v === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  }
}

function drawSciFiIonStorm(x, y, pct, cfg) {
  drawSciFiHexBarrier(x, y, pct, cfg, 1);
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2 + pct * 3;
    const px = x + Math.cos(a) * (28 + pct * 16);
    const py = y - 8 + Math.sin(a) * 18;
    ctx.strokeStyle = cfg.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, py - 22);
    ctx.lineTo(px + Math.sin(a * 5) * 4, py + 8);
    ctx.stroke();
  }
}

function drawSciFiEnergySlash(x, y, angle, pct, cfg) {
  ctx.save();
  ctx.translate(x, y - 8);
  ctx.rotate(angle);
  ctx.strokeStyle = hexToRgba(cfg.color, 0.4);
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(20, 0, 30 + pct * 12, -0.75, 0.75);
  ctx.stroke();
  ctx.strokeStyle = cfg.accent;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(20, 0, 28 + pct * 10, -0.65, 0.65);
  ctx.stroke();
  ctx.strokeStyle = cfg.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(8, -28);
  ctx.lineTo(50, 28);
  ctx.stroke();
  ctx.restore();
}

function drawSciFiOverchargeGrid(x, y, ageMs, pct, cfg) {
  drawConsecration(x, y, ageMs, pct, cfg);
  ctx.save();
  ctx.strokeStyle = hexToRgba(cfg.accent, 0.45);
  ctx.lineWidth = 1;
  const gridR = CONSECRATION_RADIUS_TILES * TILE_SIZE * 0.75;
  for (let gx = -2; gx <= 2; gx += 1) {
    ctx.beginPath();
    ctx.moveTo(x + gx * (gridR / 3), y - gridR * 0.35);
    ctx.lineTo(x + gx * (gridR / 3), y + gridR * 0.35);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - gridR * 0.55, y - 8 + gx * (gridR / 4));
    ctx.lineTo(x + gridR * 0.55, y - 8 + gx * (gridR / 4));
    ctx.stroke();
  }
  ctx.restore();
}

function drawSciFiRepairField(x, y, pct, cfg, big) {
  for (let i = 0; i < (big ? 10 : 6); i += 1) {
    const a = (i / (big ? 10 : 6)) * Math.PI * 2 + pct * 2;
    const px = x + Math.cos(a) * (16 + pct * 22);
    const py = y - 10 + Math.sin(a) * 8 - pct * 20;
    ctx.fillStyle = i % 2 ? cfg.color : cfg.accent;
    ctx.fillRect(px - 2, py - 2, 4, 4);
  }
  drawSpellRing(x, y, (big ? 36 : 24) + pct * 14, cfg.color);
}

function drawSciFiDroneRain(x, y, pct, cfg) {
  for (let i = 0; i < 10; i += 1) {
    const ox = ((i % 5) - 2) * 16;
    const fall = ((pct * 90 + i * 11) % 90) - 45;
    const py = y - 36 + fall;
    ctx.fillStyle = cfg.color;
    ctx.fillRect(x + ox - 3, py, 6, 4);
    ctx.fillStyle = cfg.accent;
    ctx.fillRect(x + ox - 1, py - 3, 2, 2);
  }
  drawSpellRing(x, y, 40, cfg.color);
}

function drawSciFiMineRing(x, y, pct, cfg) {
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const px = x + Math.cos(a) * (14 + pct * 26);
    const py = y + Math.sin(a) * (8 + pct * 12);
    ctx.fillStyle = cfg.color;
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = cfg.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px - 4, py);
    ctx.lineTo(px + 4, py);
    ctx.moveTo(px, py - 4);
    ctx.lineTo(px, py + 4);
    ctx.stroke();
  }
}

function drawTalentSpellFx() {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const now = performance.now();

  for (const fx of state.spellFx) {
    const cfg = getSpellAnimationConfig(fx.spellId);
    const age = now - fx.createdAt;
    const pct = Math.max(0, Math.min(1, age / fx.ttl));
    const caster = state.players.get(fx.casterId);
    const worldX = fx.fixedGround
      ? fx.x
      : Number.isFinite(caster?.renderX)
        ? caster.renderX
        : fx.x;
    const worldY = fx.fixedGround
      ? fx.y
      : Number.isFinite(caster?.renderY)
        ? caster.renderY
        : fx.y;
    const sx = worldX * TILE_SIZE - state.camera.x + halfW;
    const sy = worldY * TILE_SIZE - state.camera.y + halfH;
    const angle = Number.isFinite(fx.facing) ? fx.facing : Number.isFinite(caster?.facing) ? caster.facing : 0;

    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - pct * 0.85);
    switch (cfg.kind) {
      case "bolt":
        drawSpellBolt(sx, sy, angle, pct, cfg, 122);
        break;
      case "arrow":
        drawSpellArrow(sx, sy, angle, pct, cfg, [0], 136);
        break;
      case "pierce":
        drawSpellArrow(sx, sy, angle, pct, cfg, [0], 170);
        drawSpellRing(sx + Math.cos(angle) * 88, sy + Math.sin(angle) * 88, 8 + pct * 20, cfg.accent);
        break;
      case "multi_arrow":
        drawSpellArrow(sx, sy, angle, pct, cfg, [-0.22, 0, 0.22], 126);
        break;
      case "volley":
        drawSpellArrow(sx, sy, angle, pct, cfg, [-0.3, -0.1, 0.1, 0.3], 112);
        break;
      case "arrow_rain":
        drawArrowRain(sx, sy, pct, cfg);
        break;
      case "burst":
        drawSpellBurst(sx, sy, pct, cfg);
        break;
      case "cone":
        drawSpellCone(sx, sy, angle, pct, cfg);
        break;
      case "barrier":
        drawSpellBarrier(sx, sy, pct, cfg, fx.spellId === "divine_shield" ? 4 : 2);
        break;
      case "storm":
        drawSpellStorm(sx, sy, pct, cfg);
        break;
      case "time":
        drawTimeWarp(sx, sy, pct, cfg);
        break;
      case "shield":
        drawShieldBash(sx, sy, angle, pct, cfg);
        break;
      case "fortify":
        drawFortify(sx, sy, pct, cfg);
        break;
      case "sword":
      case "melee":
        drawHolyStrike(sx, sy, angle, pct, cfg);
        break;
      case "ground":
        drawConsecration(sx, sy, age, pct, cfg);
        break;
      case "wrath":
        drawDivineWrath(sx, sy, angle, pct, cfg);
        break;
      case "heal":
      case "heal_big":
        drawHeal(sx, sy, pct, cfg, cfg.kind === "heal_big");
        break;
      case "cry":
        drawBattleCry(sx, sy, angle, pct, cfg);
        break;
      case "trap":
        drawCaltrops(sx, sy, pct, cfg);
        break;
      case "dash":
        drawEvasion(sx, sy, angle, pct, cfg);
        break;
      case "vanish":
        drawCamouflage(sx, sy, pct, cfg);
        break;
      case "smoke":
        drawSmokeBomb(sx, sy, pct, cfg);
        break;
      case "sci_laser":
      case "sci_photon":
      case "sci_cryo_lance":
        drawSciFiLaserBolt(sx, sy, angle, pct, cfg, cfg.kind === "sci_cryo_lance" ? 140 : 122);
        break;
      case "sci_plasma_ring":
        drawSpellBurst(sx, sy, pct, cfg);
        drawSpellRing(sx, sy, 18 + pct * 32, cfg.accent);
        break;
      case "sci_fusion_beam":
        drawSpellCone(sx, sy, angle, pct, cfg);
        ctx.strokeStyle = cfg.accent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 8);
        ctx.lineTo(sx + Math.cos(angle) * 90, sy - 8 + Math.sin(angle) * 90);
        ctx.stroke();
        break;
      case "sci_hex_barrier":
      case "sci_flux_shield":
        drawSciFiHexBarrier(sx, sy, pct, cfg, fx.spellId === "divine_shield" ? 4 : 3);
        break;
      case "sci_dome":
        drawSciFiHexBarrier(sx, sy, pct, cfg, 4);
        drawSpellBarrier(sx, sy, pct, cfg, 2);
        break;
      case "sci_ion_storm":
        drawSciFiIonStorm(sx, sy, pct, cfg);
        break;
      case "sci_phase_pulse":
        drawTimeWarp(sx, sy, pct, cfg);
        drawSpellRing(sx, sy, 30 + pct * 24, cfg.accent);
        break;
      case "sci_kinetic_wave":
        drawShieldBash(sx, sy, angle, pct, cfg);
        drawSpellRing(sx + Math.cos(angle) * 40, sy + Math.sin(angle) * 40 - 8, 12 + pct * 18, cfg.accent);
        break;
      case "sci_plate_stack":
        drawFortify(sx, sy, pct, cfg);
        break;
      case "sci_energy_slash":
        drawSciFiEnergySlash(sx, sy, angle, pct, cfg);
        break;
      case "sci_overcharge_grid":
        drawSciFiOverchargeGrid(sx, sy, age, pct, cfg);
        break;
      case "sci_nova_beam":
        drawDivineWrath(sx, sy, angle, pct, cfg);
        drawSciFiLaserBolt(sx, sy, angle, pct, cfg, 80);
        break;
      case "sci_repair_field":
        drawSciFiRepairField(sx, sy, pct, cfg, false);
        break;
      case "sci_repair_burst":
        drawSciFiRepairField(sx, sy, pct, cfg, true);
        break;
      case "sci_sonic_pulse":
        drawBattleCry(sx, sy, angle, pct, cfg);
        break;
      case "sci_rail_streak":
      case "sci_pierce_beam":
        drawSciFiRailStreak(sx, sy, angle, pct, cfg, cfg.kind === "sci_pierce_beam" ? 170 : 136);
        if (cfg.kind === "sci_pierce_beam") {
          drawSpellRing(sx + Math.cos(angle) * 88, sy + Math.sin(angle) * 88, 10 + pct * 16, cfg.accent);
        }
        break;
      case "sci_drone_rain":
        drawSciFiDroneRain(sx, sy, pct, cfg);
        break;
      case "sci_mine_ring":
        drawSciFiMineRing(sx, sy, pct, cfg);
        break;
      case "sci_afterimage":
        drawEvasion(sx, sy, angle, pct, cfg);
        break;
      case "sci_cloak_hex":
        drawCamouflage(sx, sy, pct, cfg);
        drawSciFiHexBarrier(sx, sy, pct, cfg, 2);
        break;
      case "sci_tri_laser":
        drawSciFiLaserBolt(sx, sy, angle - 0.22, pct, cfg, 110);
        drawSciFiLaserBolt(sx, sy, angle, pct, cfg, 126);
        drawSciFiLaserBolt(sx, sy, angle + 0.22, pct, cfg, 110);
        break;
      case "sci_ion_smoke":
        drawSmokeBomb(sx, sy, pct, cfg);
        for (let i = 0; i < 4; i += 1) {
          const a = (i / 4) * Math.PI * 2;
          ctx.strokeStyle = cfg.accent;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sx + Math.cos(a) * 16, sy - 8 + Math.sin(a) * 10);
          ctx.lineTo(sx + Math.cos(a) * 28, sy - 8 + Math.sin(a) * 16);
          ctx.stroke();
        }
        break;
      case "sci_pulse_volley":
        drawSciFiRailStreak(sx, sy, angle - 0.12, pct, cfg, 90);
        drawSciFiRailStreak(sx, sy, angle, pct, cfg, 100);
        drawSciFiRailStreak(sx, sy, angle + 0.12, pct, cfg, 90);
        break;
      default:
        drawSpellBurst(sx, sy, pct, cfg);
        break;
    }
    ctx.restore();
  }
}

function drawSpellRing(x, y, radius, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - 8, radius, 0, Math.PI * 2);
  ctx.stroke();
}

function drawSpellBolt(x, y, angle, pct, cfg, distance) {
  const travel = Math.min(1, pct * 1.2);
  const px = x + Math.cos(angle) * distance * travel;
  const py = y + Math.sin(angle) * distance * travel - 10;
  const glow = ctx.createRadialGradient(px, py, 2, px, py, 18);
  glow.addColorStop(0, cfg.accent);
  glow.addColorStop(0.45, cfg.color);
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(px - 18, py - 18, 36, 36);
  ctx.strokeStyle = cfg.color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(angle) * 16, y + Math.sin(angle) * 16 - 10);
  ctx.lineTo(px, py);
  ctx.stroke();
}

function drawSpellArrow(x, y, angle, pct, cfg, offsets, distance) {
  for (const offset of offsets) {
    const a = angle + offset;
    const travel = Math.min(1, pct * 1.35);
    const px = x + Math.cos(a) * distance * travel;
    const py = y + Math.sin(a) * distance * travel - 10;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a);
    ctx.strokeStyle = cfg.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.lineTo(10, 0);
    ctx.stroke();
    ctx.fillStyle = cfg.color;
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(6, -5);
    ctx.lineTo(6, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawSpellBurst(x, y, pct, cfg) {
  for (let i = 0; i < 3; i += 1) {
    drawSpellRing(x, y, 12 + pct * (24 + i * 14), i === 0 ? cfg.accent : cfg.color);
  }
}

function drawSpellCone(x, y, angle, pct, cfg) {
  ctx.save();
  ctx.translate(x, y - 8);
  ctx.rotate(angle);
  ctx.fillStyle = cfg.color;
  ctx.globalAlpha *= 0.34;
  ctx.beginPath();
  ctx.moveTo(12, 0);
  ctx.arc(12, 0, 112 * pct, -0.42, 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha *= 1.8;
  ctx.strokeStyle = cfg.accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

function drawSpellBarrier(x, y, pct, cfg, rings) {
  for (let i = 0; i < rings; i += 1) {
    drawSpellRing(x, y, 22 + i * 7 + Math.sin(pct * Math.PI) * 8, i % 2 === 0 ? cfg.color : cfg.accent);
  }
}

function drawSpellStorm(x, y, pct, cfg) {
  drawSpellRing(x, y, 42 + pct * 18, cfg.color);
  for (let i = 0; i < 12; i += 1) {
    const ox = ((i % 4) - 1.5) * 24;
    const fall = ((pct * 72 + i * 11) % 72) - 36;
    ctx.strokeStyle = i % 2 ? cfg.color : cfg.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + ox - 6, y - 64 + fall);
    ctx.lineTo(x + ox + 4, y - 42 + fall);
    ctx.stroke();
  }
}

function drawTimeWarp(x, y, pct, cfg) {
  for (let i = 0; i < 4; i += 1) {
    ctx.strokeStyle = i % 2 ? cfg.color : cfg.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y - 8, 24 + pct * 44, 10 + i * 8, pct * Math.PI * 2 + i, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawShieldBash(x, y, angle, pct, cfg) {
  ctx.save();
  ctx.translate(x, y - 8);
  ctx.rotate(angle);
  ctx.fillStyle = cfg.color;
  ctx.globalAlpha *= 0.55;
  ctx.fillRect(20 + pct * 28, -18, 14, 36);
  ctx.strokeStyle = cfg.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(18 + pct * 34, 0, 26, -0.9, 0.9);
  ctx.stroke();
  ctx.restore();
}

function drawFortify(x, y, pct, cfg) {
  for (let i = 0; i < 5; i += 1) {
    ctx.fillStyle = i % 2 ? cfg.color : cfg.accent;
    const ox = (i - 2) * 10;
    ctx.fillRect(x + ox - 4, y - 8 - pct * 20, 8, 28);
  }
  drawSpellRing(x, y, 26 + pct * 8, cfg.color);
}

function drawHolyStrike(x, y, angle, pct, cfg) {
  ctx.save();
  ctx.translate(x, y - 8);
  ctx.rotate(angle);
  ctx.strokeStyle = cfg.accent;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(26, 0, 34 + pct * 10, -0.8 + pct * 0.5, 0.8 + pct * 0.5);
  ctx.stroke();
  ctx.strokeStyle = cfg.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, -34);
  ctx.lineTo(54, 34);
  ctx.stroke();
  ctx.restore();
}

function drawConsecration(x, y, ageMs, pct, cfg) {
  const radiusPx = CONSECRATION_RADIUS_TILES * TILE_SIZE;
  const rx = radiusPx * 0.92;
  const ry = radiusPx * 0.48;
  const pulse = 0.5 + 0.5 * Math.sin(ageMs * 0.007 + pct * 4);
  const baseAlpha = Math.max(0.12, 0.42 * (1 - pct * 0.55) + pulse * 0.12);

  ctx.save();
  ctx.translate(x, y + TILE_SIZE * 0.08);
  ctx.globalCompositeOperation = "lighter";

  const floorGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  floorGlow.addColorStop(0, hexWithAlpha(cfg.accent, baseAlpha + 0.18));
  floorGlow.addColorStop(0.45, hexWithAlpha(cfg.color, baseAlpha * 0.85));
  floorGlow.addColorStop(1, hexWithAlpha(cfg.color, 0));

  ctx.fillStyle = floorGlow;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = hexWithAlpha(cfg.accent, 0.35 + pulse * 0.35);
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx * 0.88, ry * 0.82, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  const inner = ctx.createRadialGradient(0, 0, 0, 0, 0, rx * 0.35);
  inner.addColorStop(0, hexWithAlpha("#ffffff", 0.15 + pulse * 0.12));
  inner.addColorStop(1, hexWithAlpha(cfg.accent, 0));
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx * 0.34, ry * 0.22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function hexWithAlpha(hex, a) {
  const h = String(hex).replace("#", "");
  if (h.length !== 6) {
    return `rgba(255,215,0,${Math.max(0, Math.min(1, a))})`;
  }
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a))})`;
}

function drawDivineWrath(x, y, angle, pct, cfg) {
  drawSpellCone(x, y, angle, pct, cfg);
  for (let i = 0; i < 3; i += 1) {
    const ox = Math.cos(angle) * (34 + i * 22);
    const oy = Math.sin(angle) * (34 + i * 22);
    ctx.strokeStyle = cfg.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + ox, y - 72 + oy);
    ctx.lineTo(x + ox - 10, y - 12 + oy);
    ctx.stroke();
  }
}

function drawHeal(x, y, pct, cfg, big) {
  drawSpellRing(x, y, (big ? 34 : 24) + pct * 18, cfg.color);
  const count = big ? 8 : 5;
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2;
    const px = x + Math.cos(a) * (18 + pct * 18);
    const py = y - 8 + Math.sin(a) * 10 - pct * 30;
    ctx.strokeStyle = i % 2 ? cfg.color : cfg.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px - 5, py);
    ctx.lineTo(px + 5, py);
    ctx.moveTo(px, py - 5);
    ctx.lineTo(px, py + 5);
    ctx.stroke();
  }
}

function drawBattleCry(x, y, angle, pct, cfg) {
  drawSpellRing(x, y, 22 + pct * 46, cfg.color);
  ctx.save();
  ctx.translate(x, y - 20);
  ctx.rotate(angle);
  ctx.strokeStyle = cfg.accent;
  ctx.lineWidth = 3;
  for (let i = -1; i <= 1; i += 1) {
    ctx.beginPath();
    ctx.arc(20, i * 10, 16 + pct * 32, -0.45, 0.45);
    ctx.stroke();
  }
  ctx.restore();
}

function drawArrowRain(x, y, pct, cfg) {
  for (let i = 0; i < 12; i += 1) {
    const ox = ((i % 6) - 2.5) * 18;
    const fall = ((pct * 96 + i * 13) % 96) - 48;
    drawSpellArrow(x + ox, y - 38 + fall, Math.PI / 2, 0.7, cfg, [0], 34);
  }
  drawSpellRing(x, y, 46, cfg.color);
}

function drawCaltrops(x, y, pct, cfg) {
  for (let i = 0; i < 7; i += 1) {
    const a = (i / 7) * Math.PI * 2;
    const px = x + Math.cos(a) * (12 + pct * 28);
    const py = y + Math.sin(a) * (7 + pct * 15);
    ctx.strokeStyle = i % 2 ? cfg.color : cfg.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px - 5, py + 4);
    ctx.lineTo(px, py - 7);
    ctx.lineTo(px + 5, py + 4);
    ctx.stroke();
  }
}

function drawEvasion(x, y, angle, pct, cfg) {
  for (let i = 0; i < 4; i += 1) {
    const back = 18 + i * 10 + pct * 30;
    ctx.strokeStyle = i % 2 ? cfg.color : cfg.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(angle) * back, y - 8 - Math.sin(angle) * back);
    ctx.lineTo(x - Math.cos(angle) * (back + 18), y - 8 - Math.sin(angle) * (back + 18));
    ctx.stroke();
  }
}

function drawCamouflage(x, y, pct, cfg) {
  ctx.globalAlpha *= 0.7;
  drawSpellRing(x, y, 34 + Math.sin(pct * Math.PI) * 12, cfg.color);
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + pct * 2;
    ctx.fillStyle = i % 2 ? cfg.color : cfg.accent;
    ctx.fillRect(x + Math.cos(a) * 24 - 3, y - 8 + Math.sin(a) * 18 - 3, 6, 6);
  }
}

function drawSmokeBomb(x, y, pct, cfg) {
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    const r = 12 + pct * (20 + i * 2);
    const px = x + Math.cos(a) * r;
    const py = y - 8 + Math.sin(a) * r * 0.6;
    const smoke = ctx.createRadialGradient(px, py, 2, px, py, 18);
    smoke.addColorStop(0, cfg.accent);
    smoke.addColorStop(1, "rgba(119,119,102,0)");
    ctx.fillStyle = smoke;
    ctx.fillRect(px - 18, py - 18, 36, 36);
  }
}

function drawLevelUpFx() {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const now = performance.now();

  for (const fx of state.levelUpFx) {
    const age = now - fx.createdAt;
    if (age < 0) {
      continue;
    }
    const pct = Math.min(1, age / fx.ttl);
    const originX = fx.x * TILE_SIZE - state.camera.x + halfW;
    const originY = fx.y * TILE_SIZE - state.camera.y + halfH;
    ctx.save();
    ctx.globalAlpha = 1 - pct;
    for (const particle of fx.particles) {
      const px = originX + particle.vx * pct;
      const py = originY + particle.vy * pct + pct * pct * 34;
      ctx.fillStyle = particle.color;
      ctx.fillRect(px - 2, py - 2, 4, 4);
    }
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(originX, originY, 14 + pct * 36, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function drawHealthBar(x, y, w, h, hp, maxHp) {
  const pct = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
  ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = "#481b24";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = pct > 0.5 ? "#6ee36f" : pct > 0.25 ? "#ffd166" : "#f26d6d";
  ctx.fillRect(x, y, Math.round(w * pct), h);
}

function pixel(originX, originY, x, y, w, h, color, scale) {
  ctx.fillStyle = color;
  ctx.fillRect(originX + x * scale, originY + y * scale, w * scale, h * scale);
}

function scatterPixels(sx, sy, tx, ty, color, count, size) {
  ctx.fillStyle = color;
  for (let i = 0; i < count; i += 1) {
    const x = (hash2(tx, ty, i) * (TILE_SIZE - size)) | 0;
    const y = (hash2(tx, ty, i + 20) * (TILE_SIZE - size)) | 0;
    ctx.fillRect(sx + x, sy + y, size, size);
  }
}

function drawInteriorTile(tile, sx, sy, tx, ty) {
  const colors = getTileColors(tile);

  if (tile === TILE.WALL) {
    ctx.fillStyle = "#2b2630";
    ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
    ctx.fillStyle = "#5d4b46";
    ctx.fillRect(sx, sy + 8, TILE_SIZE, 24);
    ctx.fillStyle = "#7b655b";
    ctx.fillRect(sx, sy + 10, TILE_SIZE, 4);
    ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
    ctx.fillRect(sx, sy + 28, TILE_SIZE, 4);
    return;
  }

  ctx.fillStyle = tile === TILE.CARPET ? colors[0] : "#9d7954";
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);

  if (tile === TILE.FLOOR) {
    ctx.fillStyle = "#b48b60";
    ctx.fillRect(sx, sy + 2, TILE_SIZE, 2);
    ctx.fillRect(sx, sy + 14, TILE_SIZE, 2);
    ctx.fillRect(sx, sy + 26, TILE_SIZE, 2);
    ctx.fillStyle = "rgba(73, 45, 26, 0.28)";
    ctx.fillRect(sx + 2, sy, 2, TILE_SIZE);
    return;
  }

  if (tile === TILE.DOOR) {
    ctx.fillStyle = "#9d7954";
    ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
    ctx.fillStyle = "#4e2d1b";
    ctx.fillRect(sx + 7, sy + 4, 18, 25);
    ctx.fillStyle = "#c89338";
    ctx.fillRect(sx + 21, sy + 16, 3, 3);
    return;
  }

  if (tile === TILE.CARPET) {
    ctx.fillStyle = colors[1];
    ctx.fillRect(sx + 3, sy + 3, TILE_SIZE - 6, TILE_SIZE - 6);
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx + 7, sy + 7, TILE_SIZE - 14, TILE_SIZE - 14);
    return;
  }

  if (tile === TILE.STAIRS) {
    // Indoor staircase climbing north: light treads at the top, dark below.
    const steps = 5;
    for (let i = 0; i < steps; i += 1) {
      ctx.fillStyle = blend("#5e3a1c", "#e2b378", i / (steps - 1));
      ctx.fillRect(sx + 4, sy + TILE_SIZE - (i + 1) * (TILE_SIZE / steps), TILE_SIZE - 8, TILE_SIZE / steps - 1);
    }
    ctx.fillStyle = "#46280f";
    ctx.fillRect(sx + 2, sy, 3, TILE_SIZE);
    ctx.fillRect(sx + TILE_SIZE - 5, sy, 3, TILE_SIZE);
    // Banister knobs
    ctx.fillStyle = "#caa05e";
    ctx.beginPath();
    ctx.arc(sx + 3.5, sy + TILE_SIZE - 3, 2.5, 0, Math.PI * 2);
    ctx.arc(sx + TILE_SIZE - 3.5, sy + TILE_SIZE - 3, 2.5, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (tile === TILE.BED) {
    drawEllipseShadow(sx + 4, sy + 23, 24, 6, 0.24);
    ctx.fillStyle = "#5e3b28";
    ctx.fillRect(sx + 4, sy + 6, 24, 22);
    ctx.fillStyle = colors[1];
    ctx.fillRect(sx + 6, sy + 8, 20, 17);
    ctx.fillStyle = "#eef2df";
    ctx.fillRect(sx + 7, sy + 9, 18, 6);
    return;
  }

  if (tile === TILE.TABLE) {
    drawEllipseShadow(sx + 4, sy + 22, 24, 7, 0.25);
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx + 7, sy + 19, 4, 9);
    ctx.fillRect(sx + 21, sy + 19, 4, 9);
    ctx.fillStyle = colors[1];
    ctx.fillRect(sx + 5, sy + 9, 22, 13);
    ctx.fillStyle = "#d2a963";
    ctx.fillRect(sx + 10, sy + 12, 5, 3);
    return;
  }

  if (tile === TILE.CHAIR) {
    drawEllipseShadow(sx + 6, sy + 24, 20, 5, 0.2);
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx + 8, sy + 20, 4, 8);
    ctx.fillRect(sx + 18, sy + 20, 4, 8);
    ctx.fillStyle = colors[1];
    ctx.fillRect(sx + 9, sy + 8, 12, 16);
    ctx.fillStyle = colors[0];
    ctx.fillRect(sx + 14, sy + 4, 2, 6);
    return;
  }

  if (tile === TILE.CHEST) {
    drawEllipseShadow(sx + 8, sy + 26, 16, 5, 0.22);
    ctx.fillStyle = colors[0];
    ctx.fillRect(sx + 7, sy + 15, 18, 15);
    ctx.fillStyle = colors[1];
    ctx.fillRect(sx + 9, sy + 9, 14, 9);
    ctx.strokeStyle = "rgba(40,24,10,0.55)";
    ctx.lineWidth = 1;
    ctx.strokeRect(sx + 7, sy + 15, 18, 15);
    ctx.strokeRect(sx + 9, sy + 9, 14, 9);
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx + 13, sy + 11, 6, 4);
    return;
  }

  if (tile === TILE.HOME_TREE) {
    const t = performance.now() / 1000;
    const bob = Math.sin(t * 2.6) * 1.1;
    const glimmer = 0.38 + Math.sin(t * 5.4) * 0.22;
    ctx.fillStyle = "#9d7954";
    ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
    drawEllipseShadow(sx + 9, sy + 28, 14, 4, 0.18);
    ctx.save();
    ctx.translate(sx + 16 + bob * 0.22, sy + 28);
    ctx.fillStyle = "#5b3b26";
    ctx.fillRect(-2, -11, 4, 11);
    ctx.fillStyle = `rgba(47, 122, 72, ${0.82 + glimmer * 0.18})`;
    ctx.beginPath();
    ctx.arc(0, -17 + bob * 0.28, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(120, 210, 150, 0.55)";
    ctx.beginPath();
    ctx.arc(-3, -19 + bob * 0.32, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(20,40,24,0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = `rgba(200, 255, 220, ${0.15 + glimmer * 0.35})`;
    ctx.beginPath();
    ctx.arc(2, -14, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  if (tile === TILE.SHELF) {
    drawEllipseShadow(sx + 5, sy + 24, 22, 6, 0.24);
    ctx.fillStyle = colors[2];
    ctx.fillRect(sx + 5, sy + 8, 22, 21);
    ctx.fillStyle = colors[1];
    ctx.fillRect(sx + 7, sy + 10, 18, 4);
    ctx.fillRect(sx + 7, sy + 18, 18, 4);
    ctx.fillStyle = "#e4c26a";
    ctx.fillRect(sx + 10, sy + 6, 4, 4);
    ctx.fillStyle = "#c85b5b";
    ctx.fillRect(sx + 18, sy + 15, 5, 5);
    ctx.fillStyle = "#8fe388";
    ctx.fillRect(sx + 10, sy + 23, 6, 4);
    return;
  }

  if (tile === TILE.FIREPLACE) {
    const time = performance.now() / 1000;
    const flicker = 0.7 + Math.sin(time * 9.3) * 0.15 + Math.sin(time * 14.7) * 0.1;
    // Stone surround
    ctx.fillStyle = "#3a2820";
    ctx.fillRect(sx + 3, sy + 4, 26, 26);
    ctx.fillStyle = "#5a4030";
    ctx.fillRect(sx + 5, sy + 6, 22, 22);
    // Firebox opening
    ctx.fillStyle = "#120808";
    ctx.fillRect(sx + 7, sy + 10, 18, 16);
    // Logs
    ctx.fillStyle = "#3a1808";
    ctx.fillRect(sx + 9, sy + 22, 14, 4);
    ctx.fillStyle = "#5a2810";
    ctx.fillRect(sx + 11, sy + 22, 10, 3);
    // Flames
    ctx.fillStyle = `rgba(255,${Math.round(100 * flicker)},0,${0.85 * flicker})`;
    ctx.beginPath();
    ctx.ellipse(sx + 16, sy + 18, 5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255,${Math.round(160 * flicker)},0,${0.7 * flicker})`;
    ctx.beginPath();
    ctx.ellipse(sx + 12, sy + 19, 3, 5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(sx + 20, sy + 19, 3, 5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255,230,180,${0.6 * flicker})`;
    ctx.beginPath();
    ctx.ellipse(sx + 16, sy + 17, 3, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Mantle
    ctx.fillStyle = "#6a5040";
    ctx.fillRect(sx + 3, sy + 8, 26, 4);
    ctx.fillStyle = "#8a6858";
    ctx.fillRect(sx + 3, sy + 8, 26, 2);
    return;
  }
}

function drawGroundPatch(tile, sx, sy, tx, ty, colors) {
  const shade = hash2(tx, ty, 31);
  ctx.fillStyle = shade > 0.56 ? colors[0] : blend(colors[0], "#000000", 0.04);
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);

  if (shade > 0.42) {
    ctx.fillStyle = colors[1];
    ctx.fillRect(sx + 5, sy + 7, 8, 2);
    ctx.fillRect(sx + 19, sy + 21, 7, 2);
  }

  if ((tile === TILE.GRASS || tile === TILE.DARK_GRASS) && hash2(tx, ty, 95) > 0.72) {
    drawGrassTuft(sx + 7 + ((hash2(tx, ty, 96) * 16) | 0), sy + 8 + ((hash2(tx, ty, 97) * 14) | 0), tile === TILE.DARK_GRASS ? "#254a38" : "#35723d");
  }
}

function drawGrassTuft(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y + 2, 2, 5);
  ctx.fillRect(x + 3, y, 2, 7);
  ctx.fillRect(x + 6, y + 3, 2, 4);
}

function drawFlowerPatch(sx, sy, tx, ty) {
  const colors = ["#f2d46f", "#ffffff", "#de6f99"];
  for (let i = 0; i < 5; i += 1) {
    const x = sx + 6 + ((hash2(tx, ty, i + 161) * 19) | 0);
    const y = sy + 7 + ((hash2(tx, ty, i + 171) * 17) | 0);
    ctx.fillStyle = "#35723d";
    ctx.fillRect(x, y + 2, 2, 4);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(x - 1, y, 3, 3);
  }
}

function drawPath(sx, sy, tx, ty, colors) {
  // Mortar base
  ctx.fillStyle = colors[0];
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);

  // Staggered cobblestone blocks (3 per row, 2px mortar gaps)
  const sW = 10; const sH = 7; const gap = 2; const step = sW + gap;
  for (let row = 0; row < 4; row++) {
    const by = sy + 2 + row * (sH + gap);
    if (by + sH > sy + TILE_SIZE) break;
    const shift = row % 2 === 0 ? 0 : 6;
    for (let col = -1; col < 4; col++) {
      const bx = sx + col * step + shift;
      const x1 = Math.max(bx, sx);
      const x2 = Math.min(bx + sW, sx + TILE_SIZE);
      if (x2 <= x1) continue;
      ctx.fillStyle = hash2(tx + col * 7, ty + row * 3, 701) > 0.5 ? colors[1] : blend(colors[0], colors[1], 0.65);
      ctx.fillRect(x1, by, x2 - x1, sH);
      ctx.fillStyle = "rgba(255,255,255,0.10)";
      ctx.fillRect(x1, by, x2 - x1, 1);
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(x1, by + sH - 1, x2 - x1, 1);
    }
  }

  // Curb edges where path meets soft ground
  const soft = new Set([TILE.GRASS, TILE.DARK_GRASS, TILE.FLOWERS, TILE.SAND, TILE.SNOW]);
  if (soft.has(getTile(tx, ty - 1))) { ctx.fillStyle = colors[2]; ctx.fillRect(sx, sy, TILE_SIZE, 2); }
  if (soft.has(getTile(tx, ty + 1))) { ctx.fillStyle = colors[2]; ctx.fillRect(sx, sy + TILE_SIZE - 2, TILE_SIZE, 2); }
  if (soft.has(getTile(tx - 1, ty))) { ctx.fillStyle = colors[2]; ctx.fillRect(sx, sy, 2, TILE_SIZE); }
  if (soft.has(getTile(tx + 1, ty))) { ctx.fillStyle = colors[2]; ctx.fillRect(sx + TILE_SIZE - 2, sy, 2, TILE_SIZE); }
}

function drawWater(sx, sy, tx, ty, colors) {
  const mid = colors[0];
  const light = colors[1];
  const deep = colors[2] || "#0f3d5c";

  // Base water with a soft top-to-bottom depth gradient.
  ctx.fillStyle = mid;
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
  ctx.fillStyle = deep;
  ctx.globalAlpha = 0.35;
  ctx.fillRect(sx, sy + TILE_SIZE - 12, TILE_SIZE, 12);
  ctx.globalAlpha = 1;

  // Irregular depth mottling so the surface isn't a flat colour.
  ctx.fillStyle = deep;
  ctx.globalAlpha = 0.28;
  ctx.fillRect(sx + ((hash2(tx, ty, 11) * 18) | 0), sy + ((hash2(tx, ty, 12) * 14) | 0), 11, 8);
  ctx.globalAlpha = 1;

  // Short, broken, jittered wavelet glints (not full-width straight lines).
  ctx.fillStyle = light;
  for (let i = 0; i < 2; i += 1) {
    const wx = sx + 2 + ((hash2(tx, ty, 21 + i) * 16) | 0);
    const wy = sy + 5 + i * 12 + ((hash2(tx, ty, 31 + i) * 4) | 0);
    const wlen = 5 + ((hash2(tx, ty, 41 + i) * 7) | 0);
    ctx.globalAlpha = 0.16;
    ctx.fillRect(wx, wy, wlen, 1);
  }
  ctx.globalAlpha = 1;

  // Foam along the shoreline (edges that touch non-water tiles).
  ctx.fillStyle = "rgba(210, 236, 246, 0.5)";
  if (getTile(tx, ty - 1) !== TILE.WATER) ctx.fillRect(sx, sy, TILE_SIZE, 3);
  if (getTile(tx, ty + 1) !== TILE.WATER) ctx.fillRect(sx, sy + TILE_SIZE - 3, TILE_SIZE, 3);
  if (getTile(tx - 1, ty) !== TILE.WATER) ctx.fillRect(sx, sy, 3, TILE_SIZE);
  if (getTile(tx + 1, ty) !== TILE.WATER) ctx.fillRect(sx + TILE_SIZE - 3, sy, 3, TILE_SIZE);
}

/**
 * Subtle animated wave overlay drawn live over the (cached) water tiles. Gentle
 * drifting crests fade in and out so only a sparse few show at any moment —
 * realistic motion without busy animation. Skipped in space/dungeon themes.
 */
function drawWaterShimmer(minTileX, maxTileX, minTileY, maxTileY) {
  if (
    state.worldTheme === SCI_FI_THEME ||
    state.worldTheme === ALIEN_THEME ||
    state.worldTheme === DUNGEON_THEME
  ) {
    return;
  }
  const t = performance.now() / 1000;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  for (let ty = minTileY; ty < maxTileY; ty += 1) {
    for (let tx = minTileX; tx < maxTileX; tx += 1) {
      // Crest test first: it skips ~3/4 of tiles before the tile lookup.
      const phase = Math.sin(t * 0.9 + tx * 0.6 + ty * 0.45);
      if (phase < 0.55) continue; // only crest moments → sparse and gentle
      if (getTile(tx, ty) !== TILE.WATER) continue;
      const sx = tx * TILE_SIZE - state.camera.x + halfW;
      const sy = ty * TILE_SIZE - state.camera.y + halfH;
      const level = Math.min(WATER_SHIMMER_STYLES.length - 1, ((phase - 0.55) / 0.45) * WATER_SHIMMER_STYLES.length | 0);
      const yoff = 6 + (((Math.sin(t * 0.8 + tx * 0.5) * 0.5) + 0.5) * 16 | 0);
      ctx.fillStyle = WATER_SHIMMER_STYLES[level];
      ctx.fillRect(sx + 5, sy + yoff, 14, 2);
    }
  }
}

// 12 pre-built shimmer colours (alpha up to 0.18): no new string per crest per frame.
var WATER_SHIMMER_STYLES = Array.from({ length: 12 }, (_, i) => `rgba(224, 242, 250, ${(((i + 0.5) / 12) * 0.18).toFixed(3)})`);

function drawCoveredBuildingGround(sx, sy, tx, ty) {
  const colors = getTileColors(TILE.GRASS);
  ctx.fillStyle = colors[0];
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
  scatterPixels(sx, sy, tx, ty, colors[1], 2, 2);
}

function drawForestFloor(sx, sy, tx, ty) {
  const frost = isNearTile(tx, ty, TILE.SNOW);
  const ember = tx > 80 && ty < -70;
  const base = frost ? "#2a4a4e" : ember ? "#1e2c1a" : "#253c2a";
  const mid = frost ? "#3a6468" : ember ? "#2a3c24" : "#315432";
  const detail = frost ? "#4a7c7a" : ember ? "#3a4c30" : "#3e6840";
  const moss = frost ? "#5a8a82" : ember ? "#4a5c3a" : "#4e7848";

  ctx.fillStyle = base;
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);

  ctx.fillStyle = mid;
  ctx.fillRect(sx + 4, sy + 4, 24, 24);

  const r1 = hash2(tx, ty, 601);
  const r2 = hash2(tx, ty, 602);
  const r3 = hash2(tx, ty, 603);
  const r4 = hash2(tx, ty, 604);

  if (r1 > 0.3) {
    ctx.fillStyle = detail;
    ctx.fillRect(sx + (r1 * 20 | 0), sy + (r2 * 20 | 0), 6, 2);
  }
  if (r3 > 0.4) {
    ctx.fillStyle = moss;
    ctx.fillRect(sx + (r3 * 18 | 0) + 4, sy + (r4 * 18 | 0) + 4, 4, 4);
  }
  if (r2 > 0.55) {
    ctx.fillStyle = detail;
    ctx.fillRect(sx + (r4 * 22 | 0) + 2, sy + (r1 * 14 | 0) + 10, 3, 5);
    ctx.fillRect(sx + (r4 * 22 | 0) + 5, sy + (r1 * 14 | 0) + 8, 3, 3);
  }
  if (hash2(tx, ty, 605) > 0.72) {
    ctx.fillStyle = blend(moss, "#ffffff", 0.1);
    ctx.fillRect(sx + (hash2(tx, ty, 606) * 22 | 0) + 2, sy + (hash2(tx, ty, 607) * 22 | 0) + 2, 2, 6);
  }
}

function drawWorldAssets(minTileX, maxTileX, minTileY, maxTileY) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;

  if (state.worldTheme === SCI_FI_THEME) {
    for (let ty = minTileY; ty <= maxTileY; ty += 1) {
      for (let tx = minTileX; tx <= maxTileX; tx += 1) {
        const tile = getTile(tx, ty);
        const sx = Math.floor(tx * TILE_SIZE - state.camera.x + halfW);
        const sy = Math.floor(ty * TILE_SIZE - state.camera.y + halfH);
        if ((tile === TILE.METAL || tile === TILE.WALKWAY) && hash2(tx, ty, 801) > 0.96) {
          drawSciFiPanelLight(sx, sy, tx, ty);
        } else if (tile === TILE.ENERGY && hash2(tx, ty, 802) > 0.7) {
          drawSciFiBeacon(sx, sy, tx, ty);
        }
      }
    }
    return;
  }

  for (let ty = minTileY; ty <= maxTileY; ty += 1) {
    for (let tx = minTileX; tx <= maxTileX; tx += 1) {
      const tile = getTile(tx, ty);
      const sx = Math.floor(tx * TILE_SIZE - state.camera.x + halfW);
      const sy = Math.floor(ty * TILE_SIZE - state.camera.y + halfH);

      if ((tile === TILE.GRASS || tile === TILE.DARK_GRASS) && hash2(tx, ty, 501) > 0.93) {
        drawCuratedBush(sx, sy, tx, ty, tile === TILE.DARK_GRASS);
      } else if ((tile === TILE.STONE || tile === TILE.SAND || tile === TILE.SNOW) && hash2(tx, ty, 502) > 0.9) {
        drawCuratedRock(sx, sy, tx, ty, tile === TILE.SAND);
      } else if (tile === TILE.PATH && hash2(tx, ty, 503) > 0.985) {
        drawCuratedSign(sx, sy);
      } else if ((tile === TILE.PATH || tile === TILE.COBBLE) && hash2(tx, ty, 505) > 0.96) {
        drawTownLampPost(sx, sy, tx, ty);
      } else if (tile === TILE.FLOWERS) {
        // Potted plants / decorative shrubs on flower strips alongside roads
        const roadTile = (t) => t === TILE.PATH || t === TILE.DIRT || t === TILE.COBBLE || t === TILE.STONE_ROAD;
        const nearPath = roadTile(getTile(tx - 1, ty)) || roadTile(getTile(tx + 1, ty)) ||
                         roadTile(getTile(tx, ty - 1)) || roadTile(getTile(tx, ty + 1));
        if (nearPath && hash2(tx, ty, 504) > 0.55) {
          drawTownPlanter(sx, sy, tx, ty);
        }
      } else if ((tile === TILE.GRASS || tile === TILE.FLOWERS) && hash2(tx, ty, 506) > 0.985) {
        drawCuteCritter(sx, sy, tx, ty);
      }
    }
  }
}

function drawTownLampPost(sx, sy, tx, ty) {
  const pulse = 0.5 + Math.sin(performance.now() * 0.003 + hash2(tx, ty, 507) * Math.PI * 2) * 0.5;
  const px = sx + 15;
  const py = sy + 4;
  ctx.save();
  drawEllipseShadow(px + 1, sy + 28, 10, 4, 0.28);
  ctx.fillStyle = "#3c2a1a";
  ctx.fillRect(px, py, 3, 24);
  ctx.fillStyle = "#5a4026";
  ctx.fillRect(px, py, 1, 24);
  ctx.fillStyle = "#c8a060";
  ctx.fillRect(px - 3, py + 1, 9, 3);
  ctx.fillStyle = "#ffd890";
  ctx.fillRect(px - 2, py + 3, 7, 5);
  ctx.globalAlpha = 0.2 + pulse * 0.2;
  ctx.fillStyle = "#ffe6a6";
  ctx.fillRect(px - 9, py - 3, 21, 16);
  ctx.restore();
}

function drawCuteCritter(sx, sy, tx, ty) {
  const pick = hash2(tx, ty, 508);
  const hop = Math.sin(performance.now() * 0.004 + (tx + ty) * 0.25) * 1.5;
  const cx = sx + 10 + ((hash2(tx, ty, 509) * 12) | 0);
  const cy = sy + 19 + ((hash2(tx, ty, 510) * 6) | 0) - hop;
  ctx.save();
  drawEllipseShadow(cx + 2, cy + 9, 10, 4, 0.2);
  if (pick > 0.5) {
    // Bunny
    ctx.fillStyle = "#f4e6f6";
    ctx.fillRect(cx + 2, cy - 6, 2, 6);
    ctx.fillRect(cx + 6, cy - 6, 2, 6);
    ctx.fillStyle = "#e6d2ea";
    ctx.fillRect(cx + 2, cy - 4, 1, 3);
    ctx.fillRect(cx + 6, cy - 4, 1, 3);
    ctx.fillStyle = "#fff4ff";
    ctx.fillRect(cx, cy, 10, 8);
    ctx.fillStyle = "#2a1a24";
    ctx.fillRect(cx + 2, cy + 2, 1, 1);
    ctx.fillRect(cx + 7, cy + 2, 1, 1);
    ctx.fillStyle = "#f0a0b0";
    ctx.fillRect(cx + 4, cy + 4, 2, 1);
  } else {
    // Chick
    ctx.fillStyle = "#ffe88c";
    ctx.fillRect(cx, cy, 10, 8);
    ctx.fillRect(cx + 2, cy - 2, 6, 3);
    ctx.fillStyle = "#2a1a0e";
    ctx.fillRect(cx + 2, cy + 2, 1, 1);
    ctx.fillRect(cx + 7, cy + 2, 1, 1);
    ctx.fillStyle = "#f8a040";
    ctx.fillRect(cx + 4, cy + 4, 2, 1);
    ctx.fillStyle = "#d07030";
    ctx.fillRect(cx + 2, cy + 8, 1, 2);
    ctx.fillRect(cx + 7, cy + 8, 1, 2);
  }
  ctx.restore();
}

function drawSciFiPanelLight(sx, sy, tx, ty) {
  const flicker = 0.4 + hash2(tx, ty, 803) * 0.6;
  ctx.fillStyle = "rgba(103,240,255,0.18)";
  ctx.fillRect(sx + 11, sy + 7, 10, 4);
  ctx.fillStyle = `rgba(103,240,255,${0.2 + flicker * 0.35})`;
  ctx.fillRect(sx + 14, sy + 12, 4, 8);
  ctx.fillStyle = "rgba(190,245,255,0.25)";
  ctx.fillRect(sx + 8, sy + 5, 2, 2);
}

function drawSciFiBeacon(sx, sy, tx, ty) {
  const pulse = 0.5 + Math.sin(performance.now() / 300 + hash2(tx, ty, 804) * Math.PI * 2) * 0.5;
  ctx.save();
  ctx.fillStyle = "rgba(103,240,255,0.14)";
  ctx.fillRect(sx + 8, sy + 8, 16, 12);
  ctx.fillStyle = `rgba(103,240,255,${0.35 + pulse * 0.35})`;
  ctx.fillRect(sx + 14, sy + 3, 4, 20);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillRect(sx + 15, sy + 5, 2, 8);
  ctx.restore();
}

function drawTownPlanter(sx, sy, tx, ty) {
  const r = hash2(tx, ty, 550);
  const x = sx + 8 + ((r * 10) | 0);
  const y = sy + 14 + ((hash2(tx, ty, 551) * 6) | 0);

  // Planter pot
  ctx.fillStyle = "#7a4a22";
  ctx.fillRect(x, y + 7, 14, 8);
  ctx.fillStyle = "#9c6030";
  ctx.fillRect(x + 1, y + 7, 12, 2);

  // Soil
  ctx.fillStyle = "#3a2010";
  ctx.fillRect(x + 1, y + 6, 12, 3);

  // Plant stems and petals
  const colors = r > 0.66 ? ["#e86870", "#c83050"] : r > 0.33 ? ["#f8c840", "#d0a020"] : ["#78c8f0", "#4898d0"];
  for (let i = 0; i < 3; i++) {
    const fx = x + 2 + i * 4;
    ctx.fillStyle = "#3a6030";
    ctx.fillRect(fx, y + 1, 2, 7);
    ctx.fillStyle = colors[0];
    ctx.fillRect(fx - 1, y - 2, 4, 4);
    ctx.fillStyle = colors[1];
    ctx.fillRect(fx, y - 1, 2, 2);
  }
}

function drawCenterTreehouse(sx, sy) {
  // sx,sy = screen pos of tile (0,0) top-left. Treehouse centered on 3×3 cluster.
  const cx = sx + 16;
  const cy = sy + 16;
  ctx.save();

  // Giant trunk
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur  = 14;
  ctx.fillStyle = "#2a1a08";
  ctx.fillRect(cx - 22, cy + 8, 44, 70);
  ctx.fillStyle = "#3d2512";
  for (let i = 4; i < 44; i += 12) ctx.fillRect(cx - 22 + i, cy + 8, 2, 70);

  // Root buttresses
  ctx.fillStyle = "#1e1008";
  ctx.beginPath(); ctx.moveTo(cx - 22, cy + 70); ctx.lineTo(cx - 55, cy + 82); ctx.lineTo(cx - 18, cy + 18); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cx + 22, cy + 70); ctx.lineTo(cx + 55, cy + 82); ctx.lineTo(cx + 18, cy + 18); ctx.fill();

  // Tree crown layers (bottom-up for depth)
  ctx.shadowBlur = 22;
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.fillStyle = "#143214";
  ctx.beginPath(); ctx.ellipse(cx, cy - 50, 88, 105, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1e5a1e";
  ctx.beginPath(); ctx.ellipse(cx - 8, cy - 58, 74, 88, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2a7a2a";
  ctx.beginPath(); ctx.ellipse(cx + 4, cy - 66, 62, 74, 0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#3a943a";
  ctx.beginPath(); ctx.ellipse(cx, cy - 72, 50, 60, 0, 0, Math.PI * 2); ctx.fill();

  // Side canopy clusters
  ctx.fillStyle = "#143214";
  ctx.beginPath(); ctx.ellipse(cx - 68, cy - 18, 38, 52, -0.28, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 68, cy - 18, 38, 52,  0.28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#1e5a1e";
  ctx.beginPath(); ctx.ellipse(cx - 62, cy - 24, 30, 42, -0.28, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx + 62, cy - 24, 30, 42,  0.28, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;

  ctx.restore();
}

function drawTreeCanopies() {
  if (state.worldTheme === SCI_FI_THEME) {
    return;
  }
  const zoom = state.zoom || 1;
  const screenHalfW = canvas.width / 2;
  const screenHalfH = canvas.height / 2;
  const visHalfW = screenHalfW / zoom;
  const visHalfH = screenHalfH / zoom;
  const minTileX = Math.floor((state.camera.x - visHalfW) / TILE_SIZE) - 2;
  const maxTileX = Math.ceil((state.camera.x + visHalfW) / TILE_SIZE) + 2;
  const minTileY = Math.floor((state.camera.y - visHalfH) / TILE_SIZE) - 2;
  const maxTileY = Math.ceil((state.camera.y + visHalfH) / TILE_SIZE) + 2;

  for (let ty = minTileY; ty <= maxTileY; ty += 1) {
    for (let tx = minTileX; tx <= maxTileX; tx += 1) {
      if (getTile(tx, ty) !== TILE.TREE) continue;
      const sx = Math.floor(tx * TILE_SIZE - state.camera.x + screenHalfW);
      const sy = Math.floor(ty * TILE_SIZE - state.camera.y + screenHalfH);
      if (Math.abs(tx) <= 1 && Math.abs(ty) <= 1) {
        if (tx === 0 && ty === 0) drawCenterTreehouse(sx, sy);
        continue;
      }
      drawTreeCanopy(sx, sy, tx, ty);
    }
  }
}

function drawTreeCanopy(sx, sy, tx, ty) {
  if (state.worldTheme === ALIEN_THEME) {
    const v = hash2(tx, ty, 200);
    const pulse = 0.5 + Math.sin(performance.now() * 0.002 + tx * 0.31 + ty * 0.17) * 0.5;
    const trunk = v > 0.5 ? "#27315a" : "#243b3b";
    const leafA = v > 0.66 ? "#e879f9" : v > 0.33 ? "#67f0ff" : "#86efac";
    const leafB = v > 0.66 ? "#8b5cf6" : v > 0.33 ? "#0ea5e9" : "#16a34a";
    ctx.save();
    drawEllipseShadow(sx + 3, sy + 25, 26, 8, 0.24);
    ctx.fillStyle = trunk;
    ctx.fillRect(sx + 14, sy + 16, 5, 16);
    ctx.strokeStyle = hexToRgba(leafA, 0.86);
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (let i = 0; i < 5; i += 1) {
      const angle = -Math.PI / 2 + (i - 2) * 0.34;
      ctx.beginPath();
      ctx.moveTo(sx + 16, sy + 21);
      ctx.quadraticCurveTo(
        sx + 16 + Math.cos(angle) * 18,
        sy + 8 + Math.sin(angle) * 8,
        sx + 16 + Math.cos(angle) * 25,
        sy + 2 + Math.sin(angle) * 13
      );
      ctx.stroke();
    }
    ctx.fillStyle = hexToRgba(leafB, 0.92);
    ctx.beginPath();
    ctx.ellipse(sx + 16, sy + 4, 19 + pulse * 2, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba("#ffffff", 0.35 + pulse * 0.25);
    ctx.fillRect(sx + 11, sy + 2, 3, 3);
    ctx.fillRect(sx + 21, sy + 5, 2, 2);
    ctx.lineCap = "butt";
    ctx.restore();
    return;
  }

  const frost = isNearTile(tx, ty, TILE.SNOW);
  const ember = tx > 80 && ty < -70;
  const v = hash2(tx, ty, 200);

  let leafDark, leafBase, leafMid, leafLight, trunk;
  if (frost) {
    leafDark = "#3a5e60"; leafBase = "#5a8284"; leafMid = "#6f9396"; leafLight = "#9fbab9"; trunk = "#556b52";
  } else if (ember) {
    leafDark = "#1e2d1a"; leafBase = "#2c4226"; leafMid = "#3c5b38"; leafLight = "#587950"; trunk = "#50312a";
  } else if (v > 0.68) {
    leafDark = "#17482a"; leafBase = "#1e6032"; leafMid = "#2a7a44"; leafLight = "#489a5e"; trunk = "#5b3b26";
  } else if (v > 0.34) {
    leafDark = "#1a5228"; leafBase = "#267a3c"; leafMid = "#359a52"; leafLight = "#55bc72"; trunk = "#6c4b2e";
  } else {
    leafDark = "#253822"; leafBase = "#3a5830"; leafMid = "#4e7044"; leafLight = "#6a9260"; trunk = "#5a4028";
  }

  const ox = Math.round((hash2(tx, ty, 15) - 0.5) * 7);
  const rw = 14 + Math.round(hash2(tx, ty, 201) * 6);
  const rh = 12 + Math.round(hash2(tx, ty, 202) * 5);
  const cx = sx + 16 + ox;
  const cy = sy + 13;

  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(cx + 3, sy + 28, rw - 1, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = trunk;
  ctx.fillRect(cx - 3, sy + 21, 6, 9);
  ctx.fillStyle = blend(trunk, "#000000", 0.3);
  ctx.fillRect(cx - 1, sy + 21, 2, 9);

  ctx.fillStyle = leafDark;
  ctx.beginPath();
  ctx.ellipse(cx + 2, cy + 3, rw + 2, rh + 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = leafBase;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = leafMid;
  ctx.beginPath();
  ctx.ellipse(cx - rw * 0.38, cy - rh * 0.14, rw * 0.44, rh * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + rw * 0.31, cy - rh * 0.08, rw * 0.38, rh * 0.46, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = leafLight;
  ctx.beginPath();
  ctx.ellipse(cx - rw * 0.14, cy - rh * 0.3, rw * 0.46, rh * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.55;
  ctx.fillStyle = leafLight;
  ctx.beginPath();
  ctx.ellipse(cx - 2, cy - rh * 0.52, rw * 0.2, rh * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawCuratedTree(sx, sy, tx, ty) {
  drawTreeCanopy(sx, sy, tx, ty);
}

function drawCuratedBush(sx, sy, tx, ty, dark) {
  const base = dark ? "#315f45" : "#3f8c4f";
  const light = dark ? "#5b8366" : "#78b96a";
  const x = sx + 6 + ((hash2(tx, ty, 521) * 9) | 0);
  const y = sy + 18 + ((hash2(tx, ty, 522) * 4) | 0);

  drawEllipseShadow(x - 1, y + 8, 18, 4, 0.16);
  ctx.fillStyle = base;
  ctx.fillRect(x, y + 3, 18, 8);
  ctx.fillRect(x + 4, y, 10, 6);
  ctx.fillStyle = light;
  ctx.fillRect(x + 4, y + 2, 5, 2);
  ctx.fillRect(x + 11, y + 5, 4, 2);
}

function drawCuratedRock(sx, sy, tx, ty, warm) {
  const base = warm ? "#8f6c3b" : "#6d767d";
  const light = warm ? "#d1a968" : "#b5b8b2";
  const x = sx + 8 + ((hash2(tx, ty, 531) * 8) | 0);
  const y = sy + 19 + ((hash2(tx, ty, 532) * 4) | 0);

  drawEllipseShadow(x - 2, y + 8, 17, 4, 0.18);
  ctx.fillStyle = base;
  ctx.fillRect(x, y + 4, 15, 7);
  ctx.fillRect(x + 3, y, 9, 6);
  ctx.fillStyle = light;
  ctx.fillRect(x + 4, y + 2, 5, 2);
}

function drawCuratedSign(sx, sy) {
  ctx.fillStyle = "#6c4b2e";
  ctx.fillRect(sx + 15, sy + 15, 3, 13);
  ctx.fillStyle = "#b98b4f";
  ctx.fillRect(sx + 9, sy + 10, 15, 8);
  ctx.fillStyle = "#5f3c27";
  ctx.fillRect(sx + 11, sy + 13, 10, 2);
}

/** Freestanding homestead sign beside the façade (world fractions). */
function drawStandingResidentSign(worldX, worldY, shortName) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const cx = Math.floor(worldX * TILE_SIZE - state.camera.x + halfW);
  const baseY = Math.floor(worldY * TILE_SIZE - state.camera.y + halfH);

  ctx.save();
  ctx.fillStyle = "#4a3428";
  ctx.fillRect(cx - 2, baseY - 38, 4, 40);
  const boardW = Math.min(120, Math.max(74, Math.round(12 + shortName.length * 6.3)));
  const bx = cx - Math.round(boardW / 2);
  const by = baseY - 56;
  ctx.fillStyle = "#c9a66a";
  ctx.strokeStyle = "#2c1c10";
  ctx.lineWidth = 2;
  ctx.fillRect(bx, by, boardW, 22);
  ctx.strokeRect(bx, by, boardW, 22);
  ctx.font = "600 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const text = shortName.slice(0, 16);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.55)";
  ctx.strokeText(text, bx + boardW / 2, by + 11);
  ctx.fillStyle = "#173018";
  ctx.fillText(text, bx + boardW / 2, by + 11);
  ctx.restore();
}

function isNearTile(tx, ty, tile) {
  return getTile(tx - 1, ty) === tile || getTile(tx + 1, ty) === tile || getTile(tx, ty - 1) === tile || getTile(tx, ty + 1) === tile;
}

function drawBuildingSprites(minTileX, maxTileX, minTileY, maxTileY) {
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const playerBuilding = getPlayerBuilding();
  const buildings = [...state.buildings.values()]
    .filter((building) => (
      building.x <= maxTileX &&
      building.x + building.w >= minTileX &&
      building.y <= maxTileY &&
      building.y + building.h >= minTileY
    ))
    .sort((a, b) => (a.y + a.h) - (b.y + b.h));

  for (const building of buildings) {
    const sx = Math.floor(building.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(building.y * TILE_SIZE - state.camera.y + halfH);
    const roofless = !!(playerBuilding && playerBuilding.x === building.x && playerBuilding.y === building.y);
    drawBuildingSprite(building, sx, sy, roofless);
    drawOwnedHouseInteriorCompanion(building, roofless, halfW, halfH);
  }
}

function drawOwnedHouseInteriorCompanion(building, roofless, halfW, halfH) {
  const self = state.players.get(state.selfId);
  if (!roofless || !self?.houseCompanion || building?.isPub) {
    return;
  }
  const lay = resolveHouseCompanionPhantomLayout(self, building);
  if (!lay) {
    return;
  }
  const { wx, wy, facing, poseExtras, mode, hc } = lay;

  const anchor = interiorFloorAnchorFromWorld(wx, wy, halfW, halfH);
  const groundBump = mode === "bed" ? 4 : mode === "eat" ? 6 : 9;
  const npcId = typeof hc.npcId === "string" ? hc.npcId : "companion";
  const ent = {
    id: `_house_companion_${npcId}`,
    name: hc.name || "Companion",
    classId: hc.classId || "ranger",
    primary: hc.primary,
    accent: hc.accent,
    torsoStyle: hc.classId === "knight" ? "armor" : hc.classId === "mage" ? "robe" : "tunic",
    torsoColor: hc.primary,
    weaponColor: hc.accent,
    weaponKind:
      hc.classId === "knight" ? "sword" : hc.classId === "mage" ? "staff" : "bow",
    x: wx,
    y: wy,
    facing,
    moving: false,
    renderX: wx,
    renderY: wy,
    hp: null,
    ...(hc.bondTag === "bf"
      ? {}
      : {
          longHair: true,
          romanceSilhouette: hc.romanceSilhouette || "soft_curves"
        })
  };
  drawCharacter(ent, anchor.cx, anchor.groundY + groundBump, true, poseExtras);
}

/** Entities living on the town's second level this frame (drawn above the deck). */
let _upperEntityQueue = [];

/** Soft drop-shadows the bridges/platforms cast on the ground below. */
function drawUpperDeckShadows(minTileX, maxTileX, minTileY, maxTileY) {
  if (!state.upperCells.size) return;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  ctx.fillStyle = "rgba(20,26,18,0.22)";
  for (const cell of state.upperCells.values()) {
    if (cell.x < minTileX || cell.x > maxTileX || cell.y < minTileY || cell.y > maxTileY) continue;
    if (cell.kind === "stairs") continue;
    const sx = Math.floor(cell.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(cell.y * TILE_SIZE - state.camera.y + halfH);
    ctx.fillRect(sx + 4, sy + 7, TILE_SIZE, TILE_SIZE);
  }
}

/**
 * Town second level: plank decks, bridges, balconies and stairs — drawn above
 * every ground entity, then the entities standing on the deck above that.
 * This is what makes the two layers readable: people under a bridge slide
 * beneath it, people on it walk across the planks.
 */
function drawUpperDeckLayer() {
  const queue = _upperEntityQueue;
  _upperEntityQueue = [];
  if (!state.upperCells.size && !queue.length) return;
  const halfW = canvas.width / 2;
  const halfH = canvas.height / 2;
  const zoom = getEffectiveWorldZoom(state.players.get(state.selfId));
  const minTileX = Math.floor((state.camera.x - halfW / zoom) / TILE_SIZE) - 2;
  const maxTileX = Math.ceil((state.camera.x + halfW / zoom) / TILE_SIZE) + 2;
  const minTileY = Math.floor((state.camera.y - halfH / zoom) / TILE_SIZE) - 2;
  const maxTileY = Math.ceil((state.camera.y + halfH / zoom) / TILE_SIZE) + 2;

  const visible = [];
  for (const cell of state.upperCells.values()) {
    if (cell.x < minTileX || cell.x > maxTileX || cell.y < minTileY || cell.y > maxTileY) continue;
    visible.push(cell);
  }

  // Plank bases first, then railings so rails overlap neighbouring planks.
  for (const cell of visible) {
    const sx = Math.floor(cell.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(cell.y * TILE_SIZE - state.camera.y + halfH);
    if (cell.kind === "stairs") {
      drawUpperStairsCell(cell, sx, sy);
    } else {
      drawUpperPlankCell(cell, sx, sy);
    }
  }
  for (const cell of visible) {
    if (cell.kind === "stairs") continue;
    const sx = Math.floor(cell.x * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(cell.y * TILE_SIZE - state.camera.y + halfH);
    drawUpperRailings(cell, sx, sy);
  }

  queue.sort((a, b) => a.entity.renderY - b.entity.renderY);
  for (const { entity, isNpc } of queue) {
    const sx = Math.floor(entity.renderX * TILE_SIZE - state.camera.x + halfW);
    const sy = Math.floor(entity.renderY * TILE_SIZE - state.camera.y + halfH);
    drawCharacter(entity, sx, sy, isNpc);
    drawShieldBuff(entity, sx, sy);
  }
}

function drawUpperPlankCell(cell, sx, sy) {
  const bridge = cell.kind === "bridge";
  ctx.fillStyle = bridge ? "#9c6b40" : "#a8754a";
  ctx.fillRect(sx, sy, TILE_SIZE, TILE_SIZE);
  // Planks: bridges run east-west, decks north-south.
  ctx.fillStyle = bridge ? "#b8855a" : "#c08a5c";
  if (bridge) {
    for (let i = 2; i < TILE_SIZE; i += 7) {
      ctx.fillRect(sx, sy + i, TILE_SIZE, 4);
    }
    ctx.fillStyle = "rgba(60,32,14,0.4)";
    for (let i = 0; i <= TILE_SIZE; i += 8) {
      ctx.fillRect(sx + i, sy, 1, TILE_SIZE);
    }
  } else {
    for (let i = 2; i < TILE_SIZE; i += 7) {
      ctx.fillRect(sx + i, sy, 4, TILE_SIZE);
    }
    ctx.fillStyle = "rgba(60,32,14,0.4)";
    for (let i = 0; i <= TILE_SIZE; i += 8) {
      ctx.fillRect(sx, sy + i, TILE_SIZE, 1);
    }
  }
  // Worn highlight
  if (hash2(cell.x, cell.y, 6311) > 0.8) {
    ctx.fillStyle = "rgba(255,236,200,0.10)";
    ctx.fillRect(sx + 4, sy + 4, TILE_SIZE - 8, TILE_SIZE - 8);
  }
}

function drawUpperRailings(cell, sx, sy) {
  const edges = Number(cell.edges) || 0;
  const railCol = "#6e4424";
  const postCol = "#4e2e16";
  const railTop = (x0, x1, y0) => {
    ctx.fillStyle = railCol;
    ctx.fillRect(x0, y0 - 8, x1 - x0, 3);
    ctx.fillStyle = postCol;
    for (let px = x0; px < x1; px += 10) {
      ctx.fillRect(px, y0 - 8, 2, 9);
    }
  };
  if (edges & 1) railTop(sx, sx + TILE_SIZE, sy + 2);
  if (edges & 4) {
    // South rail: posts + a flower box now and then (cute factor).
    ctx.fillStyle = railCol;
    ctx.fillRect(sx, sy + TILE_SIZE - 9, TILE_SIZE, 3);
    ctx.fillStyle = postCol;
    for (let px = sx; px < sx + TILE_SIZE; px += 10) {
      ctx.fillRect(px, sy + TILE_SIZE - 9, 2, 9);
    }
    if (hash2(cell.x, cell.y, 6313) > 0.62) {
      ctx.fillStyle = "#5c3c20";
      ctx.fillRect(sx + 8, sy + TILE_SIZE - 13, 16, 5);
      const cols = ["#ff8fa3", "#ffd24a", "#9ad0ff"];
      for (let i = 0; i < 3; i += 1) {
        ctx.fillStyle = cols[(i + cell.x) % 3 < 0 ? 0 : (i + cell.x) % 3];
        ctx.beginPath();
        ctx.arc(sx + 11 + i * 5, sy + TILE_SIZE - 14, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  if (edges & 2) {
    ctx.fillStyle = railCol;
    ctx.fillRect(sx + TILE_SIZE - 3, sy - 6, 3, TILE_SIZE + 6);
  }
  if (edges & 8) {
    ctx.fillStyle = railCol;
    ctx.fillRect(sx, sy - 6, 3, TILE_SIZE + 6);
  }
  // Little lantern at sparse posts
  if ((edges & 5) && hash2(cell.x, cell.y, 6314) > 0.88) {
    const lx = sx + TILE_SIZE - 6;
    const ly = (edges & 1) ? sy - 8 : sy + TILE_SIZE - 12;
    const grad = ctx.createRadialGradient(lx, ly, 1, lx, ly, 9);
    grad.addColorStop(0, "rgba(255,214,130,0.55)");
    grad.addColorStop(1, "rgba(255,214,130,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(lx - 9, ly - 9, 18, 18);
    ctx.fillStyle = "#ffd886";
    ctx.fillRect(lx - 2, ly - 2, 4, 5);
  }
}

/** Exterior stair run cell — treads climbing toward cell.dir ("n" or "s"). */
function drawUpperStairsCell(cell, sx, sy) {
  const up = cell.dir !== "s"; // deck side is north unless flagged
  ctx.fillStyle = "#8a5c34";
  ctx.fillRect(sx + 2, sy, TILE_SIZE - 4, TILE_SIZE);
  const steps = 5;
  for (let i = 0; i < steps; i += 1) {
    const frac = i / (steps - 1);
    const t = up ? frac : 1 - frac;
    ctx.fillStyle = blend("#5e3a1c", "#d8a96e", t);
    const yy = sy + (up ? TILE_SIZE - (i + 1) * (TILE_SIZE / steps) : i * (TILE_SIZE / steps));
    ctx.fillRect(sx + 3, yy, TILE_SIZE - 6, TILE_SIZE / steps - 1);
  }
  // Side stringers
  ctx.fillStyle = "#46280f";
  ctx.fillRect(sx, sy, 3, TILE_SIZE);
  ctx.fillRect(sx + TILE_SIZE - 3, sy, 3, TILE_SIZE);
}

function drawIntimateBlackoutOverlay() {
  if (!state.joined || !(state.intimateBlackoutUntil > 0)) {
    return;
  }
  const now = performance.now();
  if (now >= state.intimateBlackoutUntil) {
    state.intimateBlackoutUntil = 0;
    return;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawTower(building, sx, sy, w, h) {
  const battleH = Math.round(h * 0.14);
  const platH   = Math.round(h * 0.06);
  const wallH   = h - battleH - platH;
  const platY   = sy + battleH;
  const wallY   = platY + platH;
  const col     = sx + Math.round(w * 0.15);
  const colW    = w - Math.round(w * 0.30);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur   = 12;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 9;

  // Opaque footprint cover so the baked interior never shows through.
  paintBuildingFootprintBase(sx, sy, w, h, "#3e4444");

  // Main stone column
  ctx.fillStyle = "#646b6b";
  ctx.fillRect(col, wallY, colW, wallH);
  // Horizontal mortar lines
  ctx.fillStyle = "#505656";
  for (let ry = wallY + 8; ry < wallY + wallH; ry += 11) {
    ctx.fillRect(col, ry, colW, 2);
  }
  // Corner quoins
  ctx.fillStyle = "#3e4444";
  ctx.fillRect(col, wallY, 5, wallH);
  ctx.fillRect(col + colW - 5, wallY, 5, wallH);

  ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;

  // Wooden platform
  ctx.fillStyle = "#3a2410";
  ctx.fillRect(sx - 4, platY, w + 8, platH + 3);
  ctx.fillStyle = "#5a3a1a";
  for (let lx = 0; lx < w + 8; lx += 9) {
    ctx.fillRect(sx - 4 + lx, platY + 1, 7, platH);
  }
  ctx.fillStyle = "#24140a";
  ctx.fillRect(sx - 4, platY, w + 8, 2);
  ctx.fillRect(sx - 4, platY + platH, w + 8, 3);

  // Battlements / merlons
  const mW = Math.max(6, Math.round(w * 0.22));
  const mGap = Math.round(mW * 0.55);
  ctx.fillStyle = "#646b6b";
  for (let mx = sx + 2; mx < sx + w - 4; mx += mW + mGap) {
    ctx.fillRect(mx, sy, Math.min(mW, sx + w - 4 - mx), battleH + platH + 2);
    ctx.fillStyle = "#505656";
    ctx.fillRect(mx + 1, sy + 3, Math.min(mW - 2, sx + w - 5 - mx), 2);
    ctx.fillStyle = "#646b6b";
  }

  // Stone arch doorway at ground level
  const dw = Math.max(6, Math.round(colW * 0.38));
  const dh = Math.round(wallH * 0.26);
  const dx = col + Math.round((colW - dw) / 2);
  const dy = wallY + wallH - dh;
  ctx.fillStyle = "#1a1e1e";
  ctx.fillRect(dx, dy, dw, dh);
  ctx.beginPath();
  ctx.arc(dx + dw / 2, dy, dw / 2, Math.PI, 0);
  ctx.fill();
  // Door frame
  ctx.strokeStyle = "#3e4444";
  ctx.lineWidth = 2;
  ctx.strokeRect(dx - 1, dy - 1, dw + 2, dh + 1);

  // Ladder on right side
  const lx = col + colW - 1;
  ctx.strokeStyle = "#7a5830";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(lx - 4, platY + platH + 2); ctx.lineTo(lx - 4, wallY + wallH - dh - 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(lx + 2, platY + platH + 2); ctx.lineTo(lx + 2, wallY + wallH - dh - 4); ctx.stroke();
  ctx.lineWidth = 1.5;
  for (let ry = platY + platH + 6; ry < wallY + wallH - dh - 6; ry += 7) {
    ctx.beginPath(); ctx.moveTo(lx - 4, ry); ctx.lineTo(lx + 2, ry); ctx.stroke();
  }

  ctx.restore();
}

function drawBuildingSprite(building, sx, sy, roofless) {
  const w = building.w * TILE_SIZE;
  const h = building.h * TILE_SIZE;
  const variant = getBuildingVariant(building);
  const type = building.type || "house";
  if (!roofless) drawCastShadow(sx + 10, sy + h - 14, w - 6, 18, 0.28);
  if (type === "tower") drawTower(building, sx, sy, w, h);
  else if (type === "hut") drawCuteCottage(building, sx, sy, w, h, variant, roofless, "hut");
  else if (type === "big_house") drawCuteCottage(building, sx, sy, w, h, variant, roofless, "big");
  else if (type === "treehouse") drawTreehouse(building, sx, sy, w, h, variant, roofless);
  else if (type === "castle") drawCastle(building, sx, sy, w, h, variant, roofless);
  else if (type === "fletcher") drawFletcherBuilding(building, sx, sy, w, h, roofless);
  else drawCuteCottage(building, sx, sy, w, h, variant, roofless, "house");

  // Owner name or for-sale sign
  const key = `${building.x},${building.y}`;
  const ownerName = state.buildingOwnership.get(key);
  ctx.font = "bold 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.lineWidth = 2.5;
  if (ownerName) {
    drawOwnerSignpost(building, sx, sy, w, h, ownerName);
  } else if (building.forSale) {
    drawForSaleSignpost(building, sx, sy, w, h);
  } else if (building.residentLabel) {
    if (building.residentSign && typeof building.residentSign.sx === "number" && typeof building.residentSign.sy === "number") {
      drawStandingResidentSign(building.residentSign.sx, building.residentSign.sy, building.residentLabel);
    } else {
      const lx = sx + w / 2;
      const ly = sy + h - TILE_SIZE * 0.92;
      ctx.save();
      ctx.font = "600 10px ui-sans-serif, system-ui";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const text = `Home of ${building.residentLabel}`;
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(0,0,0,0.55)";
      ctx.strokeText(text, lx, ly);
      ctx.fillStyle = "#f0f4ff";
      ctx.fillText(text, lx, ly);
      ctx.restore();
    }
  }

  if (building.isPub && !roofless) {
    ctx.save();
    const px = sx + w * 0.72;
    const py = sy + TILE_SIZE * 0.35;
    ctx.fillStyle = "rgba(92,52,38,0.94)";
    ctx.strokeStyle = "rgba(255,220,170,0.45)";
    ctx.lineWidth = 2;
    roundedRect(px - 36, py - 14, 72, 22, 4);
    ctx.fill();
    ctx.stroke();
    ctx.font = "bold 10px ui-sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffe8c8";
    ctx.fillText("PUB", px, py - 3);
    ctx.restore();
  }
}

function clientOwnsBuyableHouse(building) {
  const self = state.players.get(state.selfId);
  if (!building?.forSale) {
    return true;
  }
  if (!self) {
    return false;
  }
  const key = `${building.x},${building.y}`;
  const deedName = state.buildingOwnership.get(key);
  return Boolean(deedName && deedName === self.name && self.homeBuildingKey === key);
}

function getBuildingVariant(building) {
  // Server-assigned cottage style wins (hub dwellings come in pastel variety).
  if (typeof building.style === "string" && BUILDING_PALETTES[building.style]) {
    return building.style;
  }
  const n = building.name;
  if (n.includes("Frost") || n.includes("Snow") || n.includes("Pine") || n.includes("Ice")) return "stone";
  if (n.includes("Keep") || n.includes("Castle") || n.includes("Citadel") || n.includes("Hall") || n.includes("Shrine")) return "stone";
  if (n.includes("Oasis") || n.includes("Sun") || n.includes("Clay") || n.includes("Sand") || n.includes("Palace")) return "desert";
  if (n.includes("Ember") || n.includes("Ash") || n.includes("Forge") || n.includes("Watcher")) return "ember";
  if (n.includes("Forest") || n.includes("Ranger") || n.includes("Woodland") || n.includes("Lodge") || n.includes("Perch")) return "wood";
  // Everything else (procedural settlements included) rolls a pastel cottage
  // palette by position so the cute look spreads across the fantasy world.
  const roll = hash2(building.x | 0, building.y | 0, 6161);
  return COTTAGE_PASTEL_STYLES[Math.floor(roll * COTTAGE_PASTEL_STYLES.length)] || "timber";
}

const COTTAGE_PASTEL_STYLES = ["rose", "cream", "sage", "sky", "honey", "lilac", "mint", "timber"];

const BUILDING_PALETTES = {
  timber: { roofBase: "#9c4c1a", roofDark: "#6a2e0e", roofMid: "#b86030", roofLight: "#d4884a", roofRidge: "#3c1808", eave: "#3c1808", wall: "#7a4a22", wallLight: "#a06838", wallDark: "#4a2c10", wallLine: "#3a1e0a", win: "#b8deff", door: "#2c1408", doorFrame: "#c07830", ground: "#5a7a44" },
  stone:  { roofBase: "#5a6060", roofDark: "#323838", roofMid: "#6e7e7e", roofLight: "#98aaaa", roofRidge: "#1a2020", eave: "#242c2c", wall: "#7a8484", wallLight: "#a8b8b8", wallDark: "#4a5454", wallLine: "#3a4444", win: "#c8e8ff", door: "#1c2424", doorFrame: "#98a8a8", ground: "#6e7a52" },
  wood:   { roofBase: "#5c3818", roofDark: "#341e0c", roofMid: "#7a5028", roofLight: "#9a7040", roofRidge: "#200e04", eave: "#200e04", wall: "#4a2e14", wallLight: "#6a4828", wallDark: "#2c1a08", wallLine: "#1e0e04", win: "#b8e8b8", door: "#180c04", doorFrame: "#9a6828", ground: "#3a5a2a" },
  desert: { roofBase: "#c07830", roofDark: "#8a4c18", roofMid: "#d89848", roofLight: "#f0c070", roofRidge: "#5a2c0c", eave: "#5a2c0c", wall: "#c8a060", wallLight: "#e4c890", wallDark: "#8a6a30", wallLine: "#6a4820", win: "#fff0c0", door: "#5c3010", doorFrame: "#e0a040", ground: "#b88840" },
  ember:  { roofBase: "#2c1c10", roofDark: "#140c08", roofMid: "#482818", roofLight: "#7a3c1c", roofRidge: "#080404", eave: "#0c0604", wall: "#281410", wallLight: "#483028", wallDark: "#140a08", wallLine: "#0c0604", win: "#ff8820", door: "#0c0404", doorFrame: "#8c3410", ground: "#2c2014" },
  // Cottage-core pastels for the starter town — Fable-village vibes.
  rose:   { roofBase: "#b85a72", roofDark: "#8a3a50", roofMid: "#cc7088", roofLight: "#e898ac", roofRidge: "#5e2434", eave: "#5e2434", wall: "#f2e4d4", wallLight: "#fcf4e8", wallDark: "#c8b09a", wallLine: "#9a7e68", win: "#bce4ff", door: "#7a4030", doorFrame: "#d8a070", ground: "#5a7a44" },
  cream:  { roofBase: "#a3502e", roofDark: "#76341c", roofMid: "#bc6840", roofLight: "#d8895c", roofRidge: "#4e2010", eave: "#4e2010", wall: "#f6ecd8", wallLight: "#fffaf0", wallDark: "#d0bc9c", wallLine: "#a08868", win: "#bce4ff", door: "#5c3a20", doorFrame: "#c89058", ground: "#5a7a44" },
  sage:   { roofBase: "#5e7e54", roofDark: "#3e5a38", roofMid: "#739668", roofLight: "#94b486", roofRidge: "#28401e", eave: "#28401e", wall: "#e8e0c8", wallLight: "#f6f0dc", wallDark: "#b8ac8c", wallLine: "#8a7e60", win: "#cdeffa", door: "#54382a", doorFrame: "#b08c5c", ground: "#5a7a44" },
  sky:    { roofBase: "#5878a0", roofDark: "#3a5276", roofMid: "#7090b4", roofLight: "#94b0d0", roofRidge: "#243650", eave: "#243650", wall: "#eef2f4", wallLight: "#fbfdff", wallDark: "#bcc8d0", wallLine: "#8898a4", win: "#ffe9b8", door: "#4e5a78", doorFrame: "#a8bcd4", ground: "#5a7a44" },
  honey:  { roofBase: "#c08a36", roofDark: "#92621e", roofMid: "#d4a050", roofLight: "#ecc278", roofRidge: "#5c3c10", eave: "#5c3c10", wall: "#f4dcb0", wallLight: "#fdeece", wallDark: "#c8a878", wallLine: "#9a7c4e", win: "#c4ecff", door: "#6a4424", doorFrame: "#dcb068", ground: "#5a7a44" },
  lilac:  { roofBase: "#8a6aa8", roofDark: "#604880", roofMid: "#a384c0", roofLight: "#c4a8dc", roofRidge: "#42305c", eave: "#42305c", wall: "#f4ecf8", wallLight: "#fdf8ff", wallDark: "#c8b8d8", wallLine: "#94809f", win: "#ffe9b8", door: "#5c4470", doorFrame: "#c0a4d8", ground: "#5a7a44" },
  mint:   { roofBase: "#4f9678", roofDark: "#356c54", roofMid: "#68ac8c", roofLight: "#8eccac", roofRidge: "#1f4434", eave: "#1f4434", wall: "#ecf6ec", wallLight: "#f9fff8", wallDark: "#b8d0bc", wallLine: "#86a088", win: "#ffe9b8", door: "#3c5c4a", doorFrame: "#9cc8ac", ground: "#5a7a44" },
};

/**
 * Roof-occlusion guarantee. The server bakes interior FLOOR/WALL/furniture
 * tiles across a building's ENTIRE footprint (see getBuildingTile in
 * server/src/world.js) into the chunk canvas drawn underneath. Every building
 * renderer must paint an opaque cover over that whole footprint before its
 * detailed art so none of the baked interior bleeds through the roof from an
 * outside vantage point. drawCuteCottage rolls its own (shaped) base; the other
 * renderers call this so towers, treehouses, castles and the fletcher can't be
 * seen through. The slight overscan (2px) hides sub-pixel seams at the edges.
 */
function paintBuildingFootprintBase(sx, sy, w, h, color) {
  ctx.save();
  ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  ctx.globalAlpha = 1;
  ctx.fillStyle = color;
  ctx.fillRect(sx - 2, sy - 2, w + 4, h + 4);
  ctx.restore();
}

function getFrontDoorOpenFactor(building, roofless) {
  if (roofless) return 1;
  if (!clientOwnsBuyableHouse(building)) {
    return 0;
  }
  const self = state.players.get(state.selfId);
  if (!self) return 0;
  const px = Number.isFinite(self.renderX) ? self.renderX : self.x;
  const py = Number.isFinite(self.renderY) ? self.renderY : self.y;
  const doorWx = southDoorAnchorWorldClient(building);
  const doorWy = building.y + building.h - 0.5;
  const d = Math.hypot(px - doorWx, py - doorWy);
  const far = 3.6;
  const near = 1.05;
  if (d >= far) return 0;
  if (d <= near) return 1;
  const u = (far - d) / (far - near);
  return u * u * (3 - 2 * u);
}

function drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, openT, framePad = 2, translucentPanels = false) {
  const t = Math.max(0, Math.min(1, openT));
  const mid = doorX + doorW / 2;
  const halfW = Math.max(2, Math.round(doorW / 2) - 1);
  const maxSwing = Math.min(halfW + 8, Math.max(halfW - 1, Math.round(doorW * 0.52)));
  const split = t * maxSwing;
  const pa = translucentPanels ? 0.45 : 1;
  ctx.fillStyle = p.doorFrame;
  ctx.globalAlpha = translucentPanels ? 0.55 : 1;
  ctx.fillRect(doorX - framePad, doorY - 2, doorW + framePad * 2, doorH + 2);
  ctx.globalAlpha = 1;
  const leftX = Math.round(mid - halfW - split);
  const rightX = Math.round(mid + split);
  ctx.globalAlpha = pa;
  ctx.fillStyle = p.door;
  ctx.fillRect(leftX, doorY, halfW, doorH);
  ctx.fillRect(rightX, doorY, halfW, doorH);
  ctx.fillStyle = blend(p.door, "#ffffff", 0.15);
  ctx.fillRect(leftX + 1, doorY + 3, Math.max(2, Math.round(halfW / 2) - 2), Math.max(2, Math.round(doorH / 2) - 4));
  ctx.fillRect(rightX + 1, doorY + 3, Math.max(2, Math.round(halfW / 2) - 2), Math.max(2, Math.round(doorH / 2) - 4));
  ctx.fillStyle = blend(p.door, "#ffffff", 0.08);
  ctx.fillRect(leftX + 1, doorY + Math.round(doorH / 2), Math.max(2, Math.round(halfW / 2) - 2), Math.max(2, Math.round(doorH / 2) - 4));
  ctx.fillRect(rightX + 1, doorY + Math.round(doorH / 2), Math.max(2, Math.round(halfW / 2) - 2), Math.max(2, Math.round(doorH / 2) - 4));
  ctx.fillStyle = translucentPanels ? "rgba(232,192,64,0.55)" : "#e8c040";
  ctx.fillRect(leftX + 2, doorY + Math.round(doorH / 2) - 1, 3, 3);
  ctx.fillRect(rightX + halfW - 5, doorY + Math.round(doorH / 2) - 1, 3, 3);
  ctx.globalAlpha = 1;
}

/**
 * Cute cottage renderer — Pokemon/Fable village vibes. Replaces the old flat
 * box houses for hut/house/big_house: rounded or swooped roofs with scalloped
 * shingles, fat chimneys with smoke, warm glowing windows with flower boxes,
 * arched doors, vines and per-style pastel palettes. Two-story buildings get
 * a taller façade with an upper window row and a little balcony rail.
 */
function drawCuteCottage(building, sx, sy, w, h, variant, roofless, kind) {
  const p = BUILDING_PALETTES[variant] || BUILDING_PALETTES.timber;
  const seedA = hash2(building.x | 0, building.y | 0, 4451);
  const seedB = hash2(building.x | 0, building.y | 0, 4452);
  /**
   * Roof silhouette, seeded deterministically per building:
   *   0 = rounded dome, 1 = swooped gable, 2 = scalloped thatch,
   *   3 = triangle (pointed gable), 4 = square (flat/pyramid hip).
   * Bridged houses are forced to a shared style so paired roofs read as a set;
   * the server stamps `building.roofShape` (and `roofPeak`) for those.
   */
  let shape;
  if (Number.isInteger(building.roofShape)) {
    shape = building.roofShape;
  } else {
    const r = hash2(building.x | 0, building.y | 0, 4455);
    if (kind === "hut") {
      shape = r < 0.34 ? 0 : r < 0.55 ? 2 : r < 0.80 ? 3 : 4;
    } else {
      shape = r < 0.28 ? 0 : r < 0.46 ? 1 : r < 0.62 ? 2 : r < 0.82 ? 3 : 4;
    }
  }
  const twoStory = Boolean(building.twoStory);

  const wallH = twoStory
    ? Math.max(56, Math.min(84, Math.round(h * 0.40)))
    : Math.max(38, Math.min(58, Math.round(h * (kind === "hut" ? 0.34 : 0.28))));
  const roofH = h - wallH;
  const wallY = sy + roofH;
  const left = sx - 3;
  const right = sx + w + 3;
  const fw = right - left;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.30)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 6;

  if (!roofless) {
    // --- ROOF ---
    const peakY = sy + 2;
    const eaveY = wallY + 2;
    const midX = (left + right) / 2;
    // Opaque footprint base painted BEFORE the shaped roof so no interior
    // (baked floor/furniture tiles) bleeds through the triangular/curved gaps
    // at the roof corners. This is the roof-occlusion guarantee.
    ctx.fillStyle = p.roofDark;
    ctx.fillRect(left - 4, sy, fw + 8, (wallY + 3) - sy);
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
    const traceRoofPath = () => {
      ctx.beginPath();
      if (shape === 0 || shape === 2) {
        // Rounded cap
        ctx.moveTo(left - 4, eaveY);
        ctx.quadraticCurveTo(left + fw * 0.04, peakY + roofH * 0.22, midX, peakY);
        ctx.quadraticCurveTo(right - fw * 0.04, peakY + roofH * 0.22, right + 4, eaveY);
      } else if (shape === 1) {
        // Swooped gable (concave Fable eaves)
        ctx.moveTo(left - 6, eaveY);
        ctx.quadraticCurveTo(left + fw * 0.30, eaveY - roofH * 0.52, midX, peakY);
        ctx.quadraticCurveTo(right - fw * 0.30, eaveY - roofH * 0.52, right + 6, eaveY);
      } else if (shape === 3) {
        // Triangle (pointed gable) — straight pitched sides to a sharp peak
        ctx.moveTo(left - 5, eaveY);
        ctx.lineTo(midX, peakY);
        ctx.lineTo(right + 5, eaveY);
      } else {
        // Square (flat / pyramid hip) — broad low pyramid with a flat-ish ridge
        const ridgeY = peakY + roofH * 0.30;
        const ridgeL = midX - fw * 0.22;
        const ridgeR = midX + fw * 0.22;
        ctx.moveTo(left - 5, eaveY);
        ctx.lineTo(ridgeL, ridgeY);
        ctx.lineTo(ridgeR, ridgeY);
        ctx.lineTo(right + 5, eaveY);
      }
      ctx.closePath();
    };
    ctx.fillStyle = p.roofBase;
    traceRoofPath();
    ctx.fill();
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;

    // Shingle / thatch texture clipped to the roof shape
    ctx.save();
    ctx.clip();
    if (shape === 2) {
      // Thatch: chunky soft bands
      for (let i = 0; i <= 7; i += 1) {
        const ty2 = peakY + (i / 7) * (eaveY - peakY);
        ctx.fillStyle = i % 2 === 0 ? p.roofMid : p.roofDark;
        ctx.beginPath();
        ctx.moveTo(left - 8, ty2 + 6);
        ctx.quadraticCurveTo(midX, ty2 - 5, right + 8, ty2 + 6);
        ctx.lineTo(right + 8, ty2 + 12);
        ctx.quadraticCurveTo(midX, ty2 + 2, left - 8, ty2 + 12);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      // Scalloped shingle rows
      const rowH = 9;
      let row = 0;
      for (let ty2 = peakY + 6; ty2 < eaveY + rowH; ty2 += rowH - 2) {
        ctx.fillStyle = row % 2 === 0 ? p.roofMid : p.roofBase;
        const offset = row % 2 === 0 ? 0 : 7;
        for (let lx = left - 10 + offset; lx < right + 10; lx += 14) {
          ctx.beginPath();
          ctx.arc(lx + 7, ty2, 8, 0, Math.PI);
          ctx.fill();
        }
        row += 1;
      }
      // Soft top highlight
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.beginPath();
      ctx.ellipse(midX - fw * 0.16, peakY + roofH * 0.22, fw * 0.22, roofH * 0.14, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Roof outline + eave trim
    ctx.strokeStyle = p.roofRidge;
    ctx.lineWidth = 2.5;
    traceRoofPath();
    ctx.stroke();
    ctx.fillStyle = p.eave;
    ctx.fillRect(left - 5, wallY - 3, fw + 10, 6);
    ctx.fillStyle = blend(p.eave, "#000000", 0.45);
    ctx.fillRect(left - 5, wallY + 3, fw + 10, 2);

    // Chimney with cosy smoke
    const chimneyX = sx + Math.round(w * (0.62 + seedB * 0.14));
    const chimneyTop = sy + Math.round(roofH * 0.18);
    ctx.fillStyle = blend(p.wallDark, "#9a8478", 0.4);
    ctx.fillRect(chimneyX - 5, chimneyTop, 11, Math.round(roofH * 0.4));
    ctx.fillStyle = blend(p.wallDark, "#6a5448", 0.5);
    ctx.fillRect(chimneyX - 7, chimneyTop - 4, 15, 6);
    ctx.fillStyle = "rgba(235,235,235,0.30)";
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.arc(chimneyX + i * 3, chimneyTop - 9 - i * 8, 3.5 + i * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Heart vent in the gable
    if (shape === 1 && fw > 80) {
      const hx = midX;
      const hy = peakY + roofH * 0.30;
      ctx.fillStyle = p.roofRidge;
      ctx.beginPath();
      ctx.arc(hx - 2.4, hy - 1.5, 3, 0, Math.PI * 2);
      ctx.arc(hx + 2.4, hy - 1.5, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(hx - 5.2, hy - 0.4);
      ctx.lineTo(hx, hy + 6);
      ctx.lineTo(hx + 5.2, hy - 0.4);
      ctx.closePath();
      ctx.fill();
    }

    // Bridge dormer — where a plank bridge meets this roof, draw a little
    // gabled dormer + landing door on that side so the span reads as joining
    // the house rather than floating between unrelated roofs.
    if (building.bridgeDir === "e" || building.bridgeDir === "w") {
      const east = building.bridgeDir === "e";
      const dx = east ? right - 16 : left + 4;
      const dy = wallY - 14;
      ctx.fillStyle = p.roofBase;
      ctx.beginPath();
      ctx.moveTo(dx, dy + 14);
      ctx.lineTo(dx + 6, dy);
      ctx.lineTo(dx + 12, dy + 14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = p.roofRidge;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Glowing landing doorway under the dormer
      ctx.fillStyle = "#ffd886";
      ctx.fillRect(dx + 3, dy + 6, 6, 8);
      ctx.strokeStyle = p.wallDark;
      ctx.lineWidth = 1;
      ctx.strokeRect(dx + 3, dy + 6, 6, 8);
    }
  } else {
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  }

  const doorOpen = getFrontDoorOpenFactor(building, roofless);
  const doorW = façadeDoorPxFromBuilding(building, w);
  const lowerWallH = twoStory ? Math.round(wallH * 0.52) : wallH;
  const doorH = Math.min(lowerWallH - 2, 30);
  const doorX = sx + Math.round(w / 2) - Math.round(doorW / 2);
  const doorY = wallY + wallH - doorH;

  if (!roofless) {
    // --- WALLS (rounded corners, plaster + timber framing) ---
    ctx.fillStyle = p.wall;
    roundedRect(left, wallY, fw, wallH + 2, 5);
    ctx.fill();
    // Soft top light + side shade
    ctx.fillStyle = p.wallLight;
    ctx.fillRect(left + 2, wallY + 1, fw - 4, 3);
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    ctx.fillRect(left, wallY + 4, 4, wallH - 4);
    ctx.fillRect(right - 4, wallY + 4, 4, wallH - 4);

    if (variant === "stone") {
      ctx.fillStyle = p.wallDark;
      for (let ly = 6; ly < wallH; ly += 10) {
        const offset = Math.floor(ly / 10) % 2 === 0 ? 0 : 13;
        for (let lx = -13 + offset; lx < fw; lx += 26) {
          roundedRect(left + lx + 1, wallY + ly, 24, 8, 3);
          ctx.fill();
        }
      }
    } else if (variant === "timber" || variant === "wood") {
      // Cottage timber framing
      ctx.fillStyle = p.wallLine;
      ctx.fillRect(left + 2, wallY + Math.round(wallH * 0.45), fw - 4, 2);
      for (let lx = Math.round(fw * 0.18); lx < fw - 8; lx += Math.round(fw * 0.22)) {
        ctx.fillRect(left + lx, wallY + 4, 2, wallH - 6);
      }
    }

    if (twoStory) {
      // Floor band + balcony rail between storeys
      const bandY = wallY + Math.round(wallH * 0.48);
      ctx.fillStyle = p.eave;
      ctx.fillRect(left - 2, bandY, fw + 4, 4);
      ctx.fillStyle = blend(p.eave, "#ffffff", 0.25);
      for (let lx = 4; lx < fw - 2; lx += 8) {
        ctx.fillRect(left + lx, bandY - 5, 2, 5);
      }
      // Upper windows
      const uwY = wallY + 6;
      const uwH = Math.max(9, Math.round(wallH * 0.48) - 16);
      drawCuteWindow(sx + Math.round(w * 0.16), uwY, 11, uwH, p);
      drawCuteWindow(sx + Math.round(w * 0.70), uwY, 11, uwH, p);
      if (w >= 9 * TILE_SIZE) drawCuteWindow(sx + Math.round(w * 0.44), uwY, 11, uwH, p);
    }

    // Ground-floor windows with flower boxes
    const gwY = twoStory ? wallY + Math.round(wallH * 0.52) + 7 : wallY + 6;
    const gwH = Math.max(10, lowerWallH - 18);
    const winXs = w >= 9 * TILE_SIZE ? [0.14, 0.78] : [0.18];
    for (const fx of winXs) {
      drawCuteWindow(sx + Math.round(w * fx), gwY, 12, gwH, p);
    }
    if (winXs.length === 1) drawCuteWindow(sx + Math.round(w * 0.72), gwY, 12, gwH, p);

    // Arched doorway
    ctx.fillStyle = p.doorFrame;
    ctx.beginPath();
    ctx.moveTo(doorX - 3, doorY + doorH);
    ctx.lineTo(doorX - 3, doorY + 4);
    ctx.arc(doorX + doorW / 2, doorY + 4, doorW / 2 + 3, Math.PI, 0);
    ctx.lineTo(doorX + doorW + 3, doorY + doorH);
    ctx.closePath();
    ctx.fill();
    if (doorOpen > 0.02) {
      drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, doorOpen, 1, false);
    } else {
      ctx.fillStyle = p.door;
      ctx.beginPath();
      ctx.moveTo(doorX, doorY + doorH);
      ctx.lineTo(doorX, doorY + 4);
      ctx.arc(doorX + doorW / 2, doorY + 4, doorW / 2, Math.PI, 0);
      ctx.lineTo(doorX + doorW, doorY + doorH);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = blend(p.door, "#ffffff", 0.18);
      ctx.fillRect(doorX + 2, doorY + 4, Math.max(2, Math.round(doorW / 2) - 3), doorH - 8);
      ctx.fillStyle = "#e8c040";
      ctx.beginPath();
      ctx.arc(doorX + doorW - 5, doorY + Math.round(doorH * 0.55), 1.8, 0, Math.PI * 2);
      ctx.fill();
      // Tiny round porch lamp
      ctx.fillStyle = "rgba(255,214,130,0.85)";
      ctx.beginPath();
      ctx.arc(doorX - 7, doorY + 3, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Climbing vine on one corner
    if (seedB > 0.4) {
      const vx = seedB > 0.7 ? left + 5 : right - 7;
      ctx.strokeStyle = "rgba(74,124,58,0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vx, wallY + wallH);
      ctx.quadraticCurveTo(vx + 4, wallY + wallH * 0.55, vx - 2, wallY + 6);
      ctx.stroke();
      ctx.fillStyle = "#6aa84f";
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.arc(vx + (i % 2 === 0 ? 3 : -2), wallY + wallH - 8 - i * (wallH / 5), 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    // Cutaway: facade outline only + open door (interior visible)
    ctx.strokeStyle = blend(p.wallDark, p.wallLine, 0.5);
    ctx.lineWidth = 2;
    ctx.strokeRect(left + 0.5, wallY + 0.5, fw - 1, wallH - 1);
    ctx.strokeStyle = blend(p.wallLight, "#000000", 0.35);
    ctx.beginPath();
    ctx.moveTo(left, wallY + 0.5);
    ctx.lineTo(right, wallY + 0.5);
    ctx.stroke();
    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, 1, 2, true);
  }

  ctx.restore();

  // Front garden strip
  drawBuildingFrontDetail(left, right, sy + h, variant, p);
}

/** Window with warm glow, round-arched top and a flower box. */
function drawCuteWindow(x, y, w, h, p) {
  // Glow halo
  const grad = ctx.createRadialGradient(x + w / 2, y + h / 2, 1, x + w / 2, y + h / 2, w * 1.6);
  grad.addColorStop(0, "rgba(255,214,130,0.35)");
  grad.addColorStop(1, "rgba(255,214,130,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(x - w, y - h / 2, w * 3, h * 2);
  // Frame + arched pane
  ctx.fillStyle = p.wallDark;
  ctx.beginPath();
  ctx.moveTo(x - 1, y + h + 1);
  ctx.lineTo(x - 1, y + 4);
  ctx.arc(x + w / 2, y + 4, w / 2 + 1, Math.PI, 0);
  ctx.lineTo(x + w + 1, y + h + 1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffd886";
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 4);
  ctx.arc(x + w / 2, y + 4, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillRect(x + 1, y + 2, Math.round(w / 2) - 1, Math.max(2, Math.round(h / 2) - 3));
  ctx.fillStyle = p.wallDark;
  ctx.fillRect(x + Math.round(w / 2), y, 1, h);
  ctx.fillRect(x, y + Math.round(h / 2), w, 1);
  // Flower box
  ctx.fillStyle = "#6a4a2c";
  ctx.fillRect(x - 2, y + h, w + 4, 4);
  const flowerCols = ["#ff8fa3", "#ffd24a", "#9ad0ff", "#ff9d6b"];
  for (let i = 0; i < 3; i += 1) {
    ctx.fillStyle = flowerCols[(i + ((x | 0) % 4)) % flowerCols.length];
    ctx.beginPath();
    ctx.arc(x + 2 + i * (w / 2.6), y + h - 1, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHouse(building, sx, sy, w, h, variant, roofless) {
  const p = BUILDING_PALETTES[variant] || BUILDING_PALETTES.timber;
  const wallH = Math.max(38, Math.min(56, Math.round(h * 0.26)));
  const roofH = h - wallH;
  const wallY = sy + roofH;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.32)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 6;

  if (!roofless) {
    // --- ROOF (full-width, two-tone pitched) ---
    const ridgeY = sy + Math.round(roofH * 0.30);
    // Dark back face (far slope seen from above)
    ctx.fillStyle = p.roofDark;
    ctx.fillRect(sx - 3, sy, w + 6, ridgeY - sy + 1);
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
    // Lighter front face (near slope)
    ctx.fillStyle = p.roofBase;
    ctx.fillRect(sx - 3, ridgeY, w + 6, wallY - ridgeY);
    // Shingle bands on front face
    const shingleH = 5;
    for (let ly = 4; ly < wallY - ridgeY - 2; ly += shingleH + 2) {
      ctx.fillStyle = p.roofMid;
      ctx.fillRect(sx - 3, ridgeY + ly, w + 6, shingleH);
      ctx.fillStyle = p.roofDark;
      ctx.fillRect(sx - 3, ridgeY + ly + shingleH, w + 6, 1);
    }
    // Ridge band
    ctx.fillStyle = p.roofRidge;
    ctx.fillRect(sx - 3, ridgeY - 2, w + 6, 5);
    ctx.fillStyle = p.roofLight;
    ctx.fillRect(sx - 3, ridgeY - 1, w + 6, 2);
    // Top-edge highlight on back face
    ctx.fillStyle = p.roofLight;
    ctx.fillRect(sx, sy + 2, Math.round(w * 0.6), 3);
    // Eave overhang at wall join
    ctx.fillStyle = p.eave;
    ctx.fillRect(sx - 5, wallY - 5, w + 10, 8);
    ctx.fillStyle = blend(p.eave, "#000000", 0.5);
    ctx.fillRect(sx - 5, wallY + 3, w + 10, 3);
    // Chimney
    const chimneyX = sx + Math.round(w * 0.65);
    ctx.fillStyle = blend(p.wall, "#000000", 0.35);
    ctx.fillRect(chimneyX - 5, sy, 11, 5);
    ctx.fillStyle = p.wall;
    ctx.fillRect(chimneyX - 4, sy + 2, 9, ridgeY - sy);
    ctx.fillStyle = p.wallLight;
    ctx.fillRect(chimneyX - 4, sy + 3, 3, 3);
    if (variant !== "ember") {
      ctx.fillStyle = "rgba(200,200,200,0.3)";
      ctx.beginPath();
      ctx.ellipse(chimneyX, sy, 3, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  }

  const doorOpen = getFrontDoorOpenFactor(building, roofless);
  const doorW = façadeDoorPxFromBuilding(building, w);
  const doorH = wallH - 2;
  const doorX = sx + Math.round(w / 2) - Math.round(doorW / 2);
  const doorY = wallY + wallH - doorH;

  if (!roofless) {
    // --- FRONT WALL ---
    ctx.fillStyle = p.wall;
    ctx.fillRect(sx - 3, wallY, w + 6, wallH);

    // Wall texture: vertical boards (timber/wood) or horizontal blocks (stone)
    if (variant === "stone") {
      ctx.fillStyle = p.wallDark;
      for (let ly = 0; ly < wallH; ly += 9) {
        const offset = Math.floor(ly / 9) % 2 === 0 ? 0 : 14;
        for (let lx = -14 + offset; lx < w + 6; lx += 28) {
          ctx.fillRect(sx - 3 + lx, wallY + ly, 27, 8);
        }
      }
      ctx.fillStyle = p.wallLine;
      for (let ly = 0; ly < wallH; ly += 9) {
        ctx.fillRect(sx - 3, wallY + ly, w + 6, 1);
      }
    } else {
      ctx.fillStyle = p.wallLine;
      for (let lx = 8; lx < w + 6; lx += 8) {
        ctx.fillRect(sx - 3 + lx, wallY, 1, wallH);
      }
    }

    // Wall top highlight
    ctx.fillStyle = p.wallLight;
    ctx.fillRect(sx - 3, wallY, w + 6, 3);

    // Wall side shadow
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(sx - 3, wallY, 4, wallH);
    ctx.fillRect(sx + w - 1, wallY, 4, wallH);

    // --- WINDOWS ---
    const numWin = building.w >= 10 ? 2 : 1;
    const winW = 12; const winH = Math.max(10, wallH - 14);
    const winY = wallY + 6;
    if (numWin === 2) {
      drawHouseWindow(sx + Math.round(w * 0.18), winY, winW, winH, p);
      drawHouseWindow(sx + Math.round(w * 0.70), winY, winW, winH, p);
    } else {
      drawHouseWindow(sx + Math.round(w * 0.30), winY, winW, winH, p);
    }

    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, doorOpen, 2, false);
  } else {
    // Cutaway: facade outline only + door (still shows entry)
    ctx.strokeStyle = blend(p.wallDark, p.wallLine, 0.5);
    ctx.lineWidth = 2;
    ctx.strokeRect(sx - 3 + 0.5, wallY + 0.5, w + 6 - 1, wallH - 1);
    ctx.strokeStyle = blend(p.wallLight, "#000000", 0.35);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx - 3, wallY + 0.5);
    ctx.lineTo(sx + w + 3, wallY + 0.5);
    ctx.stroke();
    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, 1, 2, true);
  }

  ctx.restore();

  // Front garden strip
  drawBuildingFrontDetail(sx - 3, sx - 3 + w + 6, sy + h, variant, p);
}

function drawHut(building, sx, sy, w, h, variant, roofless) {
  const p = BUILDING_PALETTES[variant] || BUILDING_PALETTES.timber;
  const roofH = Math.round(h * 0.52);
  const wallH = h - roofH;
  const wallY = sy + roofH;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 5;

  if (!roofless) {
    // Fill full footprint so no interior bleeds through triangular gaps
    ctx.fillStyle = variant === "desert" ? "#9a7020" : variant === "ember" ? "#241208" : "#5a4818";
    ctx.fillRect(sx - 5, sy, w + 10, h);
    // Thatched roof: full-width triangle from sy (no top gap)
    ctx.fillStyle = variant === "desert" ? "#b89040" : variant === "ember" ? "#3a2010" : "#8a7230";
    ctx.beginPath();
    ctx.moveTo(sx - 5, wallY);
    ctx.lineTo(sx + w / 2, sy);
    ctx.lineTo(sx + w + 5, wallY);
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;

    // Thatch texture: staggered horizontal stripes clipped to triangle
    const thatchLight = variant === "desert" ? "#d4b860" : variant === "ember" ? "#5a3020" : "#a09050";
    const thatchDark  = variant === "desert" ? "#7a6020" : variant === "ember" ? "#221008" : "#504020";
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sx - 5, wallY);
    ctx.lineTo(sx + w / 2, sy);
    ctx.lineTo(sx + w + 5, wallY);
    ctx.closePath();
    ctx.clip();
    for (let i = 1; i <= 6; i += 1) {
      const ty2 = sy + i * roofH / 6;
      ctx.fillStyle = i % 2 === 0 ? thatchLight : thatchDark;
      ctx.fillRect(sx - 5, ty2 - 3, w + 10, 5);
    }
    ctx.restore();

    // Eave overhang
    ctx.fillStyle = p.eave;
    ctx.fillRect(sx - 5, wallY - 5, w + 10, 8);
    ctx.fillStyle = blend(p.eave, "#000", 0.5);
    ctx.fillRect(sx - 5, wallY + 3, w + 10, 3);
  } else {
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  }

  const doorOpen = getFrontDoorOpenFactor(building, roofless);
  const doorW = façadeDoorPxFromBuilding(building, w);
  const doorH = wallH - 4;
  const doorX = sx + Math.round(w / 2) - Math.round(doorW / 2);
  const doorY = wallY + wallH - doorH;

  if (!roofless) {
    ctx.fillStyle = p.wall;
    ctx.fillRect(sx + 2, wallY, w - 4, wallH);
    ctx.fillStyle = p.wallLight;
    ctx.fillRect(sx + 2, wallY, w - 4, 3);
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(sx + 2, wallY, 3, wallH);
    ctx.fillRect(sx + w - 5, wallY, 3, wallH);

    const winW = 10; const winH = Math.max(8, wallH - 12);
    drawHouseWindow(sx + Math.round(w * 0.32), wallY + 5, winW, winH, p);

    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, doorOpen, 2, false);
  } else {
    ctx.strokeStyle = blend(p.wallDark, p.wallLine, 0.55);
    ctx.lineWidth = 2;
    ctx.strokeRect(sx + 2 + 0.5, wallY + 0.5, w - 5, wallH - 1);
    ctx.strokeStyle = blend(p.wallLight, "#000", 0.3);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx + 2, wallY + 0.5);
    ctx.lineTo(sx + w - 2, wallY + 0.5);
    ctx.stroke();
    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, 1, 2, true);
  }

  ctx.restore();
  drawBuildingFrontDetail(sx + 2, sx + w - 2, sy + h, variant, p);
}

function drawFletcherBuilding(building, sx, sy, w, h, roofless) {
  const wallH = Math.max(44, Math.min(64, Math.round(h * 0.30)));
  const roofH = h - wallH;
  const wallY = sy + roofH;
  const wallCol = "#8b6a3a";
  const wallLt = "#a07a48";
  const wallDk = "#5a3e1a";
  const roofBase = "#5c3d1a";
  const roofMid = "#7a5228";
  const roofRidge = "#3a2008";

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.32)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 6;

  if (!roofless) {
    // Opaque footprint cover so the baked interior never shows through.
    paintBuildingFootprintBase(sx, sy, w, h, roofRidge);
    // Pitched roof — warm dark brown
    const ridgeY = sy + Math.round(roofH * 0.28);
    ctx.fillStyle = roofRidge;
    ctx.fillRect(sx - 4, sy, w + 8, ridgeY - sy + 1);
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
    ctx.fillStyle = roofBase;
    ctx.fillRect(sx - 4, ridgeY, w + 8, wallY - ridgeY);
    const sh = 5;
    for (let ly = 3; ly < wallY - ridgeY - 2; ly += sh + 2) {
      ctx.fillStyle = roofMid;
      ctx.fillRect(sx - 4, ridgeY + ly, w + 8, sh);
      ctx.fillStyle = roofRidge;
      ctx.fillRect(sx - 4, ridgeY + ly + sh, w + 8, 1);
    }
    ctx.fillStyle = "#c8a060";
    ctx.fillRect(sx - 4, ridgeY - 2, w + 8, 4);

    // Small chimney on left side
    ctx.fillStyle = "#6a5040";
    ctx.fillRect(sx + Math.round(w * 0.18), ridgeY - 10, 8, 14);
    ctx.fillStyle = "#4a3020";
    ctx.fillRect(sx + Math.round(w * 0.18) - 1, ridgeY - 12, 10, 4);
    // Smoke puff hint
    ctx.fillStyle = "rgba(180,160,140,0.3)";
    ctx.beginPath();
    ctx.arc(sx + Math.round(w * 0.18) + 4, ridgeY - 16, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  }

  if (!roofless) {
    // Wall — warm timber planks
    ctx.fillStyle = wallCol;
    ctx.fillRect(sx + 2, wallY, w - 4, wallH);
    // Plank lines
    ctx.fillStyle = wallDk;
    for (let px = 4; px < wallH; px += 8) {
      ctx.fillRect(sx + 2, wallY + px, w - 4, 1);
    }
    ctx.fillStyle = wallLt;
    ctx.fillRect(sx + 2, wallY, w - 4, 3);
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(sx + 2, wallY, 3, wallH);
    ctx.fillRect(sx + w - 5, wallY, 3, wallH);
  }

  // Door
  const doorW = Math.max(12, Math.round(w * 0.22));
  const doorH = wallH - 4;
  const doorX = sx + Math.round(w / 2) - Math.round(doorW / 2);
  const doorY = wallY + wallH - doorH;
  if (!roofless) {
    const doorOpen = getFrontDoorOpenFactor(building, roofless);
    drawSplitWoodenDoor({ door: "#6b4820", doorFrame: "#3a2008", doorDark: "#2a1404", doorKnob: "#d4a030", wallDark: wallDk }, doorX, doorY, doorW, doorH, doorOpen, 2, false);

    // Arrow-bundle decoration on right wall beside door
    const bx = doorX + doorW + 5;
    const by = wallY + 6;
    ctx.fillStyle = "#4a3010";
    ctx.fillRect(bx, by, 4, wallH - 10); // quiver
    ctx.fillStyle = "#c88830";
    for (let ai = 0; ai < 4; ai++) {
      ctx.fillRect(bx + 1, by - 3 - ai * 2, 2, 6);
    }

    // FLETCHER sign on the wall
    ctx.save();
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
    const signY = wallY + 8;
    ctx.fillStyle = "#3a2008";
    ctx.fillRect(sx + Math.round(w * 0.12), signY - 2, Math.round(w * 0.56), 13);
    ctx.fillStyle = "#e8c060";
    ctx.font = "bold 8px monospace";
    ctx.textAlign = "center";
    ctx.fillText("FLETCHER", sx + w / 2, signY + 8);
    ctx.restore();

    // Left window showing arrow shaft work
    const winW = 11; const winH = Math.max(8, wallH - 22);
    drawHouseWindow(sx + Math.round(w * 0.10), wallY + 12, winW, winH, { wallDark: "#3a2008", win: "rgba(180,220,255,0.55)" });
  }

  ctx.restore();
  // Ground detail: wood shavings scatter
  ctx.save();
  ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  ctx.fillStyle = "rgba(180,140,70,0.35)";
  for (let gi = 0; gi < 6; gi++) {
    const gx2 = sx + 8 + (gi * 19) % (w - 16);
    ctx.fillRect(gx2, sy + h + 1, 5, 2);
  }
  ctx.restore();
}

function drawBigHouse(building, sx, sy, w, h, variant, roofless) {
  const p = BUILDING_PALETTES[variant] || BUILDING_PALETTES.timber;
  const wallH = Math.max(52, Math.min(72, Math.round(h * 0.28)));
  const roofH = h - wallH;
  const wallY = sy + roofH;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 8;

  if (!roofless) {
    // --- ROOF (full-width, two-tone pitched) ---
    const ridgeY = sy + Math.round(roofH * 0.30);
    ctx.fillStyle = p.roofDark;
    ctx.fillRect(sx - 4, sy, w + 8, ridgeY - sy + 1);
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
    ctx.fillStyle = p.roofBase;
    ctx.fillRect(sx - 4, ridgeY, w + 8, wallY - ridgeY);
    const shingleH = 5;
    for (let ly = 4; ly < wallY - ridgeY - 2; ly += shingleH + 2) {
      ctx.fillStyle = p.roofMid;
      ctx.fillRect(sx - 4, ridgeY + ly, w + 8, shingleH);
      ctx.fillStyle = p.roofDark;
      ctx.fillRect(sx - 4, ridgeY + ly + shingleH, w + 8, 1);
    }
    ctx.fillStyle = p.roofRidge;
    ctx.fillRect(sx - 4, ridgeY - 2, w + 8, 5);
    ctx.fillStyle = p.roofLight;
    ctx.fillRect(sx - 4, ridgeY - 1, w + 8, 2);
    ctx.fillStyle = p.roofLight;
    ctx.fillRect(sx, sy + 2, Math.round(w * 0.6), 3);

    // Two chimneys
    for (const cFrac of [0.28, 0.72]) {
      const chx = sx + Math.round(w * cFrac);
      ctx.fillStyle = blend(p.wall, "#000", 0.35);
      ctx.fillRect(chx - 4, sy, 9, 5);
      ctx.fillStyle = p.wall;
      ctx.fillRect(chx - 3, sy + 2, 7, ridgeY - sy);
      ctx.fillStyle = p.wallLight;
      ctx.fillRect(chx - 3, sy + 3, 3, 3);
      if (variant !== "ember") {
        ctx.fillStyle = "rgba(200,200,200,0.28)";
        ctx.beginPath();
        ctx.ellipse(chx, sy, 3, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Eave overhang
    ctx.fillStyle = p.eave;
    ctx.fillRect(sx - 6, wallY - 5, w + 12, 8);
    ctx.fillStyle = blend(p.eave, "#000", 0.5);
    ctx.fillRect(sx - 6, wallY + 3, w + 12, 3);
  } else {
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  }

  const midFloor = Math.round(wallH * 0.45);
  const doorOpen = getFrontDoorOpenFactor(building, roofless);
  const doorW = façadeDoorPxFromBuilding(building, w);
  const doorH = wallH - midFloor - 4;
  const doorX = sx + Math.round(w / 2) - Math.round(doorW / 2);
  const doorY = wallY + wallH - doorH;

  if (!roofless) {
    ctx.fillStyle = p.wall;
    ctx.fillRect(sx - 4, wallY, w + 8, wallH);

    ctx.fillStyle = p.eave;
    ctx.fillRect(sx - 4, wallY + midFloor - 2, w + 8, 4);

    if (variant === "stone") {
      ctx.fillStyle = p.wallDark;
      for (let ly = 0; ly < wallH; ly += 9) {
        const offset = Math.floor(ly / 9) % 2 === 0 ? 0 : 14;
        for (let lx = -14 + offset; lx < w + 8; lx += 28) {
          ctx.fillRect(sx - 4 + lx, wallY + ly, 27, 8);
        }
      }
    } else {
      ctx.fillStyle = p.wallLine;
      for (let lx = 8; lx < w + 8; lx += 8) {
        ctx.fillRect(sx - 4 + lx, wallY, 1, wallH);
      }
    }

    ctx.fillStyle = p.wallLight;
    ctx.fillRect(sx - 4, wallY, w + 8, 3);
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(sx - 4, wallY, 4, wallH);
    ctx.fillRect(sx + w, wallY, 4, wallH);

    const winW = 13; const winH = Math.max(10, midFloor - 14);
    const lowerWinH = Math.max(10, wallH - midFloor - 12);
    drawHouseWindow(sx + Math.round(w * 0.14), wallY + 5, winW, winH, p);
    drawHouseWindow(sx + Math.round(w * 0.50), wallY + 5, winW, winH, p);
    drawHouseWindow(sx + Math.round(w * 0.76), wallY + 5, winW, winH, p);
    drawHouseWindow(sx + Math.round(w * 0.14), wallY + midFloor + 6, winW, lowerWinH, p);
    drawHouseWindow(sx + Math.round(w * 0.72), wallY + midFloor + 6, winW, lowerWinH, p);

    ctx.fillStyle = p.wallLight;
    ctx.fillRect(doorX - 5, doorY - 4, 5, doorH + 4);
    ctx.fillRect(doorX + doorW, doorY - 4, 5, doorH + 4);
    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, doorOpen, 2, false);
  } else {
    ctx.strokeStyle = blend(p.wallDark, p.wallLine, 0.5);
    ctx.lineWidth = 2;
    ctx.strokeRect(sx - 4 + 0.5, wallY + 0.5, w + 8 - 1, wallH - 1);
    ctx.strokeStyle = blend(p.eave, "#000", 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(sx - 4, wallY + midFloor);
    ctx.lineTo(sx + w + 4, wallY + midFloor);
    ctx.stroke();
    ctx.strokeStyle = blend(p.wallLight, "#000", 0.35);
    ctx.beginPath();
    ctx.moveTo(sx - 4, wallY + 0.5);
    ctx.lineTo(sx + w + 4, wallY + 0.5);
    ctx.stroke();
    ctx.strokeStyle = blend(p.wallLight, "#000", 0.45);
    ctx.lineWidth = 2;
    ctx.strokeRect(doorX - 5 + 0.5, doorY - 4 + 0.5, 4, doorH + 4 - 1);
    ctx.strokeRect(doorX + doorW + 0.5, doorY - 4 + 0.5, 4, doorH + 4 - 1);
    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH, 1, 2, true);
  }

  ctx.restore();
  drawBuildingFrontDetail(sx - 4, sx - 4 + w + 8, sy + h, variant, p);
}

function drawTreehouse(building, sx, sy, w, h, variant, roofless) {
  const p = BUILDING_PALETTES[variant] || BUILDING_PALETTES.wood;
  const stiltsH = Math.round(h * 0.22);
  const houseH = h - stiltsH;
  const roofH = Math.round(houseH * 0.44);
  const wallH = houseH - roofH;
  const baseY = sy + h - stiltsH;
  const houseTopY = sy;
  const wallY = houseTopY + roofH;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.30)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 6;

  // Opaque footprint cover (the server bakes interior tiles across the whole
  // treehouse footprint, including under the stilts). Only when not cut away.
  if (!roofless) {
    paintBuildingFootprintBase(sx, sy, w, h, "#341e0c");
  }

  // Stilts / support posts
  ctx.fillStyle = "#2a1a0a";
  const numStilts = Math.max(3, Math.floor(w / 24));
  for (let i = 0; i < numStilts; i += 1) {
    const stx = sx + Math.round(w * 0.1 + i * (w * 0.8 / (numStilts - 1)));
    ctx.fillRect(stx - 3, baseY, 6, stiltsH);
    // Cross-brace
    if (i < numStilts - 1) {
      const nx = sx + Math.round(w * 0.1 + (i + 1) * (w * 0.8 / (numStilts - 1)));
      ctx.strokeStyle = "#3a2410";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(stx, baseY + 4);
      ctx.lineTo(nx, baseY + stiltsH - 4);
      ctx.stroke();
    }
  }

  // Platform floor
  ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  ctx.fillStyle = "#4a3018";
  ctx.fillRect(sx - 2, baseY - 6, w + 4, 8);
  ctx.fillStyle = "#6a4828";
  for (let lx = 0; lx < w + 4; lx += 10) {
    ctx.fillRect(sx - 2 + lx, baseY - 6, 8, 8);
  }
  ctx.fillStyle = "#2e1c0c";
  ctx.fillRect(sx - 2, baseY - 6, w + 4, 2);
  ctx.fillRect(sx - 2, baseY + 2, w + 4, 2);

  // Rope ladder
  const ladderX = sx + Math.round(w * 0.72);
  ctx.strokeStyle = "#7a5830";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(ladderX - 5, baseY); ctx.lineTo(ladderX - 5, baseY + stiltsH); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ladderX + 3, baseY); ctx.lineTo(ladderX + 3, baseY + stiltsH); ctx.stroke();
  ctx.lineWidth = 1.5;
  for (let ry = baseY + 4; ry < baseY + stiltsH - 2; ry += 7) {
    ctx.beginPath(); ctx.moveTo(ladderX - 5, ry); ctx.lineTo(ladderX + 3, ry); ctx.stroke();
  }

  if (!roofless) {
    // Roof (full-width, two-tone pitched)
    const ridgeY = houseTopY + Math.round(roofH * 0.30);
    ctx.fillStyle = "#341e0c";
    ctx.fillRect(sx - 2, houseTopY, w + 4, ridgeY - houseTopY + 1);
    ctx.fillStyle = "#5c3818";
    ctx.fillRect(sx - 2, ridgeY, w + 4, wallY - ridgeY);
    const shingleH = 4;
    for (let ly = 4; ly < wallY - ridgeY - 2; ly += shingleH + 2) {
      ctx.fillStyle = "#7a5028";
      ctx.fillRect(sx - 2, ridgeY + ly, w + 4, shingleH);
      ctx.fillStyle = "#341e0c";
      ctx.fillRect(sx - 2, ridgeY + ly + shingleH, w + 4, 1);
    }
    ctx.fillStyle = "#200e04";
    ctx.fillRect(sx - 2, ridgeY - 2, w + 4, 4);
    ctx.fillStyle = "#9a7040";
    ctx.fillRect(sx - 2, ridgeY - 1, w + 4, 2);
    ctx.fillStyle = "#9a7040";
    ctx.fillRect(sx, houseTopY + 2, Math.round(w * 0.55), 2);

    // Eave
    ctx.fillStyle = "#200e04";
    ctx.fillRect(sx - 3, wallY - 5, w + 6, 8);
    ctx.fillStyle = "#0e0604";
    ctx.fillRect(sx - 3, wallY + 3, w + 6, 2);
  }

  const doorOpen = getFrontDoorOpenFactor(building, roofless);
  const doorW = façadeDoorPxFromBuilding(building, w);
  const doorH2 = wallH - 5;
  const doorX = sx + Math.round(w / 2) - Math.round(doorW / 2);
  const doorY = wallY + wallH - doorH2;

  if (!roofless) {
    ctx.fillStyle = "#4a2e14";
    ctx.fillRect(sx + 2, wallY, w - 4, wallH);
    ctx.fillStyle = "#1e0e04";
    for (let lx = 6; lx < w - 4; lx += 7) {
      ctx.fillRect(sx + 2 + lx, wallY, 1, wallH);
    }
    ctx.fillStyle = "#6a4828";
    ctx.fillRect(sx + 2, wallY, w - 4, 3);
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(sx + 2, wallY, 3, wallH);
    ctx.fillRect(sx + w - 5, wallY, 3, wallH);

    const winR = Math.max(5, Math.round(Math.min(wallH, w / 6) * 0.4));
    for (const fx of [0.25, 0.65]) {
      const wx = sx + Math.round(w * fx);
      const wy = wallY + Math.round(wallH * 0.35);
      ctx.fillStyle = "#2c1a08";
      ctx.beginPath(); ctx.arc(wx, wy, winR + 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#b8e8b8";
      ctx.beginPath(); ctx.arc(wx, wy, winR, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.beginPath(); ctx.arc(wx - 2, wy - 2, Math.round(winR * 0.45), 0, Math.PI * 2); ctx.fill();
    }

    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH2, doorOpen, 2, false);
  } else {
    ctx.strokeStyle = blend(p.wallDark, p.wallLine, 0.55);
    ctx.lineWidth = 2;
    ctx.strokeRect(sx + 2 + 0.5, wallY + 0.5, w - 5, wallH - 1);
    ctx.strokeStyle = blend(p.wallLight, "#000", 0.35);
    ctx.beginPath();
    ctx.moveTo(sx + 2, wallY + 0.5);
    ctx.lineTo(sx + w - 2, wallY + 0.5);
    ctx.stroke();
    drawSplitWoodenDoor(p, doorX, doorY, doorW, doorH2, 1, 2, true);
  }

  ctx.restore();
}

function drawCastle(building, sx, sy, w, h, variant, roofless) {
  const p = BUILDING_PALETTES[variant] || BUILDING_PALETTES.stone;
  const wallH = Math.max(60, Math.min(90, Math.round(h * 0.30)));
  const roofH = h - wallH;
  const wallY = sy + roofH;
  const towerW = Math.round(w * 0.16);
  const towerH = wallH + Math.round(h * 0.12);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.42)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 10;

  if (!roofless) {
    // Opaque footprint cover so the baked keep interior never shows through
    // the roof, corner towers or the strips beside them.
    paintBuildingFootprintBase(sx, sy, w, h, p.roofDark);
    // Roof / upper keep — full-width two-tone pitched
    const ridgeY = sy + Math.round(roofH * 0.30);
    ctx.fillStyle = p.roofDark;
    ctx.fillRect(sx + towerW, sy, w - towerW * 2, ridgeY - sy + 1);
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
    ctx.fillStyle = p.roofBase;
    ctx.fillRect(sx + towerW, ridgeY, w - towerW * 2, wallY - ridgeY);
    const shingleH = 6;
    for (let ly = 4; ly < wallY - ridgeY - 2; ly += shingleH + 2) {
      ctx.fillStyle = p.roofMid;
      ctx.fillRect(sx + towerW, ridgeY + ly, w - towerW * 2, shingleH);
      ctx.fillStyle = p.roofDark;
      ctx.fillRect(sx + towerW, ridgeY + ly + shingleH, w - towerW * 2, 1);
    }
    ctx.fillStyle = p.roofRidge;
    ctx.fillRect(sx + towerW, ridgeY - 2, w - towerW * 2, 5);
    ctx.fillStyle = p.roofLight;
    ctx.fillRect(sx + towerW, ridgeY - 1, w - towerW * 2, 3);
    ctx.fillStyle = p.roofLight;
    ctx.fillRect(sx + towerW + 4, sy + 2, Math.round((w - towerW * 2) * 0.55), 3);
  } else {
    ctx.shadowBlur = 0; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = 0;
  }

  // Side towers (drawn behind wall)
  for (const tx of [sx, sx + w - towerW]) {
    ctx.fillStyle = p.wall;
    ctx.fillRect(tx, wallY - towerH + wallH, towerW, towerH);
    // Tower stone texture
    ctx.fillStyle = p.wallDark;
    for (let ly = 0; ly < towerH; ly += 9) {
      const offset = Math.floor(ly / 9) % 2 === 0 ? 0 : 10;
      for (let lx = -10 + offset; lx < towerW; lx += 20) {
        ctx.fillRect(tx + lx, wallY - towerH + wallH + ly, 19, 8);
      }
    }
    ctx.fillStyle = p.wallLight;
    ctx.fillRect(tx, wallY - towerH + wallH, towerW, 3);
    // Tower battlements (merlons)
    const merlonTop = wallY - towerH + wallH;
    ctx.fillStyle = p.wall;
    for (let mx = 2; mx < towerW - 2; mx += 8) {
      ctx.fillRect(tx + mx, merlonTop - 8, 5, 9);
    }
    // Arrow slit windows on tower
    ctx.fillStyle = p.wallDark;
    ctx.fillRect(tx + Math.round(towerW / 2) - 1, wallY - towerH + wallH + 10, 3, 10);
    ctx.fillStyle = p.win;
    ctx.fillRect(tx + Math.round(towerW / 2) - 1, wallY - towerH + wallH + 10, 3, 10);
  }

  const doorOpen = getFrontDoorOpenFactor(building, roofless);
  const doorW = façadeDoorPxFromBuilding(building, w);
  const doorH = wallH - 4;
  const doorX = sx + Math.round(w / 2) - Math.round(doorW / 2);
  const doorY2 = wallY + wallH - doorH;
  const mwX = sx + towerW;
  const mwW = w - towerW * 2;

  if (!roofless) {
    ctx.fillStyle = p.wall;
    ctx.fillRect(mwX, wallY, mwW, wallH);

    ctx.fillStyle = p.wallDark;
    for (let ly = 0; ly < wallH; ly += 9) {
      const offset = Math.floor(ly / 9) % 2 === 0 ? 0 : 14;
      for (let lx = -14 + offset; lx < mwW; lx += 28) {
        ctx.fillRect(mwX + lx, wallY + ly, 27, 8);
      }
    }
    ctx.fillStyle = p.wallLine;
    for (let ly = 0; ly < wallH; ly += 9) {
      ctx.fillRect(mwX, wallY + ly, mwW, 1);
    }

    ctx.fillStyle = p.wallLight;
    ctx.fillRect(mwX, wallY, mwW, 3);
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(mwX, wallY, 4, wallH);
    ctx.fillRect(sx + w - towerW - 4, wallY, 4, wallH);

    for (let mx = mwX + 4; mx < sx + w - towerW - 4; mx += 10) {
      ctx.fillStyle = p.wall;
      ctx.fillRect(mx, wallY - 8, 6, 9);
    }

    ctx.fillStyle = p.eave;
    ctx.fillRect(mwX - 2, wallY - 5, mwW + 4, 7);
    ctx.fillStyle = blend(p.eave, "#000", 0.5);
    ctx.fillRect(mwX - 2, wallY + 2, mwW + 4, 3);

    const numWin = Math.max(2, Math.floor(mwW / 32));
    const winW = 6; const winH = Math.max(14, wallH - 16);
    for (let i = 0; i < numWin; i += 1) {
      const wx = mwX + Math.round((i + 0.5) * mwW / numWin) - Math.round(winW / 2);
      const midX = wx + winW / 2;
      if (Math.abs(midX - (sx + w / 2)) < doorW + 14) continue;
      drawHouseWindow(wx, wallY + 6, winW, winH, p);
    }

    ctx.fillStyle = blend(p.wall, "#000", 0.5);
    ctx.fillRect(doorX - 3, doorY2 - 4, doorW + 6, doorH + 4);
    drawSplitWoodenDoor(p, doorX, doorY2, doorW, doorH, doorOpen, 3, false);
    ctx.fillStyle = blend(p.door, "#000", 0.4);
    for (const bandY of [doorY2 + Math.round(doorH * 0.3), doorY2 + Math.round(doorH * 0.65)]) {
      ctx.fillRect(doorX, bandY, doorW, 3);
    }
    ctx.fillStyle = p.wallLight;
    ctx.fillRect(doorX - 3, doorY2 - 4, doorW + 6, 3);
  } else {
    ctx.strokeStyle = blend(p.wallDark, p.wallLine, 0.5);
    ctx.lineWidth = 2;
    ctx.strokeRect(mwX + 0.5, wallY + 0.5, mwW - 1, wallH - 1);
    ctx.strokeStyle = blend(p.wallLight, "#000", 0.35);
    ctx.beginPath();
    ctx.moveTo(mwX, wallY + 0.5);
    ctx.lineTo(mwX + mwW, wallY + 0.5);
    ctx.stroke();
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = blend(p.wall, "#000", 0.55);
    ctx.fillRect(doorX - 3, doorY2 - 4, doorW + 6, doorH + 4);
    ctx.restore();
    drawSplitWoodenDoor(p, doorX, doorY2, doorW, doorH, 1, 3, true);
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = blend(p.door, "#000", 0.48);
    for (const bandY of [doorY2 + Math.round(doorH * 0.3), doorY2 + Math.round(doorH * 0.65)]) {
      ctx.fillRect(doorX, bandY, doorW, 3);
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.82;
    ctx.fillStyle = p.wallLight;
    ctx.fillRect(doorX - 3, doorY2 - 4, doorW + 6, 3);
    ctx.restore();
  }

  ctx.restore();
  drawBuildingFrontDetail(sx + towerW, sx + w - towerW, sy + h, variant, p);
}

function drawHouseWindow(x, y, w, h, p) {
  ctx.fillStyle = p.wallDark;
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = p.win;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.fillRect(x + 1, y + 1, Math.round(w / 2) - 1, Math.round(h / 2) - 1);
  ctx.fillStyle = p.wallDark;
  ctx.fillRect(x + Math.round(w / 2), y, 1, h);
  ctx.fillRect(x, y + Math.round(h / 2), w, 1);
}

function drawBuildingFrontDetail(leftX, rightX, groundY, variant, p) {
  const detailW = rightX - leftX;
  const ground = p ? p.ground : "#5a7a44";

  ctx.fillStyle = ground;
  ctx.fillRect(leftX, groundY, detailW, 5);

  if (variant === "desert") {
    ctx.fillStyle = "#c8e06a";
    for (let i = 0; i < 3; i += 1) {
      const bx = leftX + 10 + Math.round(i * detailW / 3);
      ctx.fillRect(bx, groundY - 7, 3, 9);
      ctx.fillRect(bx - 3, groundY - 3, 9, 3);
    }
    return;
  }

  if (variant === "ember") {
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? "#8b3010" : "#6a2808";
      ctx.fillRect(leftX + 8 + Math.round(i * detailW / 4), groundY - 3, 6, 4);
    }
    return;
  }

  const flowerColors = variant === "stone" ? ["#d0e8a0", "#b8d480", "#8ec860"] :
                       variant === "wood" ? ["#e8b840", "#c87830", "#90b820"] :
                       ["#e86870", "#f8c840", "#78c8f0"];
  for (let i = 0; i < 5; i += 1) {
    const fx = leftX + 8 + Math.round(i * detailW / 5);
    ctx.fillStyle = "#3a6030";
    ctx.fillRect(fx, groundY - 5, 2, 6);
    ctx.fillStyle = flowerColors[i % flowerColors.length];
    ctx.fillRect(fx - 1, groundY - 8, 4, 4);
  }

  // Tiny celebratory bunting to make town structures feel friendlier.
  if (detailW > 60) {
    const lineY = groundY - 16;
    ctx.strokeStyle = "rgba(42,22,14,0.7)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(leftX + 6, lineY);
    ctx.quadraticCurveTo((leftX + rightX) / 2, lineY + 5, rightX - 6, lineY);
    ctx.stroke();
    const buntingColors = ["#ff8fa3", "#ffe08a", "#8ad8ff", "#b6ef8a"];
    for (let i = 0; i < 8; i += 1) {
      const px = leftX + 8 + Math.round((detailW - 16) * (i / 7));
      const py = lineY + Math.sin(i * 0.8) * 2;
      ctx.fillStyle = buntingColors[i % buntingColors.length];
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + 4, py + 7);
      ctx.lineTo(px - 4, py + 7);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawLighting() {
  const self = state.players.get(state.selfId);
  // Compute the player's screen position via the same projection used for the world transform
  // so the lighting tracks them regardless of zoom or camera rotation.
  let lightX = canvas.width / 2;
  let lightY = canvas.height / 2;
  if (self) {
    const screen = worldToScreenPoint(
      Number.isFinite(self.renderX) ? self.renderX : self.x,
      Number.isFinite(self.renderY) ? self.renderY : self.y
    );
    lightX = screen.x;
    lightY = screen.y;
  }
  const radius = Math.max(canvas.width, canvas.height) * 0.82;
  const gradient = ctx.createRadialGradient(lightX, lightY, 80, lightX, lightY, radius);

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "multiply";
  gradient.addColorStop(0, "rgba(255, 244, 205, 0.98)");
  gradient.addColorStop(0.45, "rgba(222, 214, 180, 0.94)");
  gradient.addColorStop(1, "rgba(96, 95, 118, 0.72)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.globalCompositeOperation = "screen";
  const glow = ctx.createRadialGradient(lightX - 140, lightY - 180, 0, lightX - 140, lightY - 180, 360);
  glow.addColorStop(0, "rgba(255, 226, 132, 0.16)");
  glow.addColorStop(1, "rgba(255, 226, 132, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}

function drawNauticalPortal(sx, sy, tx, ty, portal) {
  const time = performance.now() / 1000;
  const color = portal.color || "#4ec5ff";
  const T = TILE_SIZE;
  const pulse = 0.5 + Math.sin(time * 2.1) * 0.5;
  const cx = sx + T * 0.5;
  const baseY = sy + T * 0.92;
  const openW = T * 0.7;
  const openH = T * 1.62;
  const capR = openW;
  const rectH = openH - capR;
  const capCY = baseY - rectH - capR;

  drawEllipseShadow(cx, baseY + 4, openW * 2.8, 11, 0.62);

  // The cave mouth clips a moving view of the sea beyond the portal. A sailboat
  // silhouette is deliberately drawn over the horizon so town visitors can
  // tell at a glance that this passage leads to nautical exploration.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - openW, baseY);
  ctx.lineTo(cx - openW, capCY);
  ctx.arc(cx, capCY, capR, Math.PI, 0, false);
  ctx.lineTo(cx + openW, baseY);
  ctx.closePath();
  ctx.clip();
  drawPortalEventHorizon(cx, baseY - openH * 0.52, capR * 1.12, portal, time);

  const boatY = baseY - T * 0.28;
  const boatX = cx + Math.sin(time * 0.7) * 1.5;
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = "#112938";
  ctx.beginPath();
  ctx.moveTo(boatX - T * 0.38, boatY);
  ctx.lineTo(boatX + T * 0.38, boatY);
  ctx.lineTo(boatX + T * 0.2, boatY + T * 0.18);
  ctx.lineTo(boatX - T * 0.24, boatY + T * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(168, 235, 255, 0.7)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(boatX, boatY);
  ctx.lineTo(boatX, boatY - T * 0.62);
  ctx.stroke();
  ctx.fillStyle = "rgba(229, 247, 237, 0.82)";
  ctx.beginPath();
  ctx.moveTo(boatX + 1, boatY - T * 0.58);
  ctx.lineTo(boatX + T * 0.34, boatY - T * 0.18);
  ctx.lineTo(boatX + 1, boatY - T * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(boatX - 1, boatY - T * 0.5);
  ctx.lineTo(boatX - T * 0.22, boatY - T * 0.2);
  ctx.lineTo(boatX - 1, boatY - T * 0.2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.restore();

  // Irregular overlapping boulders make the frame read as a natural cave
  // rather than another constructed fantasy gate.
  const rocks = [
    [-0.92, -0.02, 0.43, 0.38], [-0.86, -0.42, 0.38, 0.46], [-0.68, -0.83, 0.4, 0.4],
    [-0.34, -1.16, 0.46, 0.36], [0, -1.3, 0.5, 0.34], [0.34, -1.16, 0.46, 0.36],
    [0.68, -0.83, 0.4, 0.4], [0.86, -0.42, 0.38, 0.46], [0.92, -0.02, 0.43, 0.38]
  ];
  for (let i = 0; i < rocks.length; i += 1) {
    const [rx, ry, rw, rh] = rocks[i];
    const x = cx + rx * openW;
    const y = baseY + ry * openH;
    ctx.fillStyle = i % 3 === 0 ? "#26343a" : i % 3 === 1 ? "#34464a" : "#3f5150";
    ctx.strokeStyle = "#17262d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, rw * T, rh * T, rx * 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(117, 150, 142, 0.26)";
    ctx.beginPath();
    ctx.ellipse(x - rw * T * 0.18, y - rh * T * 0.22, rw * T * 0.46, rh * T * 0.28, rx * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.globalAlpha = 0.35 + pulse * 0.35;
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 8 + pulse * 8;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, capCY, capR - 1, Math.PI, 0, false);
  ctx.lineTo(cx + openW - 1, baseY);
  ctx.moveTo(cx - openW + 1, baseY);
  ctx.lineTo(cx - openW + 1, capCY);
  ctx.stroke();
  ctx.restore();
}

function drawPortal(sx, sy, tx, ty) {
  const portal = getPortalAtTile(tx, ty);
  if (!portal) return;

  if (portal.style === "stargate") {
    drawStargatePortal(sx, sy, tx, ty, portal);
    return;
  }

  if (portal.style === "nautical") {
    drawNauticalPortal(sx, sy, tx, ty, portal);
    return;
  }

  const time = performance.now() / 1000;
  const color = portal.color || "#75f0ff";
  const T = TILE_SIZE;
  const pulse = 0.5 + Math.sin(time * 2.4) * 0.5;

  // Arch geometry — centred on the portal tile, rising above it
  const cx = sx + T * 0.5;
  const baseY = sy + T * 0.88;
  const openW = T * 0.62;       // half-width of the opening
  const openH = T * 1.48;       // full height of opening (rect + semicap)
  const capR = openW;            // radius of the semicircular top cap
  const rectH = openH - capR;   // height of the rectangular body
  const capCY = baseY - rectH - capR; // centre of the arch cap circle
  const pillarW = 7;

  drawEllipseShadow(cx, baseY + 4, openW * 2.4, 10, 0.5);

  // Clip to arch shape and draw the glowing interior
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - openW, baseY);
  ctx.lineTo(cx - openW, capCY);
  ctx.arc(cx, capCY, capR, Math.PI, 0, false);
  ctx.lineTo(cx + openW, baseY);
  ctx.closePath();
  ctx.clip();
  drawPortalEventHorizon(cx, baseY - openH * 0.52, capR * 1.1, portal, time);
  ctx.restore();

  // --- Stone arch frame ---

  // Small base slab
  const slabW = openW * 2 + pillarW * 2 + 8;
  ctx.fillStyle = "#251808";
  ctx.fillRect(cx - slabW / 2, baseY, slabW, 6);
  ctx.fillStyle = "#3a2412";
  ctx.fillRect(cx - slabW / 2, baseY, slabW, 3);

  // Pillars
  for (const side of [-1, 1]) {
    const px = side === -1 ? cx - openW - pillarW : cx + openW;
    const pillarH = rectH + 4;
    const py = baseY - pillarH;
    // Body
    ctx.fillStyle = "#2e1e0e";
    ctx.fillRect(px, py, pillarW, pillarH);
    // Highlight
    ctx.fillStyle = "#4a3018";
    ctx.fillRect(px, py, 2, pillarH);
    ctx.fillStyle = "#1a0e06";
    ctx.fillRect(px + pillarW - 2, py, 2, pillarH);
    // Cap
    ctx.fillStyle = "#3c2814";
    ctx.fillRect(px - 2, py, pillarW + 4, 5);
    // Rune glyph
    ctx.save();
    ctx.globalAlpha = 0.35 + pulse * 0.45;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 4 + pulse * 4;
    const ry = py + pillarH * 0.42;
    ctx.fillRect(px + 2, ry, pillarW - 4, 2);
    ctx.fillRect(px + Math.floor(pillarW / 2) - 1, ry - 5, 2, 10);
    ctx.restore();
  }

  // Arch top — thick stone arc drawn as a filled ring segment
  ctx.save();
  ctx.strokeStyle = "#2e1e0e";
  ctx.lineWidth = pillarW * 2 + 2;
  ctx.beginPath();
  ctx.arc(cx, capCY, capR + pillarW, Math.PI, 0, false);
  ctx.stroke();
  // Outer shadow edge
  ctx.strokeStyle = "#1a0e06";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, capCY, capR + pillarW * 2, Math.PI, 0, false);
  ctx.stroke();
  // Inner highlight edge
  ctx.strokeStyle = "#4a3018";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, capCY, capR + pillarW - 1, Math.PI, 0, false);
  ctx.stroke();
  ctx.restore();

  // Glowing inner rim around the entire arch opening
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.38 + pulse * 0.38;
  ctx.shadowColor = color;
  ctx.shadowBlur = 7 + pulse * 6;
  ctx.beginPath();
  ctx.moveTo(cx - openW, baseY);
  ctx.lineTo(cx - openW, capCY);
  ctx.arc(cx, capCY, capR, Math.PI, 0, false);
  ctx.lineTo(cx + openW, baseY);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;
  ctx.restore();

  // Portal name
  ctx.font = "bold 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(8,12,18,0.85)";
  ctx.fillStyle = color;
  ctx.strokeText(portal.name, cx, baseY + 18);
  ctx.fillText(portal.name, cx, baseY + 18);
}

function drawStargatePortal(sx, sy, tx, ty, portal) {
  const time = performance.now() / 1000;
  const color = portal.color || "#67f0ff";
  const T = TILE_SIZE;
  const cx = sx + T * 0.5;
  const cy = sy + T * 0.5;
  const outerR = T * 1.75;
  const innerR = T * 1.18;
  const pulse = 0.5 + Math.sin(time * 2.8) * 0.5;

  drawEllipseShadow(cx - outerR, cy + outerR * 0.66, outerR * 2, 18, 0.4);

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.clip();
  drawPortalEventHorizon(cx, cy, innerR, portal, time, true);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "#1a2434";
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#415369";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 2, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 0.7 + pulse * 0.2;
  ctx.shadowColor = color;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR - 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, innerR + 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "#dffaff";
  ctx.shadowColor = color;
  ctx.shadowBlur = 8;
  for (let i = 0; i < 12; i += 1) {
    const a = time * 0.7 + (i / 12) * Math.PI * 2;
    const r = outerR - 7 + Math.sin(time * 3 + i) * 1.5;
    ctx.fillRect(cx + Math.cos(a) * r - 1, cy + Math.sin(a) * r - 1, 2, 2);
  }
  ctx.restore();

  ctx.save();
  ctx.font = "bold 11px ui-sans-serif, system-ui";
  ctx.textAlign = "center";
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(8,12,18,0.85)";
  ctx.fillStyle = color;
  ctx.strokeText(portal.name, cx, cy + outerR + 18);
  ctx.fillText(portal.name, cx, cy + outerR + 18);
  ctx.restore();
}

function drawPortalEventHorizon(cx, cy, r, portal, time, stargate = false) {
  // Deep arcane void
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  if (stargate) {
    grad.addColorStop(0, "#061520");
    grad.addColorStop(0.45, "#0b3142");
    grad.addColorStop(1, "#050b12");
  } else {
    grad.addColorStop(0, "#0a0420");
    grad.addColorStop(0.55, "#0e0828");
    grad.addColorStop(1, "#18103a");
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  if (portal?.preview?.tiles) {
    const size = portal.preview.size;
    const viewD = r * 2;
    const cellW = viewD / size;
    const cellH = viewD / size;
    const ox = cx - r;
    const oy = cy - r;

    for (let py = 0; py < size; py += 1) {
      for (let px = 0; px < size; px += 1) {
        const dx = (px + 0.5) / size - 0.5;
        const dy = (py + 0.5) / size - 0.5;
        const dist = Math.hypot(dx, dy) * 2;
        if (dist > 1.05) continue;
        const tile = portal.preview.tiles[py * size + px];
        const waveX = Math.sin(time * 1.6 + py * 0.4 + px * 0.2) * 3 * (0.3 + dist);
        const waveY = Math.cos(time * 1.2 + px * 0.3 + py * 0.25) * 2.5 * (0.3 + dist);
        drawPortalPreviewTile(tile, ox + px * cellW + waveX, oy + py * cellH + waveY, cellW + 1, cellH + 1, px, py, time, portal?.previewTheme);
      }
    }
  }

  const rgb = hexToRgb(portal?.color || "#75f0ff");

  // Magical vortex wisps rotating around center
  for (let wisp = 0; wisp < 3; wisp += 1) {
    const wispAngle = time * 0.7 + (wisp / 3) * Math.PI * 2;
    const wx = cx + Math.cos(wispAngle) * r * 0.28;
    const wy = cy + Math.sin(wispAngle) * r * 0.28;
    const wispGrad = ctx.createRadialGradient(wx, wy, 0, cx, cy, r);
    wispGrad.addColorStop(0, `rgba(${rgb}, 0.38)`);
    wispGrad.addColorStop(0.45, `rgba(${rgb}, 0.08)`);
    wispGrad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = wispGrad;
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  if (stargate) {
    ctx.save();
    ctx.strokeStyle = `rgba(${rgb}, 0.42)`;
    ctx.lineWidth = 3;
    for (let ring = 0; ring < 3; ring += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, r * (0.38 + ring * 0.18), 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let spokes = 0; spokes < 10; spokes += 1) {
      const a = time * 0.7 + (spokes / 10) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * 0.18, cy + Math.sin(a) * r * 0.18);
      ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx.stroke();
    }
    ctx.restore();
  } else {
    // Rotating spiral arms
    ctx.save();
    for (let arm = 0; arm < 2; arm += 1) {
      ctx.beginPath();
      const armOffset = arm * Math.PI;
      for (let step = 0; step <= 40; step += 1) {
        const t = step / 40;
        const angle = time * 0.9 + armOffset + t * Math.PI * 3.5;
        const sr = t * r * 0.88;
        const spx = cx + Math.cos(angle) * sr;
        const spy = cy + Math.sin(angle) * sr;
        if (step === 0) ctx.moveTo(spx, spy);
        else ctx.lineTo(spx, spy);
      }
      ctx.strokeStyle = `rgba(${rgb}, 0.25)`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();

    // Central arcane glow
    const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 0.45);
    coreGrad.addColorStop(0, `rgba(255, 255, 255, 0.18)`);
    coreGrad.addColorStop(0.5, `rgba(${rgb}, 0.12)`);
    coreGrad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
    ctx.fill();

    // Floating arcane motes
    for (let i = 0; i < 6; i += 1) {
      const moteAngle = time * 0.5 + i * (Math.PI / 3);
      const moteR = r * 0.2 + Math.sin(time * 1.4 + i * 1.1) * r * 0.3;
      const mx = cx + Math.cos(moteAngle) * moteR;
      const my = cy + Math.sin(moteAngle) * moteR;
      const brightness = 0.5 + Math.sin(time * 2.5 + i * 0.9) * 0.4;
      ctx.shadowColor = `rgba(${rgb}, 0.9)`;
      ctx.shadowBlur = 6;
      ctx.fillStyle = `rgba(255,255,255,${brightness * 0.7})`;
      ctx.beginPath();
      ctx.arc(mx, my, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  }
}

function drawPortalPreviewTile(tile, x, y, w, h, px, py, time, theme = state.worldTheme) {
  const colors = getTileColors(tile, theme);
  ctx.fillStyle = colors[0];
  ctx.fillRect(x, y, w, h);

  if (tile === TILE.WATER) {
    ctx.fillStyle = colors[1];
    ctx.fillRect(x, y + h * (0.35 + Math.sin(time * 2 + px) * 0.08), w, h * 0.16);
    return;
  }

  if (tile === TILE.LAVA) {
    ctx.fillStyle = colors[1];
    ctx.fillRect(x + w * 0.18, y + h * 0.35, w * 0.64, h * 0.18);
    ctx.fillStyle = colors[2];
    ctx.fillRect(x + w * 0.42, y + h * 0.62, w * 0.36, h * 0.12);
    return;
  }

  if (tile === TILE.PATH || tile === TILE.STONE || tile === TILE.FLOOR || tile === TILE.DIRT || tile === TILE.COBBLE || tile === TILE.STONE_ROAD) {
    ctx.fillStyle = colors[1] || colors[0];
    ctx.fillRect(x, y + h * 0.42, w, Math.max(1, h * 0.18));
    return;
  }

  if (tile === TILE.TREE) {
    ctx.fillStyle = colors[1] || colors[0];
    ctx.beginPath();
    ctx.arc(x + w * 0.5, y + h * 0.42, Math.max(2, Math.min(w, h) * 0.36), 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (tile === TILE.FLOWERS) {
    ctx.fillStyle = colors[1] || "#ffd166";
    ctx.fillRect(x + w * 0.22, y + h * 0.24, Math.max(1, w * 0.18), Math.max(1, h * 0.18));
    ctx.fillStyle = colors[2] || "#f26d6d";
    ctx.fillRect(x + w * 0.62, y + h * 0.58, Math.max(1, w * 0.18), Math.max(1, h * 0.18));
  }
}

function drawPortalTransitionOverlay() {
  const fx = state.portalTransition;
  if (!fx) {
    return;
  }

  const now = performance.now();
  const pct = Math.min(1, Math.max(0, (now - fx.startedAt) / fx.duration));
  if (pct >= 1) {
    state.portalTransition = null;
    return;
  }

  const color = fx.color || "#75f0ff";
  const rgb = hexToRgb(color);
  const travel = pct < 0.5 ? pct / 0.5 : (1 - pct) / 0.5;
  const radius = Math.hypot(canvas.width, canvas.height) * (0.18 + travel * 0.78);
  const alpha = 0.18 + travel * 0.56;

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = `rgba(5, 8, 18, ${0.16 + travel * 0.42})`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.globalCompositeOperation = "screen";

  const gradient = ctx.createRadialGradient(
    canvas.width / 2,
    canvas.height / 2,
    Math.max(1, radius * 0.08),
    canvas.width / 2,
    canvas.height / 2,
    radius
  );
  gradient.addColorStop(0, `rgba(255,255,255,${0.18 + travel * 0.18})`);
  gradient.addColorStop(0.34, `rgba(${rgb},${alpha})`);
  gradient.addColorStop(0.72, `rgba(${rgb},${alpha * 0.28})`);
  gradient.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = `rgba(255,255,255,${0.25 + travel * 0.35})`;
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    const r = radius * (0.22 + i * 0.18) + Math.sin(now * 0.01 + i) * 18;
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function drawTree(sx, sy, tx, ty) {
  const crown = hash2(tx, ty, 11);
  const frost = getTile(tx, ty + 1) === TILE.SNOW || getTile(tx, ty - 1) === TILE.SNOW;
  const ember = getTile(tx, ty + 1) === TILE.DARK_GRASS && tx > 80 && ty < -70;
  const leaf = frost ? "#5d8183" : ember ? "#244030" : crown > 0.5 ? "#2f6a45" : "#23583d";
  const leafDark = frost ? "#365d62" : ember ? "#1b2f28" : "#194532";
  const leafLight = frost ? "#8aa9a2" : ember ? "#496c3b" : "#5f8d4a";
  const trunk = ember ? "#4b2d27" : "#5b3b26";
  const offset = Math.round((hash2(tx, ty, 15) - 0.5) * 8);
  const height = 36 + Math.round(hash2(tx, ty, 16) * 14);
  const baseY = sy + 27;

  drawCastShadow(sx + 6 + offset, sy + 21, 34, 12, 0.38);
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.36)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = trunk;
  ctx.fillRect(sx + 13 + offset, baseY - 16, 8, 17);
  ctx.fillStyle = leafDark;
  ctx.fillRect(sx - 3 + offset, baseY - height + 12, 38, 20);
  ctx.fillStyle = leaf;
  ctx.fillRect(sx - 7 + offset, baseY - height + 19, 46, 18);
  ctx.fillStyle = leafLight;
  ctx.fillRect(sx + 1 + offset, baseY - height + 6, 30, 14);
  ctx.fillStyle = leaf;
  ctx.fillRect(sx + 5 + offset, baseY - height, 22, 10);
  ctx.restore();

  ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  ctx.fillRect(sx + 5 + offset, baseY - height + 9, 9, 3);
  ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
  ctx.fillRect(sx + 20 + offset, baseY - height + 24, 13, 4);
}

function drawHouseWall(sx, sy, tx, ty, colors) {
  const northTile = getTile(tx, ty - 1);
  const southTile = getTile(tx, ty + 1);
  const isRoofEdge = northTile !== TILE.WALL && northTile !== TILE.FLOOR && northTile !== TILE.DOOR;

  drawCastShadow(sx + 5, sy + 22, TILE_SIZE + 5, 8, 0.28);
  ctx.fillStyle = colors[1];
  ctx.fillRect(sx, sy + 4, TILE_SIZE, 24);
  ctx.fillStyle = colors[0];
  ctx.fillRect(sx + 2, sy + 10, TILE_SIZE - 4, 16);
  ctx.fillStyle = colors[2];
  ctx.fillRect(sx + 4, sy + 8, TILE_SIZE - 8, 2);
  ctx.fillStyle = "#d7c09a";
  ctx.fillRect(sx + 6, sy + 12, 4, 4);
  ctx.fillRect(sx + 22, sy + 12, 4, 4);
  ctx.fillStyle = "#9d5a39";
  ctx.fillRect(sx + 11, sy + 18, 10, 5);

  if (isRoofEdge) {
    drawRoof(sx, sy, colors, southTile === TILE.WALL || southTile === TILE.FLOOR || southTile === TILE.DOOR);
  }
}

function drawHouseFloor(sx, sy, tx, ty, colors) {
  scatterPixels(sx, sy, tx, ty, colors[1], 4, 2);
  ctx.fillStyle = colors[2];
  for (let i = 0; i < 4; i += 1) {
    ctx.fillRect(sx, sy + 3 + i * 7, TILE_SIZE, 1);
  }
}

function drawHouseDoor(sx, sy, tx, ty, colors) {
  drawCastShadow(sx + 5, sy + 22, TILE_SIZE + 5, 8, 0.3);
  ctx.fillStyle = colors[1];
  ctx.fillRect(sx + 8, sy + 2, 16, TILE_SIZE - 3);
  ctx.fillStyle = colors[2];
  ctx.fillRect(sx + 10, sy + 4, 12, TILE_SIZE - 7);
  ctx.fillStyle = "#c8a040";
  ctx.fillRect(sx + 20, sy + 15, 2, 2);
  drawRoof(sx, sy, colors, true);
  ctx.fillStyle = "#5f381e";
  ctx.fillRect(sx + 11, sy + 19, 2, 9);
  ctx.fillRect(sx + 17, sy + 19, 2, 9);
}

function drawRoof(sx, sy, colors, broad = false) {
  ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
  ctx.fillRect(sx + 3, sy + 8, TILE_SIZE - 2, 4);
  ctx.fillStyle = "#7c3f31";
  ctx.fillRect(sx - 2, sy + 1, TILE_SIZE + 4, 7);
  ctx.fillStyle = "#a1513f";
  ctx.fillRect(sx, sy + 2, TILE_SIZE, 4);
  if (broad) {
    ctx.fillStyle = "#5d281f";
    ctx.fillRect(sx + 4, sy, TILE_SIZE - 8, 2);
  }
  ctx.fillStyle = colors[2];
  ctx.fillRect(sx + 2, sy + 4, 8, 1);
  ctx.fillRect(sx + 22, sy + 4, 8, 1);
  ctx.fillStyle = "#5f381e";
  ctx.fillRect(sx + 13, sy - 1, 6, 4);
  ctx.fillStyle = "#c96f4b";
  ctx.fillRect(sx + 14, sy - 3, 4, 3);
}

function drawCastShadow(x, y, w, h, alpha) {
  ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
  ctx.fillRect(x + 3, y + 2, w, h);
  ctx.fillStyle = `rgba(0, 0, 0, ${alpha * 0.55})`;
  ctx.fillRect(x + 7, y + h, Math.max(2, w - 8), 3);
}

function drawEllipseShadow(x, y, w, h, alpha) {
  ctx.fillStyle = `rgba(0, 0, 0, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
}

// getTile runs thousands of times a frame (props, shadows, lighting). Neighbouring tiles are
// nearly always in the same chunk, so remember the last chunk instead of building a string key
// and doing a Map lookup each time. Any change to state.chunks must call invalidateTileChunkCache().
var tileCacheCx = NaN;
var tileCacheCy = NaN;
var tileCacheChunk = null;

function invalidateTileChunkCache() {
  tileCacheCx = NaN;
  tileCacheCy = NaN;
  tileCacheChunk = null;
}

function getTile(tileX, tileY) {
  const cx = Math.floor(tileX / CHUNK_SIZE);
  const cy = Math.floor(tileY / CHUNK_SIZE);
  let chunk;
  if (cx === tileCacheCx && cy === tileCacheCy) {
    chunk = tileCacheChunk;
  } else {
    chunk = state.chunks.get(chunkKey(cx, cy)) || null;
    tileCacheCx = cx;
    tileCacheCy = cy;
    tileCacheChunk = chunk;
  }
  if (!chunk) {
    return isNauticalWorld() ? TILE.WATER : TILE.DARK_GRASS;
  }

  const localX = tileX - cx * CHUNK_SIZE;
  const localY = tileY - cy * CHUNK_SIZE;
  return chunk.tiles[localY * CHUNK_SIZE + localX];
}

function getPortalAtTile(tileX, tileY) {
  for (const portal of state.portals.values()) {
    if (portal.x === tileX && portal.y === tileY) {
      return portal;
    }
  }
  return null;
}

function isInteriorTileCoordinate(tileX, tileY) {
  return tileX >= 9996 && tileY >= 9996 && tileY < 10014;
}

function chunkKey(cx, cy) {
  return `${cx},${cy}`;
}

function modulo(value, size) {
  return ((value % size) + size) % size;
}

function hash2(x, y, seed) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ seed;
  h = (h ^ (h >>> 13)) >>> 0;
  h = Math.imul(h, 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function blend(hex, otherHex, amount) {
  const a = parseHexColor(hex);
  const b = parseHexColor(otherHex);
  const mix = (from, to) => Math.round(from + (to - from) * amount);
  return `rgb(${mix(a.r, b.r)}, ${mix(a.g, b.g)}, ${mix(a.b, b.b)})`;
}

function parseHexColor(hex) {
  const value = hex.replace("#", "");
  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16)
  };
}

let resizeRaf = 0;

function canvasCssSize() {
  const rect = canvas.getBoundingClientRect();
  const vv = window.visualViewport;
  const width = Math.round(rect.width || vv?.width || window.innerWidth || 1);
  const height = Math.round(rect.height || vv?.height || window.innerHeight || 1);
  return {
    width: Math.max(1, width),
    height: Math.max(1, height)
  };
}

function resize() {
  const size = canvasCssSize();
  canvas.width = size.width;
  canvas.height = size.height;
  chunkCanvasCache.clear();
  resize3DCanvas();
  if (state?.joined) {
    state.requestedChunks.clear();
    requestVisibleChunks();
    sendViewUpdate();
  }
}

function scheduleCanvasResize() {
  if (resizeRaf) cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0;
    resize();
  });
  setTimeout(resize, 180);
  setTimeout(resize, 420);
}

function restorePartyPanelPosition() {
  if (!partyPanel) return;
  try {
    const raw = localStorage.getItem(PARTY_PANEL_POS_KEY);
    if (!raw) return;
    const pos = JSON.parse(raw);
    if (!Number.isFinite(pos.left) || !Number.isFinite(pos.top)) return;
    partyPanel.style.right = "auto";
    partyPanel.style.bottom = "auto";
    partyPanel.style.left = `${Math.max(0, pos.left)}px`;
    partyPanel.style.top = `${Math.max(0, pos.top)}px`;
  } catch {
    /* ignore corrupt storage */
  }
}

function savePartyPanelPosition() {
  if (!partyPanel || partyPanel.classList.contains("hidden")) return;
  const rect = partyPanel.getBoundingClientRect();
  try {
    localStorage.setItem(
      PARTY_PANEL_POS_KEY,
      JSON.stringify({ left: Math.round(rect.left), top: Math.round(rect.top) })
    );
  } catch {
    /* storage full / private mode */
  }
}

function initDraggablePanels() {
  const panels = [
    equipmentPanel,
    bagsPanel,
    shopPanel,
    shipTerminalPanel,
    traderPanel,
    talentPanel,
    questPanel,
    teleportMenuPanel,
    questOfferPanel,
    partyPanel,
    friendsWindow,
    tradePanel,
    buyHousePanel,
    companionOfferPanel,
    document.querySelector("#progression"),
    document.querySelector("#chat")
    // Not #menu: it is a full-screen overlay with the panel centred inside. Dragging it by its
    // heading pinned the overlay's top-left and shrank it to the panel, so the panel jumped to
    // the top of the screen mid-tap, and on phones the tap's click landed on "Log out".
  ];
  for (const panel of panels) {
    makeDraggable(panel);
  }
  restorePartyPanelPosition();
}

function makeDraggable(panel) {
  if (!panel || panel.dataset.dragReady === "1") return;
  const head = panel.querySelector(PANEL_DRAG_HANDLE_SELECTOR);
  if (!head) return;
  panel.dataset.dragReady = "1";

  let startX = 0;
  let startY = 0;
  let startLeft = 0;
  let startTop = 0;
  let dragging = false;

  head.style.cursor = "grab";
  head.style.touchAction = "none";

  head.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, input, select, textarea, a, label")) return;
    // On phones/tablets windows are bottom sheets pinned by CSS: dragging only cleared their
    // bottom anchor, so a touch on the header made the sheet jump up the screen.
    if (document.body.classList.contains("mobile")) return;
    e.preventDefault();
    head.setPointerCapture(e.pointerId);
    head.style.cursor = "grabbing";
    dragging = true;

    const rect = panel.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    startLeft = rect.left;
    startTop = rect.top;

    panel.style.right = "auto";
    panel.style.bottom = "auto";
    panel.style.left = `${startLeft}px`;
    panel.style.top = `${startTop}px`;
  });

  head.addEventListener("pointermove", (e) => {
    if (!dragging || e.buttons === 0) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const newLeft = Math.max(0, Math.min(window.innerWidth - 80, startLeft + dx));
    const newTop = Math.max(0, Math.min(window.innerHeight - 40, startTop + dy));
    panel.style.left = `${newLeft}px`;
    panel.style.top = `${newTop}px`;
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    head.style.cursor = "grab";
    try {
      head.releasePointerCapture(e.pointerId);
    } catch {
      /* already released */
    }
    if (panel.id === "partyPanel") {
      savePartyPanelPosition();
    }
  };

  head.addEventListener("pointerup", endDrag);
  head.addEventListener("pointercancel", endDrag);
}

function setStatus(text) {
  statusEl.textContent = text;
}

function setWorldTheme(theme) {
  const next = theme === SCI_FI_THEME
    ? SCI_FI_THEME
    : theme === NAUTICAL_THEME
      ? NAUTICAL_THEME
      : theme === PIRATE_THEME
        ? PIRATE_THEME
        : theme === ALIEN_THEME
          ? ALIEN_THEME
          : theme === DUNGEON_THEME
            ? DUNGEON_THEME
            : "fantasy";
  if (state.worldTheme === next) {
    return;
  }
  state.worldTheme = next;
  document.body.classList.toggle("theme-sci-fi", next === SCI_FI_THEME);
  document.body.classList.toggle("theme-nautical", next === NAUTICAL_THEME);
  document.body.classList.toggle("theme-pirate", next === PIRATE_THEME);
  document.body.classList.toggle("theme-alien", next === ALIEN_THEME);
  document.body.classList.toggle("theme-dungeon", next === DUNGEON_THEME);
  if (next === SCI_FI_THEME) {
    document.body.classList.remove("theme-fantasy");
    document.body.classList.remove("theme-alien");
    document.body.classList.remove("theme-dungeon");
    document.body.classList.remove("theme-nautical");
    document.body.classList.remove("theme-pirate");
  } else if (next === NAUTICAL_THEME) {
    document.body.classList.remove("theme-fantasy");
    document.body.classList.remove("theme-sci-fi");
    document.body.classList.remove("theme-alien");
    document.body.classList.remove("theme-dungeon");
    document.body.classList.remove("theme-pirate");
  } else if (next === PIRATE_THEME) {
    document.body.classList.remove("theme-fantasy");
    document.body.classList.remove("theme-sci-fi");
    document.body.classList.remove("theme-alien");
    document.body.classList.remove("theme-dungeon");
    document.body.classList.remove("theme-nautical");
  } else if (next === ALIEN_THEME) {
    document.body.classList.remove("theme-fantasy");
    document.body.classList.remove("theme-sci-fi");
    document.body.classList.remove("theme-dungeon");
    document.body.classList.remove("theme-nautical");
    document.body.classList.remove("theme-pirate");
  } else if (next === DUNGEON_THEME) {
    document.body.classList.remove("theme-fantasy");
    document.body.classList.remove("theme-sci-fi");
    document.body.classList.remove("theme-alien");
    document.body.classList.remove("theme-nautical");
    document.body.classList.remove("theme-pirate");
  } else {
    document.body.classList.add("theme-fantasy");
    document.body.classList.remove("theme-alien");
    document.body.classList.remove("theme-sci-fi");
    document.body.classList.remove("theme-dungeon");
    document.body.classList.remove("theme-nautical");
    document.body.classList.remove("theme-pirate");
  }
  chunkCanvasCache.clear();
}

function syncWorldThemeFromSelf() {
  const self = state.players.get(state.selfId);
  if (!self) {
    return;
  }
  const cx = Math.floor(self.x / CHUNK_SIZE);
  const cy = Math.floor(self.y / CHUNK_SIZE);
  const chunk = state.chunks.get(chunkKey(cx, cy));
  if (chunk?.theme) {
    setWorldTheme(chunk.theme);
  }
}
