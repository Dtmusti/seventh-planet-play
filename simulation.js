const cityImpact = { start: -Infinity, strength: 0 };

// Battlefield rules and simulation. Rendering never advances this module.
// Coordinates are logical positions on the hex plane; elevation/bobbing is visual.

function perkModifier(field, towerType = null) {
  return Object.values(state.perks).reduce((total, perk) => {
    const mod = perk.mod;
    if (!mod || (mod.type && mod.type !== towerType)) return total;
    return total + (mod[field] || 0) * (perk.level || 1);
  }, 0);
}
function bannerModifier(field) {
  return Object.values(state.banners || {}).reduce((total, banner) => total + ((banner.mod?.[field] || 0) * (banner.level || 1)), 0);
}
function towerStats(tower) {
  const type = TOWER_TYPES[tower.type], levelBonus = tower.level - 1;
  const support = frontlineBonuses();
  const perkLevel = state.perks[tower.type]?.level || 0;
  const terrain = TERRAIN_BONUSES[terrainBonusForTower(tower)] || TERRAIN_BONUSES[0];
  const rangeBonus = (1 + .12 * (state.perks.range?.level || 0) + perkModifier("range", tower.type) + bannerModifier("towerRange")) * (tower.type === "aegis" ? 1 + .1 * perkLevel : 1) * (tower.buff > 0 ? 1.18 : 1);
  const range = Math.round(type.range * (1 + levelBonus * .12) * (1 + support.range) * rangeBonus * (1 + terrain.range));
  const rate = type.levelRateReduction ? Math.max(.12, type.rate - levelBonus * (type.levelRateReduction || 0)) : type.rate;
  return { damage: Math.round(type.damage * GLOBAL_TOWER_DAMAGE_MULTIPLIER * (1 + levelBonus * .45) * (1 + support.damage + perkModifier("damage", tower.type) + bannerModifier("towerDamage")) * (1 + terrain.damage)), range: tower.type === "outpost" ? Math.min(range, Math.round(guardRangeCap())) : range, rate };
}
function gammaAuraRateBonus(tower) {
  const auraStrength = perkModifier("auraRate", "gamma");
  if (!auraStrength || tower.type === "gamma") return 0;
  const sources = state.towers.filter(source => source !== tower && source.type === "gamma" && distance(source, tower) <= towerStats(source).range).length;
  if (!sources) return 0;
  // Çok sayıda Helios aynı kulenin atış hızını sınırsız yükseltmesin.
  return Math.min(.28, auraStrength + Math.max(0, sources - 1) * auraStrength * .4);
}
function chooseTarget(candidates, tower) {
  if (tower.focusFire && tower.focusTarget && candidates.includes(tower.focusTarget)) return tower.focusTarget;
  tower.focusTarget = null;
  for (const priority of (tower.priorities || ["random", "random", "random"])) {
    let matches = [];
    if (priority === "nearest") matches = [...candidates].sort((a, b) => b.progress - a.progress);
    else if (priority === "farthest") matches = [...candidates].sort((a, b) => a.progress - b.progress);
    else if (priority === "maxHp") matches = [...candidates].sort((a, b) => b.hp - a.hp);
    else if (priority === "minHp") matches = [...candidates].sort((a, b) => a.hp - b.hp);
    else if (priority === "boss") matches = candidates.filter(enemy => enemy.boss);
    else if (priority === "special") matches = candidates.filter(enemy => enemy.special);
    else if (priority === "shield") matches = candidates.filter(enemy => enemy.shieldCarrier);
    else if (priority === "healer") matches = candidates.filter(enemy => enemy.healer);
    if (matches.length) {
      if (tower.focusFire) tower.focusTarget = matches[0];
      return matches[0];
    }
  }
  const target = candidates[Math.floor(Math.random() * candidates.length)];
  if (tower.focusFire) tower.focusTarget = target;
  return target;
}
function groupSpawnCount(group) {
  const enemy = ENEMIES[group.type];
  return (!enemy.special && !enemy.boss) ? Math.round(group.count * 1.25) : group.count;
}

function isUsableEnemyRoute(route) {
  return Array.isArray(route) && route.length >= 2 && route.every(cell => Number.isFinite(cell?.x) && Number.isFinite(cell?.y));
}

function repairEnemyRuntimeState(enemy) {
  const data = ENEMIES[enemy?.type];
  if (!enemy || typeof enemy !== "object" || !data || !Object.prototype.hasOwnProperty.call(ENEMIES, enemy.type) || !isUsableEnemyRoute(enemy.route)) return false;
  if (!Number.isFinite(enemy.progress) || enemy.progress < 0) enemy.progress = 0;
  enemy.progress = Math.min(enemy.progress, enemy.route.length - 1);
  if (!Number.isFinite(enemy.baseMaxHp) || enemy.baseMaxHp <= 0) enemy.baseMaxHp = Math.max(1, Number(data.hp) || 1);
  if (!Number.isFinite(enemy.maxHp) || enemy.maxHp <= 0) enemy.maxHp = enemy.baseMaxHp;
  if (!Number.isFinite(enemy.hp)) enemy.hp = enemy.maxHp;
  enemy.hp = Math.max(0, Math.min(enemy.hp, enemy.maxHp));
  if (!Number.isFinite(enemy.baseSpeed) || enemy.baseSpeed <= 0) enemy.baseSpeed = Math.max(.05, Number(data.speed) || .05);
  if (!Number.isFinite(enemy.speed) || enemy.speed <= 0) enemy.speed = enemy.baseSpeed;
  for (const timer of ["burn", "poison", "bleed", "slow", "freeze", "outpostToxin", "exposed", "rally", "guardBreak", "guardHold"]) {
    if (!Number.isFinite(enemy[timer]) || enemy[timer] < 0) enemy[timer] = 0;
    else enemy[timer] = Math.min(enemy[timer], 60);
  }
  if (!Number.isFinite(enemy.slowFactor) || enemy.slowFactor <= 0 || enemy.slowFactor > 1) enemy.slowFactor = .42;
  return true;
}

function enemyWaveTuning(waveNumber = state.wave + 1) {
  const defaultHealth = waveNumber === 3 ? 1.75 : waveNumber >= 4 ? 3 : 1;
  const defaultSpeed = waveNumber >= 3 ? 2 : 1;
  const stages = PLANET.enemyTuning?.stages || [];
  const stage = stages.find(candidate => waveNumber >= (candidate.from || 1) && waveNumber <= candidate.through);
  const introOverride = PLANET.enemyTuning?.introSpeedByWave?.[waveNumber];
  return {
    health: Number.isFinite(stage?.health) ? stage.health : defaultHealth,
    speed: Number.isFinite(stage?.speed) ? stage.speed : defaultSpeed,
    shield: Number.isFinite(stage?.shield) ? stage.shield : 1,
    upgradePressure: Number.isFinite(stage?.upgradePressure) ? stage.upgradePressure : 1,
    introSpeed: Number.isFinite(introOverride) ? introOverride : (waveNumber <= 3 ? (PLANET.route.earlySpeedMultiplier || 1) : 1),
  };
}

