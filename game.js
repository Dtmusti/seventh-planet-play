const canvas = document.getElementById("battlefield");
const ctx = canvas.getContext("2d");

const ui = {
  credits: document.getElementById("credits"), iron: document.getElementById("iron"), difficulty: document.getElementById("difficulty-label"),
  sarmit: document.getElementById("sarmit"),
  localResourceName: document.getElementById("local-resource-name"),
  creditIncome: document.getElementById("credit-income"), ironIncome: document.getElementById("iron-income"), sarmitIncome: document.getElementById("sarmit-income"),
  city: document.getElementById("city-health"), wave: document.getElementById("wave-label"),
  speed: document.getElementById("speed-label"), pause: document.getElementById("pause-button"), speedDown: document.getElementById("speed-down"), speedUp: document.getElementById("speed-up"), speedToggle: document.getElementById("speed-toggle"),
  waveName: document.getElementById("wave-name"), waveDescription: document.getElementById("wave-description"),
  nextWaveTitle: document.getElementById("next-wave-title"), nextWaveCopy: document.getElementById("next-wave-copy"),
  optionalRoute: document.getElementById("optional-route"),
  start: document.getElementById("start-wave"), quickFinishRoute: document.getElementById("finish-route-quick"), newOperation: document.getElementById("new-operation"), banner: document.getElementById("banner"),
  towerButtons: document.getElementById("tower-buttons"), selected: document.getElementById("selected-info"),
  cityButtons: document.getElementById("city-buttons"), perkSummary: document.getElementById("perk-summary"),
  towerInfo: document.getElementById("tower-info"), towerUpgrade: document.getElementById("tower-upgrade"),
  shock: document.getElementById("shock-button"), ignition: document.getElementById("ignition-button"),
  resonance: document.getElementById("resonance-label"), modal: document.getElementById("choice-modal"),
  mission: document.getElementById("mission-note"),
  rewardModal: document.getElementById("reward-modal"), rewardActions: document.getElementById("reward-actions"),
  bannerModal: document.getElementById("banner-choice-modal"), bannerActions: document.getElementById("banner-choice-actions"),
  lootButton: document.getElementById("loot-button"),
  enemyInfo: document.getElementById("enemy-info"),
  routeModal: document.getElementById("route-modal"), routeCount: document.getElementById("route-selection-count"), routeTitle: document.getElementById("route-choice-title"), routeCopy: document.getElementById("route-choice-copy"), finishRoute: document.getElementById("finish-route"),
  routeReminder: document.getElementById("route-reminder"),
  labReminder: document.getElementById("lab-reminder"), labReminderGo: document.getElementById("lab-reminder-go"), labReminderSkip: document.getElementById("lab-reminder-skip"),
  labModal: document.getElementById("lab-modal"), researchActions: document.getElementById("research-actions"), researchStatus: document.getElementById("research-status"), researchProgress: document.getElementById("research-progress"), closeLab: document.getElementById("close-lab"),
  marketModal: document.getElementById("market-modal"), marketActions: document.getElementById("market-actions"), closeMarket: document.getElementById("close-market"),
  depotPanel: document.getElementById("depot-panel"), depotTitle: document.getElementById("depot-title"), depotCopy: document.getElementById("depot-copy"), closeDepot: document.getElementById("close-depot"),
  researchIndicator: document.getElementById("research-indicator"),
  gameOverModal: document.getElementById("game-over-modal"), gameOverCopy: document.getElementById("game-over-copy"), returnMenu: document.getElementById("return-menu"), continueRun: document.getElementById("continue-run"), mainMenuModal: document.getElementById("main-menu-modal"),
  topHomeButton: document.getElementById("top-home-button"), pauseMenuButton: document.getElementById("pause-menu-button"), pauseMenuModal: document.getElementById("pause-menu-modal"), pauseMenuResume: document.getElementById("pause-menu-resume"), pauseMenuHome: document.getElementById("pause-menu-home"), pauseMenuSettings: document.getElementById("pause-menu-settings"), pauseMenuExit: document.getElementById("pause-menu-exit"), pauseExitNote: document.getElementById("pause-exit-note"),
  menuPlay: document.getElementById("menu-play"), menuContinue: document.getElementById("menu-continue"), menuContinueCopy: document.getElementById("menu-continue-copy"), menuStory: document.getElementById("menu-story"), menuSettings: document.getElementById("menu-settings"), menuExit: document.getElementById("menu-exit"), menuExitNote: document.getElementById("menu-exit-note"),
  difficultyModal: document.getElementById("difficulty-modal"), difficultyTitle: document.getElementById("difficulty-title"), difficultySubtitle: document.getElementById("difficulty-subtitle"), difficultyOptions: document.getElementById("difficulty-options"), difficultyNote: document.getElementById("difficulty-note"), confirmDifficulty: document.getElementById("confirm-difficulty"), closeDifficulty: document.getElementById("close-difficulty"), settingsDifficultyOptions: document.getElementById("settings-difficulty-options"),
  storyModal: document.getElementById("story-modal"), closeStory: document.getElementById("close-story"), storyCinematic: document.getElementById("story-cinematic"), storySceneImage: document.getElementById("story-scene-image"), storySceneNumber: document.getElementById("story-scene-number"), storySceneTitle: document.getElementById("story-scene-title"), storySceneCaption: document.getElementById("story-scene-caption"), storySceneDots: document.getElementById("story-scene-dots"), storyPlayPause: document.getElementById("story-play-pause"), storyNext: document.getElementById("story-next"), storyReadNow: document.getElementById("story-read-now"), storyReading: document.getElementById("story-reading"),
  settingsModal: document.getElementById("settings-modal"), closeSettings: document.getElementById("close-settings"), settingsEffects: document.getElementById("settings-effects"), settingsEffectsValue: document.getElementById("settings-effects-value"), settingsReducedMotion: document.getElementById("settings-reduced-motion"), settingsCaptions: document.getElementById("settings-captions"),
  towerBuildModal: document.getElementById("tower-build-modal"), towerBriefingTitle: document.getElementById("tower-briefing-title"), towerBriefingCopy: document.getElementById("tower-briefing-copy"), confirmTowerBuild: document.getElementById("confirm-tower-build"), cancelTowerBuild: document.getElementById("cancel-tower-build"),
  centerModal: document.getElementById("center-modal"), centerBriefingTitle: document.getElementById("center-briefing-title"), centerBriefingCopy: document.getElementById("center-briefing-copy"), confirmCenter: document.getElementById("confirm-center"), cancelCenter: document.getElementById("cancel-center"), towerTooltip: document.getElementById("tower-tooltip"),
  cloudStatus: document.getElementById("cloud-status"), cloudForm: document.getElementById("cloud-auth-form"), cloudEmail: document.getElementById("cloud-email"), cloudPassword: document.getElementById("cloud-password"), cloudSignIn: document.getElementById("cloud-sign-in"), cloudSignUp: document.getElementById("cloud-sign-up"), cloudSignOut: document.getElementById("cloud-sign-out"),
  campaignButton: document.getElementById("campaign-button"), campaignModal: document.getElementById("campaign-modal"), closeCampaign: document.getElementById("close-campaign"), campaignSummary: document.getElementById("campaign-summary"), campaignMap: document.getElementById("campaign-map"), campaignActTitle: document.getElementById("campaign-act-title"), campaignActCopy: document.getElementById("campaign-act-copy"), campaignWaveTrack: document.getElementById("campaign-wave-track"), difficultyOptions: document.getElementById("difficulty-options"), difficultyNote: document.getElementById("difficulty-note"),
};

const requestedPlanetParam = new URLSearchParams(window.location.search).get("planet");
const DIFFICULTY_MODES = GAME_DATA.difficulties || {};
const DEFAULT_DIFFICULTY_ID = "normal";
const requestedDifficultyParam = new URLSearchParams(window.location.search).get("difficulty");
const requestedDifficultyId = DIFFICULTY_MODES[requestedDifficultyParam] ? requestedDifficultyParam : DEFAULT_DIFFICULTY_ID;
const requestedNewOperation = new URLSearchParams(window.location.search).get("new") === "1";
if (requestedNewOperation) {
  const cleanUrl = new URL(window.location.href);
  cleanUrl.searchParams.delete("new");
  window.history.replaceState(null, "", cleanUrl.toString());
}
function difficultyDefinition(id = state.difficultyId) { return DIFFICULTY_MODES[id] || DIFFICULTY_MODES[DEFAULT_DIFFICULTY_ID]; }
function difficultyName(id = state.difficultyId) { return difficultyDefinition(id).name; }
function startingResourcesForDifficulty(id) {
  const multiplier = difficultyDefinition(id).startingResources;
  return Object.fromEntries(Object.entries(PLANET.startingResources).map(([resource, amount]) => [resource, Math.round(amount * multiplier)]));
}
// Sorgu parametresiz bağlantı artık gerçek ana menüdür. Böylece oyuncu
// oynamaya başlamadan Sarm adına boş bir operasyon kaydı oluşturulmaz.
const validRequestedPlanetId = requestedPlanetParam && GAME_DATA.planets[requestedPlanetParam] ? requestedPlanetParam : null;
const isMainMenuEntry = !validRequestedPlanetId;
const isPlayableSession = Boolean(validRequestedPlanetId);
const requestedPlanetId = validRequestedPlanetId || GAME_DATA.activePlanet;
function resolvePlanet(id) {
  const base = GAME_DATA.planets.sarm, selected = GAME_DATA.planets[id] || base;
  if (selected.id === base.id) return base;
  // Yeni gezegenler yalnızca farklı olan verilerini yazar; ortak savunma
  // sistemleri Sarm temelinden miras alınır. Böylece gezegen eklemek güvenli kalır.
  return {
    ...base, ...selected,
    city: { ...base.city, ...(selected.city || {}) },
    map: { ...base.map, ...(selected.map || {}), palette: { ...(base.map.palette || {}), ...(selected.map?.palette || {}) } },
    route: { ...base.route, ...(selected.route || {}) },
    economy: { ...base.economy, ...(selected.economy || {}), resourceCenters: selected.economy?.resourceCenters || base.economy.resourceCenters },
    hero: { ...base.hero, ...(selected.hero || {}), abilities: { ...base.hero.abilities, ...(selected.hero?.abilities || {}) } },
    towers: selected.towers || base.towers,
    cityBuildings: selected.cityBuildings || base.cityBuildings,
    perks: selected.perks || base.perks,
    banners: selected.banners || base.banners,
    researches: selected.researches || base.researches,
    waves: selected.waves || base.waves,
    enemies: { ...base.enemies, ...(selected.enemies || {}) },
    targetingOptions: selected.targetingOptions || base.targetingOptions,
    outposts: selected.outposts || base.outposts,
  };
}
const baseResolvedPlanet = resolvePlanet(requestedPlanetId);
const demoDefinition = window.SARM_DEMO ? GAME_DATA.demos?.sarm3d : null;
// A demo overlays explicit content data; the six campaign definitions stay intact.
const PLANET = demoDefinition ? {
  ...baseResolvedPlanet,
  startingResources: { ...baseResolvedPlanet.startingResources, ...(demoDefinition.startingResources || {}) },
  map: { ...baseResolvedPlanet.map, ...demoDefinition.map, palette: { ...baseResolvedPlanet.map.palette, ...(demoDefinition.map?.palette || {}) } },
  route: { ...baseResolvedPlanet.route, ...demoDefinition.route },
  economy: { ...baseResolvedPlanet.economy, resourceCenters: { ...baseResolvedPlanet.economy.resourceCenters, total: 0, types: { credit: 0, iron: 0, sarmit: 0, outpost: 0 } } },
  towers: Object.fromEntries(demoDefinition.towerIds.map(id => [id, baseResolvedPlanet.towers[id]])),
  waves: demoDefinition.waves,
  enemies: { ...baseResolvedPlanet.enemies, ...Object.fromEntries(Object.entries(demoDefinition.enemyOverrides || {}).map(([id, override]) => [id, { ...baseResolvedPlanet.enemies[id], ...override }])) },
  enemyTuning: demoDefinition.enemyTuning || baseResolvedPlanet.enemyTuning,
} : baseResolvedPlanet;
const LOCAL_RESOURCE = {
  name: PLANET.localResource || "Yerel Kaynak",
  icon: PLANET.localResourceVisual?.icon || "◆",
  color: PLANET.localResourceVisual?.color || "#cb6cff",
  label: PLANET.localResourceVisual?.label || (PLANET.localResource || "YEREL").toLocaleUpperCase("tr-TR"),
  extractorName: PLANET.localResourceVisual?.extractorName || `${PLANET.localResource || "Yerel Kaynak"} Çıkarıcı`,
};
const { towers: BASE_TOWER_TYPES, cityBuildings: BASE_CITY_BUILDINGS, perks: PERKS, banners: BANNERS = [], researches: RESEARCHES, waves: WAVES, enemies: ENEMIES, targetingOptions: TARGETING_OPTIONS } = PLANET;
// Önceki savunma ayarının üzerine tüm kulelere ek %10 hasar uygulanır.
const GLOBAL_TOWER_DAMAGE_MULTIPLIER = 1.265;
const GUARD_RULES = { bossHoldDuration: 2.4, bossBreakDuration: 5, bossRespawn: 5.5, normalRespawn: 4.5 };
const TOWER_TYPES = Object.fromEntries(Object.entries(BASE_TOWER_TYPES).map(([id, tower]) => [id, { ...tower, cost: { ...tower.cost, ...(PLANET.towerCostOverrides?.[id] || {}) } }]));
const localMineOutput = PLANET.economy.sarmitMineOutput || [];
const CITY_BUILDINGS = {
  ...BASE_CITY_BUILDINGS,
  sarmitMine: {
    ...BASE_CITY_BUILDINGS.sarmitMine,
    name: LOCAL_RESOURCE.extractorName,
    icon: LOCAL_RESOURCE.icon,
    note: `S1: +${localMineOutput[1] || 0} · S2: +${localMineOutput[2] || 0} · S3: +${localMineOutput[3] || 0} ${LOCAL_RESOURCE.name}/dalga`,
  },
  market: { ...BASE_CITY_BUILDINGS.market, note: `Kredi, demir ve ${LOCAL_RESOURCE.name} arasında takas` },
};

const SETTINGS_STORAGE_KEY = window.SARM_DEMO ? "seventh-planet-sarm-3d-settings-v1" : "seventh-planet-settings-v1";
const DEFAULT_APP_SETTINGS = { effects: 100, reducedMotion: false, captions: true, difficultyId: DEFAULT_DIFFICULTY_ID };
function loadAppSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || "{}");
    const settings = { ...DEFAULT_APP_SETTINGS, ...stored };
    if (!DIFFICULTY_MODES[settings.difficultyId]) settings.difficultyId = DEFAULT_DIFFICULTY_ID;
    return settings;
  } catch (_) {
    return { ...DEFAULT_APP_SETTINGS };
  }
}
let appSettings = loadAppSettings();
let selectedDifficultyId = new URLSearchParams(window.location.search).has("difficulty") ? requestedDifficultyId : (DIFFICULTY_MODES[appSettings.difficultyId] ? appSettings.difficultyId : DEFAULT_DIFFICULTY_ID);
function applyAppSettings() {
  document.body.classList.toggle("reduced-motion", Boolean(appSettings.reducedMotion));
  document.body.classList.toggle("main-menu-entry", isMainMenuEntry);
  ui.settingsEffects.value = String(appSettings.effects);
  ui.settingsEffectsValue.textContent = `${appSettings.effects}%`;
  ui.settingsReducedMotion.checked = Boolean(appSettings.reducedMotion);
  ui.settingsCaptions.checked = Boolean(appSettings.captions);
}
function persistAppSettings() {
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(appSettings));
  applyAppSettings();
}

const initialResources = startingResourcesForDifficulty(requestedDifficultyId);
function logUpgrade(kind,id,level=1){
  const wave=Math.max(1,state.wave+(state.active || kind==="tower" || kind==="auto" || kind==="research" || kind==="lab" || kind==="support"?1:0));
  state.battleStats.history.push({wave,kind,id,level});
}
const state = {
  battleStats:newBattleStats(),
  difficultyId: requestedDifficultyId, credits: initialResources.credits, iron: initialResources.iron, sarmit: initialResources.sarmit, health: PLANET.city.maxHealth, wave: 0, active: false, selectedTower: null, selectedBuilding: null, focusedTower: null, hoverTower: null, focusedBuilding: null, selectedEnemy: null, aimPoint: null,
  armedAbility: null, resonance: 0, maxResonance: PLANET.hero.baseResonance, shockLevel: 1, ignitionLevel: 1,
  towers: [], enemies: [], projectiles: [], spawns: [], effects: [], lastTime: 0, gameTime: 0,
  upgradePrompted: false, pausedForChoice: false, pausedForReward: false, routeChoicePending: false, completed: false,
  buildings: Object.fromEntries(Object.keys(CITY_BUILDINGS).map(id => [id, 0])), buildingCells: {}, perks: {}, banners: {}, bannerMilestones: [], pendingBannerChoices: [], lootChests: [], marketTrades: {},
  manualPaused: false, speedIndex: 0, speedStages: [1, 2, 4, 6, 8], camera: { x: 0, y: 0 }, mapDrag: null, skipCanvasClickUntil: 0, buildingPreviewPoint: null, terrainScan: null,
  routeSelections: [], routeAnchor: null, routeTip: null, routeSelectionParents: {}, routeSelectionJunctions: [], routeSelectionGateLinks: [], routeLimit: 0, research: null, researches: {}, zoom: 1, gameOver: false, savedResources: null, depotSurvives: false, pendingTower: null, pendingCenter: null, buildPreviewPoint: null, upgradePreviewTower: null, copiedTowerConfig: null, resourceCenters: {}, outpostOrder: [], hoverCenter: null, focusedCenter: null, shieldCarriers: [], activeOutposts: [], labWarningAcknowledged: false, autoUpgradeSequence: 0,
};

const size = PLANET.map.cellSize;
const origin = PLANET.map.origin;
const axialToPixel = (q, r) => ({ x: origin.x + size * Math.sqrt(3) * (q + r / 2), y: origin.y + size * 1.5 * r });
const key = (q, r) => `${q},${r}`;
const cells = [];
const mapRadius = PLANET.map.radius;
for (let q = -mapRadius; q <= mapRadius; q++) {
  for (let r = -mapRadius; r <= mapRadius; r++) {
    const s = -q - r;
    if (Math.max(Math.abs(q), Math.abs(r), Math.abs(s)) <= mapRadius) cells.push({ q, r, ...axialToPixel(q, r), blocked: false });
  }
}
const cellMap = new Map(cells.map(c => [key(c.q, c.r), c]));
const cityKeys = new Set(cells.filter(c => Math.max(Math.abs(c.q), Math.abs(c.r), Math.abs(-c.q - c.r)) <= PLANET.map.cityRadius).map(c => key(c.q, c.r)));
const directions = [[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
// Bir saldırı hattı kimliği, dıştaki doğma hücresinden kubbeye kadar izlediği
// bütün hücreleri taşır. Sıralı diziyi kullanmak; kavşaklarda oluşan iki farklı
// bağlantıyı aynı rota sanmamamızı ve kayıt sonrası doğru hattı bulmamızı sağlar.
function routeSignature(route = []) { return route.map(cell => cell ? key(cell.q, cell.r) : "").filter(Boolean).join(">"); }
let path = [], pathKeys = new Set(), enemyPaths = [], enemyPathById = new Map(), routeParents = {}, routeJunctionKeys = new Set();
let lastAutosaveAt = 0;
let lastUiRefreshAt = 0;
const pressedPanKeys = new Set();
const ROUTE_TEST_MODE = PLANET.route.testMode;
const GATE_CELLS = PLANET.map.gateCells;
const gateKeys = new Set(GATE_CELLS.map(([q, r]) => key(q, r)));
const RESOURCE_CENTERS = [];
const RESOURCE_CENTER_CONFIG = PLANET.economy.resourceCenters;
const randomScore = cell => { const value = Math.sin(cell.q * 12.9898 + cell.r * 78.233 + RESOURCE_CENTER_CONFIG.seed) * 43758.5453; return value - Math.floor(value); };
const centerCandidates = cells.filter(cell => {
  const radius = hexRadius(cell), cellKey = key(cell.q, cell.r);
  return radius >= RESOURCE_CENTER_CONFIG.minimumRadius && radius < mapRadius && !cityKeys.has(cellKey) && !gateKeys.has(cellKey);
}).sort((a, b) => randomScore(a) - randomScore(b));
const centerTypes = Object.entries(RESOURCE_CENTER_CONFIG.types).flatMap(([type, count]) => Array(count).fill(type));
for (let index = centerTypes.length - 1; index > 0; index--) { const swapIndex = Math.floor(randomScore({ q: index, r: 91 }) * (index + 1)); [centerTypes[index], centerTypes[swapIndex]] = [centerTypes[swapIndex], centerTypes[index]]; }
for (let index = 0; index < RESOURCE_CENTER_CONFIG.total; index++) {
  const cell = centerCandidates[index], tier = 1 + Math.floor(hexRadius(cell) / RESOURCE_CENTER_CONFIG.tiersEveryRadius), type = centerTypes[index], definition = RESOURCE_CENTER_CONFIG.definitions[type];
  const scale = (base = {}, perTier = {}) => Object.fromEntries(["c", "i", "s"].map(resource => [resource, (base[resource] || 0) + (perTier[resource] || 0) * tier]));
  RESOURCE_CENTERS.push({ q: cell.q, r: cell.r, type, cost: scale(definition.cost, definition.costPerTier), income: definition.income ? scale(definition.income, definition.incomePerTier) : undefined });
}
RESOURCE_CENTERS.forEach(center => { const cell = cellMap.get(key(center.q, center.r)); if (cell) cell.blocked = true; });

// Taktik arazi değerleri kayda yazılmaz: koordinat, gezegen ve sabit tohumdan
// üretildikleri için harita her açılışta aynı kalır; eski kayıtlar da güvenle
// bu mekaniği kullanmaya başlar. 0 nötr, 1–3 menzil, 4 hasar sağlar.
const TACTICAL_TERRAIN = PLANET.map.tacticalTerrain || { seed: 91.731, scanRadius: 3, weights: { 0: .885, 1: .075, 2: .028, 3: .009, 4: .003 } };
const TERRAIN_SCAN_RADIUS = Math.max(1, Number(TACTICAL_TERRAIN.scanRadius) || 3);
const TERRAIN_BONUSES = {
  0: { label: "Nötr Zemin", short: "", range: 0, damage: 0, color: "#95a7b3", mark: "0" },
  1: { label: "Menzil Odağı", short: "MENZİL +15%", range: .15, damage: 0, color: "#73dfff", mark: "Ⅰ" },
  2: { label: "Menzil Akısı", short: "MENZİL +25%", range: .25, damage: 0, color: "#a88cff", mark: "Ⅱ" },
  3: { label: "Uzun Erim Damarı", short: "MENZİL +40%", range: .40, damage: 0, color: "#df7cff", mark: "Ⅲ" },
  4: { label: "Saldırı Damarı", short: "HASAR +50%", range: 0, damage: .50, color: "#ffb45e", mark: "Ⅳ" },
};
const TERRAIN_SCAN_OFFSETS = [];
for (let q = -TERRAIN_SCAN_RADIUS; q <= TERRAIN_SCAN_RADIUS; q++) {
  for (let r = -TERRAIN_SCAN_RADIUS; r <= TERRAIN_SCAN_RADIUS; r++) {
    if (Math.max(Math.abs(q), Math.abs(r), Math.abs(-q - r)) <= TERRAIN_SCAN_RADIUS) TERRAIN_SCAN_OFFSETS.push({ q, r });
  }
}
const terrainPlanetSalt = [...PLANET.id].reduce((sum, character) => sum + character.charCodeAt(0), 0);
function terrainRoll(cell) {
  const value = Math.sin(cell.q * 127.1 + cell.r * 311.7 + (Number(TACTICAL_TERRAIN.seed) || 0) * 19.19 + terrainPlanetSalt * 7.13) * 43758.5453;
  return value - Math.floor(value);
}
function terrainBonusForCell(cell) {
  if (!cell) return 0;
  const cellKey = key(cell.q, cell.r);
  if (cityKeys.has(cellKey) || gateKeys.has(cellKey) || cell.blocked) return 0;
  const roll = terrainRoll(cell), weights = TACTICAL_TERRAIN.weights || {};
  let threshold = 0;
  for (const level of [0, 1, 2, 3, 4]) {
    threshold += Number(weights[level]) || 0;
    if (roll < threshold) return level;
  }
  return 0;
}
function activeTerrainBonus(cell) {
  if (!cell || pathKeys.has(key(cell.q, cell.r))) return 0;
  return terrainBonusForCell(cell);
}
function terrainBonusForTower(tower) {
  if (Number.isFinite(tower?.terrainBonus)) return tower.terrainBonus;
  return activeTerrainBonus(tower?.cell ? cellMap.get(tower.cell) : null);
}
function terrainBonusText(level) {
  const bonus = TERRAIN_BONUSES[level] || TERRAIN_BONUSES[0];
  return bonus.short ? `${bonus.label} · ${bonus.short}` : bonus.label;
}

function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
function hexRadius(cell) { return Math.max(Math.abs(cell.q), Math.abs(cell.r), Math.abs(-cell.q - cell.r)); }
function areNeighbors(a, b) { return a && b && hexRadius({ q: a.q - b.q, r: a.r - b.r }) === 1; }
function sameCell(a, b) { return a && b && a.q === b.q && a.r === b.r; }
function pathNeighbors(cell, collection) { return collection.filter(other => !sameCell(cell, other) && areNeighbors(cell, other)); }
function hasCleanRouteAdjacency(route, existing = []) {
  const combined = [...existing, ...route];
  return route.every((cell, index) => {
    const expected = index === 0 ? [route[1]] : index === route.length - 1 ? [route[index - 1]] : [route[index - 1], route[index + 1]];
    const neighbors = pathNeighbors(cell, combined);
    return neighbors.length === expected.length && expected.every(expectedCell => neighbors.some(neighbor => sameCell(neighbor, expectedCell)));
  });
}
function canExtendRouteCleanly(route, next) {
  const leaf = route.at(-1), parent = route.at(-2);
  const leafNeighbors = pathNeighbors(leaf, path), nextNeighbors = pathNeighbors(next, path);
  return Boolean(parent && leafNeighbors.length === 1 && sameCell(leafNeighbors[0], parent) && nextNeighbors.length === 1 && sameCell(nextNeighbors[0], leaf));
}
function refreshRoute() {
  pathKeys = new Set(path.map(c => key(c.q, c.r)));
  enemyPaths = buildEnemyPaths();
  enemyPathById = new Map(enemyPaths.map(route => [routeSignature(route), route]));
}
function cloneSaveData(value) { return JSON.parse(JSON.stringify(value)); }
function makeOperationSnapshot() {
  return {
    version: 1,
    savedAt: Date.now(),
    battleStats:state.battleStats,
    state: {
      difficultyId: state.difficultyId, credits: state.credits, iron: state.iron, sarmit: state.sarmit, health: state.health, wave: state.wave,
      active: state.active, completed: state.completed, gameOver: state.gameOver, manualPaused: state.manualPaused,
      resonance: state.resonance, maxResonance: state.maxResonance, shockLevel: state.shockLevel, ignitionLevel: state.ignitionLevel,
      gameTime: state.gameTime, waveStartedAt: state.waveStartedAt || 0, speedIndex: state.speedIndex, zoom: state.zoom, camera: state.camera,
      buildings: state.buildings, buildingCells: state.buildingCells, perks: state.perks, banners: state.banners, bannerMilestones: state.bannerMilestones, pendingBannerChoices: state.pendingBannerChoices, research: state.research, researches: state.researches,
      resourceCenters: state.resourceCenters, outpostOrder: state.outpostOrder, savedResources: state.savedResources, depotSurvives: state.depotSurvives, lootChests: state.lootChests, marketTrades: state.marketTrades, autoUpgradeSequence: state.autoUpgradeSequence,
    },
    route: {
      path: path.map(cell => key(cell.q, cell.r)), parents: routeParents, junctions: [...routeJunctionKeys],
      confirmedWave: state.routeConfirmedWave ?? null,
      choicePending: state.routeChoicePending, selections: state.routeSelections.map(cell => key(cell.q, cell.r)),
      anchor: state.routeAnchor ? key(state.routeAnchor.q, state.routeAnchor.r) : null,
      tip: state.routeTip ? key(state.routeTip.q, state.routeTip.r) : null,
      selectionParents: state.routeSelectionParents, selectionJunctions: state.routeSelectionJunctions, selectionGateLinks: state.routeSelectionGateLinks, limit: state.routeLimit,
    },
    // Muhafız/hedef referansları canlı savaş nesneleridir; birbirlerine işaret
    // ettikleri için kayıt paketine aktarılmazlar. Yüklemede hedefler yeniden seçilir.
    towers: state.towers.map(({ focusTarget, guards = [], ...tower }) => ({ ...tower, focusTarget: null, guards: guards.map(({ target, ...guard }) => ({ ...guard, target: null })) })),
    enemies: state.enemies.map(({ guard, meleeTarget, route, ...enemy }) => ({
      ...cloneSaveData(enemy),
      // routeIndex eski kayıtlarla uyumluluk için kalır; asıl kimlik artık
      // rota sırası değişse dahi doğru hattı çözen imzadır.
      routeId: routeSignature(route), routeIndex: Math.max(0, enemyPaths.indexOf(route)),
    })),
    spawns: cloneSaveData(state.spawns), effects: cloneSaveData(state.effects),
  };
}
function saveGame() {
  // Ana menü, salt okunur bir giriş ekranıdır; arka planda Sarm için sahte
  // başlangıç kaydı oluşturmaması gerekir.
  if (!isPlayableSession) return;
  const campaign = GameSave.load() || { version: 1, planets: {}, completedPlanets: {} };
  campaign.planets ||= {}; campaign.completedPlanets ||= {};
  campaign.planets[PLANET.id] = makeOperationSnapshot();
  if (state.completed) campaign.completedPlanets[PLANET.id] = true;
  GameSave.store(campaign);
  CloudSave?.queuePush(campaign);
}
function restoreGame(campaign = GameSave.load()) {
  const snapshot = campaign?.planets?.[PLANET.id];
  if (!snapshot || snapshot.version !== 1 || !snapshot.route?.path?.length) return false;
  const saved = snapshot.state || {}, route = snapshot.route;
  const fields = ["difficultyId", "credits", "iron", "sarmit", "health", "wave", "active", "completed", "gameOver", "manualPaused", "resonance", "maxResonance", "shockLevel", "ignitionLevel", "gameTime", "waveStartedAt", "speedIndex", "zoom", "buildings", "buildingCells", "perks", "banners", "bannerMilestones", "pendingBannerChoices", "research", "researches", "resourceCenters", "outpostOrder", "savedResources", "depotSurvives", "lootChests", "marketTrades", "autoUpgradeSequence"];
  fields.forEach(field => { if (saved[field] !== undefined) state[field] = cloneSaveData(saved[field]); });
  if (!DIFFICULTY_MODES[state.difficultyId]) state.difficultyId = DEFAULT_DIFFICULTY_ID;
  // Eski veya bozuk kayıttaki geçersiz hız indisi game loop'ta NaN dt üretip
  // son düşmanları, zamanlayıcıları ve sonraki kareleri durdurmamalı.
  if (!Number.isInteger(state.speedIndex) || state.speedIndex < 0 || state.speedIndex >= state.speedStages.length) state.speedIndex = 0;
  if (!Number.isFinite(state.gameTime) || state.gameTime < 0) state.gameTime = 0;
  if (!Number.isFinite(state.waveStartedAt) || state.waveStartedAt < 0) state.waveStartedAt = state.gameTime;
  path = route.path.map(cellKey => cellMap.get(cellKey)).filter(Boolean);
  routeParents = cloneSaveData(route.parents || {}); routeJunctionKeys = new Set(route.junctions || []); refreshRoute();
  state.routeConfirmedWave = route.confirmedWave ?? null;
  state.routeChoicePending = Boolean(route.choicePending); state.routeSelections = (route.selections || []).map(cellKey => cellMap.get(cellKey)).filter(Boolean);
  state.routeAnchor = route.anchor ? cellMap.get(route.anchor) || null : null; state.routeTip = route.tip ? cellMap.get(route.tip) || null : null; state.routeSelectionParents = cloneSaveData(route.selectionParents || {});
  state.routeSelectionJunctions = cloneSaveData(route.selectionJunctions || []); state.routeSelectionGateLinks = cloneSaveData(route.selectionGateLinks || []); state.routeLimit = route.limit || 0;
  const stats=snapshot.battleStats;
  state.battleStats=stats?.sources && Array.isArray(stats.history) ? cloneSaveData(stats) : newBattleStats(true);
  state.towers = cloneSaveData(snapshot.towers || []);
  state.towers.forEach((tower, index) => {
    tower.focusFire = Boolean(tower.focusFire); tower.focusTarget = null; tower.autoUpgrade = Boolean(tower.autoUpgrade);
    // Eski kayıtlarda sıra alanı yoktu; mevcut inşa sırası güvenli geçiş sırasıdır.
    if (tower.autoUpgrade && !Number.isFinite(tower.autoUpgradeOrder)) tower.autoUpgradeOrder = index;
  });
  const savedAutoOrder = state.towers.reduce((highest, tower) => Number.isFinite(tower.autoUpgradeOrder) ? Math.max(highest, tower.autoUpgradeOrder) : highest, -1);
  state.autoUpgradeSequence = Math.max(Number(state.autoUpgradeSequence) || 0, savedAutoOrder + 1);
  const savedEnemies = Array.isArray(snapshot.enemies) ? snapshot.enemies.filter(enemy => enemy && typeof enemy === "object" && Object.prototype.hasOwnProperty.call(ENEMIES, enemy.type)) : [];
  state.enemies = savedEnemies.map(enemy => {
    const { route: legacyRoute, routeId, routeIndex, guard, ...savedEnemy } = enemy;
    const legacyPath = Array.isArray(legacyRoute) ? legacyRoute.map(cellKey => cellMap.get(cellKey)).filter(Boolean) : [];
    const route = enemyPathById.get(routeId) || (legacyPath.length ? legacyPath : null) || enemyPaths[routeIndex] || enemyPaths[0] || [];
    return { ...savedEnemy, routeId: routeSignature(route), route };
  });
  state.enemies.forEach(enemy => { if (!enemy.route.length) enemy.route = enemyPaths[0] || []; enemy.baseMaxHp ||= enemy.maxHp; enemy.baseSpeed ||= enemy.speed; enemy.baseShieldMax ??= enemy.shieldMax || 0; enemy.guardBreak ||= 0; enemy.guardHold ||= 0; });
  state.enemies.filter(enemy => enemy.air && enemy.route.length).forEach(enemy => Object.assign(enemy, getPointAlongPath(enemy.progress, enemy.route)));
  state.spawns = cloneSaveData(snapshot.spawns || []); state.effects = cloneSaveData(snapshot.effects || []); endTowerAttacks();
  state.selectedTower = null; state.selectedBuilding = null; state.focusedTower = null; state.hoverTower = null; state.selectedEnemy = null; state.aimPoint = null; state.terrainScan = null;
  state.pendingTower = null; state.pendingCenter = null; state.buildPreviewPoint = null; state.buildingPreviewPoint = null; state.upgradePreviewTower = null; state.mapDrag = null; state.skipCanvasClickUntil = 0; state.lastTime = 0;
  // Eski altı dalgalık sürüm tamamlanmış görünse bile yeni 18 dalgalık Sarm
  // harekâtında kaldığı dalgadan devam etsin.
  if (state.completed && state.wave < WAVES.length) state.completed = false;
  // Eski kayıtlarda kampanya bayrağı bulunmasa bile 18. dalgayı aşan bir
  // operasyon, Sarm harekâtını tamamlamış sayılır.
  if (state.wave >= WAVES.length) state.completed = true;
  return true;
}

function inInfiniteMode() { return state.wave >= WAVES.length; }
function getInfiniteWave(index) {
  const stage = index - WAVES.length + 1, growth = stage - 1;
  const roster = PLANET.infiniteGroups || { regular: "aurex", armored: "rollox", flying: "cindervane", minorBoss: "tharokApex", majorBoss: "sarmWarden", shield: "lumidrake" };
  // İlk sonsuz dalga, final dalganın boss hariç destek sürüsünden %25 daha
  // yoğun başlar; yalnızca final komutanı bu modda bir daha görünmez.
  const regular = 50 + growth * 4, armored = 20 + Math.floor(growth * 1.5), flying = 30 + growth * 3;
  const groups = [
    { type: roster.regular, count: regular, gap: Math.max(.15, .28 - growth * .004) },
    { type: roster.armored, count: armored, gap: Math.max(.3, .52 - growth * .006), delay: 1.5 },
    { type: roster.flying, count: flying, gap: Math.max(.15, .3 - growth * .004), delay: 4.5 },
  ];
  // Sonsuz modda kalkanlı uçuşlar ana harekâta göre %80 daha seyrek gelir.
  // Geldiklerinde üç temel Lumidrake'e karşı bir Aegis Lumidrake oranı korunur.
  if (stage % 5 === 0) groups.push({ type: roster.shield, count: 3, gap: .9, delay: 2.2 });
  if (stage % 5 === 0) groups.unshift({ type: roster.majorBoss, count: 1, gap: 1 });
  else if (stage % 3 === 0) groups.unshift({ type: roster.minorBoss, count: 1, gap: 1 });
  const threatMultiplier = Math.pow(1.25, stage);
  return { title: `Sonsuz Dalga ${stage} - ${PLANET.name} Direnci`, desc: `Tehdit seviyesi ${stage}: dayanıklılık x${threatMultiplier.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}; her tur bir öncekinden %25 daha sert.`, reward: [430 + growth * 45, 110 + growth * 10], groups, infiniteThreatMultiplier: threatMultiplier };
}
function getWave(index = state.wave) { return WAVES[index] || getInfiniteWave(index); }
function buildEnemyPaths(routeCells = path, parentsByCell = routeParents, junctionKeys = routeJunctionKeys, portals = gateKeys) {
  const cellsByKey = new Map(routeCells.map(cell => [key(cell.q, cell.r), cell]));
  const neighbors = new Map([...cellsByKey.keys()].map(cellKey => [cellKey, new Set()]));
  const roots = new Set();
  const childKeys = new Set();
  for (const cellKey of cellsByKey.keys()) {
    const value = parentsByCell[cellKey];
    const parents = (Array.isArray(value) ? value : [value]).filter(Boolean);
    if (!parents.length) roots.add(cellKey);
    for (const parentKey of parents) {
      if (!cellsByKey.has(parentKey)) continue;
      childKeys.add(parentKey);
      neighbors.get(cellKey).add(parentKey);
      neighbors.get(parentKey).add(cellKey);
    }
  }
  const leaves = routeCells.filter(cell => {
    const cellKey = key(cell.q, cell.r);
    return portals.has(cellKey) || (!childKeys.has(cellKey) && !junctionKeys.has(cellKey));
  });
  const trace = (cell, visited = new Set()) => {
    const cellKey = key(cell.q, cell.r);
    if (visited.has(cellKey)) return [];
    if (roots.has(cellKey)) return [[cell]];
    const nextVisited = new Set(visited);
    nextVisited.add(cellKey);
    // Bağlantılar iki yönlüdür: eski ana yol da yeni kestirmeye dönebilir.
    // Geçitler yalnız saldırı girişidir; başka geçitten transit geçilmez.
    return [...neighbors.get(cellKey)].flatMap(nextKey => {
      if (portals.has(nextKey)) return [];
      return trace(cellsByKey.get(nextKey), nextVisited).map(route => [cell, ...route]);
    });
  };
  // Aynı hücre sırasını iki kez sayma. Buna karşın kavşaktan farklı yöne
  // dönen iki rota farklı imza taşıdığı için ikisi de korunur.
  const uniqueRoutes = new Map();
  leaves.flatMap(leaf => trace(leaf)).filter(route => route.length).forEach(route => uniqueRoutes.set(routeSignature(route), route));
  return [...uniqueRoutes.values()];
}
// Oyuncunun tamamladığı hiçbir saldırı hattı arka planda bırakılmaz. Yol
// sayısına dayalı eski 1/2/3 rota sınırı artık yoktur.
function activeEnemyPaths() { return [...enemyPaths]; }

function shuffle(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function weakestStandardEnemyType(spawns = []) {
  const normalTypes = spawns.map(spawn => spawn.type).filter(type => {
    const enemy = ENEMIES[type];
    return enemy && !enemy.boss && !enemy.special;
  });
  const fallbackTypes = Object.entries(ENEMIES)
    .filter(([, enemy]) => !enemy.boss && !enemy.special)
    .map(([type]) => type);
  return [...new Set(normalTypes.length ? normalTypes : fallbackTypes)]
    .sort((a, b) => enemySpawnStrength(a) - enemySpawnStrength(b))[0] || null;
}

function assignRoutesToWaveSpawns(spawns) {
  const routeIds = [...new Set(activeEnemyPaths().map(routeSignature).filter(Boolean))];
  if (!routeIds.length) return { routes: 0, added: 0 };

  // Her tam rota, her dalgada en az bir defa kullanılır. Oyuncu dal açtıkça
  // dalga da büyür; eksik kalan girişler için boss/özel yerine en zayıf normal
  // birlik eklenir ve bu birlikler dalganın süresine yayılır.
  const added = Math.max(0, routeIds.length - spawns.length);
  const baselineType = weakestStandardEnemyType(spawns);
  if (added && baselineType) {
    const currentDuration = Math.max(1.5, ...spawns.map(spawn => Number(spawn.at) || 0));
    for (let index = 0; index < added; index++) {
      const baseTime = currentDuration * ((index + 1) / (added + 1));
      const jitter = (Math.random() - .5) * Math.min(.24, currentDuration / Math.max(8, added * 2));
      spawns.push({ type: baselineType, at: Math.max(.18, baseTime + jitter) });
    }
  }

  const coverageOrder = shuffle(routeIds);
  spawns.forEach((spawn, index) => {
    // İlk turda her rota yalnız bir kez gelir; devamındaki birlikler tüm ağda
    // rastgele dağılır. Böylece hem kapsama hem de öngörülemezlik korunur.
    spawn.routeId = coverageOrder[index] || routeIds[Math.floor(Math.random() * routeIds.length)];
  });
  return { routes: routeIds.length, added };
}
function addRouteParent(childKey, parentKey, parentsByCell = routeParents) {
  const current = parentsByCell[childKey], parents = Array.isArray(current) ? current : [current];
  if (parents.includes(parentKey)) return "exists";
  if (parents.filter(Boolean).length >= 4) return "full";
  parentsByCell[childKey] = [...parents.filter(Boolean), parentKey];
  return "added";
}

// Otomatik başlangıç ağı, oyuncunun bilinçli olarak ulaştırabileceği
// boyutsal geçitlere kendiliğinden girmez. Portal, yalnız oyuncunun seçtiği
// yolun bilinçli ve yüksek riskli son noktasıdır.
function isAutomaticRouteCell(cell) {
  return Boolean(cell && !cell.blocked && !gateKeys.has(key(cell.q, cell.r)));
}

// Küp koordinatında tek baskın bileşen, şehir altıgeninin bir kenarını
// belirtir. Köşeler iki kenara ait olduğundan başlangıç girişi olamaz.
function initialRouteSide(cell) {
  const coordinates = [cell.q, cell.r, -cell.q - cell.r];
  const radius = hexRadius(cell);
  const sides = coordinates.flatMap((value, axis) => Math.abs(value) === radius ? [axis * 2 + (value < 0 ? 1 : 0)] : []);
  return sides.length === 1 ? sides[0] : null;
}

function createInitialRoute() {
  routeJunctionKeys = new Set();
  // Başlangıç rotası kubbenin üzerine değil hemen dışındaki savunma halkasına
  // oturur. İkinci hücre ise kubbeden bir hücre daha uzakta kalır.
  const cityRadius = PLANET.map.cityRadius;
  const firstRing = cells.filter(cell => {
    if (hexRadius(cell) !== cityRadius + 1 || initialRouteSide(cell) === null || !isAutomaticRouteCell(cell)) return false;
    // Çok rotalı dünyalarda ikinci giriş, ilk girişin merkezden karşısındaki
    // hücrede başlar. Kaynak merkezi o karşı hücreyi kapatmışsa bu ilk kök
    // adayını baştan elemek gerekir.
    const mirror = cellMap.get(key(-cell.q, -cell.r));
    return (PLANET.route.initialRoutes || 1) < 2 || isAutomaticRouteCell(mirror);
  });
  if (!firstRing.length) return false;
  for (let attempt = 0; attempt < 40; attempt++) {
    const candidatePath = [firstRing[Math.floor(Math.random() * firstRing.length)]];
    while (candidatePath.length < 5) {
      const previous = candidatePath[candidatePath.length - 1];
      const options = directions.map(([q, r]) => cellMap.get(key(previous.q + q, previous.r + r))).filter(cell => isAutomaticRouteCell(cell) && !candidatePath.some(p => key(p.q, p.r) === key(cell.q, cell.r)) && hexRadius(cell) >= cityRadius + 2 && hexRadius(cell) <= hexRadius(previous) + 1);
      if (!options.length) break;
      candidatePath.push(options[Math.floor(Math.random() * options.length)]);
    }
    const turns = candidatePath.slice(2).some((cell, index) => {
      const a = candidatePath[index], b = candidatePath[index + 1]; return cell.q - b.q !== b.q - a.q || cell.r - b.r !== b.r - a.r;
    });
    if (candidatePath.length === 5 && hexRadius(candidatePath[1]) === cityRadius + 2 && turns && hasCleanRouteAdjacency(candidatePath)) {
      path = candidatePath; routeParents = {}; path.forEach((cell, index) => { routeParents[key(cell.q, cell.r)] = index ? key(path[index - 1].q, path[index - 1].r) : null; }); refreshRoute(); return true;
    }
  }
  // Rastlantısal üretim çok nadir başarısız olursa, altı yönü de deneyen
  // güvenli bir yedek patika kurulur. Geçersiz/portal hücreden geçmek yerine
  // açıkça başarısız dönmek sonraki ağ yeniden denemesine izin verir.
  for (let directionIndex = 0; directionIndex < directions.length; directionIndex++) {
    const direction = directions[directionIndex];
    for (const sideOffset of [1, -1]) {
      const side = directions[(directionIndex + sideOffset + directions.length) % directions.length];
      const first = cellMap.get(key(direction[0] * cityRadius + side[0], direction[1] * cityRadius + side[1]));
      const second = cellMap.get(key(direction[0] * (cityRadius + 1) + side[0], direction[1] * (cityRadius + 1) + side[1]));
      const third = second && cellMap.get(key(second.q + side[0], second.r + side[1]));
      const fourth = third && cellMap.get(key(third.q + direction[0], third.r + direction[1]));
      const fifth = fourth && cellMap.get(key(fourth.q + direction[0], fourth.r + direction[1]));
      const candidatePath = [first, second, third, fourth, fifth];
      if (!candidatePath.every(isAutomaticRouteCell) || !hasCleanRouteAdjacency(candidatePath)) continue;
      path = candidatePath; routeParents = {}; path.forEach((cell, index) => { routeParents[key(cell.q, cell.r)] = index ? key(path[index - 1].q, path[index - 1].r) : null; });
      refreshRoute(); return true;
    }
  }
  path = []; routeParents = {}; routeJunctionKeys = new Set(); refreshRoute();
  return false;
}
function ensureInitialRoutes() {
  const required = PLANET.route.initialRoutes || 1, cityRadius = PLANET.map.cityRadius;
  for (let routeIndex = 1; routeIndex < required; routeIndex++) {
    let branch = null;
    for (let attempt = 0; attempt < 70 && !branch; attempt++) {
      const occupied = new Set(path.map(cell => key(cell.q, cell.r)));
      // Yeni başlangıç geçidinin şehre en yakın üç hücresi, önce açılmış
      // yolların ilk üç hücresine komşu olamaz. İki rota böylece tek bir
      // zikzak hat gibi görünmez ve iki gerçek cephe oluşturur.
      const existingInnerCells = path.filter(cell => {
        let current = cell, depth = 0;
        while (routeParents[key(current.q, current.r)]) {
          const parent = cellMap.get(routeParents[key(current.q, current.r)]);
          if (!parent) break;
          current = parent; depth++;
        }
        return depth < 3;
      });
      const usedSides = new Set(initialRouteRoots().map(initialRouteSide));
      const availableRoot = cell => isAutomaticRouteCell(cell) && !occupied.has(key(cell.q, cell.r)) && initialRouteSide(cell) !== null && !usedSides.has(initialRouteSide(cell));
      const firstRoot = path.find(cell => !routeParents[key(cell.q, cell.r)]);
      const alignedMirror = routeIndex === 1 && firstRoot ? cellMap.get(key(-firstRoot.q, -firstRoot.r)) : null;
      const firstRing = alignedMirror && availableRoot(alignedMirror)
        ? [alignedMirror]
        : cells.filter(cell => hexRadius(cell) === cityRadius + 1 && availableRoot(cell));
      const candidate = [firstRing[Math.floor(Math.random() * firstRing.length)]];
      if (!candidate[0]) continue;
      while (candidate.length < 5) {
        const previous = candidate[candidate.length - 1];
        const options = directions.map(([q, r]) => cellMap.get(key(previous.q + q, previous.r + r))).filter(cell => isAutomaticRouteCell(cell) && !occupied.has(key(cell.q, cell.r)) && !candidate.some(part => key(part.q, part.r) === key(cell.q, cell.r)) && hexRadius(cell) >= cityRadius + 2 && hexRadius(cell) <= hexRadius(previous) + 1);
        if (!options.length) break;
        candidate.push(options[Math.floor(Math.random() * options.length)]);
      }
      const turns = candidate.slice(2).some((cell, index) => { const a = candidate[index], b = candidate[index + 1]; return cell.q - b.q !== b.q - a.q || cell.r - b.r !== b.r - a.r; });
      const tooCloseToOtherRoute = candidate.slice(0, 3).some(candidateCell => existingInnerCells.some(existing => areNeighbors(candidateCell, existing)));
      if (candidate.length === 5 && hexRadius(candidate[1]) === cityRadius + 2 && turns && !tooCloseToOtherRoute && hasCleanRouteAdjacency(candidate, path)) branch = candidate;
    }
    if (branch) {
      path.push(...branch); branch.forEach((cell, index) => { routeParents[key(cell.q, cell.r)] = index ? key(branch[index - 1].q, branch[index - 1].r) : null; });
    }
  }
  refreshRoute();
}

function initialRouteRoots() {
  return path.filter(cell => !routeParents[key(cell.q, cell.r)]);
}

function initialRouteNetworkReady() {
  const required = PLANET.route.initialRoutes || 1;
  const targetLength = PLANET.route.initialRouteCells || 5;
  const roots = initialRouteRoots();
  if (roots.length !== required) return false;
  return roots.every(root => {
    const visited = new Set();
    let current = root, length = 1;
    while (current && !visited.has(key(current.q, current.r))) {
      visited.add(key(current.q, current.r));
      const currentKey = key(current.q, current.r);
      const child = path.find(cell => {
        const parents = routeParents[key(cell.q, cell.r)];
        return Array.isArray(parents) ? parents.includes(currentKey) : parents === currentKey;
      });
      if (!child) break;
      current = child;
      length++;
    }
    return length >= targetLength;
  });
}

// Üç veya daha fazla cepheli dünyalarda başlangıç yolları rastlantısal
// üretildiği için nadir bir kaynak merkezi çakışması, eksik bir hattın
// doğmasına yol açmamalı. Ağ hazır değilse başlangıç topolojisi sessizce
// yeniden denenir; Sarm ve Syame'in mevcut temiz-patika kuralları korunur.
function buildInitialRouteNetwork() {
  const maxAttempts = Math.max(10, Number(PLANET.route.initialRouteBuildAttempts) || 10);
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (!createInitialRoute()) continue;
    ensureInitialRoutes();
    extendInitialRoutes();
    if (initialRouteNetworkReady()) return true;
  }
  path = []; routeParents = {}; routeJunctionKeys = new Set(); refreshRoute();
  return false;
}

function extendInitialRoutes() {
  const targetLength = PLANET.route.initialRouteCells || 5;
  if (targetLength <= 5) return;
  // Yol listesi uzadıkça yaprakların sırası değişebilir. Bu nedenle her hattı
  // yaprak sırasıyla değil, kubbe yakınıdaki kendi kök hücresinden takip ederiz.
  const roots = path.filter(cell => !routeParents[key(cell.q, cell.r)]).slice(0, PLANET.route.initialRoutes || 1);
  roots.forEach(root => {
    const route = [root]; let leaf = root;
    while (true) {
      const child = path.find(cell => routeParents[key(cell.q, cell.r)] === key(leaf.q, leaf.r));
      if (!child) break;
      route.push(child); leaf = child;
    }
    while (route.length < targetLength) {
      const options = directions.map(([q, r]) => cellMap.get(key(leaf.q + q, leaf.r + r))).filter(cell => isAutomaticRouteCell(cell) && !pathKeys.has(key(cell.q, cell.r)) && hexRadius(cell) >= PLANET.map.cityRadius + 2 && hexRadius(cell) <= hexRadius(leaf) + 1 && canExtendRouteCleanly(route, cell));
      if (!options.length) break;
      const next = options[Math.floor(Math.random() * options.length)];
      path.push(next); routeParents[key(next.q, next.r)] = key(leaf.q, leaf.r); leaf = next; route.push(next); pathKeys.add(key(next.q, next.r));
    }
  });
  refreshRoute();
}
function sarmitOutput() { return PLANET.economy.sarmitMineOutput[state.buildings.sarmitMine] || 0; }
function quantumDepotCapacity() { return PLANET.economy.storageCaps[state.buildings.depot] || PLANET.economy.storageCaps[0]; }
function quantumStoredMaterials() {
  const capacity = quantumDepotCapacity();
  return { c: Math.min(capacity, state.credits), i: Math.min(capacity, state.iron), s: Math.min(capacity, state.sarmit), capacity };
}
function grantResources(resources) {
  state.credits += resources.c || 0;
  state.iron += resources.i || 0;
  state.sarmit += resources.s || 0;
}
function addEffect(effect, shot=null) {
  if(shot){effect.towerImpact=true;impactShots.set(effect,shot);}
  // Görsel halkalar oynanış verisi değildir; yoğun çatışmada sınırlı tutulmaları
  // tarayıcının gereksiz çizim yüküyle donmasını engeller.
  const effectLimit = Math.max(45, Math.round(150 * (appSettings.effects / 100)));
  if (state.effects.length >= effectLimit) state.effects.shift();
  state.effects.push(effect);
}
function centerIncome() {
  return RESOURCE_CENTERS.filter(center => state.resourceCenters[key(center.q, center.r)]).reduce((total, center) => ({ c: total.c + (center.income?.c || 0), i: total.i + (center.income?.i || 0), s: total.s + (center.income?.s || 0) }), { c: 0, i: 0, s: 0 });
}
function nextIncome() {
  const economy = PLANET.economy, baseCredits = economy.baseCredits + state.wave * economy.creditsPerWave;
  const centers = centerIncome();
  return {
    credits: Math.round(baseCredits * (1 + economy.bankPerLevel * state.buildings.bank) * (state.researches.marketLogic ? economy.marketResearchMultiplier : 1) * (1 + bannerModifier("credits"))) + centers.c,
    iron: economy.baseIron + state.wave * economy.ironPerWave + state.buildings.ironMine * economy.ironMinePerLevel + centers.i + bannerModifier("ironIncome"),
    sarmit: sarmitOutput() + centers.s + bannerModifier("localIncome"),
  };
}
function towerAt(point) { return state.towers.find(t => distance(t, point) < 25); }
function buildingAt(point) {
  return Object.entries(state.buildingCells).map(([id, cellKey]) => ({ id, cell: cellMap.get(cellKey) })).find(entry => entry.cell && distance(entry.cell, point) < 27);
}
function centerAt(cell) { return RESOURCE_CENTERS.find(center => center.q === cell.q && center.r === cell.r); }
function centerLevel(center) { return center.type === "outpost" ? Number(state.resourceCenters[key(center.q, center.r)] || 0) : state.resourceCenters[key(center.q, center.r)] ? 1 : 0; }
function outpostUpgradeCost(level) { return PLANET.outposts.upgradeCosts[level - 1]; }
function formatPercent(value) { return Number(value || 0).toLocaleString("tr-TR", { maximumFractionDigits: 2 }); }
function formatSeconds(value) { return Number(value || 0).toLocaleString("tr-TR", { maximumFractionDigits: 2 }); }
function outpostLevelText(level) { const bonus = PLANET.outposts.levels[level]; return `S${level}: hasar +%${formatPercent(bonus.damage * 100)}, kritik +%${formatPercent(bonus.crit * 100)}, kalkan delme +%${formatPercent(bonus.shield * 100)}, menzil +%${formatPercent(bonus.range * 100)}`; }
function outpostStackMultiplier(center) { const rank = state.outpostOrder.indexOf(key(center.q, center.r)), stacking = PLANET.outposts.stacking; return stacking[rank < 0 ? 0 : Math.min(rank, stacking.length - 1)]; }
function plannedOutpostScale(center) { const rank = state.outpostOrder.indexOf(key(center.q, center.r)), stacking = PLANET.outposts.stacking; return stacking[Math.min(rank < 0 ? state.outpostOrder.length : rank, stacking.length - 1)]; }
function frontlineBonuses() {
  return RESOURCE_CENTERS.filter(center => center.type === "outpost").reduce((bonus, center) => {
    const level = centerLevel(center), values = PLANET.outposts.levels[level];
    if (values) { const scale = outpostStackMultiplier(center); bonus.damage += values.damage * scale; bonus.crit += values.crit * scale; bonus.shield += values.shield * scale; bonus.range += values.range * scale; }
    return bonus;
  }, { damage: 0, crit: 0, shield: 0, range: 0 });
}
function outpostRange(center, level = centerLevel(center)) {
  // Seviye 1 etki çemberi yatayda üç altıgenlik bir çapı kapsar.
  // Sonraki seviyeler bu temel çemberi genişletmeye devam eder.
  return size * Math.sqrt(3) * (1.5 + Math.max(0, level - 1) * .25);
}
function guardRangeCap() {
  // Mızrak Muhafız menzili, aldığı tüm destekler dâhil üç buçuk altıgen
  // çapında sabitlenir. Böylece bu kule bir harita geneli kilitleme aracına dönüşmez.
  return size * 3.5;
}
function outpostAffectsEnemy(enemy) {
  const outposts = state.activeOutposts.length ? state.activeOutposts : RESOURCE_CENTERS.filter(center => center.type === "outpost" && centerLevel(center) > 0);
  return outposts.some(center => distance(enemy, cellMap.get(key(center.q, center.r))) <= outpostRange(center));
}
function buyResourceCenter(center = state.pendingCenter) {
  if (!center) return;
  const centerKey = key(center.q, center.r), level = centerLevel(center), isOutpost = center.type === "outpost";
  if (!isOutpost && level) return setBanner("Bu kaynak merkezi zaten faal.");
  if (isOutpost && level >= 3) return setBanner("Bu Öncü Saldırı Karakolu maksimum seviyede.");
  const cost = isOutpost && level ? outpostUpgradeCost(level) : center.cost;
  if (state.credits < cost.c || state.iron < cost.i || state.sarmit < cost.s) return setBanner(`Kaynak merkezi için yeterli kredi, demir veya ${LOCAL_RESOURCE.name} yok.`);
  state.credits -= cost.c; state.iron -= cost.i; state.sarmit -= cost.s; state.resourceCenters[centerKey] = isOutpost ? level + 1 : true;
  if(isOutpost)logUpgrade("support","outpost",level+1);
  const centerCell = cellMap.get(centerKey), centerColor = center.type === "outpost" ? "#d7ff2f" : center.type === "credit" ? "#f1c85c" : center.type === "iron" ? "#bdc5cd" : LOCAL_RESOURCE.color;
  if (centerCell) addEffect({ x: centerCell.x, y: centerCell.y, radius: 36 + (isOutpost ? level + 1 : 1) * 12, life: .48, duration: .48, visualLevel: isOutpost ? level + 1 : 1, color: centerColor });
  if (isOutpost && level === 0) state.outpostOrder.push(centerKey);
  state.pendingCenter = null; ui.centerModal.classList.add("hidden");
  setBanner(isOutpost ? `Öncü Saldırı Karakolu seviye ${level + 1} faal: tüm kuleler destekleniyor.` : `${resourceName(center.type)} merkezi faal: dalga başı gelir arttı.`); updateUI(); saveGame();
}
function resourceName(type) { return type === "credit" ? "Kredi" : type === "iron" ? "Demir" : type === "sarmit" ? LOCAL_RESOURCE.name : "Öncü Saldırı Karakolu"; }
function resourceCostText(cost) { return [cost.c && `${cost.c} kredi`, cost.i && `${cost.i} demir`, cost.s && `${cost.s} ${LOCAL_RESOURCE.name}`].filter(Boolean).join(" + "); }
function openCenterBriefing(center) {
  const level = centerLevel(center), isOutpost = center.type === "outpost";
  if (!isOutpost && level) return setBanner("Bu kaynak merkezi zaten faal.");
  if (isOutpost && level >= 3) return setBanner("Bu Öncü Saldırı Karakolu maksimum seviyede.");
  state.pendingCenter = center; state.focusedCenter = center; state.selectedTower = null; state.selectedBuilding = null; state.focusedTower = null; refreshTowerInfo();
  const cost = isOutpost && level ? outpostUpgradeCost(level) : center.cost;
  ui.centerBriefingTitle.textContent = isOutpost ? `Öncü Saldırı Karakolu · Seviye ${level + 1}/3` : `${resourceName(center.type)} Merkezi`;
  ui.centerBriefingCopy.textContent = isOutpost ? `Geliştirme bedeli: ${resourceCostText(cost)}. ${outpostLevelText(level + 1)}. Bu karakolun istifleme verimi %${formatPercent(plannedOutpostScale(center) * 100)}. Etki menzili: ${Math.round(outpostRange(center, level + 1))}. Aktifken yanından geçen düşmanları 5 saniye zehirler ve kanatır.` : `Aktivasyon bedeli: ${resourceCostText(cost)}. Ödül: her dalga +${center.income.c || 0} kredi, +${center.income.i || 0} demir, +${center.income.s || 0} ${LOCAL_RESOURCE.name}.`;
  ui.centerModal.classList.remove("hidden");
  updateBuildAffordability();
}
function enemyAt(point) { return state.enemies.find(enemy => distance(enemy, point) < enemy.radius + 8); }
function refreshEnemyInfo() {
  const enemy = state.selectedEnemy;
  if (!enemy || !state.enemies.includes(enemy)) { state.selectedEnemy = null; ui.enemyInfo.classList.add("hidden"); return; }
  const effects = [];
  if (enemy.burn > 0) effects.push("Yanıyor");
  if (enemy.poison > 0) effects.push("Zehirlenmiş");
  if (enemy.bleed > 0) effects.push("Kanıyor");
  if (enemy.slow > 0) effects.push("Yavaşlatıldı");
  if ((enemy.freeze || 0) > 0) effects.push(`Donmuş · ${Math.ceil(enemy.freeze)} sn`);
  if (enemy.exposed > 0) effects.push("Direnci kırıldı");
  if (enemy.portalEmpowered) effects.push("⚠ Sonsuz geçit güçlendirmesi ×2");
  const carrier = activeShieldCarrier(enemy); if (carrier && carrier !== enemy) effects.push("Enerji kalkanı altında");
  if (enemy.shieldCarrier && enemy.shieldHp > 0) effects.push(`Kalkan: ${Math.ceil(enemy.shieldHp)} / ${enemy.shieldMax}`);
  ui.enemyInfo.innerHTML = `<strong>${enemy.name}${enemy.boss ? " · BOSS" : enemy.special ? " · ÖZEL" : ""}</strong><span>Can: ${Math.max(0, Math.ceil(enemy.hp))} / ${enemy.maxHp}<br>Durum: ${effects.length ? effects.join(" · ") : "Güçsüzleştirme yok"}</span>`;
  ui.enemyInfo.classList.remove("hidden");
}
function researchCompletionLabel(research) {
  const completionWave = state.wave + research.remaining;
  return completionWave <= WAVES.length
    ? `Dalga ${completionWave} sonunda`
    : `Sonsuz Dalga ${completionWave - WAVES.length} sonunda`;
}
function renderResearchProgress() {
  if (!state.research) { ui.researchProgress.classList.add("hidden"); ui.researchProgress.innerHTML = ""; return; }
  const total = Math.max(1, state.research.waves || 1), completed = Math.max(0, total - state.research.remaining), percent = Math.round(completed / total * 100);
  ui.researchProgress.innerHTML = `<div class="research-progress-head"><strong>⌬ AKTİF ARAŞTIRMA · ${state.research.name}</strong><span>${state.research.remaining} dalga kaldı</span></div><p>${researchCompletionLabel(state.research)} tamamlanacak · ${completed}/${total} dalga işlendi.</p><div class="research-progress-track"><i style="width:${percent}%"></i></div>`;
  ui.researchProgress.classList.remove("hidden");
}
function openLab() {
  ui.researchActions.innerHTML = "";
  ui.researchStatus.textContent = state.research ? `${state.research.name} yürütülüyor · ${state.research.remaining} dalga kaldı.` : "Araştırma süreleri avantajın gücüne göre 2–4 dalga sürer. Aynı anda yalnızca bir araştırma yürütülebilir.";
  renderResearchProgress();
  RESEARCHES.forEach(research => {
    const button = document.createElement("button"); const finished = state.researches[research.id]; const locked = research.id === "commandReserveII" && !state.researches.commandReserveI;
    button.disabled = Boolean(state.research) || finished || locked;
    button.classList.toggle("research-active", state.research?.id === research.id);
    button.classList.toggle("research-complete", Boolean(finished));
    button.innerHTML = `${window.StructureIcons.upgradeArt(research, "research")}<strong>${research.name}${finished ? " · TAMAM" : locked ? " · KİLİTLİ" : ""}</strong><small>${research.desc} · ${research.waves || 1} dalga</small>`;
    button.onclick = () => { state.research = { ...research, remaining: research.waves || 1 }; state.labWarningAcknowledged = true; ui.labModal.classList.add("hidden"); setBanner(`${research.name} başlatıldı; ${research.waves || 1} dalga sonra tamamlanacak.`); updateUI(); saveGame(); };
    ui.researchActions.appendChild(button);
  });
  ui.labModal.classList.remove("hidden");
}
function towerUpgradeCost(tower) {
  if (tower.level >= 3) return null;
  const type = TOWER_TYPES[tower.type], step = tower.level;
  const towerIndex = Object.keys(TOWER_TYPES).indexOf(tower.type);
  return { c: Math.round(type.cost.c * (.8 + step * .35)), i: Math.max(8, Math.round((type.cost.i || 14) * (.55 + step * .2))), s: towerIndex < 2 ? 0 : Math.max(2, Math.ceil(type.cost.c / 50) + step) };
}
function towerInvestmentCost(tower) {
  // Eski kayıtların kulelerine sonradan Sarmit yatırım bedeli eklenmez.
  const base = tower.constructionCost || BASE_TOWER_TYPES[tower.type].cost;
  const total = { c: base.c || 0, i: base.i || 0, s: base.s || 0 };
  for (let level = 1; level < tower.level; level++) {
    const cost = towerUpgradeCost({ ...tower, level });
    total.c += cost.c || 0; total.i += cost.i || 0; total.s += cost.s || 0;
  }
  return total;
}
function towerRecycleRefund(tower) {
  const invested = towerInvestmentCost(tower), rate = PLANET.economy.towerRecycleRefund;
  return { c: Math.floor(invested.c * rate), i: Math.floor(invested.i * rate), s: Math.floor(invested.s * rate) };
}
function recycleTower(tower) {
  const index = state.towers.indexOf(tower);
  if (index < 0) return;
  const refund = towerRecycleRefund(tower);
  state.towers.splice(index, 1); grantResources(refund);
  state.focusedTower = null; state.hoverTower = null; state.upgradePreviewTower = null;
  refreshTowerInfo(); setBanner(`${TOWER_TYPES[tower.type].name} geri dönüştürüldü: ${resourceCostText(refund)} iade edildi.`); updateUI(); saveGame();
}
function targetSelectMarkup(slot, selected) { return `<label>Öncelik ${slot + 1}<select data-priority="${slot}">${TARGETING_OPTIONS.map(([value, label]) => `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`).join("")}</select></label>`; }
function refreshTowerInfo(tower = state.hoverTower || state.focusedTower) {
  ui.displayedTower = tower || null;
  if (!tower) { ui.towerInfo.innerHTML = "<strong>Kule bilgisi</strong><span>U: maliyet · U + sol tık: yükselt · Shift+U + sol tık: bütçe sınırına kadar yükselt. Bir kuleye gel veya tıkla.</span><button id=\"tower-upgrade\" class=\"upgrade-action\" disabled>Seviye Yükselt</button>"; ui.towerUpgrade = document.getElementById("tower-upgrade"); return; }
  const type = TOWER_TYPES[tower.type], stats = towerStats(tower), cost = towerUpgradeCost(tower), terrainBonus = terrainBonusForTower(tower);
  tower.priorities ||= ["random", "random", "random"];
  tower.focusFire = Boolean(tower.focusFire);
  const matchingCopy = state.copiedTowerConfig?.type === tower.type;
  const recycleRefund = towerRecycleRefund(tower), recycleRate = Math.round(PLANET.economy.towerRecycleRefund * 100);
  ui.towerInfo.innerHTML = `<strong>${type.icon} ${type.name} · Seviye ${tower.level}/3</strong><span>Hasar: ${stats.damage} · Menzil: ${stats.range}<br>Atış aralığı: ${formatSeconds(stats.rate)} sn${terrainBonus ? `<br>Arazi rezonansı: ${terrainBonusText(terrainBonus)}` : ""}<br>${cost ? `Sonraki seviye: ${cost.c} kredi + ${cost.i} demir${cost.s ? ` + ${cost.s} ${LOCAL_RESOURCE.name}` : ""}` : "Maksimum seviyede."}</span><div class="targeting-controls">${tower.priorities.map((priority, index) => targetSelectMarkup(index, priority)).join("")}</div><button id="tower-focus-fire" class="auto-upgrade-toggle" role="switch" aria-label="Öldürmeye Odaklan" aria-checked="${tower.focusFire}"><span>Öldürmeye Odaklan: <b class="focus-fire-status">${tower.focusFire ? "AÇIK" : "KAPALI"}</b></span><span class="auto-upgrade-track" aria-hidden="true"><span class="auto-upgrade-knob"></span></span></button><div class="targeting-copy-actions"><button id="copy-targeting" class="targeting-copy">Özellikleri Kopyala</button><button id="paste-targeting" class="targeting-copy" ${matchingCopy ? "" : "disabled"}>Özellikleri Yapıştır</button></div><button id="tower-upgrade" class="upgrade-action" ${cost && canAfford(cost) ? "" : "disabled"}>${cost ? "Seviye Yükselt" : "Maksimum Seviye"}</button><button id="tower-auto-upgrade" class="auto-upgrade-toggle" role="switch" aria-label="Otomatik Yükseltme" aria-checked="${Boolean(tower.autoUpgrade)}" ${cost ? "" : "disabled"}><span>Otomatik Yükseltme · Dalga Sonunda: <b class="auto-upgrade-status">${tower.autoUpgrade ? "AÇIK" : "KAPALI"}</b></span><span class="auto-upgrade-track" aria-hidden="true"><span class="auto-upgrade-knob"></span></span></button><button id="tower-recycle" class="recycle-action">Geri Dönüştür · %${recycleRate} iade: ${resourceCostText(recycleRefund)}</button>`;
  ui.towerUpgrade = document.getElementById("tower-upgrade");
  ui.towerUpgrade.onclick = () => upgradeTower(tower);
  ui.towerUpgrade.addEventListener("mouseenter", event => { state.upgradePreviewTower = tower; showUpgradeTooltip(tower, event); });
  ui.towerUpgrade.addEventListener("mousemove", event => { state.upgradePreviewTower = tower; showUpgradeTooltip(tower, event); });
  ui.towerUpgrade.addEventListener("mouseleave", clearUpgradePreview);
  ui.towerInfo.querySelector("#tower-auto-upgrade").onclick = () => {
    if (!towerUpgradeCost(tower)) return;
    tower.autoUpgrade = !tower.autoUpgrade;
    if (tower.autoUpgrade) tower.autoUpgradeOrder = nextAutoUpgradeOrder();
    setBanner(`${type.name} otomatik yükseltmesi ${tower.autoUpgrade ? "açıldı; mevcut dalga tamamlanınca seçilme sırasıyla denenecek" : "kapatıldı"}.`);
    const toggle = ui.towerInfo.querySelector("#tower-auto-upgrade");
    toggle.setAttribute("aria-checked", String(tower.autoUpgrade));
    toggle.querySelector(".auto-upgrade-status").textContent = tower.autoUpgrade ? "AÇIK" : "KAPALI";
    updateUI(); saveGame();
  };
  ui.towerInfo.querySelector("#tower-focus-fire").onclick = () => {
    tower.focusFire = !tower.focusFire;
    tower.focusTarget = null;
    setBanner(`${type.name} öldürmeye odaklanma modu ${tower.focusFire ? "açıldı" : "kapatıldı"}.`);
    refreshTowerInfo(tower); updateUI(); saveGame();
  };
  ui.towerInfo.querySelector("#tower-recycle").onclick = () => recycleTower(tower);
  ui.towerInfo.querySelectorAll("[data-priority]").forEach(select => select.onchange = () => { tower.priorities[Number(select.dataset.priority)] = select.value; setBanner(`${type.name} hedef önceliği güncellendi.`); });
  ui.towerInfo.querySelector("#copy-targeting").onclick = () => { state.copiedTowerConfig = { type: tower.type, priorities: [...tower.priorities], focusFire: tower.focusFire }; setBanner(`${type.name} hedef öncelikleri kopyalandı.`); refreshTowerInfo(tower); };
  ui.towerInfo.querySelector("#paste-targeting").onclick = () => {
    if (state.copiedTowerConfig?.type !== tower.type) return setBanner("Bu profil yalnızca aynı kule türüne yapıştırılabilir.");
    tower.priorities = [...state.copiedTowerConfig.priorities]; tower.focusFire = Boolean(state.copiedTowerConfig.focusFire); tower.focusTarget = null; setBanner(`${type.name} hedef öncelikleri yapıştırıldı.`); refreshTowerInfo(tower);
  };
}
function upgradeTower(tower) {
  const cost = towerUpgradeCost(tower); if (!cost) return;
  if (state.credits < cost.c || state.iron < cost.i || state.sarmit < cost.s) return setBanner(`Kule yükseltmesi için yeterli kredi, demir veya ${LOCAL_RESOURCE.name} yok.`);
  state.credits -= cost.c; state.iron -= cost.i; state.sarmit -= cost.s; tower.level++; logUpgrade("tower",tower.type,tower.level); state.focusedTower = tower; state.upgradePreviewTower = null;
  addEffect({ x: tower.x, y: tower.y, radius: 38 + tower.level * 10, life: .45, duration: .45, visualLevel: tower.level, color: TOWER_TYPES[tower.type].color });
  setBanner(`${TOWER_TYPES[tower.type].name} seviye ${tower.level} oldu.`); refreshTowerInfo(tower); updateUI(); saveGame();
}
function nextAutoUpgradeOrder() {
  const highestOrder = state.towers.reduce((highest, tower) => Number.isFinite(tower.autoUpgradeOrder) ? Math.max(highest, tower.autoUpgradeOrder) : highest, -1);
  const next = Math.max(Number(state.autoUpgradeSequence) || 0, highestOrder + 1);
  state.autoUpgradeSequence = next + 1;
  return next;
}
function normalizeAutoUpgradeOrders() {
  let next = Math.max(0, Number(state.autoUpgradeSequence) || 0, state.towers.reduce((highest, tower) => Number.isFinite(tower.autoUpgradeOrder) ? Math.max(highest, tower.autoUpgradeOrder + 1) : highest, 0));
  state.towers.forEach(tower => {
    if (tower.autoUpgrade && !Number.isFinite(tower.autoUpgradeOrder)) tower.autoUpgradeOrder = next++;
  });
  state.autoUpgradeSequence = Math.max(state.autoUpgradeSequence || 0, next);
}
function processAutoTowerUpgradesAfterWave() {
  normalizeAutoUpgradeOrders();
  const eligible = state.towers
    .map((tower, index) => ({ tower, index }))
    .filter(({ tower }) => tower.autoUpgrade && towerUpgradeCost(tower))
    .sort((left, right) => left.tower.autoUpgradeOrder - right.tower.autoUpgradeOrder || left.index - right.index)
    .map(({ tower }) => tower);
  if (!eligible.length) return [];
  const upgraded = [];
  // Her dalga sonunda her seçili kule en fazla bir seviye yükselir. Seçim
  // sırası gerçek bir önceliktir: sıradaki kuleye kaynak yetmiyorsa sonraki
  // kuleler de o dalga bekler.
  for (const tower of eligible) {
    const cost = towerUpgradeCost(tower);
    if (!cost || !canAfford(cost)) break;
    state.credits -= cost.c; state.iron -= cost.i; state.sarmit -= cost.s; tower.level++;
    logUpgrade("auto",tower.type,tower.level);
    addEffect({ x: tower.x, y: tower.y, radius: 38 + tower.level * 10, life: .45, duration: .45, visualLevel: tower.level, color: TOWER_TYPES[tower.type].color });
    upgraded.push(tower);
  }
  if (upgraded.some(tower => tower === state.focusedTower || tower === state.hoverTower)) refreshTowerInfo();
  return upgraded;
}
function canAfford(cost = {}) {
  return state.credits >= (cost.c || 0) && state.iron >= (cost.i || 0) && state.sarmit >= (cost.s || 0);
}
function updateBuildAffordability() {
  const upgradeCost = ui.displayedTower && towerUpgradeCost(ui.displayedTower);
  ui.towerUpgrade.disabled = !upgradeCost || !canAfford(upgradeCost);
  const center = state.pendingCenter;
  if (center) {
    const level = centerLevel(center);
    const cost = center.type === "outpost" && level ? outpostUpgradeCost(level) : center.cost;
    ui.confirmCenter.disabled = (center.type === "outpost" && level >= 3) || !canAfford(cost);
  }
  Object.entries(TOWER_TYPES).forEach(([id, tower]) => {
    const button = ui.towerButtons.querySelector(`[data-id="${id}"]`);
    if (!button) return;
    button.disabled = !canAfford(tower.cost);
  });
  Object.entries(CITY_BUILDINGS).forEach(([id, building]) => {
    const button = ui.cityButtons.querySelector(`[data-building="${id}"]`);
    if (!button) return;
    const level = state.buildings[id];
    // Kurulu laboratuvar/pazar ekran açmaya, kurulu tamir istasyonu ise onarım
    // işlemine devam eder; burada yalnızca inşa ve seviye artırma seçimleri kilitlenir.
    if(id==="repair" && (level>=1 || cityDestroyed())){button.disabled=cityDestroyed();return;}
    if ((id === "lab" || id === "market") && level >= 1) return;
    button.disabled = level >= building.max || !canAfford(cityBuildingCost(id, level));
  });
}
function updateUI() {
  ui.credits.textContent = state.credits;
  ui.iron.textContent = state.iron;
  ui.sarmit.textContent = state.sarmit;
  updateBuildAffordability();
  ui.difficulty.textContent = difficultyName();
  const income = nextIncome(); ui.creditIncome.textContent = `+${income.credits} / dalga · Maks: ∞`; ui.ironIncome.textContent = `+${income.iron} / dalga · Maks: ∞`; ui.sarmitIncome.textContent = `+${income.sarmit} / dalga · Maks: ∞`;
  ui.city.textContent = `${state.health} / ${PLANET.city.maxHealth}`;
  ui.speed.textContent = `${state.speedStages[state.speedIndex]}x${state.manualPaused ? " · DURDU" : ""}`;
  const label = window.SARM_DEMO && state.completed ? "Tamamlandı" : inInfiniteMode() ? `∞ ${state.wave - WAVES.length + 1}` : `${state.wave + 1} / ${WAVES.length}`;
  ui.wave.textContent = state.active ? label : label;
  ui.resonance.textContent = `Komuta Rezonansı: ${state.resonance} / ${state.maxResonance}`;
  const wave = window.SARM_DEMO && state.completed ? WAVES[WAVES.length - 1] : getWave();
  ui.waveName.textContent = window.SARM_DEMO && state.completed ? "Sarm demosu tamamlandı" : wave.title; ui.waveDescription.textContent = wave.desc; ui.nextWaveTitle.textContent = wave.title; ui.nextWaveCopy.textContent = upcomingWaveText(wave);
  ui.start.disabled = Boolean(window.SARM_DEMO && state.completed) || state.active || state.pausedForChoice || state.pausedForReward || state.routeChoicePending || state.lootChests.length > 0 || state.health <= 0 || state.gameOver;
  ui.start.textContent = window.SARM_DEMO && state.completed ? "Demo tamamlandı" : state.active ? "Dalga Sürüyor" : inInfiniteMode() ? `Sonsuz Dalga ${state.wave - WAVES.length + 1} Başlat` : `Dalga ${state.wave + 1} Başlat`;
  const hasRouteSelection = state.routeSelections.length > 0 || state.routeSelectionGateLinks.length > 0;
  ui.optionalRoute.classList.toggle("hidden", !canEditInfiniteRoute());
  ui.optionalRoute.textContent = state.routeChoicePending ? "Yol Seçimini Atla" : "Yol Ekle";
  ui.quickFinishRoute.classList.toggle("hidden", !state.routeChoicePending);
  ui.quickFinishRoute.disabled = !hasRouteSelection;
  ui.quickFinishRoute.textContent = state.routeLimit === Infinity ? "Yolu Onayla ve Teste Başla" : `Yolu Onayla${hasRouteSelection ? ` · ${state.routeSelections.length} hücre` : ""}`;
  ui.pause.textContent = state.manualPaused ? "Devam Et · Space" : "Duraklat · Space";
  ui.speedToggle.textContent = state.manualPaused ? "▶" : "⏸";
  ui.speedToggle.title = state.manualPaused ? "Devam Et" : "Duraklat";
  ui.shock.disabled = !state.active || state.pausedForReward || state.resonance < PLANET.hero.abilities.shock.resonanceCost;
  ui.ignition.disabled = !state.active || state.pausedForReward || state.resonance < PLANET.hero.abilities.ignition.resonanceCost;
  const chestCount = state.lootChests.length;
  const waveCleared = !state.active && state.spawns.length === 0 && state.enemies.length === 0 && !state.gameOver;
  ui.lootButton.classList.toggle("hidden", !waveCleared || chestCount === 0 || state.pausedForReward);
  ui.lootButton.textContent = `◈ ${chestCount} ganimet sandığını aç`;
  const activeBenefits = [
    ...Object.values(state.perks).map(perk => `${perk.apply}${perk.level > 1 ? ` x${perk.level}` : ""}`),
    ...Object.values(state.banners || {}).map(banner => `⚑ ${banner.apply}${banner.level > 1 ? ` x${banner.level}` : ""}`),
  ];
  ui.perkSummary.textContent = activeBenefits.length ? `Aktif: ${activeBenefits.join(" · ")}` : "Aktif geliştirme yok.";
  ui.researchIndicator.classList.toggle("hidden", !state.research);
  if (state.research) ui.researchIndicator.title = `Araştırılıyor: ${state.research.name} · ${state.research.remaining} dalga kaldı`;
  updateCampaignButton();
  refreshEnemyInfo();
}

function completedCampaignPlanets() {
  const campaign = GameSave.load() || {};
  return { ...(campaign.completedPlanets || {}), ...(state.completed ? { [PLANET.id]: true } : {}) };
}

function updateCampaignButton() {
  ui.campaignButton.textContent = state.completed ? `✦ Kampanya · ${PLANET.name} Tamam` : `✦ Kampanya · ${Math.min(state.wave + 1, WAVES.length)} / ${WAVES.length}`;
  ui.campaignButton.classList.toggle("campaign-complete", state.completed);
}

let pendingDifficultyPlanetId = null;
let pendingDifficultyId = DEFAULT_DIFFICULTY_ID;

function renderDifficultyPicker() {
  const options = Object.entries(DIFFICULTY_MODES).map(([id, mode]) => '<button type="button" class="difficulty-option ' + (id === pendingDifficultyId ? "selected" : "") + '" data-difficulty="' + id + '" aria-pressed="' + (id === pendingDifficultyId) + '"><strong>' + mode.name + '</strong><small>' + mode.description + '</small></button>').join("");
  ui.difficultyOptions.innerHTML = options;
  ui.difficultyOptions.querySelectorAll("[data-difficulty]").forEach(button => button.onclick = () => {
    pendingDifficultyId = button.dataset.difficulty;
    renderDifficultyPicker();
  });
}

function renderSettingsDifficulty() {
  const selectedId = DIFFICULTY_MODES[appSettings.difficultyId] ? appSettings.difficultyId : DEFAULT_DIFFICULTY_ID;
  ui.settingsDifficultyOptions.innerHTML = Object.entries(DIFFICULTY_MODES).map(([id, mode]) => '<button type="button" class="difficulty-option ' + (id === selectedId ? "selected" : "") + '" data-setting-difficulty="' + id + '" aria-pressed="' + (id === selectedId) + '"><strong>' + mode.name + '</strong><small>' + mode.description + '</small></button>').join("");
  ui.settingsDifficultyOptions.querySelectorAll("[data-setting-difficulty]").forEach(button => button.onclick = () => {
    appSettings.difficultyId = button.dataset.settingDifficulty;
    selectedDifficultyId = appSettings.difficultyId;
    persistAppSettings();
    renderSettingsDifficulty();
  });
}

function openDifficultySelection(planetId) {
  pendingDifficultyPlanetId = planetId;
  pendingDifficultyId = DIFFICULTY_MODES[appSettings.difficultyId] ? appSettings.difficultyId : DEFAULT_DIFFICULTY_ID;
  const planetName = GAME_DATA.planets[planetId].name;
  ui.difficultyTitle.textContent = planetName + " harekâtı";
  ui.difficultySubtitle.textContent = planetName + " için zorluk seviyeni seç. Seçimin yalnızca bu yeni harekâtı etkiler.";
  ui.difficultyNote.textContent = "Kayıtlı harekât varsa farklı bir mod seçmek, başlamadan önce üzerine yazma onayı ister.";
  renderDifficultyPicker();
  ui.difficultyModal.classList.remove("hidden");
}
function closeDifficultySelection() {
  ui.difficultyModal.classList.add("hidden");
  pendingDifficultyPlanetId = null;
}
function confirmDifficultySelection() {
  const planetId = pendingDifficultyPlanetId;
  if (!planetId || !GAME_DATA.planets[planetId]) return;
  const savedSnapshot = GameSave.load()?.planets?.[planetId];
  const savedDifficultyId = DIFFICULTY_MODES[savedSnapshot?.state?.difficultyId] ? savedSnapshot.state.difficultyId : DEFAULT_DIFFICULTY_ID;
  const startNewOperation = Boolean(savedSnapshot?.route?.path?.length && savedDifficultyId !== pendingDifficultyId);
  if (startNewOperation && !window.confirm(GAME_DATA.planets[planetId].name + " için kayıtlı " + difficultyName(savedDifficultyId) + " harekâtın var. " + difficultyName(pendingDifficultyId) + " modunda yeni harekât başlatmak mevcut gezegen kaydının üzerine yazacak. Devam edilsin mi?")) return;
  appSettings.difficultyId = pendingDifficultyId;
  selectedDifficultyId = pendingDifficultyId;
  persistAppSettings();
  const url = new URL(window.location.href);
  url.searchParams.set("planet", planetId);
  url.searchParams.set("difficulty", pendingDifficultyId);
  if (startNewOperation) url.searchParams.set("new", "1");
  else url.searchParams.delete("new");
  window.location.href = url.toString();
}

function renderCampaignScreen() {
  const completedPlanets = completedCampaignPlanets();
  const savedCampaign = GameSave.load() || {};
  const activeSnapshot = isMainMenuEntry ? savedCampaign.planets?.[PLANET.id] : null;
  const displayWave = isMainMenuEntry ? Number(activeSnapshot?.state?.wave || 0) : state.wave;
  const currentWave = Math.min(displayWave + 1, WAVES.length);
  const activeAct = PLANET.campaignActs.find(act => currentWave >= act.range[0] && currentWave <= act.range[1]) || PLANET.campaignActs.at(-1);
  const progressText = isMainMenuEntry
    ? "Galaktik Cumhuriyet savunma ağını seç. Açık bir gezegeni seçerek harekâta gir; kilitli koloniler önceki gezegen tamamlanınca açılır."
    : state.completed
    ? `${PLANET.name} harekâtı tamamlandı. Bir sonraki koloni savunma için hazır; burada sonsuz savunmaya devam edebilirsin.`
    : `${PLANET.name}’de dalga ${currentWave} / ${WAVES.length}. ${activeAct.name} bölümü sürüyor.`;
  ui.campaignSummary.textContent = progressText;
  ui.campaignActTitle.textContent = activeAct.name;
  ui.campaignActCopy.textContent = `${activeAct.note} · Dalgalar ${activeAct.range[0]}–${activeAct.range[1]}.`;
  ui.campaignMap.innerHTML = GAME_DATA.campaign.planets.map(planet => {
    const planetData = GAME_DATA.planets[planet.id];
    const implemented = Boolean(planetData);
    const planetSnapshot = savedCampaign.planets?.[planet.id];
    const planetWave = isMainMenuEntry ? Number(planetSnapshot?.state?.wave || 0) : (planet.id === PLANET.id ? state.wave : 0);
    const complete = Boolean(completedPlanets[planet.id]);
    const unlocked = implemented && (planet.id === PLANET.id || !planet.requires || Boolean(completedPlanets[planet.requires]));
    const stateClass = complete ? "complete" : !implemented ? "home locked" : planet.id === PLANET.id ? "active" : unlocked ? "available" : "locked";
    const marker = complete ? "✓" : !implemented ? "◌" : unlocked ? "✦" : "⌁";
    const lock = !unlocked && implemented ? `<span class="campaign-lock">🔒</span>` : "";
    const waveCount = planetData?.waves?.length || 18;
    const status = complete ? "Tamamlandı" : planet.id === PLANET.id ? `${Math.min(planetWave + 1, waveCount)} / ${waveCount} dalga` : !implemented ? "Hikâye arşivi" : unlocked ? "Hazırlık açıldı" : "Kilitli";
    return `<article class="campaign-node ${stateClass}" data-planet="${planet.id}" data-unlocked="${unlocked}" title="${planet.note}"><div class="campaign-orb">${marker}</div>${lock}<strong>${planet.name}</strong><small>${status}</small></article>`;
  }).join("");
  ui.campaignMap.querySelectorAll("[data-planet]").forEach(node => node.onclick = () => {
    const planetId = node.dataset.planet;
    if (node.dataset.unlocked !== "true" || !GAME_DATA.planets[planetId]) return;
    if (isPlayableSession && planetId === PLANET.id) { closeCampaign(); return; }
    openDifficultySelection(planetId);
  });
  ui.campaignWaveTrack.innerHTML = WAVES.map((wave, index) => {
    const number = index + 1;
    const campaignComplete = isMainMenuEntry ? Boolean(completedPlanets[PLANET.id]) : state.completed;
    const stateClass = campaignComplete || displayWave > index ? "done" : displayWave === index ? "current" : "";
    return `<span class="campaign-wave ${stateClass} ${number === WAVES.length ? "final" : ""}" title="${wave.title}">${number}</span>`;
  }).join("");
}

function openCampaign() {
  renderCampaignScreen();
  ui.mainMenuModal.classList.add("hidden");
  ui.campaignModal.classList.remove("campaign-entry");
  ui.campaignModal.classList.remove("hidden");
}
function closeCampaign() {
  ui.campaignModal.classList.remove("campaign-entry");
  ui.campaignModal.classList.add("hidden");
  if (isMainMenuEntry) openMainMenu();
}

function newestCampaignSaveAt(campaign) {
  return Math.max(0, ...Object.values(campaign?.planets || {}).map(snapshot => Number(snapshot?.savedAt) || 0));
}
function latestSavedOperation(campaign = GameSave.load()) {
  const candidates = Object.entries(campaign?.planets || {})
    .filter(([planetId, snapshot]) => GAME_DATA.planets[planetId] && snapshot?.route?.path?.length)
    .sort(([, a], [, b]) => (Number(b?.savedAt) || 0) - (Number(a?.savedAt) || 0));
  if (!candidates.length) return null;
  const [planetId, snapshot] = candidates[0];
  return { planetId, snapshot };
}
function updateMainMenuUi() {
  const operation = latestSavedOperation();
  ui.menuContinue.disabled = !operation;
  if (!operation) {
    ui.menuContinueCopy.textContent = "Henüz devam edilecek bir harekât yok.";
    return;
  }
  const planet = GAME_DATA.planets[operation.planetId];
  const wave = Math.min((operation.snapshot.state?.wave || 0) + 1, GAME_DATA.planets[operation.planetId]?.waves?.length || 18);
  const difficultyId = DIFFICULTY_MODES[operation.snapshot.state?.difficultyId] ? operation.snapshot.state.difficultyId : DEFAULT_DIFFICULTY_ID;
  ui.menuContinueCopy.textContent = `${planet.name} · ${difficultyName(difficultyId)} · Dalga ${wave} · Son kayıt hazır.`;
}
function openMainMenu() {
  updateMainMenuUi();
  ui.menuExitNote.classList.add("hidden");
  ui.mainMenuModal.classList.remove("hidden");
}
function goToMainMenu() {
  if (isPlayableSession) saveGame();
  const url = new URL(window.location.href);
  url.searchParams.delete("planet");
  window.location.href = url.toString();
}

let storySceneIndex = 0;
let storyTimer = null;
let storyPlaying = false;
function currentStoryScene() { return GAME_DATA.story?.scenes?.[storySceneIndex] || null; }
function renderStoryScene() {
  const scenes = GAME_DATA.story?.scenes || [];
  const scene = currentStoryScene();
  if (!scene) return;
  ui.storySceneImage.src = scene.image;
  ui.storySceneImage.alt = `${scene.title}: Seventh Planet hikâye sahnesi`;
  ui.storySceneNumber.textContent = `KAYIT ${String(storySceneIndex + 1).padStart(2, "0")} / ${String(scenes.length).padStart(2, "0")}`;
  ui.storySceneTitle.textContent = scene.title;
  ui.storySceneCaption.textContent = appSettings.captions ? scene.caption : "";
  ui.storySceneCaption.classList.toggle("hidden", !appSettings.captions);
  ui.storySceneDots.innerHTML = scenes.map((_, index) => `<i class="${index === storySceneIndex ? "active" : ""}" aria-hidden="true"></i>`).join("");
  ui.storyCinematic.dataset.scene = String(storySceneIndex);
  ui.storyPlayPause.disabled = Boolean(appSettings.reducedMotion);
  ui.storyPlayPause.textContent = appSettings.reducedMotion ? "Manuel ilerleme" : storyPlaying ? "❚❚ Duraklat" : "▶ Oynat";
  ui.storyNext.textContent = storySceneIndex >= scenes.length - 1 ? "Özete Geç ▸" : "Sonraki ▸";
}
function clearStoryTimer() {
  if (storyTimer) window.clearTimeout(storyTimer);
  storyTimer = null;
}
function scheduleStoryAdvance() {
  clearStoryTimer();
  if (!storyPlaying || appSettings.reducedMotion) return;
  const scene = currentStoryScene();
  storyTimer = window.setTimeout(() => {
    advanceStoryScene();
  }, scene?.duration || 7600);
}
function advanceStoryScene() {
  if (storySceneIndex >= (GAME_DATA.story?.scenes?.length || 1) - 1) { finishStoryCinematic(); return; }
  storySceneIndex += 1;
  renderStoryScene();
  scheduleStoryAdvance();
}
function renderStoryReading() {
  const scenes = GAME_DATA.story?.scenes || [];
  ui.storyReading.innerHTML = `
    <div class="story-reading-heading"><p class="eyebrow">KAYIT ARŞİVİ</p><h3>${GAME_DATA.story?.title || "Hikâye"}</h3><p>İzlediğin sinematiğin yazılı özeti. İstediğin zaman bu kayda geri dönebilirsin.</p></div>
    ${scenes.map((scene, index) => `<section class="story-chapter"><img src="${scene.image}" alt="${scene.title} görseli" loading="lazy" /><div><p class="eyebrow">BÖLÜM ${index + 1}</p><h4>${scene.title}</h4><p>${scene.reading}</p></div></section>`).join("")}`;
}
function finishStoryCinematic() {
  clearStoryTimer();
  storyPlaying = false;
  renderStoryScene();
  ui.storyCinematic.classList.add("story-finished");
  ui.storyReading.classList.remove("hidden");
  ui.storyReading.focus({ preventScroll: true });
  ui.storyReading.scrollIntoView({ behavior: appSettings.reducedMotion ? "auto" : "smooth", block: "start" });
}
function openStory() {
  storySceneIndex = 0;
  storyPlaying = !appSettings.reducedMotion;
  ui.storyReading.classList.add("hidden");
  ui.storyCinematic.classList.remove("story-finished");
  renderStoryReading();
  renderStoryScene();
  ui.storyModal.classList.remove("hidden");
  scheduleStoryAdvance();
}
function closeStory() {
  clearStoryTimer();
  storyPlaying = false;
  ui.storyModal.classList.add("hidden");
}
function openSettings() {
  applyAppSettings();
  renderSettingsDifficulty();
  ui.settingsModal.classList.remove("hidden");
}
function closeSettings() { ui.settingsModal.classList.add("hidden"); }

function upcomingWaveText(wave) {
  const groups = wave.groups.map(group => `${waveSpawnCount(group)} × ${ENEMIES[group.type].name}`).join(" · ");
  const specialRisk = state.wave + 1 > 2 ? " · Özel hedef ihtimali" : "";
  return `${groups}${specialRisk}`;
}

function structureButtonHeading(id, key, name) {
  return `<span class="structure-button-heading"><b class="structure-key">[${key}]</b>${window.StructureIcons.icon(id, PLANET.id)}<b class="structure-button-name">${name}</b></span>`;
}
function buildButtons() {
  Object.entries(TOWER_TYPES).forEach(([id, tower]) => {
    const button = document.createElement("button");
    button.className = "tower-button";
    button.dataset.id = id;
    button.innerHTML = `${structureButtonHeading(id, tower.key, tower.name)}<small>${resourceCostText(tower.cost)}</small>`;
    button.onclick = () => selectTowerForBuild(id);
    button.addEventListener("mouseenter", event => showTowerTooltip(id, event));
    button.addEventListener("mousemove", event => showTowerTooltip(id, event));
    button.addEventListener("mouseleave", hideTowerTooltip);
    ui.towerButtons.appendChild(button);
  });
}

function towerFeatureText(type) {
  if (type === "sniper") return "Tek hedefe ağır hasar. Seviye 2-3: daha güçlü mermi sistemi.";
  if (type === "artillery") return "Kara hedeflerine alan hasarı. Seviye 2-3: geniş patlama ve kalıcı zemin etkisi.";
  if (type === "aegis") return "Yalnızca hava hedeflerini avlar ve onlara ×5 hasar verir. Seviye 2-3: kara desteği ve ağır birlikler.";
  if (type === "outpost") return "Doğrudan ateş etmez. Yol üzerindeki kara hedeflerini durduran 3 muhafız çıkarır; seviye 2-3’te toplam 4 muhafız görev yapar.";
  if (type === "ice") return "Hedef çevresinde buz fırtınası kurar; hareketi altıda bire indirir. Her vuruşta %10 olasılıkla 4 saniye dondurur.";
  if (type === "gamma") return "Enerji kalkanını görmezden gelir. Seviye 3: ek kalkan delme şansı.";
  return "Uzman savunma kulesi. Her seviye hasarı, menzili ve enerji kalkanına verdiği hasarı artırır; seviye 3 kalkan delme şansı verir.";
}
function openTowerBriefing(id) {
  const tower = TOWER_TYPES[id]; state.pendingTower = id;
  ui.towerBriefingTitle.textContent = `[${tower.key}] ${tower.icon} ${tower.name}`;
  ui.towerBriefingCopy.textContent = `Kurulum: ${resourceCostText(tower.cost)}. Hasar: ${tower.damage}; menzil: ${tower.range}. ${towerFeatureText(id)}`;
  ui.towerBuildModal.classList.remove("hidden");
}
function confirmTowerSelection() {
  if (!state.pendingTower) return;
  const id = state.pendingTower, tower = TOWER_TYPES[id]; state.selectedTower = id; state.selectedBuilding = null; state.armedAbility = null;
  document.querySelectorAll(".tower-button").forEach(b => b.classList.toggle("active", b.dataset.id === id)); document.querySelectorAll(".ability-button").forEach(b => b.classList.remove("armed"));
  ui.selected.textContent = `${tower.name} seçildi. Uygun bir altıgene tıkla.`; ui.towerBuildModal.classList.add("hidden"); state.pendingTower = null;
}
function selectTowerForBuild(id) {
  const tower = TOWER_TYPES[id]; state.selectedTower = id; state.selectedBuilding = null; state.armedAbility = null; state.pendingTower = null; state.pendingCenter = null; state.focusedCenter = null; ui.centerModal.classList.add("hidden"); state.focusedTower = null; refreshTowerInfo();
  document.querySelectorAll(".tower-button").forEach(b => b.classList.toggle("active", b.dataset.id === id)); document.querySelectorAll(".ability-button").forEach(b => b.classList.remove("armed"));
  ui.selected.textContent = `${tower.name} seçildi. İmleci haritaya getir; menzili görüp uygun altıgene tıklayarak kur.`;
}
function showFloatingTooltip(title, body, event) {
  ui.towerTooltip.classList.remove("portal-tooltip");
  ui.towerTooltip.innerHTML = `<strong>${title}</strong><span>${body}</span>`;
  ui.towerTooltip.style.left = `${Math.min(window.innerWidth - 286, event.clientX + 15)}px`;
  ui.towerTooltip.style.top = `${Math.min(window.innerHeight - 155, event.clientY + 15)}px`;
  ui.towerTooltip.classList.remove("hidden");
}
function showPortalTooltip(cell, event) {
  const lore = PLANET.map.portalLore || (PLANET.id === "syame"
    ? "Asterion’un altı geçidini birbirine bağlayan eski bir irtifa yarığı. Açık kaldığı sürece dağ ekosisteminin saldırıları bu eşikten akabilir."
    : PLANET.id === "sarm"
      ? "Sarmit akımıyla titreşen boyutsal eşik. Savunma hattı bu noktaya uzandığında istilacı sürüler geçitten dalga dalga gelir."
      : `${PLANET.name} çevresindeki savunma ağını delip geçen boyutsal eşik. Koloni sınırındaki istilacı dalgalar bu kapının enerjisiyle harekete geçer.`);
  const warning = `<b class="portal-warning">⚠ GEÇİT UYARISI · RİSK ×2 / ÖDÜL ×3</b><br>Bu kapıya bağlanan rotadan gelen düşmanlar fosforlu görünür; can, kalkan ve şehir tehdidi iki katına çıkar. Yok edildiklerinde üç kat kredi bırakırlar.`;
  showFloatingTooltip("⌬ Sonsuz Geçit Kapısı", `${lore}<br>${warning}`, event);
  ui.towerTooltip.classList.add("portal-tooltip");
}
function showTowerTooltip(id, event) {
  const tower = TOWER_TYPES[id];
  showFloatingTooltip(`[${tower.key}] ${tower.icon} ${tower.name}`, `Kurulum: ${resourceCostText(tower.cost)}<br>Hasar: ${tower.damage} · Menzil: ${tower.range}<br>${towerFeatureText(id)}`, event);
}
function showBuiltTowerTooltip(tower, event) {
  const type = TOWER_TYPES[tower.type], remaining = Math.max(0, 3 - tower.level), terrainBonus = terrainBonusForTower(tower);
  showFloatingTooltip(type.icon + " " + type.name, "Seviye " + tower.level + "/3<br>" + (remaining ? remaining + " seviye daha yükseltilebilir." : "Maksimum seviyeye ulaştı.") + (terrainBonus ? `<br>Arazi rezonansı: ${terrainBonusText(terrainBonus)}` : ""), event);
}
function showHeroAbilityTooltip(id, event) {
  const ability = PLANET.hero.abilities[id], level = id === "shock" ? state.shockLevel : state.ignitionLevel;
  let details;
  if (id === "shock") {
    details = "Seçilen alana " + (ability.baseDamage + level * ability.damagePerLevel) + " enerji hasarı verir.<br>Etki yarıçapı: " + ability.radius + ".";
    details += level >= 2 ? "<br>Yanma etkisi bırakır." : "<br>S2: yanma etkisi kazanır.";
    details += level >= 3 ? "<br>Yakındaki yol hücrelerine ek hasar sıçratır." : "<br>S3: yakındaki yol hücrelerine hasar sıçratır.";
  } else {
    const duration = Number((ability.baseDuration + level * ability.durationPerLevel).toFixed(1));
    details = "Seçilen alanın " + ability.radius + " yarıçapındaki kuleleri " + duration + " saniye güçlendirir.<br>Hasar +%35, menzil +%18; atış aralığı %32 kısalır.";
  }
  showFloatingTooltip(ability.name + " · Seviye " + level + "/3", "Bedel: " + ability.resonanceCost + " Komuta Rezonansı<br>" + details + "<br>Sağ tık / Esc: hedeflemeyi iptal et.", event);
}
function showCityTooltip(id, event) {
  const building = CITY_BUILDINGS[id], level = state.buildings[id], cost = cityBuildingCost(id, level);
  const title = `[${building.key}] ${building.icon} ${building.name}`;
  const body = id === "repair" && level >= 1
    ? `Kredi ve ${LOCAL_RESOURCE.name} karşılığında kubbeye +3 can verir.`
    : level >= building.max
      ? `Maksimum seviye. ${building.note}`
      : `Sonraki seviye: S${level + 1}/${building.max}<br>Bedel: ${resourceCostText(cost)}<br>${building.note}`;
  showFloatingTooltip(title, body, event);
}
function showBuiltBuildingTooltip(entry, event) {
  const building = CITY_BUILDINGS[entry.id], level = state.buildings[entry.id];
  showFloatingTooltip(`${building.icon} ${building.name} · Seviye ${level}/${building.max}`, entry.id === "lab" ? "Tıkla: araştırma ağını aç." : entry.id === "market" ? "Tıkla: kaynak takasını aç." : entry.id === "depot" ? "Tıkla: korunan aktarım paketini gör." : "Şehir yapısı.", event);
}
function showCenterTooltip(center, event) {
  const level = centerLevel(center), isOutpost = center.type === "outpost", active = Boolean(level);
  if (isOutpost) {
    const cost = level ? outpostUpgradeCost(level) : center.cost;
    const details = level ? outpostLevelText(level) : "Henüz faal değil.";
    showFloatingTooltip(`Öncü Saldırı Karakolu${active ? ` · S${level}/3` : ""}`, level >= 3 ? `${details}<br>İstifleme verimi: %${formatPercent(plannedOutpostScale(center) * 100)}<br>Maksimum seviye.` : `${details}<br>İstifleme verimi: %${formatPercent(plannedOutpostScale(center) * 100)}<br>${level ? `Sonraki geliştirme: ${resourceCostText(cost)}` : `Aktivasyon: ${resourceCostText(cost)}`}<br>Tıkla: satın al / geliştir.`, event);
    return;
  }
  const income = [center.income.c && `+${center.income.c} kredi`, center.income.i && `+${center.income.i} demir`, center.income.s && `+${center.income.s} ${LOCAL_RESOURCE.name}`].filter(Boolean).join(" · ");
  showFloatingTooltip(`${resourceName(center.type)} Merkezi${active ? " · FAAL" : ""}`, active ? `Dalga başı gelir: ${income}` : `Aktivasyon: ${resourceCostText(center.cost)}<br>Dalga başı getiri: ${income}<br>Satın alma için tıkla.`, event);
}
function showUpgradeTooltip(tower, event) {
  const cost = towerUpgradeCost(tower), type = TOWER_TYPES[tower.type];
  if (!cost) return showFloatingTooltip(`${type.name} · Maksimum Seviye`, "Bu kule tüm seviye geliştirmelerini tamamladı.", event);
  const nextStats = towerStats({ ...tower, level: tower.level + 1 });
  showFloatingTooltip(`${type.name} · Seviye ${tower.level + 1}/3`, `Bedel: ${resourceCostText(cost)}<br>Yeni hasar: ${nextStats.damage} · Yeni menzil: ${nextStats.range} · Yeni atış: ${formatSeconds(nextStats.rate)} sn<br>${towerFeatureText(tower.type)}`, event);
}
function hideTowerTooltip() { ui.towerTooltip.classList.remove("portal-tooltip"); ui.towerTooltip.classList.add("hidden"); }
function clearUpgradePreview() { state.upgradePreviewTower = null; hideTowerTooltip(); }

function buildCityButtons() {
  Object.entries(CITY_BUILDINGS).forEach(([id]) => {
    const button = document.createElement("button");
    button.className = "city-button"; button.dataset.building = id;
    button.onclick = () => buildCityBuilding(id);
    button.addEventListener("mouseenter", event => showCityTooltip(id, event));
    button.addEventListener("mousemove", event => showCityTooltip(id, event));
    button.addEventListener("mouseleave", hideTowerTooltip);
    ui.cityButtons.appendChild(button);
  });
  updateCityButtons();
}

function cityBuildingCost(id, level) {
  if (id === "depot") return PLANET.economy.depotUpgradeCosts[level];
  const building = CITY_BUILDINGS[id], factor = level ? 1 + level * PLANET.economy.cityBuildingUpgradeFactor : 1;
  return { c: Math.round(building.cost.c * factor), i: Math.round(building.cost.i * factor), s: Math.round(building.cost.s * factor) };
}

function cityDestroyed(){return state.gameOver || state.health<=0;}
function updateCityButtons() {
  Object.entries(CITY_BUILDINGS).forEach(([id, building]) => {
    const level = state.buildings[id], button = ui.cityButtons.querySelector(`[data-building="${id}"]`);
    const cost = cityBuildingCost(id, level);
    if (id === "repair" && level >= 1) {
      const repair = PLANET.city.repair;
      button.disabled = cityDestroyed();
      button.innerHTML = `${structureButtonHeading(id, building.key, "Kubbeyi Onar")}<small>${repair.credits} kredi + ${repair.sarmit} ${LOCAL_RESOURCE.name} · +${repair.health} şehir canı</small>`;
      return;
    }
    if (id === "market" && level >= 1) {
      button.disabled = false;
      button.innerHTML = `${structureButtonHeading(id, building.key, "Pazar Yeri · TAKAS AÇ")}<small>${building.note}</small>`;
      return;
    }
    if (id === "lab" && level >= 1) {
      button.disabled = false;
      button.innerHTML = `${structureButtonHeading(id, building.key, "Araştırma Laboratuvarı · AÇ")}<small>${building.note}</small>`;
      return;
    }
    button.disabled = level >= building.max || !canAfford(cost);
    button.innerHTML = level >= building.max
      ? `${structureButtonHeading(id, building.key, building.name + " · TAMAM")}<small>${id === "depot" ? `Boyutsal aktarım kapasitesi: ${quantumDepotCapacity()} / kaynak` : building.note}</small>`
      : `${structureButtonHeading(id, building.key, building.name + " · S" + (level + 1))}<small>${cost.c} kredi${cost.i ? ` + ${cost.i} demir` : ""}${cost.s ? ` + ${cost.s} ${LOCAL_RESOURCE.name}` : ""} · ${building.note}</small>`;
  });
}

function buildCityBuilding(id) {
  if(id==="repair" && cityDestroyed())return setBanner("Şehir düştü. Onarım yapılamaz.");
  const building = CITY_BUILDINGS[id], level = state.buildings[id];
  if (id === "market" && level >= 1) { state.focusedTower = null; state.focusedCenter = null; state.pendingCenter = null; ui.centerModal.classList.add("hidden"); refreshTowerInfo(); return openMarket(); }
  if (id === "lab" && level >= 1) { state.focusedTower = null; state.focusedCenter = null; state.pendingCenter = null; ui.centerModal.classList.add("hidden"); refreshTowerInfo(); return openLab(); }
  if (id === "repair" && level >= 1) {
    const repair = PLANET.city.repair;
    if (state.credits < repair.credits || state.sarmit < repair.sarmit) return setBanner(`Onarım için ${repair.credits} kredi ve ${repair.sarmit} ${LOCAL_RESOURCE.name} gerekiyor.`);
    if (state.health >= PLANET.city.maxHealth) return setBanner("Kubbe zaten tam dayanıklılıkta.");
    state.credits -= repair.credits; state.sarmit -= repair.sarmit; state.health = Math.min(PLANET.city.maxHealth, state.health + repair.health);
    setBanner(`Kubbe onarıldı: +${repair.health} şehir canı.`); updateUI(); saveGame(); return;
  }
  if (level >= building.max) return;
  if (level === 0) {
    state.selectedBuilding = id; state.selectedTower = null; state.focusedTower = null; state.pendingCenter = null; state.focusedCenter = null; ui.centerModal.classList.add("hidden"); refreshTowerInfo();
    document.querySelectorAll(".tower-button").forEach(b => b.classList.remove("active"));
    ui.selected.textContent = `${building.name} seçildi. Şehir merkezindeki boş mavi altıgene tıkla.`;
    setBanner("Şehir yapısı için kubbe içinden bir hücre seç."); return;
  }
  finishCityBuilding(id);
}

function scaledMarketOffer(offer) {
  const tradeCount = state.marketTrades[offer.id] || 0, factor = 1 + tradeCount * .12;
  const scale = resources => Object.fromEntries(Object.entries(resources).map(([resource, amount]) => [resource, Math.ceil(amount * factor)]));
  return { give: scale(offer.give), receive: offer.receive, tradeCount };
}
function marketResourceText(resources) { return [resources.c && `₡ ${resources.c}`, resources.i && `⛏ ${resources.i}`, resources.s && `${LOCAL_RESOURCE.icon} ${resources.s}`].filter(Boolean).join(" + "); }
function openMarket() {
  ui.marketActions.innerHTML = "";
  PLANET.economy.marketOffers.forEach(offer => {
    const values = scaledMarketOffer(offer), button = document.createElement("button");
    button.innerHTML = `<strong>${marketResourceText(values.give)} → ${marketResourceText(values.receive)}</strong><small>Takas sayısı: ${values.tradeCount} · Bu ürünün bedeli her kullanımda %12 artar.</small>`;
    button.onclick = () => {
      if (state.credits < (values.give.c || 0) || state.iron < (values.give.i || 0) || state.sarmit < (values.give.s || 0)) return setBanner("Bu takas için yeterli kaynağın yok.");
      state.credits -= values.give.c || 0; state.iron -= values.give.i || 0; state.sarmit -= values.give.s || 0;
      grantResources(values.receive); state.marketTrades[offer.id] = values.tradeCount + 1;
      setBanner(`Pazar takası tamamlandı: ${marketResourceText(values.receive)} alındı.`); updateUI(); saveGame(); openMarket();
    };
    ui.marketActions.appendChild(button);
  });
  ui.marketModal.classList.remove("hidden");
}

function openDepotInfo() {
  const stored = quantumStoredMaterials(), level = state.buildings.depot;
  ui.depotTitle.textContent = `Dünya Aktarım Ağı · Seviye ${level}/3`;
  ui.depotCopy.innerHTML = `<div class="depot-flow"><span>Şehir</span><b>⇄</b><span>Dünya Ağı</span></div><div class="depot-stock"><span>₡ <strong>${stored.c}</strong><small>kredi</small></span><span>⛏ <strong>${stored.i}</strong><small>demir</small></span><span>${LOCAL_RESOURCE.icon} <strong>${stored.s}</strong><small>${LOCAL_RESOURCE.name}</small></span></div><div class="depot-cap">Her kaynak için aktarım kapasitesi: <strong>${stored.capacity}</strong><br>Şehir kaynakları sınırsızdır; yalnızca bu paket gezegenler arası korunur.</div>`;
  ui.depotPanel.classList.remove("hidden");
}

function finishCityBuilding(id, cell = null) {
  const building = CITY_BUILDINGS[id], level = state.buildings[id];
  const cost = cityBuildingCost(id, level);
  if (state.credits < cost.c || state.iron < cost.i || state.sarmit < cost.s) return setBanner("Şehir yapısı için yeterli kaynak yok.");
  state.credits -= cost.c; state.iron -= cost.i; state.sarmit -= cost.s; state.buildings[id]++;
  if(id==="lab")logUpgrade("lab",id,state.buildings[id]);
  if (cell) state.buildingCells[id] = key(cell.q, cell.r);
  const buildingCell = cell || cellMap.get(state.buildingCells[id]);
  if (buildingCell) addEffect({ x: buildingCell.x, y: buildingCell.y, radius: 36 + state.buildings[id] * 11, life: .52, duration: .52, visualLevel: state.buildings[id], color: id === "lab" ? "#59edff" : id === "depot" ? "#c294ff" : id === "market" ? "#ffd45e" : "#79e6bd" });
  state.selectedBuilding = null;
  setBanner(`${building.name} kuruldu: ${building.note}.`); updateCityButtons(); updateUI(); saveGame();
}

function setBanner(text) { ui.banner.textContent = text; }
function showLabReminder() { ui.labReminder.classList.remove("hidden"); }
function hideLabReminder() { ui.labReminder.classList.add("hidden"); }
function startWave(skipLabReminder = false) {
  if (window.SARM_DEMO && state.completed) return;
  if (state.active || state.pausedForChoice || state.gameOver) return;
  if (state.lootChests.length) return setBanner("Yeni dalga için önce tüm ganimet sandıklarını açmalısın.");
  if (state.wave === 0 && !initialRouteNetworkReady()) return setBanner(`${PLANET.route.initialRoutes || 1} başlangıç saldırı hattı kurulamadı. Yeni Operasyon ile güvenli bir ağ oluşturmayı yeniden dene.`);
  if (!activeEnemyPaths().length) {
    beginRouteChoice(1);
    setBanner("Saldırı hattının açık ucu yok. Mevcut bir yol hücresini seçip komşu boş hücreye yeni bir uç ekle ve yolu onayla.");
    updateUI(); saveGame(); return;
  }
  const allResearchDone = RESEARCHES.every(research => state.researches[research.id]);
  if (!skipLabReminder && state.buildings.lab > 0 && !state.research && !allResearchDone && !state.labWarningAcknowledged) {
    showLabReminder(); return;
  }
  hideLabReminder();
  const wave = getWave();
  endTowerAttacks();
  state.active = true; state.resonance = state.maxResonance; state.spawns = [];
  const income = nextIncome(); grantResources({ c: income.credits, i: income.iron, s: income.sarmit });
  state.spawns = buildOrderedWaveSpawns(wave);
  scheduleSpecialEnemies();
  scheduleRiftCallers();
  const routeCoverage = assignRoutesToWaveSpawns(state.spawns);
  staggerShields(state.spawns);
  state.spawns.sort((a,b) => a.at - b.at); state.waveStartedAt = state.gameTime;
  const routeNotice = routeCoverage.added ? ` ${routeCoverage.added} ek birlik, yeni saldırı hatlarını kapsamak için eklendi.` : "";
  setBanner(`${wave.title} başladı. ${routeCoverage.routes} saldırı hattı etkin; her hat bu dalgada kullanılıyor. Komuta Rezonansını dikkatli kullan.${routeNotice}`); updateUI(); saveGame();
}

function completeWave() {
  const wave = getWave();
  const difficulty = difficultyDefinition();
  const credits = Math.round(wave.reward[0] * (PLANET.economy.waveCreditRewardMultiplier || 1) * difficulty.waveReward);
  const iron = Math.round(wave.reward[1] * difficulty.waveReward);
  grantResources({ c: credits, i: iron }); state.active = false; endTowerAttacks();
  progressResearch();
  const autoUpgraded = processAutoTowerUpgradesAfterWave();
  const upgradeNotice = autoUpgraded.length ? ` ${autoUpgraded.length} otomatik kule yükseltmesi uygulandı.` : "";
  setBanner(`Dalga temizlendi: +${credits} kredi, +${iron} demir.${upgradeNotice}`);
  state.wave++;
  state.labWarningAcknowledged = false;
  if (window.SARM_DEMO) {
    if (state.wave >= WAVES.length) {
      state.completed = true;
      setBanner("Sarm 3B denemesi tamamlandı. Savunma hattı korundu.");
      window.dispatchEvent(new CustomEvent("sarm-demo-complete"));
    }
    updateUI(); saveGame();
    return;
  }
  if (state.wave === WAVES.length) {
    state.completed = true;
    const nextCampaignNode = GAME_DATA.campaign.planets.find(planet => planet.requires === PLANET.id);
    const nextMessage = nextCampaignNode
      ? GAME_DATA.planets[nextCampaignNode.id]
        ? ` ${nextCampaignNode.name} harekât düğümü açıldı.`
        : ` ${nextCampaignNode.name} keşif kaydı güncellendi.`
      : "";
    setBanner(`${PLANET.name} harekâtı tamamlandı.${nextMessage} Boyutsal geçitte sonsuz savunma başladı.`);
  }
  if (ROUTE_TEST_MODE) beginRouteChoice(Infinity, true);
  else {
    const limit = routeBudget();
    if (limit && !inInfiniteMode()) beginRouteChoice(limit);
    else continuePreparation();
  }
  queueBannerChoice();
  updateUI(); saveGame();
}

function routeBudget() {
  const schedule = PLANET.route.selectionSchedule;
  // İlk üç dalga bitiminde rota her seferinde altı hücre büyür. Böylece oyuncu
  // savunma alanını kulelerle kapatmadan önce uzun vadeli hattını güvenle kurar.
  return state.wave <= schedule.earlyWaveCount
    ? schedule.earlyWaveCells
    : state.wave % 6 === 0 ? schedule.everySixWaves
      : state.wave % 3 === 0 ? schedule.everyThreeWaves
        : schedule.defaultWaveCells;
}

function canEditInfiniteRoute() {
  return inInfiniteMode() && !ROUTE_TEST_MODE && !window.SARM_DEMO &&
    !state.active && !state.gameOver && state.health > 0 &&
    !state.pausedForChoice && !state.pausedForReward &&
    state.routeConfirmedWave !== state.wave && enemyPaths.length > 0;
}

function clearRouteDraft(state, ui) {
  state.routeSelections = []; state.routeSelectionParents = {}; state.routeSelectionJunctions = []; state.routeSelectionGateLinks = []; state.routeAnchor = null; state.routeTip = null; state.routeChoicePending = false; ui.routeModal.classList.add("hidden"); ui.routeReminder.classList.add("hidden");
}

function toggleInfiniteRoute() {
  if (!canEditInfiniteRoute()) return;
  if (state.routeChoicePending) {
    clearRouteDraft(state, ui);
    setBanner("Mevcut yol korundu. Hazır olduğunda dalgayı başlatabilirsin.");
  } else {
    beginRouteChoice(routeBudget());
  }
  updateUI();
  saveGame();
}

function continuePreparation() {
  if (state.wave === 4 && !state.upgradePrompted) { state.upgradePrompted = true; state.pausedForChoice = true; ui.modal.classList.remove("hidden"); }
}

function rollBannerChoices() {
  const eligible = BANNERS.filter(banner => (state.banners[banner.id]?.level || 0) < (banner.maxStacks || 1));
  const pool = [...eligible], choices = [];
  while (pool.length && choices.length < Math.min(3, eligible.length)) choices.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  return choices;
}

function showBannerChoice() {
  if (!state.pendingBannerChoices.length) return;
  ui.bannerActions.innerHTML = state.pendingBannerChoices.map(banner => {
    const level = state.banners[banner.id]?.level || 0;
    const suffix = level ? `<small>Mevcut seviye: ${level}/${banner.maxStacks || 1}</small>` : "";
    const art = window.StructureIcons.upgradeArt(banner, "banner");
    return `<button data-banner-choice="${banner.id}">${art}<strong>${art ? "" : (banner.icon || "⚑") + " "}${banner.name}</strong><small>${banner.desc}</small>${suffix}</button>`;
  }).join("");
  ui.bannerActions.querySelectorAll("[data-banner-choice]").forEach(button => { button.onclick = () => chooseBanner(button.dataset.bannerChoice); });
  state.pausedForChoice = true;
  ui.bannerModal.classList.remove("hidden");
  setBanner(`Dalga ${state.wave} tamamlandı: harekât sancağını seç.`);
}

function queueBannerChoice() {
  if (!state.wave || state.wave % 5 || state.bannerMilestones.includes(state.wave) || !BANNERS.length) return;
  const choices = rollBannerChoices();
  if (!choices.length) return;
  state.bannerMilestones.push(state.wave);
  state.pendingBannerChoices = choices;
  showBannerChoice();
}

function chooseBanner(id) {
  const banner = state.pendingBannerChoices.find(choice => choice.id === id);
  if (!banner) return;
  const level = (state.banners[id]?.level || 0) + 1;
  state.banners[id] = { ...banner, level };
  logUpgrade("banner",id,level);
  if (banner.special === "resonance") state.maxResonance = Math.min(PLANET.hero.baseResonance + 4, state.maxResonance + 1);
  state.pendingBannerChoices = [];
  state.pausedForChoice = false;
  ui.bannerModal.classList.add("hidden");
  setBanner(`${banner.name} sancağı harekâta katıldı.`);
  updateUI(); saveGame();
}

function showRouteChoiceUi() {
  const unlimited = state.routeLimit === Infinity;
  ui.routeTitle.textContent = unlimited ? "Deney modu: sınırsız yol hücresi seç" : `${state.routeLimit} yeni yol hücresi seç`;
  const multiRoute = (PLANET.route.initialRoutes || 1) > 1;
  ui.routeCopy.textContent = unlimited ? "İstediğin kadar hücre seçebilirsin. İstediğin açık rota ucuna komşu boş hücreye doğrudan tıklayarak hattı uzat; bitince Yolu Onayla'ya bas. Son mor hücreyi sağ tıkla geri alabilirsin." : multiRoute ? "Hücre hakkın tüm açık rotalar arasında ortaktır. En az bir hücre seçip hemen onaylayabilirsin; kullanılmayan haklar kaybolur. İstediğin açık rota ucuna komşu boş hücreye doğrudan tıklayarak hattı uzatabilirsin. Son mor hücreyi sağ tıkla geri alabilirsin." : "En az bir hücre seçip hemen onaylayabilirsin; kullanılmayan haklar kaybolur. Son yol ucuna komşu boş hücreye doğrudan tıklayarak devam et. Son mor hücreyi sağ tıkla geri alabilirsin.";
  if (canEditInfiniteRoute()) {
    ui.routeTitle.textContent = "Yol Ekle · En fazla " + state.routeLimit + " karo";
    ui.routeCopy.textContent = "Yeni yolu onayla veya Yol Seçimini Atla ile değişiklikleri iptal et. Son mor karoyu sağ tıkla geri alabilirsin.";
  }
  ui.routeCount.textContent = unlimited ? `${state.routeSelections.length} hücre seçildi` : `${state.routeSelections.length} / ${state.routeLimit} seçildi`;
  ui.finishRoute.textContent = unlimited ? "Yolu Onayla ve Teste Başla" : "Yolu Onayla";
  ui.routeModal.classList.remove("hidden");
  ui.routeReminder.classList.remove("hidden");
}
function beginRouteChoice(limit, testMode = false) {
  state.routeChoicePending = true; state.routeSelections = []; state.routeSelectionParents = {}; state.routeSelectionJunctions = []; state.routeSelectionGateLinks = []; state.routeAnchor = null; state.routeTip = null; state.routeLimit = testMode || ROUTE_TEST_MODE ? Infinity : limit;
  showRouteChoiceUi(); setBanner(state.routeLimit === Infinity ? "Deney modu açık: sınırsız yol hücresi seçebilirsin." : (PLANET.route.initialRoutes || 1) > 1 ? `Sonraki dalga için toplam ${limit} hücreyi açık rotalar arasında istediğin gibi dağıt.` : `Sonraki dalga için ${limit} bitişik yol hücresi seç.`);
}

// Oyuncu, turuncu rota ucuna önce tıklamak zorunda kalmadan o uca komşu
// boş hücreyi doğrudan seçebilir. Yalnız gerçek yapraklar adaydır; böylece
// bir iç hücreye yanlışlıkla yeni kol bağlanmaz. Mor önizlemedeki uçlar da
// aday sayılır; iki ayrı hattı aynı seçim turunda dönüşümlü büyütmek mümkündür.
function liveRouteEditor() {
  return createRouteEditor({state, path, pathKeys, routeParents, routeJunctionKeys, gateKeys, cityKeys, cellMap, PLANET, ui,
    setBanner, saveGame, refreshRoute, updateUI, showRouteChoiceUi, continuePreparation, countPaths: () => enemyPaths.length});
}
function tryRouteCell(cell) { return liveRouteEditor().tryRouteCell(cell); }
function undoLatestPendingRouteCell(cell) { return liveRouteEditor().undoLatestPendingRouteCell(cell); }
function finishRouteChoice() { return liveRouteEditor().finishRouteChoice(); }

// Aynı seçim ve onay kurallarını bağımsız eğitim haritasında da çalıştır.
function createRouteEditor({state, path, pathKeys, routeParents, routeJunctionKeys, gateKeys, cityKeys, cellMap, PLANET, ui,
  setBanner, saveGame, refreshRoute, updateUI, showRouteChoiceUi, continuePreparation, countPaths}) {
  const connect = (child, parent, parents = routeParents) => addRouteParent(child, parent, parents);
  function directRouteParentFor(cell) {
    if (!cell) return null;
    const directTip = state.routeTip;
    if (directTip && areNeighbors(cell, directTip)) return { parent: directTip };
    const directAnchor = state.routeAnchor;
    if (directAnchor && areNeighbors(cell, directAnchor)) return { parent: directAnchor };

    const pendingParentKeys = new Set(Object.values(state.routeSelectionParents).filter(Boolean));
    const pendingTips = state.routeSelections.filter(selection => !pendingParentKeys.has(key(selection.q, selection.r)));
    const committedChildKeys = new Set(Object.values(routeParents).flatMap(parent => Array.isArray(parent) ? parent : [parent]).filter(Boolean));
    const committedTips = path.filter(routeCell => {
      const routeKey = key(routeCell.q, routeCell.r);
      return !committedChildKeys.has(routeKey) && !gateKeys.has(routeKey) && !routeJunctionKeys.has(routeKey);
    });
    const candidates = [...pendingTips, ...committedTips]
      .filter(candidate => areNeighbors(cell, candidate))
      .filter((candidate, index, all) => all.findIndex(other => sameCell(other, candidate)) === index);

    if (candidates.length === 1) return { parent: candidates[0] };
    return candidates.length > 1 ? { ambiguous: true } : null;
  }

  function tryRouteCell(cell) {
    const cellKey = key(cell.q, cell.r);
    if ((PLANET.route.initialRoutes || 1) > 1 && state.routeTip && key(state.routeTip.q, state.routeTip.r) === cellKey && state.routeSelections.some(selection => key(selection.q, selection.r) === cellKey)) {
      return setBanner("Bu mor hücre zaten seçili. Devam etmek için komşu boş hücreyi veya başka bir açık yol ucuna komşu boş hücreyi seç.");
    }
    const isExistingRouteCell = pathKeys.has(cellKey);
    const directParent = isExistingRouteCell ? null : directRouteParentFor(cell);
    if (directParent?.ambiguous) return setBanner("Bu boş hücre birden fazla açık rota ucuna komşu. Yanlış dal açmamak için rota ucunu tıklayarak hattı seç.");
    const previous = directParent?.parent || state.routeTip || state.routeAnchor || path[path.length - 1];
    if (pathKeys.has(cellKey)) {
      if (gateKeys.has(cellKey)) {
        const previousKey = key(previous.q, previous.r);
        if (!areNeighbors(cell, previous)) return setBanner("Ortak geçide bağlanmak için geçidin kenar komşusu olan bir yol hücresinden ilerle.");
        if (pathKeys.has(previousKey)) {
          const result = connect(cellKey, previousKey);
          if (result === "exists") return setBanner("Bu yol zaten aynı boyutsal geçitte sonlanıyor.");
          if (result === "full") return setBanner("Bu boyutsal geçit en fazla dört yol ağzını taşıyabilir.");
          refreshRoute(); setBanner("Yeni dal aynı boyutsal geçide bağlandı. Bu geçit artık birden fazla saldırı rotasının terminali."); updateUI(); return;
        }
        const currentParents = routeParents[cellKey], parentCount = (Array.isArray(currentParents) ? currentParents : [currentParents]).filter(Boolean).length;
        if (parentCount + state.routeSelectionGateLinks.filter(link => link.gateKey === cellKey).length >= 4) return setBanner("Bu boyutsal geçit en fazla dört yol ağzını taşıyabilir.");
        state.routeSelectionGateLinks.push({ gateKey: cellKey, parentKey: previousKey }); setBanner("Geçit bağlantısı kaydedildi. Yolu Onayla ile dalı ve geçit bağını birlikte kur."); return;
      }
      if (state.routeSelections.length && areNeighbors(cell, previous)) { state.routeSelectionJunctions.push({ childKey: key(previous.q, previous.r), parentKey: cellKey }); setBanner("Dört yönlü yol kavşağı kaydedildi. Düşmanlar bu noktada rastgele uygun hattı seçebilir."); return; }
      if ((PLANET.route.initialRoutes || 1) > 1) {
        state.routeAnchor = cell; state.routeTip = cell;
        setBanner("Bu rota ucu etkin. Buradan yeni hücreler ekleyebilir veya başka bir mevcut rotaya tıklayarak geçit değiştirebilirsin.");
        return;
      }
      state.routeAnchor = cell; state.routeTip = cell; state.routeSelections = []; state.routeSelectionParents = {}; state.routeSelectionJunctions = []; state.routeSelectionGateLinks = []; setBanner("Yeni dalın başlangıcı seçildi. Komşu bir boş hücreyle devam et."); return;
    }
    if (gateKeys.has(key(previous.q, previous.r))) return setBanner("Boyutsal geçide ulaşıldı; bu yol burada tamamlanır. Başka bir yol hücresine tıklayarak yeni dal aç.");
    if (state.routeLimit !== Infinity && state.routeSelections.length >= state.routeLimit) return setBanner(`Bu tur için en fazla ${state.routeLimit} yol hücresi seçebilirsin. Yolu Onayla ile devam et.`);
    if (state.towers.some(tower => tower.cell === cellKey)) return setBanner("Bu hücrede bir savunma kulesi var. Rotayı buradan geçirmek için önce kuleyi geri dönüştür.");
    if (!areNeighbors(cell, previous) || state.routeSelections.some(c => key(c.q, c.r) === cellKey) || cityKeys.has(cellKey) || cell.blocked || hexRadius(cell) < PLANET.map.cityRadius + 2) return setBanner("Yeni hücre önceki yol hücresinin kenar komşusu olmalı; şehirden en az iki altıgen uzakta kalmalı.");
    state.routeSelections.push(cell); state.routeSelectionParents[cellKey] = key(previous.q, previous.r); state.routeTip = cell;
    ui.routeCount.textContent = state.routeLimit === Infinity ? `${state.routeSelections.length} hücre seçildi` : `${state.routeSelections.length} / ${state.routeLimit} seçildi`;
  }
  function undoLatestPendingRouteCell(cell) {
    if (!state.routeChoicePending || !cell) return false;
    const cellKey = key(cell.q, cell.r);
    const latestGateLink = state.routeSelectionGateLinks.at(-1);
    if (latestGateLink?.gateKey === cellKey) {
      state.routeSelectionGateLinks.pop();
      setBanner("Geçit bağlantısı geri alındı.");
      saveGame();
      return true;
    }
    const latest = state.routeSelections.at(-1);
    if (!latest) return false;
    if (key(latest.q, latest.r) !== cellKey) {
      setBanner("Yalnızca son eklenen mor yol hücresini sağ tıkla geri alabilirsin.");
      return true;
    }
    const parentKey = state.routeSelectionParents[cellKey];
    state.routeSelections.pop();
    delete state.routeSelectionParents[cellKey];
    state.routeSelectionJunctions = state.routeSelectionJunctions.filter(link => link.childKey !== cellKey && link.parentKey !== cellKey);
    state.routeSelectionGateLinks = state.routeSelectionGateLinks.filter(link => link.parentKey !== cellKey);
    state.routeTip = parentKey ? cellMap.get(parentKey) || null : state.routeAnchor;
    ui.routeCount.textContent = state.routeLimit === Infinity ? `${state.routeSelections.length} hücre seçildi` : `${state.routeSelections.length} / ${state.routeLimit} seçildi`;
    setBanner("Son mor yol hücresi geri alındı. Yeni komşu hücreyi seçerek devam edebilirsin.");
    saveGame();
    return true;
  }
  function finishRouteChoice() {
    if (!state.routeChoicePending) return;
    if (!state.routeSelections.length && !state.routeSelectionGateLinks.length) return setBanner("Devam etmek için en az bir yol hücresi seçmelisin.");
    // Önizlemeyi ayrı bir ağda doğrula; reddedilen seçim asıl yolu ve kaydı değiştirmez.
    const candidateCells = [...path, ...state.routeSelections];
    const candidateParents = { ...cloneSaveData(routeParents), ...state.routeSelectionParents };
    const candidateJunctions = new Set(routeJunctionKeys);
    state.routeSelectionJunctions.forEach(link => {
      connect(link.childKey, link.parentKey, candidateParents);
      candidateJunctions.add(link.childKey); candidateJunctions.add(link.parentKey);
    });
    state.routeSelectionGateLinks.forEach(link => connect(link.gateKey, link.parentKey, candidateParents));
    if (!buildEnemyPaths(candidateCells, candidateParents, candidateJunctions, gateKeys).length) {
      setBanner("Yol onaylanamadı: en az bir geçerli saldırı hattı açık kalmalı. Son mor hücreyi sağ tıkla geri al veya yeni bir açık uç oluştur.");
      showRouteChoiceUi(); updateUI(); return;
    }
    state.routeSelections.forEach(cell => { routeParents[key(cell.q, cell.r)] = state.routeSelectionParents[key(cell.q, cell.r)]; path.push(cell); });
    state.routeSelectionJunctions.forEach(link => connect(link.childKey, link.parentKey));
    state.routeSelectionJunctions.forEach(link => { routeJunctionKeys.add(link.childKey); routeJunctionKeys.add(link.parentKey); });
    state.routeSelectionGateLinks.forEach(link => connect(link.gateKey, link.parentKey));
    refreshRoute();
    state.routeConfirmedWave = state.wave;
    clearRouteDraft(state, ui);
    setBanner(`Savunma ağı onaylandı: ${path.length} yol hücresi, ${countPaths()} aktif saldırı hattı. Her hat sonraki dalgada kullanılacak.`); continuePreparation(); updateUI(); saveGame();
  }
  return {tryRouteCell, undoLatestPendingRouteCell, finishRouteChoice};
}

function progressResearch() {
  if (!state.research) return;
  state.research.remaining--;
  if (state.research.remaining <= 0) { state.researches[state.research.id] = true; logUpgrade("research",state.research.id); if (state.research.id === "commandReserveI" || state.research.id === "commandReserveII") state.maxResonance = Math.min(7, state.maxResonance + 2); setBanner(`${state.research.name} tamamlandı.`); state.research = null; saveGame(); }
}

function triggerGameOver() {
  if (state.gameOver) return;
  state.active = false; state.manualPaused = true; state.gameOver = true; endTowerAttacks();
  state.depotSurvives = state.buildings.depot > 0;
  const retainedCapacity = PLANET.economy.storageCaps[1];
  state.savedResources = state.depotSurvives ? { credits: Math.min(retainedCapacity, state.credits), iron: Math.min(retainedCapacity, state.iron), sarmit: Math.min(retainedCapacity, state.sarmit) } : null;
  showGameOverModal(); saveGame();
}
function showGameOverModal() {
  ui.gameOverCopy.textContent = state.depotSurvives
    ? `Kuantum Deposu Dünya bağlantısını korudu: ${state.savedResources.credits} kredi, ${state.savedResources.iron} demir ve ${state.savedResources.sarmit} ${LOCAL_RESOURCE.name} yeni koşuya taşınacak. Depo ilk seviye kapasitesine dönecek.`
    : "Kuantum Deposu kurulmadığı için kaynaklar korunamadı. Yeni koşu başlangıç kaynaklarıyla açılacak.";
  ui.continueRun.querySelector("small").textContent = state.depotSurvives ? "Kaynaklar korunur; tüm savunma ve araştırmalar sıfırlanır." : "Kaynaklar korunmaz; tüm savunma ve araştırmalar sıfırlanır.";
  ui.gameOverModal.classList.remove("hidden"); updateUI();
}

function resetRun(preserveResources = false, keepDepot = false) {
  state.battleStats=newBattleStats();
  const saved = preserveResources && state.savedResources ? state.savedResources : startingResourcesForDifficulty(state.difficultyId);
  const depotCell = keepDepot ? state.buildingCells.depot : null;
  state.credits = saved.credits; state.iron = saved.iron; state.sarmit = saved.sarmit; state.health = PLANET.city.maxHealth; state.wave = 0; state.active = false;
  state.selectedTower = null; state.selectedBuilding = null; state.focusedTower = null; state.hoverTower = null; state.selectedEnemy = null; state.aimPoint = null; state.terrainScan = null; state.buildPreviewPoint = null; state.buildingPreviewPoint = null; state.upgradePreviewTower = null; state.copiedTowerConfig = null; state.pendingCenter = null; state.pendingTower = null;
  state.resonance = 0; state.maxResonance = PLANET.hero.baseResonance; state.shockLevel = 1; state.ignitionLevel = 1; state.towers = []; state.enemies = []; state.projectiles = []; state.spawns = []; state.effects = [];
  state.routeConfirmedWave = null;
  state.upgradePrompted = false; state.pausedForChoice = false; state.pausedForReward = false; state.routeChoicePending = false; state.completed = false; state.manualPaused = false; state.gameOver = false; state.labWarningAcknowledged = false; state.autoUpgradeSequence = 0;
  state.buildings = Object.fromEntries(Object.keys(CITY_BUILDINGS).map(id => [id, 0])); state.buildingCells = {}; if (keepDepot) { state.buildings.depot = 1; if (depotCell) state.buildingCells.depot = depotCell; }
  state.perks = {}; state.banners = {}; state.bannerMilestones = []; state.pendingBannerChoices = []; state.lootChests = []; state.marketTrades = {}; state.routeSelections = []; state.routeAnchor = null; state.routeTip = null; state.routeSelectionParents = {}; state.routeSelectionJunctions = []; state.routeSelectionGateLinks = []; state.routeLimit = 0; state.research = null; state.researches = {}; state.resourceCenters = {}; state.outpostOrder = []; state.camera = { x: 0, y: 0 }; state.zoom = 1; state.speedIndex = 0;
  state.savedResources = null; state.depotSurvives = keepDepot; ui.centerModal.classList.add("hidden"); hideLabReminder(); hideTowerTooltip();
  const routeReady = buildInitialRouteNetwork(); updateCityButtons(); refreshTowerInfo();
  setBanner(routeReady ? (keepDepot ? "Yeni koşu başladı. Kuantum Deposu kaynak bağlantısını koruyor." : "Yeni operasyon başladı.") : `${PLANET.route.initialRoutes || 1} başlangıç saldırı hattı kurulamadı. Yeni Operasyon ile yeniden dene.`);
  updateUI(); saveGame();
}

function openLootChest() {
  if (state.active || state.spawns.length || state.enemies.length || state.pausedForReward || !state.lootChests.length) return;
  const chest = state.lootChests.shift();
  showReward(chest);
}

function showReward(chest) {
  const pool = PERKS.filter(perk => (state.perks[perk.id]?.level || 0) < (perk.maxStacks || 3)), options = [];
  // Elit, güçlü seçenekler sıradan seçeneklerin dörtte biri ağırlığındadır.
  while (options.length < 3 && pool.length) {
    // Elit seçenekler istisna olmalı; artık sıradan bir ödül seçeneğinin onda biri ağırlığındalar.
    const totalWeight = pool.reduce((sum, perk) => sum + (perk.elite ? .10 : 1), 0);
    let roll = Math.random() * totalWeight, selectedIndex = 0;
    for (let index = 0; index < pool.length; index++) { roll -= pool[index].elite ? .10 : 1; if (roll <= 0) { selectedIndex = index; break; } }
    options.push(pool.splice(selectedIndex, 1)[0]);
  }
  state.pausedForReward = true; ui.rewardActions.innerHTML = "";
  options.forEach(perk => {
    const button = document.createElement("button");
    button.innerHTML = `${window.StructureIcons.upgradeArt(perk, "perk")}<strong>${perk.name}</strong><small>${perk.desc}</small>`;
    button.onclick = () => chooseReward(perk); ui.rewardActions.appendChild(button);
  });
  ui.rewardModal.classList.remove("hidden"); setBanner(`${chest.name} ganimet sandığı açıldı. Bir geliştirme seç.`); updateUI();
}

function chooseReward(perk) {
  if (perk.id === "city" && cityDestroyed()) return;
  if (perk.id === "city") state.health = Math.min(PLANET.city.maxHealth, state.health + 4);
  if (perk.id === "credit") grantResources({ c: 85 });
  state.perks[perk.id] = { ...perk, level: (state.perks[perk.id]?.level || 0) + 1 };
  logUpgrade("perk",perk.id,state.perks[perk.id].level);
  state.pausedForReward = false; ui.rewardModal.classList.add("hidden"); setBanner(`${perk.name} alındı.`); updateUI(); saveGame();
  if (state.lootChests.length) openLootChest();
}

function canBuildTowerAt(cell) {
  return Boolean(cell) && !state.routeSelections.some(p => p.q === cell.q && p.r === cell.r) && !pathKeys.has(key(cell.q, cell.r)) && !gateKeys.has(key(cell.q, cell.r)) && !cityKeys.has(key(cell.q, cell.r)) && !cell.blocked && !state.towers.some(t => t.cell === key(cell.q, cell.r));
}
function canPlaceCityBuildingAt(cell) { return Boolean(cell) && cityKeys.has(key(cell.q, cell.r)) && !Object.values(state.buildingCells).includes(key(cell.q, cell.r)); }
function addLavaVisual(point, duration, cellCount = 3, visualLevel = 1, shot=null) {
  // Düşmanın kendi rotasındaki ardışık hücreler; kavşakta başka yola taşmaz.
  const route = point.route || [];
  if (!route.length) return;
  let nearest = 0;
  for (let index = 1; index < route.length; index++) {
    if (distance(route[index], point) < distance(route[nearest], point)) nearest = index;
  }
  const count = Math.min(cellCount, route.length);
  const start = Math.max(0, Math.min(nearest - 1, route.length - count));
  const routeCells = route.slice(start, start + count).map(cell => ({ x: cell.x, y: cell.y }));
  addEffect({ kind: "lava", x: point.x, y: point.y, life: duration, duration, routeCells, visualLevel },shot);
}
function render() {
  if (!window.GamePresentation?.render()) renderCanvas2D();
}

function pointToCell(x,y) { return cells.find(c => distance(c,{x,y}) < size-3); }
function clampCamera() {
  state.camera.x = Math.max(-PLANET.map.cameraLimit.x, Math.min(PLANET.map.cameraLimit.x, state.camera.x));
  state.camera.y = Math.max(-PLANET.map.cameraLimit.y, Math.min(PLANET.map.cameraLimit.y, state.camera.y));
}
function screenToWorld(event) {
  const projected = window.GamePresentation?.screenToWorld(event);
  if (projected && Number.isFinite(projected.x) && Number.isFinite(projected.y)) return projected;
  const rect = canvas.getBoundingClientRect(), screenX = (event.clientX - rect.left) * canvas.width / rect.width, screenY = (event.clientY - rect.top) * canvas.height / rect.height;
  return { x: (screenX - canvas.width / 2) / state.zoom + canvas.width / 2 - state.camera.x, y: (screenY - canvas.height / 2) / state.zoom + canvas.height / 2 - state.camera.y };
}
function beginMapDrag(event) {
  if (event.button !== 0 || event.isPrimary === false) return;
  if (state.mapDrag) endMapDrag();
  state.skipCanvasClickUntil = 0;
  sweep.pressed=sweep.held?sweep.quote:null;
  state.mapDrag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, cameraX: state.camera.x, cameraY: state.camera.y, moved: false };
  try { canvas.setPointerCapture?.(event.pointerId); }
  catch { /* Window listeners still handle release outside the canvas. */ }
}
function updateMapDrag(event) {
  const drag = state.mapDrag;
  if (!drag || drag.pointerId !== event.pointerId) return false;
  if (!(event.buttons & 1)) { endMapDrag(event); return false; }
  const rect = canvas.getBoundingClientRect();
  const dx = (event.clientX - drag.startX) * canvas.width / rect.width;
  const dy = (event.clientY - drag.startY) * canvas.height / rect.height;
  if (!drag.moved && Math.hypot(dx, dy) > 5) drag.moved = true;
  if (!drag.moved) return false;
  state.camera.x = drag.cameraX + dx / state.zoom;
  state.camera.y = drag.cameraY + dy / state.zoom;
  state.terrainScan = null;
  clampCamera();
  canvas.style.cursor = "grabbing";
  event.preventDefault();
  return true;
}
function endMapDrag(event) {
  const drag = state.mapDrag;
  if (!drag || (event && drag.pointerId !== event.pointerId)) return;
  // Clear input first. Neither storage nor capture failures may leave a latched drag.
  state.mapDrag = null;
  canvas.style.cursor = "grab";
  if (drag.moved || event?.type !== "pointerup") sweep.pressed = null;
  if (drag.moved) state.skipCanvasClickUntil = performance.now() + 180;
  try {
    if (canvas.hasPointerCapture?.(drag.pointerId)) canvas.releasePointerCapture(drag.pointerId);
  } catch { /* Capture may already have been revoked by the browser. */ }
  if (drag.moved) saveGame();
}
function releaseStaleDrag(event) {
  if (state.mapDrag && !(event.buttons & 1)) endMapDrag();
}
function useShock(cell) {
  if (state.resonance < 1 || !state.active) return;
  const ability = PLANET.hero.abilities.shock;
  state.resonance--; const targets=state.enemies.filter(e=>distance(e,cell)<ability.radius); targets.forEach(e=>damageEnemy(e, ability.baseDamage + state.shockLevel * ability.damagePerLevel, state.shockLevel>=2?2.2:0));
  if(state.shockLevel>=3){ const nearPath=path.filter(p=>distance(p,cell)<115); nearPath.forEach(p=>state.enemies.filter(e=>distance(e,p)<52).forEach(e=>damageEnemy(e,55,2.4))); }
  addEffect({x:cell.x,y:cell.y,radius:100,life:.45,color:"#6df2ff"}); setBanner(`${PLANET.hero.abilities.shock.name} tetiklendi.`); state.armedAbility=null; ui.shock.classList.remove("armed");
}
function useIgnition(cell) {
  const ability = PLANET.hero.abilities.ignition;
  if(state.resonance<ability.resonanceCost||!state.active)return; state.resonance-=ability.resonanceCost; state.towers.filter(t=>distance(t,cell)<ability.radius).forEach(t=>t.buff=ability.baseDuration+state.ignitionLevel*ability.durationPerLevel); addEffect({x:cell.x,y:cell.y,radius:ability.radius,life:.5,color:"#ffbd62"}); setBanner(`${ability.name}: yakındaki kuleler aşırı yüklendi.`); state.armedAbility=null; ui.ignition.classList.remove("armed");
}
function flagOwner(){
  const t=state.focusedTower;
  return t?.type==="outpost" && state.flagSelection===t && state.towers.includes(t) && !state.gameOver && !state.selectedTower && !state.selectedBuilding && !state.armedAbility ? t : null;
}
function flagButton(t){return {x:t.x+43,y:t.y-36};}
function flagPreview(t,point){
  return point && distance(t,point)<=towerStats(t).range ? rallyPoint(t,point,22) : null;
}
function handleFlag(point){
  const t=flagOwner();
  if(!t)return false;
  if(distance(point,flagButton(t))<=19 && state.flagTower!==t){
    state.flagTower=t;state.flagPoint=null;hideTowerTooltip();
    setBanner("Bayrak için menzil içindeki yola tıkla. Sağ tık veya Esc ile vazgeç.");
    return true;
  }
  if(state.flagTower!==t)return false;
  const spot=flagPreview(t,point);
  if(!spot){setBanner("Bayrağı menzil çemberinin içinde, yol üzerine yerleştir.");return true;}
  t.rally={x:spot.x,y:spot.y};
  for(const g of t.guards||[]){
    if(g.target?.guard===g){g.target.guard=null;g.target.meleeTarget=null;g.target.blockedByGuard=false;}
    g.target=null;g.strike=0;
  }
  deployGuards(t);
  state.flagSelection=null;state.flagTower=null;state.flagPoint=null;state.focusedTower=null;
  refreshTowerInfo();setBanner("Muhafızlar yeni konumda.");saveGame();
  return true;
}
function cancelSelection() {
  state.flagSelection=null;state.flagTower=null;state.flagPoint=null;
  const hadSelection = Boolean(state.selectedTower || state.selectedBuilding || state.armedAbility || state.focusedTower || state.focusedBuilding || state.pendingCenter || state.focusedCenter);
  state.selectedTower = null; state.selectedBuilding = null; state.armedAbility = null; state.aimPoint = null; state.buildPreviewPoint = null; state.buildingPreviewPoint = null; state.focusedTower = null; state.hoverTower = null; state.upgradePreviewTower = null; state.pendingCenter = null; state.focusedCenter = null;
  state.focusedBuilding = null;
  ui.centerModal.classList.add("hidden");
  ui.labModal.classList.add("hidden"); ui.marketModal.classList.add("hidden"); ui.depotPanel.classList.add("hidden");
  hideTowerTooltip();
  document.querySelectorAll(".tower-button").forEach(button => button.classList.remove("active"));
  document.querySelectorAll(".ability-button").forEach(button => button.classList.remove("armed"));
  if (hadSelection) { ui.selected.textContent = "Seçim iptal edildi."; refreshTowerInfo(); setBanner("Kule/kurulum/yetenek seçimi iptal edildi; kaynak harcanmadı."); }
}
canvas.addEventListener("pointerdown", beginMapDrag);
canvas.addEventListener("pointermove", updateMapDrag);
window.addEventListener("pointerup", endMapDrag, true);
window.addEventListener("pointercancel", endMapDrag, true);
canvas.addEventListener("lostpointercapture", endMapDrag);
window.addEventListener("mouseup", releaseStaleDrag, true);
window.addEventListener("mousemove", releaseStaleDrag, true);
window.addEventListener("blur", () => endMapDrag());
window.addEventListener("pagehide", () => endMapDrag());
document.addEventListener("visibilitychange", () => { if (document.hidden) endMapDrag(); });
canvas.addEventListener("dragstart", event => event.preventDefault());
canvas.addEventListener("click", event=>{
  const pressed=sweep.pressed;
  sweep.pressed=null;
  if (performance.now() < state.skipCanvasClickUntil) return;
  if(sweep.held){
    event.preventDefault();
    if(event.button===0){
      sweep.pointer=event;
      sweepUpgrade(Boolean(event.shiftKey),pressed);
    }
    return;
  }
  const { x, y } = screenToWorld(event);
  if(handleFlag({x,y}))return;
  const cell=pointToCell(x,y); if(!cell) { cancelSelection(); return; }
  if(state.armedAbility){ state.armedAbility==="shock"?useShock(cell):useIgnition(cell); return; }
  const resourceCenter = centerAt(cell); if (resourceCenter) return openCenterBriefing(resourceCenter);
  if (state.selectedBuilding) {
    if (!cityKeys.has(key(cell.q, cell.r))) return setBanner("Şehir yapıları yalnızca mavi şehir merkezine kurulabilir.");
    if (Object.values(state.buildingCells).includes(key(cell.q, cell.r))) return setBanner("Bu şehir hücresi dolu.");
    return finishCityBuilding(state.selectedBuilding, cell);
  }
  const clickedTower = towerAt({ x, y });
  if(clickedTower){
    state.flagTower=null;state.focusedCenter=null;state.pendingCenter=null;ui.centerModal.classList.add("hidden");
    state.focusedTower=clickedTower;state.flagSelection=clickedTower.type==="outpost"?clickedTower:null;refreshTowerInfo(clickedTower);
    setBanner(clickedTower.type==="outpost"?"Muhafızları konuşlandırmak için kulenin yanındaki bayrağa tıkla.":TOWER_TYPES[clickedTower.type].name+" inceleniyor.");
    return;
  }
  const clickedEnemy = enemyAt({ x, y });
  if (clickedEnemy && !state.selectedTower) { state.focusedTower=null;state.selectedEnemy = clickedEnemy; refreshEnemyInfo(); return; }
  const clickedBuilding = buildingAt({ x, y });
  if (clickedBuilding) {
    state.focusedBuilding = clickedBuilding.id;
    state.focusedTower = null; state.focusedCenter = null; state.pendingCenter = null; ui.centerModal.classList.add("hidden"); refreshTowerInfo();
    if (clickedBuilding.id === "lab") return openLab();
    if (clickedBuilding.id === "market") return openMarket();
    if (clickedBuilding.id === "depot") return openDepotInfo();
    return setBanner(`${CITY_BUILDINGS[clickedBuilding.id].name} · Seviye ${state.buildings[clickedBuilding.id]}`);
  }
  if (!state.selectedTower) {
    cancelSelection();
    if (state.routeChoicePending) return tryRouteCell(cell);
    return;
  }
  if(state.selectedTower==="outpost" && !rallyPoint({...cell,type:"outpost",level:1,terrainBonus:activeTerrainBonus(cell)}))return setBanner("Karakol menzilinde konuşlanılabilecek bir yol gerekli.");
  if(state.pausedForReward)return; if(!canBuildTowerAt(cell))return setBanner("Bu hücrede inşa yapılamaz.");
  const type=TOWER_TYPES[state.selectedTower]; if(!canAfford(type.cost))return setBanner(`Yeterli kredi, demir veya ${LOCAL_RESOURCE.name} yok.`); const terrainBonus = activeTerrainBonus(cell); state.credits-=type.cost.c||0;state.iron-=type.cost.i||0;state.sarmit-=type.cost.s||0;state.towers.push({x:cell.x,y:cell.y,cell:key(cell.q,cell.r),type:state.selectedTower,constructionCost:{...type.cost},terrainBonus,cooldown:.1,buff:0,level:1,priorities:["random","random","random"],autoUpgrade:false,autoUpgradeOrder:null,focusFire:false,focusTarget:null});
  if(state.selectedTower==="outpost")deployGuards(state.towers[state.towers.length-1]);
  state.selectedTower=null; state.buildPreviewPoint=null; document.querySelectorAll(".tower-button").forEach(b=>b.classList.remove("active")); ui.selected.textContent="Kule kuruldu. Yeni kule için Savunma Dizilimi'nden seçim yap."; setBanner(`${type.name} kuruldu${terrainBonus ? ` · ${terrainBonusText(terrainBonus)} devralındı.` : "."}`); updateUI(); saveGame();
});
canvas.addEventListener("dblclick", event => {
  if (!state.routeChoicePending || (PLANET.route.initialRoutes || 1) < 2) return;
  const { x, y } = screenToWorld(event), cell = pointToCell(x, y);
  if (!cell || !state.routeTip || key(cell.q, cell.r) !== key(state.routeTip.q, state.routeTip.r)) return;
  state.routeAnchor = null; state.routeTip = null;
  setBanner("Rota ucu serbest bırakıldı. İstediğin açık uca komşu boş hücreye doğrudan tıklayarak diğer hatta ekleme yapabilirsin.");
});
canvas.addEventListener("mousemove", event => {
  if (state.mapDrag?.moved) { state.terrainScan = null; hideTowerTooltip(); canvas.style.cursor = "grabbing"; return; }
  const { x, y } = screenToWorld(event);
  const owner=flagOwner();
  if(owner && (state.flagTower===owner || distance({x,y},flagButton(owner))<=19)){
    state.flagPoint={x,y};state.hoverTower=null;hideTowerTooltip();
    canvas.style.cursor=state.flagTower===owner?(flagPreview(owner,state.flagPoint)?"crosshair":"not-allowed"):"pointer";
    return;
  }
  const aimCell = pointToCell(x, y);
  const scanKey = aimCell && key(aimCell.q, aimCell.r);
  if (!scanKey) state.terrainScan = null;
  else if (!state.terrainScan || key(state.terrainScan.cell.q, state.terrainScan.cell.r) !== scanKey) state.terrainScan = { cell: aimCell, startedAt: performance.now() };
  state.aimPoint = state.armedAbility && aimCell ? { x, y } : null;
  state.buildPreviewPoint = state.selectedTower && !state.armedAbility ? { x, y, cell: aimCell } : null;
  state.buildingPreviewPoint = state.selectedBuilding ? { x, y, cell: aimCell } : null;
  const hoveredBuilding = buildingAt({ x, y }), hoveredCenter = aimCell && centerAt(aimCell), hoveredGate = aimCell && gateKeys.has(key(aimCell.q, aimCell.r)); state.hoverCenter = hoveredCenter?.type === "outpost" ? hoveredCenter : null;
  const nextHover = towerAt({ x, y });
  if (nextHover) showBuiltTowerTooltip(nextHover, event);
  else if (hoveredGate) showPortalTooltip(aimCell, event);
  else if (hoveredBuilding) showBuiltBuildingTooltip(hoveredBuilding, event);
  else if (hoveredCenter) showCenterTooltip(hoveredCenter, event); else hideTowerTooltip();
  if (nextHover !== state.hoverTower) { state.hoverTower = nextHover; refreshTowerInfo(nextHover || state.focusedTower); }
  canvas.style.cursor = nextHover || hoveredBuilding || hoveredGate ? "pointer" : state.selectedTower ? "copy" : state.selectedBuilding ? "copy" : state.armedAbility ? "crosshair" : "grab";
});
canvas.addEventListener("mouseleave", () => {
  hideTowerTooltip();
  state.hoverTower = null; state.hoverCenter = null; state.terrainScan = null;
  refreshTowerInfo(state.focusedTower);
});
canvas.addEventListener("contextmenu", event => {
  event.preventDefault();
  const { x, y } = screenToWorld(event), cell = pointToCell(x, y);
  if(state.flagTower){cancelSelection();return;}
  if (undoLatestPendingRouteCell(cell)) return;
  cancelSelection();
});
canvas.addEventListener("wheel", event => {
  event.preventDefault(); const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1;
  state.zoom = Math.max(.5, Math.min(1.7, state.zoom * factor)); setBanner(`Harita yakınlığı: ${Math.round(state.zoom * 100)}%`); saveGame();
}, { passive: false });
// Safari'de bazı katmanlı düzenlerde tıklamanın yalnız düğme metni üzerinde
// algılanmaması ihtimaline karşı temel eylemleri düğmenin bütün yüzeyinden
// pointer-up ile yakalarız. Ardından gelen sentetik click aynı eylemi tekrar etmez.
function bindReliableAction(element, action) {
  let lastPointerAction = -Infinity;
  const invoke = event => { event?.preventDefault(); event?.stopPropagation(); action(); };
  element.addEventListener("pointerup", event => {
    if (element.disabled || event.button !== 0) return;
    lastPointerAction = performance.now(); invoke(event);
  });
  element.addEventListener("click", event => {
    if (performance.now() - lastPointerAction < 550) { event.preventDefault(); event.stopPropagation(); return; }
    invoke(event);
  });
}
bindReliableAction(ui.start, () => startWave(false));
ui.newOperation.onclick=()=>resetRun(false, false);
bindReliableAction(ui.campaignButton, openCampaign);
ui.closeCampaign.onclick=closeCampaign;
ui.pause.onclick=togglePause;
ui.pauseMenuButton.onclick=openPauseMenu;
ui.topHomeButton.onclick=goToMainMenu;
ui.closeDifficulty.onclick=closeDifficultySelection;
ui.confirmDifficulty.onclick=confirmDifficultySelection;
ui.pauseMenuResume.onclick=closePauseMenu;
document.getElementById("pause-plan").onclick=()=>{
  ui.pauseMenuModal.classList.add("hidden");
  setBanner(state.active ? "Planlama · Savaş durdu. Devam etmek için Space." : "Planlama · Haritada inşa ve yükseltme yapabilirsin.");
  updateUI();
};
ui.pauseMenuHome.onclick=()=>{ closePauseMenu(); goToMainMenu(); };
ui.pauseMenuSettings.onclick=openSettings;
ui.pauseMenuExit.onclick=requestPrototypeExit;
ui.speedDown.onclick=()=>setSpeed(-1);
ui.speedUp.onclick=()=>setSpeed(1);
ui.speedToggle.onclick=togglePause;
ui.closeLab.onclick=()=>ui.labModal.classList.add("hidden");
ui.researchIndicator.onclick=()=>openLab();
ui.closeMarket.onclick=()=>ui.marketModal.classList.add("hidden");
ui.closeDepot.onclick=()=>ui.depotPanel.classList.add("hidden");
ui.continueRun.onclick=()=>{ const preserve = state.depotSurvives; ui.gameOverModal.classList.add("hidden"); resetRun(preserve, preserve); };
ui.returnMenu.onclick=()=>{ ui.gameOverModal.classList.add("hidden"); goToMainMenu(); };
ui.menuPlay.onclick=openCampaign;
ui.menuContinue.onclick=()=>{
  const operation = latestSavedOperation();
  if (!operation) return;
  const url = new URL(window.location.href);
  url.searchParams.set("planet", operation.planetId);
  url.searchParams.set("difficulty", operation.snapshot.state?.difficultyId || DEFAULT_DIFFICULTY_ID);
  url.searchParams.delete("new");
  window.location.href = url.toString();
};
ui.menuStory.onclick=openStory;
ui.menuSettings.onclick=openSettings;
ui.menuExit.onclick=()=>ui.menuExitNote.classList.toggle("hidden");
ui.closeStory.onclick=closeStory;
ui.storyReadNow.onclick=finishStoryCinematic;
ui.storyPlayPause.onclick=()=>{
  if (ui.storyCinematic.classList.contains("story-finished")) {
    storySceneIndex = 0; storyPlaying = true; ui.storyReading.classList.add("hidden"); ui.storyCinematic.classList.remove("story-finished");
  } else storyPlaying = !storyPlaying;
  renderStoryScene(); scheduleStoryAdvance();
};
ui.storyNext.onclick=()=>{ storyPlaying = false; clearStoryTimer(); advanceStoryScene(); };
ui.closeSettings.onclick=closeSettings;
ui.settingsEffects.oninput=()=>{ appSettings.effects = Number(ui.settingsEffects.value); persistAppSettings(); };
ui.settingsReducedMotion.onchange=()=>{ appSettings.reducedMotion = ui.settingsReducedMotion.checked; persistAppSettings(); if (appSettings.reducedMotion) storyPlaying = false; if (!ui.storyModal.classList.contains("hidden")) { renderStoryScene(); scheduleStoryAdvance(); } };
ui.settingsCaptions.onchange=()=>{ appSettings.captions = ui.settingsCaptions.checked; persistAppSettings(); if (!ui.storyModal.classList.contains("hidden")) renderStoryScene(); };
ui.confirmTowerBuild.onclick=confirmTowerSelection;
ui.cancelTowerBuild.onclick=()=>{ state.pendingTower = null; ui.towerBuildModal.classList.add("hidden"); };
ui.confirmCenter.onclick=()=>buyResourceCenter();
ui.cancelCenter.onclick=()=>{ state.pendingCenter = null; ui.centerModal.classList.add("hidden"); };
ui.finishRoute.onclick=finishRouteChoice;
ui.optionalRoute.onclick = toggleInfiniteRoute;
ui.quickFinishRoute.onclick=finishRouteChoice;
bindReliableAction(ui.lootButton, openLootChest);
ui.labReminderGo.onclick=()=>{ hideLabReminder(); openLab(); };
ui.labReminderSkip.onclick=()=>{ state.labWarningAcknowledged = true; hideLabReminder(); startWave(true); };
document.querySelectorAll("[data-hero-ability]").forEach(slot => {
  const show = event => showHeroAbilityTooltip(slot.dataset.heroAbility, event);
  slot.addEventListener("mouseenter", show); slot.addEventListener("mousemove", show);
  slot.addEventListener("mouseleave", hideTowerTooltip);
});
ui.shock.onclick=()=>{ if(!state.active||state.resonance<PLANET.hero.abilities.shock.resonanceCost)return; state.armedAbility="shock";state.selectedTower=null;ui.shock.classList.add("armed");ui.ignition.classList.remove("armed");setBanner(`${PLANET.hero.abilities.shock.name} için bir hedef altıgen seç.`); saveGame(); };
ui.ignition.onclick=()=>{ if(!state.active||state.resonance<PLANET.hero.abilities.ignition.resonanceCost)return; state.armedAbility="ignition";state.selectedTower=null;ui.ignition.classList.add("armed");ui.shock.classList.remove("armed");setBanner(`${PLANET.hero.abilities.ignition.name} için kule grubunu seç.`); saveGame(); };
document.querySelectorAll("[data-upgrade]").forEach(button=>button.onclick=()=>{ if(button.dataset.upgrade==="shock") state.shockLevel++; else state.ignitionLevel++; state.pausedForChoice=false;ui.modal.classList.add("hidden");setBanner("Kahraman yeteneği geliştirildi. Dalga 5 e hazırlan.");updateUI();saveGame(); });

function togglePause() {
  if (!state.active || state.pausedForReward) return;
  state.manualPaused = !state.manualPaused; setBanner(state.manualPaused ? "Operasyon duraklatıldı." : "Operasyon devam ediyor."); updateUI(); saveGame();
}

function openPauseMenu() {
  if (state.pausedForReward || state.pausedForChoice || state.gameOver) return;
  if (state.active) state.manualPaused = true;
  ui.pauseExitNote.classList.add("hidden");
  ui.pauseMenuModal.classList.remove("hidden");
  updateUI();
}
function closePauseMenu() {
  ui.pauseMenuModal.classList.add("hidden");
  if (state.active) state.manualPaused = false;
  updateUI();
}
function requestPrototypeExit() {
  // Masaüstü/Steam kabuğu geldiğinde aynı menü gerçek uygulama kapatma köprüsünü kullanır.
  if (window.seventhPlanetDesktop?.quit) return window.seventhPlanetDesktop.quit();
  ui.pauseExitNote.classList.remove("hidden");
}

function setSpeed(direction) {
  const next = Math.max(0, Math.min(state.speedStages.length - 1, state.speedIndex + direction));
  if (next === state.speedIndex) return;
  state.speedIndex = next; setBanner(`Savaş hızı: ${state.speedStages[next]}x`); updateUI(); saveGame();
}

function campaignSavedAt(campaign) {
  if (isMainMenuEntry) return newestCampaignSaveAt(campaign);
  const stamp = campaign?.planets?.[PLANET.id]?.savedAt;
  return Number.isFinite(stamp) ? stamp : 0;
}

function updateCloudAccountUi(message = null) {
  const player = CloudSave?.user;
  if (!CloudSave?.enabled) {
    ui.cloudStatus.textContent = "Yerel kayıt etkin. Bulut bağlantısı şu an kullanılamıyor.";
    return;
  }
  ui.cloudForm.classList.toggle("hidden", Boolean(player));
  ui.cloudSignOut.classList.toggle("hidden", !player);
  ui.cloudStatus.textContent = message || (player ? `${player.email} ile eşitlendi. Kayıtların buluta yedekleniyor.` : "Yerel kayıt etkin. Cihazlar arası kayıt için giriş yap.");
}

function mergeCampaigns(local, remote) {
  const planets = { ...local?.planets };
  for (const [id, snapshot] of Object.entries(remote?.planets || {})) {
    if (!planets[id] || Number(snapshot.savedAt) > Number(planets[id].savedAt || 0)) planets[id] = snapshot;
  }
  return { ...remote, ...local, planets, completedPlanets: { ...local?.completedPlanets, ...remote?.completedPlanets } };
}

async function restoreCloudCampaign() {
  try {
    const remote = await CloudSave.pull();
    const local = GameSave.load();
    if (!remote && !local) return updateCloudAccountUi("Hesap bağlı. İlk harekât buluta kaydedilecek.");
    const merged = mergeCampaigns(local,remote);
    const useRemote = remote?.planets?.[PLANET.id] && merged.planets[PLANET.id] === remote.planets[PLANET.id];
    if (local && JSON.stringify(merged.planets) !== JSON.stringify(local.planets)) {
      localStorage.setItem(GameSave.key + "-before-sync", JSON.stringify(local));
    }
    if (!GameSave.store(merged)) throw Error("Yerel kayıt yazılamadı");
    if (isPlayableSession && useRemote && restoreGame(merged)) {
      buildCityButtons(); refreshTowerInfo();
      if (state.routeChoicePending) showRouteChoiceUi();
      if (state.gameOver) showGameOverModal();
      updateUI(); setBanner("Daha güncel bulut kaydı geri yüklendi.");
    }
    updateMainMenuUi();
    if (!remote || Object.keys(merged.planets).some(id => !remote.planets?.[id] || merged.planets[id].savedAt > remote.planets[id].savedAt)) {
      updateCloudAccountUi("Kayıt buluta aktarılıyor…");
      CloudSave.queuePush(merged);
    } else updateCloudAccountUi("Bulut kaydı güncel.");
  } catch {
    updateCloudAccountUi("Eşitleme tamamlanamadı. Yerel kayıtlarını silme.");
  }
}

const recoveringPassword = new URLSearchParams(location.hash.slice(1)).get("type") === "recovery";
window.addEventListener("cloud-status", event => updateCloudAccountUi(event.detail));
document.getElementById("cloud-reset").onclick = async () => {
  if (!ui.cloudEmail.value.trim() || !ui.cloudEmail.reportValidity()) return updateCloudAccountUi("Hesabının e-posta adresini gir.");
  try {
    const {error} = await CloudSave.reset(ui.cloudEmail.value.trim());
    if (error) throw error;
    updateCloudAccountUi("Hesabın varsa şifre yenileme bağlantısı e-postana gönderilecek.");
  } catch { updateCloudAccountUi("Bağlantı gönderilemedi. Daha sonra tekrar dene."); }
};
document.getElementById("password-change").onsubmit = async event => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const {error} = await CloudSave.changePassword(form.querySelector("input").value);
    if (error) throw error;
    form.reset();
    form.querySelector("p").textContent = "Şifre güncellendi. Ana menüye dönmek için Esc tuşuna bas.";
    form.querySelector("button").disabled = true;
    await restoreCloudCampaign();
  } catch { form.querySelector("p").textContent = "Şifre değiştirilemedi. Yeni bir bağlantı iste."; }
};