function towerUpgradePressure() { return state.towers.reduce((total, tower) => total + Math.max(0, tower.level - 1), 0); }
function enemyThreatProfile() {
  const upgrades = towerUpgradePressure();
  const pressure = enemyWaveTuning().upgradePressure;
  if (!upgrades) return { count: 0, hp: 0, speed: 0 };
  if (upgrades < 6) return { count: .15 * pressure, hp: .40 * pressure, speed: .25 * pressure };
  if (upgrades < 13) return { count: .20 * pressure, hp: .50 * pressure, speed: .30 * pressure };
  return { count: .40 * pressure, hp: .80 * pressure, speed: .35 * pressure };
}
function baseWaveCount(group) {
  const baseCount = groupSpawnCount(group), enemy = ENEMIES[group.type];
  return enemy.boss ? baseCount : Math.ceil(baseCount * (1 + enemyThreatProfile().count) * difficultyDefinition().count);
}

function waveSpawnCount(group) {
  return baseWaveCount(group) * (PLANET.spawnMultiplier || 1);
}

function getPointAlongPath(progress) {
  const route = arguments[1] || enemyPaths[0] || [];
  if (!isUsableEnemyRoute(route)) return { x: 0, y: 0 };
  const scaled = Math.max(0, Math.min(Number.isFinite(progress) ? progress : 0, route.length - 1));
  const index = Math.floor(scaled), t = scaled - index;
  const a = route[index], b = route[Math.min(index + 1, route.length - 1)];
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

// Distances are clearances along the route. Neither slows nor combat feed back into the clock.
const shieldSpawnGap=2.6; // legacy summoner cooldown
function rollClearance(range,last) {
  const [min,max]=range;
  const value=min+Math.random()*(max-min);
  return Math.abs(value-last)<.02 ? min+(value-min+(max-min)/2)%(max-min) : value;
}
function summonOffset(front,back) {
  const shield=front.shieldCarrier && back.shieldCarrier;
  const field=shield?'shieldRadius':'radius';
  const gap=rollClearance(GAME_DATA.spawnSpacing[shield?'shield':'body'],front.lastSummonGap);
  front.lastSummonGap=gap;
  return gap+(front[field]+back[field])/(size*Math.sqrt(3));
}
function staggerShields(spawns) {
  const gates=new Map(), tile=size*Math.sqrt(3), rules=GAME_DATA.spawnSpacing;
  const tuning=enemyWaveTuning();
  const scale=1.08*tuning.speed*tuning.introSpeed*difficultyDefinition().speed*(1+enemyThreatProfile().speed);
  const info=s=>ENEMIES[s.type];
  const speed=s=>info(s).speed*scale*(info(s).boss && state.wave+1===WAVES.length ? 1.15 : 1)/80;
  const radii=(a,b,field)=>(info(a)[field]+info(b)[field])/tile;
  // Duplicate the completed roster, including route coverage, random events and bosses.
  const ordered=[...spawns].sort((a,b)=>a.at-b.at);
  for(const s of ordered){
    const entry=enemyPathById.get(s.routeId)?.[0];
    const gate=entry ? key(entry.q,entry.r) : s.routeId;
    if(!gates.has(gate))gates.set(gate,[]);
    for(let i=0;i<(PLANET.spawnMultiplier||1);i++)gates.get(gate).push({...s});
  }
  spawns.length=0;
  for(const list of gates.values()){
    const troops=list.filter(s=>!info(s).shieldCarrier && !info(s).boss);
    const bosses=list.filter(s=>!info(s).shieldCarrier && info(s).boss);
    const shields=shuffle(list.filter(s=>info(s).shieldCarrier && !info(s).boss))
      .concat(list.filter(s=>info(s).shieldCarrier && info(s).boss));
    const opening=Math.ceil(troops.length*.2);
    let cursor=opening, lastBody, lastShield;
    const convoy=[];
    // Fit intervening troops only if both edge-to-edge limits hold.
    for(const carrier of shields){
      if(convoy.length){
        const front=convoy[convoy.length-1], v=speed(front);
        const bounds=radii(front,carrier,'shieldRadius');
        const target=rollClearance(rules.shield,lastShield);
        let best={units:[],gap:target,delay:(bounds+target)/v}, error=Infinity;
        let elapsed=0, prev=front, gap=lastBody;
        const units=[];
        for(let j=cursor;j<troops.length;j++){
          const unit=troops[j];
          gap=rollClearance(rules.body,gap);
          const delay=(radii(prev,unit,'radius')+gap)/speed(prev);
          elapsed+=delay;
          if(elapsed*v-bounds>=rules.shield[1])break;
          units.push({...unit,delay});
          prev=unit;
          const endGap=rollClearance(rules.body,gap);
          const end=(radii(unit,carrier,'radius')+endGap)/speed(unit);
          const clear=(elapsed+end)*v-bounds;
          if(clear>=rules.shield[0] && clear<=rules.shield[1] &&
             !(Math.abs(clear-lastShield)<.02) && Math.abs(clear-target)<error){
            best={units:units.slice(),gap:clear,delay:end,endGap};
            error=Math.abs(clear-target);
          }
        }
        cursor+=best.units.length;
        convoy.push(...best.units);
        carrier.delay=best.delay;
        lastBody=best.endGap??lastBody;
        lastShield=best.gap;
      }
      convoy.push(carrier);
    }
    const spare=troops.length-cursor;
    const cut=shields.some(s=>info(s).boss) ? spare : Math.floor(Math.random()*(spare+1));
    const plan=[...troops.slice(0,opening),...troops.slice(cursor,cursor+cut),...convoy,...troops.slice(cursor+cut),...bosses];
    let at=.2+Math.random()*.35, previous;
    for(const unit of plan){
      if(unit.delay)at+=unit.delay;
      else if(previous){
        lastBody=rollClearance(rules.body,lastBody);
        at+=(radii(previous,unit,'radius')+lastBody)/speed(previous);
      }
      spawns.push({type:unit.type,routeId:unit.routeId,at});
      previous=unit;
    }
  }
}
// A route is a path, not an occupancy grid. Crossings and shared segments
// must never throttle another unit, including when the leading unit is frozen.
function advanceAlongRoute(enemy,dt) {
  if(enemy.blockedByGuard || enemy.freeze>0)return;
  const slow=enemy.slow>0 ? (enemy.slowFactor || .42) : 1;
  const rally=enemy.rally>0 ? 5 : 1;
  enemy.progress=Math.min(enemy.route.length-1,enemy.progress+enemy.speed*dt*slow*rally/80);
}
function releaseScheduledEnemies(now) {
  // staggerShields sets the order once, before the wave. Never postpone a due slot.
  const pending=[];
  for(const spawn of state.spawns){
    if(spawn.at>now){pending.push(spawn);continue;}
    if(spawnEnemy(spawn.type,spawn.routeId)){
      state.lastSpawnShield=!!ENEMIES[spawn.type].shieldCarrier;
      if(state.lastSpawnShield)state.lastCarrierAt=now;
    }
  }
  if(pending.length){
    pending[0].afterShield=state.lastSpawnShield;
    pending[0].lastCarrierAt=state.lastCarrierAt;
  }
  state.spawns=pending;
}
function spawnEnemy(type, requestedRouteId = null, spawnContext = null) {
  const data = ENEMIES[type];
  let route = spawnContext?.route || enemyPathById.get(requestedRouteId);
  if (!isUsableEnemyRoute(route)) {
    const routes = activeEnemyPaths().filter(isUsableEnemyRoute);
    route = routes[Math.floor(Math.random() * routes.length)] || enemyPaths.find(isUsableEnemyRoute);
  }
  if (!data || !isUsableEnemyRoute(route)) {
    setBanner("Geçerli bir saldırı hattı bulunamadı; düşman doğumu güvenle atlandı.");
    return false;
  }
  const portalEmpowered = typeof spawnContext?.portalEmpowered === "boolean" ? spawnContext.portalEmpowered : Boolean(route?.[0] && gateKeys.has(key(route[0].q, route[0].r)));
  const portalMultiplier = portalEmpowered ? 2 : 1;
  const waveNumber = state.wave + 1;
  const waveTuning = enemyWaveTuning(waveNumber);
  // İlk iki dalga öğretici kalır. Üçüncü dalga %75 can artışıyla geçiş yapar;
  // dördüncü dalgadan itibaren kampanya tehdidi x3 can ve x2 hızla devam eder.
  const difficulty = difficultyDefinition();
  const campaignHealth = waveTuning.health * difficulty.health;
  const campaignSpeed = waveTuning.speed * difficulty.speed;
  const finalBoss = waveNumber === WAVES.length && data.boss;
  const infiniteThreatMultiplier = getWave(state.wave).infiniteThreatMultiplier || 1;
  const powerMultiplier = data.boss ? 2.65 : data.special ? 1.40 : 1.15;
  // Üçüncü dalgadan itibaren kampanya dayanıklılığı %15 hafifletilir.
  // Hız, rota ve dalga kompozisyonu korunur; yalnız öldürme süresi kısalır.
  const postTutorialEase = waveNumber >= 3 ? .85 : 1;
  // Genel tehdit katsayısı 10% indirildi; ilk iki öğretici dalga da korunur.
  const universalHealthMultiplier = 1.8;
  const baselineBoss = Object.values(ENEMIES).filter(enemy => enemy.boss).sort((a, b) => a.hp - b.hp)[0] || data;
  const bossHpCap = Math.round(baselineBoss.hp * 2.65 * campaignHealth * infiniteThreatMultiplier * universalHealthMultiplier * postTutorialEase);
  const maxHp = data.special ? Math.min(Math.round(data.hp * powerMultiplier * campaignHealth * infiniteThreatMultiplier * universalHealthMultiplier * postTutorialEase * portalMultiplier), bossHpCap * portalMultiplier - 1) : Math.round(data.hp * powerMultiplier * campaignHealth * (finalBoss ? 3 : 1) * infiniteThreatMultiplier * universalHealthMultiplier * postTutorialEase * portalMultiplier);
  // Kalkan taşıma yalnız kara birliklerine ait bir oyun kuralıdır.
  const shieldCarrier = Boolean(data.shieldCarrier && !data.air);
  const shieldMax = shieldCarrier ? Math.round((data.shieldHp || 0) * 2.65 * campaignHealth * infiniteThreatMultiplier * universalHealthMultiplier * postTutorialEase * portalMultiplier * waveTuning.shield) : 0;
  const earlySpeedMultiplier = waveTuning.introSpeed;
  const baseSpeed = data.speed * 1.08 * campaignSpeed * earlySpeedMultiplier * (finalBoss ? 1.15 : 1);
  const progress = Number.isFinite(spawnContext?.progress) ? Math.max(0, spawnContext.progress) : 0;
  const point = getPointAlongPath(progress, route);
  const isSummoned = Boolean(spawnContext?.summoned);
  const enemy = { ...data, type, routeId: spawnContext?.routeId || routeSignature(route), shieldCarrier, hp: maxHp, maxHp, baseMaxHp: maxHp, speed: baseSpeed, baseSpeed, cityDamage: (data.cityDamage || 1) * portalMultiplier * difficulty.cityDamage, portalEmpowered, progress, route, hit: 0, burn: 0, poison: 0, bleed: 0, slow: 0, slowFactor: 1, freeze: 0, outpostToxin: 0, exposed: 0, guardBreak: 0, guardHold: 0, x: Number.isFinite(spawnContext?.x) ? spawnContext.x : point.x, y: Number.isFinite(spawnContext?.y) ? spawnContext.y : point.y, shieldHp: shieldMax, shieldMax, baseShieldMax: shieldMax, summoned: isSummoned || data.summoned, summoner: isSummoned ? false : data.summoner, summonedCount: isSummoned ? (data.summonLimit || 0) : 0, summonCooldown: isSummoned ? 0 : (data.summonInterval || 0) };
  applyEnemyThreatScaling(enemy); state.enemies.push(enemy);
  return true;
}

function applyEnemyThreatScaling(enemy, profile = enemyThreatProfile()) {
  const hpRatio = enemy.maxHp ? enemy.hp / enemy.maxHp : 1, shieldRatio = enemy.shieldMax ? enemy.shieldHp / enemy.shieldMax : 0;
  enemy.maxHp = Math.round(enemy.baseMaxHp * (1 + profile.hp)); enemy.hp = Math.min(enemy.maxHp, enemy.maxHp * hpRatio);
  enemy.speed = enemy.baseSpeed * (1 + profile.speed);
  if (enemy.baseShieldMax) { enemy.shieldMax = Math.round(enemy.baseShieldMax * (1 + profile.hp)); enemy.shieldHp = Math.min(enemy.shieldMax, enemy.shieldMax * shieldRatio); }
}

function scheduleSpecialEnemies() {
  if (window.SARM_DEMO) return;
  const waveNumber = state.wave + 1, ordinarySpawns = [...state.spawns].sort((a, b) => a.at - b.at);
  const isFinalWave = waveNumber === WAVES.length;
  if (waveNumber <= 2 || ordinarySpawns.length < 12 || Math.random() > (isFinalWave ? .82 : .55)) return;
  // Özel tehditler, normal sürünün %1–%2'si aralığında kalır. Bu sayede ödül
  // akışı değerli olur ama dalganın ana ritmini ele geçirmez.
  const existingSpecials = ordinarySpawns.filter(entry => ENEMIES[entry.type]?.special).length;
  const hardMaximum = Math.floor(ordinarySpawns.length * .02 * (isFinalWave ? 1.4 : 1));
  const availableSlots = hardMaximum - existingSpecials;
  if (availableSlots < 1) return;
  const minimum = Math.max(1, Math.ceil(ordinarySpawns.length * .01));
  const maximum = Math.max(minimum, Math.min(hardMaximum, existingSpecials + availableSlots)) - existingSpecials;
  const minimumAdditional = Math.min(minimum, availableSlots);
  const count = minimumAdditional + Math.floor(Math.random() * (Math.max(minimumAdditional, maximum) - minimumAdditional + 1));
  const specialTypes = PLANET.specialEnemyTypes || Object.entries(ENEMIES).filter(([, enemy]) => enemy.special).map(([type]) => type);
  if (!specialTypes.length) return;
  for (let i = 0; i < count; i++) {
    const position = Math.min(ordinarySpawns.length - 1, Math.floor(((i + 1) / (count + 1)) * ordinarySpawns.length));
    const before = ordinarySpawns[Math.max(0, position - 1)].at, after = ordinarySpawns[Math.min(ordinarySpawns.length - 1, position + 1)].at;
    state.spawns.push({ type: specialTypes[Math.floor(Math.random() * specialTypes.length)], at: before + (after - before) * (.2 + Math.random() * .6) });
  }
}

function enemySpawnStrength(type) {
  const enemy = ENEMIES[type];
  return enemy.hp + enemy.speed * .75 + (enemy.special ? 1200 : 0) + (enemy.boss ? 100000 : 0);
}

function buildOrderedWaveSpawns(wave) {
  const entries = [];
  wave.groups.forEach(group => {
    for (let index = 0; index < baseWaveCount(group); index++) entries.push({ type: group.type, gap: group.gap || .45 });
  });
  const normal = entries.filter(entry => !ENEMIES[entry.type].special && !ENEMIES[entry.type].boss).sort((a, b) => enemySpawnStrength(a.type) - enemySpawnStrength(b.type));
  const special = entries.filter(entry => ENEMIES[entry.type].special && !ENEMIES[entry.type].boss);
  const bosses = entries.filter(entry => ENEMIES[entry.type].boss).sort((a, b) => enemySpawnStrength(a.type) - enemySpawnStrength(b.type));
  // Özel hedefler güçlüdür ama dalganın sonuna yığılmaz; normal sürü içinde
  // değişken noktalara girer. Bosslar ise her zaman son baskıyı kurar.
  special.forEach(entry => {
    const low = Math.floor(normal.length * .28), high = Math.max(low + 1, Math.floor(normal.length * .78));
    normal.splice(Math.min(normal.length, low + Math.floor(Math.random() * (high - low + 1))), 0, entry);
  });
  let at = 0;
  return [...normal, ...bosses].map(entry => {
    at += Math.max(.18, entry.gap * .75);
    return { type: entry.type, at };
  });
}

function riftSummonProfile() {
  const configured = PLANET.riftSummons || {};
  const resolve = (requested, fallback) => ENEMIES[requested] ? requested : (ENEMIES[fallback] ? fallback : null);
  const regular = resolve(configured.regular, "riftling");
  return {
    caller: resolve(configured.caller, "riftcaller"),
    regular,
    rare: resolve(configured.rare, "lumidrake") || regular,
    rareChance: Number.isFinite(configured.rareChance) ? configured.rareChance : .004,
  };
}

function scheduleRiftCallers() {
  if (window.SARM_DEMO) return;
  const waveNumber = state.wave + 1;
  if (waveNumber < 10 || !state.spawns.length) return;
  const { caller } = riftSummonProfile();
  if (!caller) return;
  const infiniteStage = Math.max(0, waveNumber - WAVES.length);
  const eventChance = Math.min(.42, state.spawns.length * .004);
  if (Math.random() > eventChance) return;
  const count = infiniteStage ? Math.min(4, 1 + Math.floor(infiniteStage / 5)) : waveNumber >= 15 ? 1 + Math.floor(Math.random() * 2) : 1;
  for (let index = 0; index < count; index++) {
    const position = Math.floor((index + 1) * state.spawns.length / (count + 1));
    const before = state.spawns[Math.max(0, position - 1)]?.at || 1, after = state.spawns[Math.min(state.spawns.length - 1, position + 1)]?.at || before + 1;
    state.spawns.push({ type: caller, at: before + (after - before) * (.35 + Math.random() * .3) });
  }
}

function activeShieldCarrier(target) {
  const carriers = state.shieldCarriers.length ? state.shieldCarriers : state.enemies;
  return carriers.find(carrier => !carrier.dead && carrier.shieldCarrier && carrier.shieldHp > 0 && distance(carrier, target) <= carrier.shieldRadius);
}
// Keep only numeric counters and source IDs in saves, never live tower references.
function newBattleStats(partial=false){
  return {partial, serial:0, sources:{}, history:[]};
}
function towerSource(tower){
  const book=state.battleStats ||= newBattleStats();
  if(!tower.statId) tower.statId=++book.serial;
  return tower.type+"#"+tower.statId;
}
function creditDamage(source,hp,shield,kill=false,broken=false){
  if(!(hp>0 || shield>0))return;
  const book=state.battleStats ||= newBattleStats();
  const id=source?.statSource || source?.towerType || "hero";
  const row=book.sources[id] ||= {hp:0,shield:0,kills:0,broken:0,waves:{}};
  row.hp+=hp;row.shield+=shield;
  if(kill)row.kills++;
  if(broken)row.broken++;
  const w=state.wave+1;
  row.waves[w]=(row.waves[w]||0)+hp+shield;
}
function damageEnemy(enemy, amount, burn = 0, source = null) {
  const aliveBefore=enemy.hp>0 && !enemy.dead;
  const carrier = activeShieldCarrier(enemy);
  if (carrier) {
    if (enemy === carrier && source?.bypassShield) amount *= .4;
    else if (enemy !== carrier && source?.bypassShield) { /* Helios Gama Dizisi koruyucu kalkanı görmezden gelir. */ }
    else {
      const shieldDamage = (source?.shieldDamage || amount) * (1 + .25 * (state.perks.allShield?.level || 0));
      const before=carrier.shieldHp;
      carrier.shieldHp = Math.max(0, carrier.shieldHp - shieldDamage);
      if(aliveBefore)creditDamage(source,0,before-carrier.shieldHp,false,carrier.shieldHp===0);
      carrier.hit = .12;
      if (carrier.shieldHp === 0) setBanner(`${carrier.name} enerji kalkanı parçalandı.`);
      return;
    }
  }
  const before=enemy.hp;
  enemy.hp -= amount * (enemy.exposed > 0 ? 1.25 : 1); enemy.hit = .12;
  if(aliveBefore)creditDamage(source,before-Math.max(0,enemy.hp),0,enemy.hp<=0);
  if(burn){
    if(burn>=enemy.burn) enemy.burnSource=source?.statSource || source?.towerType || "hero";
    enemy.burn=Math.max(enemy.burn,burn);
  }
  if (enemy.hp <= 0) killEnemy(enemy);
}
function killEnemy(enemy) {
  const index = state.enemies.indexOf(enemy); if (index < 0) return;
  enemy.dead = true; state.enemies.splice(index, 1); grantResources({ c: Math.ceil((enemy.reward || 0) * .5 * (enemy.portalEmpowered ? 3 : 1)) });
  if (state.selectedEnemy === enemy) refreshEnemyInfo();
  addEffect({ x: enemy.x, y: enemy.y, radius: enemy.radius * 2.4, life: .34, color: enemy.boss ? "#fff2a1" : "#ff925c" });
  if (enemy.brood) for (let i = 0; i < 5; i++) { const waveNumber = state.wave + 1, campaignHealth = waveNumber === 3 ? 1.75 : waveNumber >= 4 ? 3 : 1, campaignSpeed = waveNumber >= 3 ? 2 : 1, postTutorialEase = waveNumber >= 3 ? .85 : 1, portalMultiplier = enemy.portalEmpowered ? 2 : 1, babyHp = Math.round(ENEMIES.hatchling.hp * 1.15 * .9 * campaignHealth * postTutorialEase * portalMultiplier), babySpeed = ENEMIES.hatchling.speed * 1.08 * campaignSpeed; const baby = { ...ENEMIES.hatchling, type: "hatchling", hp: babyHp, maxHp: babyHp, baseMaxHp: babyHp, speed: babySpeed, baseSpeed: babySpeed, cityDamage: (ENEMIES.hatchling.cityDamage || 1) * portalMultiplier, portalEmpowered: enemy.portalEmpowered, progress: enemy.progress + (i - 2) * .025, route: enemy.route, x: enemy.x, y: enemy.y, hit: 0, burn: 0, poison: 0, bleed: 0, slow: 0, slowFactor: 1, freeze: 0, outpostToxin: 0, exposed: 0 }; state.enemies.push(baby); }
  if (enemy.summoner) {
    state.enemies.filter(other => other !== enemy && distance(other, enemy) <= enemy.rallyRadius).forEach(other => { other.rally = Math.max(other.rally || 0, 3.2); });
    addEffect({ x: enemy.x, y: enemy.y, radius: enemy.rallyRadius, life: .55, color: enemy.rallyColor || enemy.color || "#df5cff" });
  }
  if (enemy.boss || enemy.special) dropLootChest(enemy);
}

function dropLootChest(enemy) {
  // Özel hedeflerin sandığı nadir bir ödül; bossların iki elit sandığı ise
  // büyük karşılaşmaların garantili ödülü olarak kalır.
  if (enemy.special && Math.random() > .08) return;
  const count = enemy.boss ? 2 : 1;
  for (let index = 0; index < count; index++) state.lootChests.push({ name: enemy.name, boss: Boolean(enemy.boss), x: enemy.x + (index ? 18 : -10), y: enemy.y + (index ? -10 : 5), color: enemy.boss ? "#a87cff" : "#ffbd69", accent: enemy.boss ? "#fff3a6" : "#fff0a3", scale: enemy.boss ? 1.7 : 1 });
}

// Runtime references stay out of snapshots. Only a live shot can drive attack art.
const shotOwners=new WeakMap(), lastTowerShot=new WeakMap(), impactShots=new WeakMap();
function registerTowerShot(tower,shot){
  shotOwners.set(shot,tower);
  lastTowerShot.set(tower,shot);
}
function liveShotTarget(shot){
  if(!state.active || state.gameOver || state.health<=0 || !shot) return null;
  const tower=shotOwners.get(shot);
  if(!tower || !state.towers.includes(tower))return null;
  const alive=e=>e && !e.dead && e.hp>0 && state.enemies.includes(e);
  const target=alive(shot.target)?shot.target:shot.targets?.find(alive);
  if(!target || (shot.kind==="gammaBeam" && distance(tower,target)>towerStats(tower).range))return null;
  return target;
}
function firingTarget(tower){
  const shot=lastTowerShot.get(tower);
  return shot && (shot.life>0 || tower.fireFlash>0) ? liveShotTarget(shot) : null;
}
function visibleImpact(effect){
  return !(effect.towerImpact || effect.kind==="lava") || Boolean(liveShotTarget(impactShots.get(effect)));
}
function endTowerAttacks(){
  contactsThisStep.length=0;
  state.projectiles=[];
  state.effects=state.effects.filter(e=>!e.towerImpact && e.kind!=="lava");
  for(const tower of state.towers){
    tower.fireFlash=0;
    for(const guard of tower.guards||[])guard.strike=0;
    lastTowerShot.delete(tower);
  }
}

// The renderer and collision logic share the same flight clock.
const contactsThisStep=[];
const flameTimeScale = 2.5;
const flightSeconds = { aegis:.64, artillery:.64, cannon:.64, sniper:.256, chain:.256, ice:.64, flame:.16 * flameTimeScale, resonator:1.28 };
function rangedProfile(t,stats,critical=false){
    const type=TOWER_TYPES[t.type], perkLevel=state.perks[t.type]?.level||0;
    const airDamageMultiplier = t.type === "aegis" && type.target === "air" ? (type.airDamageMultiplier || 5) : 1;
    const damage = stats.damage * .85 * (1 + .2 * perkLevel) * (1 + .12 * (state.perks.allDamage?.level || 0)) * (state.buildings.lab ? 1.1 : 1) * (t.type === "sniper" && state.researches.sniperRounds ? 1.2 : 1) * (t.buff > 0 ? 1.35 : 1) * (critical ? 1.75 : 1) * airDamageMultiplier;
    const rateBonus = Math.min(.70, .1 * (state.perks.allRate?.level || 0) + perkModifier("rate", t.type) + bannerModifier("towerRate") + gammaAuraRateBonus(t));
    const cooldown = type.fixedInterval ? stats.rate : Math.max(.12, stats.rate * (1 - rateBonus) * (t.buff > 0 ? .68 : 1));
    return {damage,cooldown};
}
function guardProfile(tower,stats){
    const damage = Math.round(stats.damage * 1.15 * (1 + perkModifier("guardDamage", "outpost") + bannerModifier("guardDamage")));
    const rateBonus = Math.min(.70, .1 * (state.perks.allRate?.level || 0) + perkModifier("rate", "outpost") + bannerModifier("towerRate") + gammaAuraRateBonus(tower));
    const attackInterval = Math.max(.32, .78 * (1 - rateBonus) * (tower.buff > 0 ? .68 : 1));
    return {damage,attackInterval};
}
function fireTowers(dt) {
  const support = frontlineBonuses();
  state.towers.forEach(t => {
    t.cooldown -= dt;
    t.fireFlash = Math.max(0, (t.fireFlash || 0) - dt);
    if (t.buff > 0) t.buff -= dt;
    const type = TOWER_TYPES[t.type], perkLevel = state.perks[t.type]?.level || 0, stats = towerStats(t);
    if (t.type === "outpost") return;
    if (t.cooldown > (type.fixedInterval ? 1e-9 : 0)) return;
    const candidates = state.enemies.filter(e => (type.target === "all" || (type.target === "air" ? e.air : !e.air)) && distance(t, e) <= stats.range);
    if (!candidates.length) return;
    const target = chooseTarget(candidates, t);
    const critical = Math.random() < support.crit + perkModifier("crit") + bannerModifier("crit");
    const {damage,cooldown}=rangedProfile(t,stats,critical);
    const duration = flightSeconds[t.type] || .16;
    const projectile = { x: t.x, y: t.y, target, statSource:towerSource(t), towerType: t.type, level: t.level, lavaDuration: t.type === "artillery" && t.level === 3 ? type.lavaVisualDuration : 0, lavaCells: type.lavaVisualCells, damage, shieldDamage: damage * (1 + (t.level - 1) * .35) * (1 + support.shield + perkModifier("shield", t.type) + bannerModifier("shield")), bypassShield: t.type === "gamma" || (t.level >= 3 && Math.random() < .25), splash: (type.splash || 0) * (t.type === "artillery" ? 1 + .2 * perkLevel : 1) * (1 + perkModifier("splash", t.type)), burn: (type.burn || (t.type === "artillery" ? 1.4 : 0)) * (1 + perkModifier("burn", t.type)), slow: (type.slow || 0) * (t.type === "ice" && state.researches.cryoLattice ? 1.45 : 1) * (1 + perkModifier("slow", t.type)), slowFactor: type.slowFactor || .42, freezeChance: type.freezeChance || 0, freezeDuration: type.freezeDuration || 0, chain: (type.chain || 0) + perkModifier("chain", t.type), expose: (type.expose || 0) * (1 + perkModifier("expose", t.type)), color: critical ? "#fff8a8" : type.color, resolved: false, life: duration, duration };
    if (t.type === "ice") projectile.kind = "iceStorm";
    if (t.type === "flame") projectile.kind = "flameBreath";
    if (t.type === "gamma") {
      const beamTargets = [target, ...candidates.filter(candidate => candidate !== target).sort((a, b) => distance(a, target) - distance(b, target)).filter(candidate => distance(candidate, target) < 100).slice(0, projectile.chain)];
      projectile.kind = "gammaBeam";
      projectile.resolved = true;
      projectile.targets = beamTargets;
      projectile.duration = cooldown;
      projectile.life = cooldown;
      beamTargets.forEach((beamTarget, index) => {
        if (!state.enemies.includes(beamTarget)) return;
        const multiplier = index ? .62 : 1;
        damageEnemy(beamTarget, projectile.damage * multiplier, 0, { ...projectile, shieldDamage: projectile.shieldDamage * multiplier });
      });
    }
    registerTowerShot(t,projectile);
    state.projectiles.push(projectile);
    t.fireFlash = .18 + t.level * .03; t.cooldown = cooldown;
  });
}

function guardPriorityTarget(candidates, tower) {
  for (const priority of (tower.priorities || ["nearest", "random", "random"])) {
    let matches = [];
    if (priority === "nearest") matches = [...candidates].sort((a, b) => b.progress - a.progress);
    else if (priority === "farthest") matches = [...candidates].sort((a, b) => a.progress - b.progress);
    else if (priority === "maxHp") matches = [...candidates].sort((a, b) => b.hp - a.hp);
    else if (priority === "minHp") matches = [...candidates].sort((a, b) => a.hp - b.hp);
    else if (priority === "boss") matches = candidates.filter(enemy => enemy.boss);
    else if (priority === "special") matches = candidates.filter(enemy => enemy.special);
    else if (priority === "shield") matches = candidates.filter(enemy => enemy.shieldCarrier);
    else if (priority === "healer") matches = candidates.filter(enemy => enemy.healer);
    if (matches.length) return matches[0];
  }
  return candidates[Math.floor(Math.random() * candidates.length)] || null;
}

// Clamp every road segment to the deployment circle before projecting the cursor.
function rallyPoint(tower, point=tower, tolerance=Infinity) {
  const range=towerStats(tower).range;
  let best=null, nearest=tolerance;
  for(const route of enemyPaths) for(let i=1;i<route.length;i++){
    const a=route[i-1], b=route[i], length=distance(a,b);
    if(!length)continue;
    const dx=(b.x-a.x)/length, dy=(b.y-a.y)/length;
    const along=p=>(p.x-a.x)*dx+(p.y-a.y)*dy;
    const middle=along(tower), cross=(tower.x-a.x)*dy-(tower.y-a.y)*dx;
    if(Math.abs(cross)>range)continue;
    const half=Math.sqrt(range*range-cross*cross);
    const lo=Math.max(0,middle-half), hi=Math.min(length,middle+half);
    if(lo>hi)continue;
    const u=Math.max(lo,Math.min(hi,along(point)));
    const x=a.x+u*dx, y=a.y+u*dy, gap=Math.hypot(point.x-x,point.y-y);
    if(gap<=nearest){ best={x,y,dx,dy}; nearest=gap; }
  }
  return best;
}
const formations=new WeakMap();
function deployGuards(tower,stats=towerStats(tower)){
  const count=tower.level===1?3:4;
  const old=formations.get(tower);
  if(old && old.routes===enemyPaths && old.range===stats.range && old.count===count && old.flag===tower.rally)return old.ready;
  const center=rallyPoint(tower,tower.rally||tower);
  formations.set(tower,{routes:enemyPaths,range:stats.range,count,flag:tower.rally,ready:!!center});
  tower.guards ||= [];
  if(!center){tower.guards.forEach(g=>{g.target=null;g.station=null;});return false;}
  const health=guardHealth(tower);
  while(tower.guards.length<count)tower.guards.push({hp:health,maxHp:health,cooldown:.15,respawn:0,target:null});
  tower.guards.length=count;
  tower.guards.forEach((g,i)=>{
    const side=(i%2?1:-1)*11, along=(Math.floor(i/2)-.5)*21;
    const x=center.x+along*center.dx-side*center.dy, y=center.y+along*center.dy+side*center.dx;
    const scale=Math.min(1,stats.range/(Math.hypot(x-tower.x,y-tower.y)||1));
    g.station={x:tower.x+(x-tower.x)*scale,y:tower.y+(y-tower.y)*scale};
    g.x=g.station.x;g.y=g.station.y;g.heading=Math.atan2(-center.dy,-center.dx);g.id=i;
    if(g.target && distance(g.station,g.target)>33)g.target=null;
  });
  return true;
}
function guardHealth(tower){
  return Math.round((110 + tower.level * 35) * (1 + perkModifier("guardHealth", "outpost") + bannerModifier("guardHealth")));
}
function validGuardTarget(target,guard) {
  return target && !target.dead && target.hp>0 && !target.air && !target.guard &&
    !(target.boss && target.guardBreak>0) && distance(guard.station,target)<=33;
}
function updateGuardUnits(dt) {
  state.enemies.forEach(enemy => { enemy.blockedByGuard = false; enemy.guard = null; enemy.meleeTarget = null; });
  state.towers.filter(tower => tower.type === "outpost").forEach(tower => {
    const stats=towerStats(tower);
    if(!deployGuards(tower,stats)) return;
    const health = guardHealth(tower);
    const {damage,attackInterval}=guardProfile(tower,stats);
    tower.guards.forEach(guard => {
      const oldMax = guard.maxHp || health;
      guard.maxHp = health;
      if (guard.hp > 0 && oldMax !== health) guard.hp = Math.min(health, guard.hp * health / oldMax);
      if (guard.respawn > 0) { guard.respawn -= dt; if (guard.respawn <= 0) { guard.hp = health; guard.cooldown = .15; } return; }
      if (guard.hp <= 0) { guard.hp = health; guard.cooldown = .15; }
      guard.x=guard.station.x;guard.y=guard.station.y;
      guard.strike=Math.max(0,(guard.strike||0)-dt);
      let target=state.enemies.includes(guard.target) && validGuardTarget(guard.target,guard) ? guard.target : null;
      if(!target)target=guardPriorityTarget(state.enemies.filter(e=>validGuardTarget(e,guard)),tower);
      guard.target = target;
      if (!target) { guard.hp = Math.min(guard.maxHp, guard.hp + guard.maxHp * .18 * dt); return; }
      target.guard = guard; target.meleeTarget = guard; target.blockedByGuard = true;
      guard.heading=Math.atan2(target.y-guard.y,target.x-guard.x);
      guard.x=target.x-16*Math.cos(guard.heading);guard.y=target.y-16*Math.sin(guard.heading);
      guard.cooldown -= dt;

      if (guard.cooldown <= 0) { damageEnemy(target, damage, 0, { statSource:towerSource(tower), shieldDamage: damage * 1.25 }); guard.strike = .16 + tower.level * .025; guard.cooldown = attackInterval; }
      if (!state.enemies.includes(target)) { guard.target = null; guard.hp = Math.min(guard.maxHp, guard.hp + guard.maxHp * .22 * dt); return; }
      if (target.boss) {
        target.guardHold = (target.guardHold || 0) + dt;
        if (target.guardHold >= GUARD_RULES.bossHoldDuration) {
          target.guardHold = 0; target.guardBreak = GUARD_RULES.bossBreakDuration; target.guard = null; target.meleeTarget = null; target.blockedByGuard = false;
          guard.hp = 0; guard.target = null; guard.respawn = GUARD_RULES.bossRespawn;
          addEffect({ x: target.x, y: target.y, radius: target.radius * 2.8, life: .4, color: "#ff9d5c" });
          setBanner(`${target.name} muhafız hattını yardı; kısa süre yeniden durdurulamaz.`);
          return;
        }
      }
      target.guardCooldown = (target.guardCooldown || .65) - dt;
      if (target.guardCooldown <= 0) {
        guard.hp -= Math.max(8, target.radius * 1.25); target.guardCooldown = .9;
        if (guard.hp <= 0) {
          guard.hp = 0; guard.target = null; guard.respawn = target.boss ? GUARD_RULES.bossRespawn : GUARD_RULES.normalRespawn;
          if (target.guard === guard) { target.guard = null; target.meleeTarget = null; target.blockedByGuard = false; }
        }
      }
    });
  });
}

function update(dt, now) {
  contactsThisStep.length=0;
  // Bozuk/eski durumdan gelen NaN süre bütün hareketi NaN'e çevirmesin;
  // geçersiz kare güvenle atlanır ve sonraki karede simülasyon sürer.
  dt = Number.isFinite(dt) && dt > 0 ? Math.min(dt, .4) : 0;
  now = Number.isFinite(now) ? now : (Number.isFinite(state.gameTime) ? state.gameTime : 0);
  if (state.active && !state.pausedForReward && !state.manualPaused) {
    if (!Array.isArray(state.spawns)) state.spawns = [];
    if (!Array.isArray(state.enemies)) state.enemies = [];
    const queuedSpawnCount = state.spawns.length;
    state.spawns = state.spawns.filter(spawn => spawn && ENEMIES[spawn.type] && (Number.isFinite(spawn.at) || spawn.at === null));
    state.spawns.forEach(spawn => { if (!Number.isFinite(spawn.at)) spawn.at = 0; });
    if (state.spawns.length !== queuedSpawnCount) setBanner("Geçersiz düşman doğum kaydı temizlendi; dalga güvenle sürdürüldü.");
    const enemyCount = state.enemies.length;
    state.enemies = state.enemies.filter(repairEnemyRuntimeState);
    if (state.enemies.length !== enemyCount) setBanner("Geçersiz düşman durumu temizlendi; dalga akışı kurtarıldı.");
    if(state.spawns.length){
      state.lastSpawnShield=!!state.spawns[0].afterShield;
      state.lastCarrierAt=state.spawns[0].lastCarrierAt;
    }
    releaseScheduledEnemies(now-state.waveStartedAt);
    state.shieldCarriers = state.enemies.filter(enemy => enemy.shieldCarrier && enemy.shieldHp > 0 && !enemy.dead);
    state.activeOutposts = RESOURCE_CENTERS.filter(center => center.type === "outpost" && centerLevel(center) > 0);
    updateGuardUnits(dt);
    const threatProfile = enemyThreatProfile();
    state.enemies.slice().forEach(e => {
      if (e.hp <= 0) { killEnemy(e); return; }
      applyEnemyThreatScaling(e, threatProfile);
      if (outpostAffectsEnemy(e)) { e.poison = 5; e.bleed = 5; e.outpostToxin = 5; }
      if (e.healer) e.hp = Math.min(e.maxHp, e.hp + e.regen * dt);
      if (e.burn > 0) { e.burn -= dt; damageEnemy(e, 7 * dt, 0, {statSource:e.burnSource || "unknown"}); }
      if (e.poison > 0) { e.poison -= dt; damageEnemy(e, (e.outpostToxin > 0 ? 16 : 4) * dt, 0, {statSource:"toxin"}); }
      if (e.bleed > 0) { e.bleed -= dt; damageEnemy(e, (e.outpostToxin > 0 ? 10 : 2.5) * dt, 0, {statSource:"toxin"}); }
      if (!state.enemies.includes(e)) return;
      e.hit = Math.max(0, e.hit - dt); e.slow = Math.max(0, e.slow - dt); e.freeze = Math.max(0, (e.freeze || 0) - dt); e.outpostToxin = Math.max(0, (e.outpostToxin || 0) - dt); e.exposed = Math.max(0, e.exposed - dt); e.rally = Math.max(0, (e.rally || 0) - dt); e.guardBreak = Math.max(0, (e.guardBreak || 0) - dt);
      if (e.slow <= 0) e.slowFactor = 1;
      if (e.summoner) {
        e.summonCooldown -= dt;
        if (e.summonCooldown <= 0 && e.summonedCount < e.summonLimit) {
          const summonProfile = riftSummonProfile();
          const summonedType = Math.random() < summonProfile.rareChance ? summonProfile.rare : summonProfile.regular;
          const next=state.spawns[0];
          const elapsed=now-state.waveStartedAt;
          const besideShield=state.lastSpawnShield || (next && ENEMIES[next.type].shieldCarrier) ||
            elapsed-(state.lastCarrierAt??-Infinity)<shieldSpawnGap ||
            (ENEMIES[summonedType]?.shieldCarrier && state.spawns.some(s=>s.at-elapsed<shieldSpawnGap && ENEMIES[s.type].shieldCarrier));
          const type=besideShield && ENEMIES[summonedType]?.shieldCarrier ? summonProfile.regular : summonedType;
          if (type && spawnEnemy(type, e.routeId, { route:e.route, routeId:e.routeId, progress:Math.max(0,e.progress-summonOffset(e,ENEMIES[type])), portalEmpowered:e.portalEmpowered, summoned:true })) {
            e.summonedCount++;
            state.lastSpawnShield=!!ENEMIES[type].shieldCarrier;
            if(state.lastSpawnShield)state.lastCarrierAt=elapsed;
            if(state.spawns.length){
              state.spawns[0].afterShield=state.lastSpawnShield;
              state.spawns[0].lastCarrierAt=state.lastCarrierAt;
            }
          }
          e.summonCooldown = e.summonInterval;
        }
      }
      advanceAlongRoute(e,dt);
      const p = getPointAlongPath(e.progress, e.route); e.x = p.x; e.y = p.y;
      if (e.progress >= e.route.length - 1) {
        const index = state.enemies.indexOf(e); if (index >= 0) state.enemies.splice(index, 1);
        const healthBeforeImpact = state.health;
        if (e.boss) state.health = state.health <= 1 ? 0 : 1;
        else state.health = Math.max(0, state.health - Math.max(1, Math.ceil(e.cityDamage * (1 - Math.min(.75, bannerModifier("cityArmor"))))));
        if (state.health < healthBeforeImpact && !appSettings.reducedMotion) {
          const now = performance.now();
          const remaining = Math.max(0, 1 - (now - cityImpact.start) / 340);
          cityImpact.strength = Math.max(cityImpact.strength * remaining ** 2, e.boss ? 14 : 8);
          cityImpact.start = now;
        }
        setBanner(e.boss ? `${e.name} kubbeye ulaştı. Şehir son savunma durumunda!` : `${e.name} kubbe sınırını geçti.`);
      }
    });
    if (state.wave + 1 > 10) state.enemies.filter(e => e.healer).forEach(healer => state.enemies.filter(enemy => enemy !== healer && distance(enemy, healer) <= size * 3.5).forEach(enemy => { enemy.hp = Math.min(enemy.maxHp, enemy.hp + healer.regen * .35 * dt); }));
    state.projectiles.slice().forEach(p => {
      if (!liveShotTarget(p)) {
        if(p.kind==="gammaBeam"){
          const owner=shotOwners.get(p);
          if(owner)owner.cooldown=0;
        }
        state.projectiles.splice(state.projectiles.indexOf(p), 1);
        return;
      }
      p.life = Math.max(0, p.life - dt);
      if (!p.resolved && p.life <= 1e-9) {
        p.life = 0;
        const target = p.target;
        if (state.enemies.includes(target)) {
          contactsThisStep.push(p);
          const freezesTarget = p.freezeChance > 0 && Math.random() < p.freezeChance;
          damageEnemy(target, p.damage, p.burn, p);
          if (p.slow && state.enemies.includes(target)) {
            target.slow = Math.max(target.slow, p.slow);
            target.slowFactor = Math.min(target.slowFactor || 1, p.slowFactor || .42);
          }
          if (freezesTarget && state.enemies.includes(target)) target.freeze = Math.max(target.freeze || 0, p.freezeDuration || 4);
          if (p.expose) target.exposed = Math.max(target.exposed, p.expose);
          if (p.splash) state.enemies.slice().filter(e => e !== target && distance(e, target) < p.splash).forEach(e => damageEnemy(e, p.damage * .55, p.burn, p));
          if (p.chain) state.enemies.filter(e => e !== target).sort((a, b) => distance(a, target) - distance(b, target)).slice(0, p.chain).filter(e => distance(e, target) < 100).forEach(e => damageEnemy(e, p.damage * .62, p.burn, p));
          const impactLife = (.22 + (p.level || 1) * .025) * (p.towerType === "flame" ? flameTimeScale : 1);
          addEffect({ x: target.x, y: target.y, weapon:p.towerType, airHit:!!target.air, radius: (p.splash || 18) * (1 + ((p.level || 1) - 1) * .18), life: impactLife, duration: impactLife, visualLevel: p.level || 1, color: p.color },p);
          if (p.lavaDuration) addLavaVisual(target, p.lavaDuration, p.lavaCells, p.level || 1,p);
        }
        p.resolved = true;
      }
      if (p.resolved && p.life <= 0) state.projectiles.splice(state.projectiles.indexOf(p), 1);
    });
    if(state.health>0 && state.enemies.length) fireTowers(dt);
    if (!state.spawns.length && !state.enemies.length) completeWave();
    if (state.health <= 0) triggerGameOver();
  }
  if(!state.active || state.manualPaused){
    for(const tower of state.towers){
      if(tower.type!=="outpost")continue;
      deployGuards(tower);
      if(!state.active)for(const g of tower.guards){
        if(!g.station)continue;
        g.target=null;g.x=g.station.x;g.y=g.station.y;
      }
    }
  }
  // Dalga tamamlandıktan sonra bile son patlama halkalarının ömrü akmaya devam eder.
  // Yalnızca oyuncunun açıkça duraklattığı anda görsel zaman da durur.
  if (!state.manualPaused) {
    state.effects.forEach(effect => effect.life -= dt);
    state.effects = state.effects.filter(effect => effect.life > 0);
  }
}

// Narrow entry point used by the host loop and regression checks.
window.GameSimulation = Object.freeze({ step: update, fireTowers, spawnEnemy, damageEnemy });