async function initializeCloudAccount() {
  try {
    const player = await CloudSave.init();
    updateCloudAccountUi();
    if (player && recoveringPassword) document.getElementById("password-dialog").showModal();
    else if (player) await restoreCloudCampaign();
  } catch (_) {
    updateCloudAccountUi("Bulut bağlantısı hazırlanamadı; yerel kayıt etkin.");
  }
}

async function submitCloudAuth(mode) {
  const email = ui.cloudEmail.value.trim();
  const password = ui.cloudPassword.value;
  if (!email || password.length < 6) { updateCloudAccountUi("E-posta ve en az 6 karakterlik şifre gir."); return; }
  try {
    updateCloudAccountUi(mode === "signIn" ? "Giriş yapılıyor…" : "Hesap oluşturuluyor…");
    const { data, error } = mode === "signIn" ? await CloudSave.signIn(email, password) : await CloudSave.signUp(email, password);
    if (error) throw error;
    ui.cloudPassword.value = "";
    if (mode === "signUp" && !data.session) updateCloudAccountUi("Doğrulama bağlantısı e-postana gönderildi. Onaydan sonra giriş yap.");
    else { updateCloudAccountUi(); await restoreCloudCampaign(); }
  } catch (error) {
    updateCloudAccountUi(error.message === "Failed to fetch" ? "Bulut sunucusuna ulaşılamadı. Bağlantını kontrol et." : error.message || "Hesap işlemi tamamlanamadı.");
  }
}

ui.cloudForm.addEventListener("submit", event => {
  event.preventDefault();
  submitCloudAuth("signIn");
});
ui.cloudSignUp.onclick = () => submitCloudAuth("signUp");
ui.cloudSignOut.onclick = async () => { await CloudSave.signOut(); updateCloudAccountUi("Hesaptan çıkıldı. Yerel kayıt bu cihazda kalır."); };
window.addEventListener("seventh-planet-cloud-auth", () => { updateCloudAccountUi(); updateMainMenuUi(); });

// U previews only. A fresh left click must match the quoted target and price.
const sweep={pointer:null,held:false,seen:new Set(),quote:null,pressed:null};
const upgradeBadge=document.createElement("div");
upgradeBadge.style.cssText="position:fixed;pointer-events:none;z-index:9999;background:#091925ed;border:1px solid currentColor;border-radius:7px;padding:6px 10px;font:bold 13px system-ui";
upgradeBadge.hidden=true;
document.body.appendChild(upgradeBadge);
function stopSweep(){
  sweep.held=false;sweep.quote=null;sweep.pressed=null;sweep.seen.clear();upgradeBadge.hidden=true;
}
function sweepAllowed(){
  return !state.gameOver&&state.health>0&&!(window.SARM_DEMO&&state.completed)&&
    !document.querySelector('.choice-modal:not(.hidden)');
}
function sweepUpgrade(maximum=false,confirm=null){
  if(!sweepAllowed()){stopSweep();return;}
  const event=sweep.pointer;
  if(!event)return;
  const point=screenToWorld(event), cell=pointToCell(point.x,point.y);
  const center=cell&&centerAt(cell);
  const tower=!center&&towerAt(point), id=!center&&!tower&&buildingAt(point)?.id;
  const token=center||tower||id;
  const level=()=>center?centerLevel(center):tower?tower.level:state.buildings[id];
  function priceAt(lv){
    if(center){
      if(!lv)return center.cost;
      return center.type==="outpost"&&lv<3?outpostUpgradeCost(lv):null;
    }
    if(tower)return towerUpgradeCost({...tower,level:lv});
    if(!id||["lab","repair","market"].includes(id)||!lv||lv>=CITY_BUILDINGS[id].max)return null;
    return cityBuildingCost(id,lv);
  }
  let label="Yapının veya merkezin üzerine gel",ok=false;
  sweep.quote=null;
  if(token && sweep.seen.has(token))label="Bu geçişte işlem yapıldı";
  else if(token){
    const from=level(), first=priceAt(from);
    let to=from,total={c:0,i:0,s:0};
    for(let price=first;price;price=priceAt(to)){
      const next={c:total.c+(price.c||0),i:total.i+(price.i||0),s:total.s+(price.s||0)};
      if(!canAfford(next))break;
      total=next;
      to++;
      if(!maximum)break;
    }
    if(to===from)label=first?"Yetersiz · "+resourceCostText(first):center&&center.type!=="outpost"?"Merkez faal":"Yükseltme yok";
    else {
      ok=true;
      const action=from===0?(to===1?"Etkinleştir":"Etkinleştir → Sv. "+to):"Sv. "+from+" → "+to;
      const summary=action+" · "+resourceCostText(total);
      label=summary+" · Sol tık";
      sweep.quote={token,summary,maximum};
      if(confirm && confirm.token===token && confirm.summary===summary && confirm.maximum===maximum){
        sweep.seen.add(token);
        sweep.quote=null;
        while(level()<to){
          const old=level();
          if(center)buyResourceCenter(center);
          else if(tower)upgradeTower(tower);
          else finishCityBuilding(id);
          if(level()<=old)break;
        }
        label=level()===to?"Tamamlandı · "+resourceCostText(total):"İşlem durdu";
      }
    }
  }
  upgradeBadge.textContent="↑ "+label;
  Object.assign(upgradeBadge.style,{color:ok?"#77ffad":"#ff837b",left:Math.max(0,Math.min(innerWidth-405,event.clientX+18))+"px",top:Math.max(0,event.clientY-42)+"px"});
  upgradeBadge.hidden=false;
}
canvas.addEventListener("mousemove",event=>{
  sweep.pointer=event;
  if(sweep.held&&!event.buttons)sweepUpgrade(event.shiftKey);
});
canvas.addEventListener("mouseleave",()=>{sweep.pointer=null;stopSweep();});
document.addEventListener("keyup",event=>{
  if(event.key.toLowerCase()==="u")stopSweep();
  else if(event.key==="Shift"&&sweep.held)sweepUpgrade(false);
});
window.addEventListener("blur",()=>{sweep.pointer=null;stopSweep();});
document.addEventListener("keydown", event => {
  const target = event.target;
  if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
  const keyName = event.key.toLowerCase();
  if(keyName==="shift"&&sweep.held&&!event.repeat)sweepUpgrade(true);
  if(keyName==="u"&&!event.ctrlKey&&!event.metaKey&&!event.altKey){
    if(event.repeat||!sweepAllowed()||target?.isContentEditable)return;
    event.preventDefault();
    if(state.flagTower || state.selectedTower || state.selectedBuilding || state.armedAbility || state.pendingCenter || !ui.depotPanel.classList.contains("hidden")) cancelSelection();
    sweep.held=true;sweepUpgrade(event.shiftKey);return;
  }
  if (event.key === "Escape") {
    if(sweep.held||!upgradeBadge.hidden){stopSweep();return;}
    event.preventDefault();
    if (!ui.pauseMenuModal.classList.contains("hidden")) { closePauseMenu(); return; }
    if (!ui.difficultyModal.classList.contains("hidden")) { closeDifficultySelection(); return; }
    if (!ui.storyModal.classList.contains("hidden")) { closeStory(); return; }
    if (!ui.settingsModal.classList.contains("hidden")) { closeSettings(); return; }
    if (!ui.campaignModal.classList.contains("hidden")) { closeCampaign(); return; }
    if (!ui.labModal.classList.contains("hidden")) { ui.labModal.classList.add("hidden"); return; }
    if (!ui.marketModal.classList.contains("hidden")) { ui.marketModal.classList.add("hidden"); return; }
    if (!ui.depotPanel.classList.contains("hidden")) { ui.depotPanel.classList.add("hidden"); return; }
    const hasSelection = Boolean(state.selectedTower || state.selectedBuilding || state.armedAbility || state.focusedTower || state.focusedBuilding || state.pendingCenter || state.focusedCenter || state.pendingTower || state.routeChoicePending);
    if (hasSelection) { cancelSelection(); return; }
    if (ui.rewardModal.classList.contains("hidden") && ui.bannerModal.classList.contains("hidden") && ui.modal.classList.contains("hidden") && ui.gameOverModal.classList.contains("hidden")) openPauseMenu();
    return;
  }
  const tower = Object.entries(TOWER_TYPES).find(([, towerType]) => towerType.key === event.key);
  const building = Object.entries(CITY_BUILDINGS).find(([, buildingType]) => buildingType.key.toLowerCase() === keyName);
  if (["w", "a", "s", "d"].includes(keyName)) {
    event.preventDefault();
    if (pressedPanKeys.has(keyName) || pressedPanKeys.size < 3) pressedPanKeys.add(keyName);
    return;
  }
  if (event.code === "Space") { event.preventDefault(); togglePause(); return; }
  if (keyName === "g") { setSpeed(1); return; }
  if (keyName === "f") { setSpeed(-1); return; }
  if (keyName === "r") {
    const towerToRecycle = state.focusedTower || state.hoverTower;
    if (!towerToRecycle) { setBanner("Geri dönüşüm için önce bir savunma kulesi seç."); return; }
    recycleTower(towerToRecycle); return;
  }
  if (keyName === "q") { ui.shock.click(); return; }
  if (keyName === "e") { ui.ignition.click(); return; }
  if (tower) { ui.towerButtons.querySelector(`[data-id="${tower[0]}"]`).click(); return; }
  if (building) { ui.cityButtons.querySelector(`[data-building="${building[0]}"]`).click(); return; }
});

document.addEventListener("keyup", event => {
  const keyName = event.key.toLowerCase();
  if (["w", "a", "s", "d"].includes(keyName)) { pressedPanKeys.delete(keyName); saveGame(); }
});

function updateKeyboardPan(dt) {
  if (!pressedPanKeys.size) return;
  const vectors = { a: [1, 0], d: [-1, 0], w: [0, 1], s: [0, -1] };
  let x = 0, y = 0;
  [...pressedPanKeys].slice(0, 3).forEach(keyName => { x += vectors[keyName][0]; y += vectors[keyName][1]; });
  const magnitude = Math.hypot(x, y);
  if (!magnitude) return;
  const speed = 910 * dt;
  state.camera.x += (x / magnitude) * speed; state.camera.y += (y / magnitude) * speed;
  clampCamera();
}

function loop(time) {
  // Sonraki kareyi işten önce sıraya al: tek bir bozuk savaş/çizim karesi
  // requestAnimationFrame zincirini kalıcı olarak kesmemeli.
  requestAnimationFrame(loop);
  const realTime = Number.isFinite(time) ? time / 1000 : 0;
  try {
    const elapsed = realTime - (state.lastTime || realTime);
    const realDt = Number.isFinite(elapsed) ? Math.max(0, Math.min(.05, elapsed)) : 0;
    state.lastTime = realTime;
    if (!Number.isFinite(state.gameTime) || state.gameTime < 0) state.gameTime = 0;
    const speedMultiplier = state.speedStages[state.speedIndex];
    const safeSpeed = Number.isFinite(speedMultiplier) && speedMultiplier > 0 ? speedMultiplier : state.speedStages[0];
    const dt = state.manualPaused ? 0 : realDt * safeSpeed;
    state.gameTime += dt;
    updateKeyboardPan(realDt);
    GameSimulation.step(dt, state.gameTime);
    if (realTime - lastUiRefreshAt >= .08) { lastUiRefreshAt = realTime; updateUI(); }
    if (state.active && state.gameTime - lastAutosaveAt >= 15) { lastAutosaveAt = state.gameTime; saveGame(); }
    render();
  } catch (error) {
    // Bir karedeki istisna sonraki dalga karelerini iptal etmesin. Simülasyon
    // sonraki turda bozuk spawn/düşman durumlarını temizleyip devam eder.
    console.error("[SEVENTH PLANET] Oyun karesi kurtarıldı:", error);
    state.lastTime = realTime;
    if (!Number.isFinite(state.gameTime) || state.gameTime < 0) state.gameTime = 0;
    try { setBanner("Bir oyun karesi güvenle atlandı; savaş döngüsü çalışmaya devam ediyor."); updateUI(); }
    catch (uiError) { console.error("[SEVENTH PLANET] Kurtarma arayüzü güncellenemedi:", uiError); }
  }
}
function configurePlanetPresentation() {
  const shock = PLANET.hero.abilities.shock, ignition = PLANET.hero.abilities.ignition;
  document.title = isMainMenuEntry ? "SEVENTH PLANET - Galaktik Savunma" : `SEVENTH PLANET - ${PLANET.name} Prototipi`;
  document.querySelector(".topbar h1").textContent = PLANET.cityName;
  canvas.setAttribute("aria-label", `${PLANET.name} savunma haritası`);
  ui.localResourceName.childNodes[0].nodeValue = `${LOCAL_RESOURCE.icon} ${LOCAL_RESOURCE.name} `;
  ui.localResourceName.style.color = LOCAL_RESOURCE.color;
  document.querySelector(".build-panel h3").textContent = PLANET.hero.name;
  document.querySelector(".build-panel .muted").textContent = `${PLANET.hero.callsign || `${PLANET.name} uzmanı`}. Her dalgada ${PLANET.hero.baseResonance} Komuta Rezonansı alır.`;
  ui.shock.querySelector("span").textContent = `[Q] ${shock.name}`;
  ui.shock.querySelector("small").textContent = `${shock.resonanceCost} rezonans`;
  const shockUpgrade = document.querySelector('[data-upgrade="shock"]');
  if (shockUpgrade) shockUpgrade.innerHTML = `${shock.name} +1<br><small>Alan hasarı artar, yanma uzar.</small>`;
  ui.ignition.querySelector("span").textContent = `[E] ${ignition.name}`;
  ui.ignition.querySelector("small").textContent = `${ignition.resonanceCost} rezonans`;
  const ignitionUpgrade = document.querySelector('[data-upgrade="ignition"]');
  if (ignitionUpgrade) ignitionUpgrade.innerHTML = `${ignition.name} +1<br><small>Kule güçlendirmesi büyür.</small>`;
  if (PLANET.id === "mozel") ui.banner.textContent = "Kurşunkubbe Sığınağını savun. Altı cephede savunmanı kur ve ilk dalgayı başlat.";
  ui.mission.textContent = PLANET.route.note || "Savunma hattını rota seçimleriyle oluştur.";
  document.querySelector(".app-shell > footer").textContent = `${PLANET.name} harekâtı: 18 temel dalga ve sonrasında sonsuz savunma.`;
}
configurePlanetPresentation();
applyAppSettings();
const restoredOperation = isPlayableSession && !requestedNewOperation ? restoreGame() : false;
const initialRouteReady = isPlayableSession && !restoredOperation ? buildInitialRouteNetwork() : true;
buildButtons(); buildCityButtons();
if (isPlayableSession && restoredOperation) {
  lastAutosaveAt = state.gameTime;
  if (state.routeChoicePending) showRouteChoiceUi();
  if (state.pendingBannerChoices?.length) showBannerChoice();
  if (state.gameOver) showGameOverModal();
  else setBanner("Kalıcı operasyon kaydı geri yüklendi.");
}
if (isPlayableSession && !restoredOperation && requestedNewOperation) saveGame();
if (isMainMenuEntry) openMainMenu();
if (isPlayableSession && !restoredOperation && !initialRouteReady) setBanner(`${PLANET.route.initialRoutes || 1} başlangıç saldırı hattı kurulamadı. Yeni Operasyon ile yeniden dene.`);
if (isPlayableSession) {
  window.addEventListener("beforeunload", saveGame);
  document.addEventListener("visibilitychange", () => { if (document.hidden) saveGame(); });
}
updateUI(); requestAnimationFrame(loop);
initializeCloudAccount();
