// Canvas 2D presentation. These helpers only read gameplay state.
// The classic-script boundary preserves existing planet/save compatibility.

function hexPath(x, y, radius = size - 3) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 180 * (60 * i - 30);
    const px = x + radius * Math.cos(a), py = y + radius * Math.sin(a);
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
}

function drawBackground() {
  const palette = PLANET.map.palette || {}, grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, palette.sky || "#5c2d1e"); grad.addColorStop(.55, palette.ridge || "#341711"); grad.addColorStop(1, palette.ground || "#180e0c"); ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.globalAlpha = .16; ctx.fillStyle = palette.path || "#f69b5b";
  for (let i=0;i<80;i++) { const x=(i*97)%canvas.width, y=(i*53)%canvas.height; ctx.beginPath(); ctx.arc(x,y,1+(i%4),0,Math.PI*2); ctx.fill(); }
  ctx.globalAlpha = 1;
}
// Composite the whole inactive model once, including internal light effects.
const dormantLandmarks = new Map();
function drawMapLandmark(id, level, cell, active) {
  const art = window.StructureArt;
  if (!art || !id) return false;
  const unit = size * .74;
  if (active) return art.drawLandmark(ctx, id, level, state.gameTime, cell.x, cell.y, unit);
  const cacheKey = id + ":" + size;
  let tile = dormantLandmarks.get(cacheKey);
  if (!tile) {
    tile = document.createElement("canvas");
    tile.width = tile.height = Math.ceil(size * 6);
    const layer = tile.getContext("2d");
    layer.scale(2, 2);
    if (!art.drawLandmark(layer, id, 1, 0, tile.width / 4, tile.height / 4, unit)) return false;
    layer.globalCompositeOperation = "source-atop";
    layer.fillStyle = "rgba(109,127,135,.57)";
    layer.fillRect(0, 0, tile.width, tile.height);
    dormantLandmarks.set(cacheKey, tile);
  }
  ctx.save();
  ctx.globalAlpha = .63;
  ctx.drawImage(tile, cell.x - tile.width / 4, cell.y - tile.height / 4, tile.width / 2, tile.height / 2);
  ctx.restore();
  return true;
}

function drawMap() {
  cells.forEach(c => {
    const cellKey = key(c.q, c.r), isPath = pathKeys.has(cellKey), isCity = cityKeys.has(cellKey), isGate = gateKeys.has(cellKey), isPending = state.routeSelections.some(p => key(p.q, p.r) === cellKey), isPendingJunction = state.routeSelectionJunctions.some(link => link.childKey === cellKey || link.parentKey === cellKey), center = centerAt(c), purchased = center && state.resourceCenters[cellKey];
    const links = isGate && routeParents[cellKey];
    const dormantGate = isGate && !(Array.isArray(links) ? links.some(Boolean) : links);
    hexPath(c.x, c.y); ctx.fillStyle = isPending ? "#4e2b67" : dormantGate ? "#344943" : isGate ? "#304d2b" : isCity ? (PLANET.map.palette?.cityFill || "#17445a") : isPath ? (PLANET.map.palette?.pathFill || "#70351e") : c.blocked && !center ? (PLANET.map.palette?.blockedFill || "#2e2321") : (PLANET.map.palette?.groundFill || "#314d4a"); ctx.fill();
    ctx.strokeStyle = dormantGate ? "#82958c" : isGate ? "#d8ff55" : isPending ? "#e0a6ff" : isPath ? (PLANET.map.palette?.pathFill ? PLANET.map.palette.path : "#ff9b45") : isCity ? "rgba(107,230,255,.74)" : "rgba(129,212,232,.34)"; ctx.lineWidth = isGate ? 3 : isPending || isPath ? 2.8 : isCity ? 1.6 : 1; ctx.stroke();
    if (isGate) {
      ctx.save();
      ctx.fillStyle = dormantGate ? "#70837a" : "#d8ff55";
      ctx.shadowColor = "#d8ff55"; ctx.shadowBlur = dormantGate ? 0 : 22;
      ctx.beginPath(); ctx.arc(c.x, c.y, 16, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
      if (!drawMapLandmark("dimensionGate", 1, c, !dormantGate)) {
        ctx.fillStyle = "#132518"; ctx.font = "bold 15px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⌬", c.x, c.y + 1);
      }
      ctx.restore();
    }
    if (isPendingJunction) { ctx.save(); ctx.globalAlpha = .72; ctx.strokeStyle = "#b698ff"; ctx.lineWidth = 3; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(c.x, c.y, 22, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = "#e2d6ff"; ctx.font = "bold 12px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("✣", c.x, c.y + 1); ctx.restore(); }
    if (c.blocked) {
      if (center) {
        const centerColor = center.type === "outpost" ? "#d7ff2f" : center.type === "credit" ? "#f1c85c" : center.type === "iron" ? "#bdc5cd" : LOCAL_RESOURCE.color;
        const symbol = center.type === "credit" ? "₡" : center.type === "iron" ? "⛏" : center.type === "outpost" ? "✦" : LOCAL_RESOURCE.icon;
        const label = center.type === "credit" ? "KREDİ" : center.type === "iron" ? "DEMİR" : center.type === "outpost" ? "ÖNCÜ" : LOCAL_RESOURCE.label;
        const level = centerLevel(center), maxLevel = center.type === "outpost" ? 3 : 1;
        const levelScale = 1 + Math.max(0, level - 1) * .16;
        ctx.save();
        // Faal merkezler hücrenin tamamında yumuşak bir enerji dolgusu ve
        // belirgin bir sınır taşır; böylece satın alınmamış merkezlerden anında ayrılır.
        if (purchased) {
          ctx.save(); hexPath(c.x, c.y, size - 4); ctx.clip();
          ctx.globalAlpha = center.type === "outpost" ? .25 : .18; ctx.fillStyle = centerColor;
          ctx.fillRect(c.x - size, c.y - size, size * 2, size * 2);
          ctx.globalAlpha = .14; ctx.strokeStyle = "#efffff"; ctx.lineWidth = 1;
          for (let stripe = -2; stripe <= 2; stripe++) { ctx.beginPath(); ctx.moveTo(c.x - size, c.y + stripe * 15); ctx.lineTo(c.x + size, c.y + stripe * 15 - size * .55); ctx.stroke(); }
          ctx.restore();
        }
        ctx.shadowColor = centerColor; ctx.shadowBlur = purchased ? (center.type === "outpost" ? 26 : 17) * levelScale : 0;
        if (!purchased) ctx.globalAlpha = .42;
        hexPath(c.x, c.y, size - 7); ctx.strokeStyle = centerColor; ctx.lineWidth = (purchased ? 3.5 : 2) * levelScale; ctx.stroke(); ctx.shadowBlur = 0;
        hexPath(c.x, c.y, size - 12); ctx.strokeStyle = purchased ? `${centerColor}cc` : `${centerColor}88`; ctx.lineWidth = purchased ? 1.4 : 1; ctx.stroke();
        if (purchased && level >= 2) { ctx.globalAlpha = .75; ctx.strokeStyle = centerColor; ctx.lineWidth = 1.6; ctx.setLineDash([4, 5]); ctx.lineDashOffset = -state.gameTime * 14; ctx.beginPath(); ctx.arc(c.x, c.y, size * (.28 + level * .08), 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
        if (purchased && level >= 3) { for (let pod = 0; pod < 3; pod++) { const angle = state.gameTime * .5 + pod * Math.PI * 2 / 3; ctx.globalAlpha = .85; ctx.fillStyle = centerColor; ctx.beginPath(); ctx.arc(c.x + Math.cos(angle) * size * .36, c.y + Math.sin(angle) * size * .36, 3.5, 0, Math.PI * 2); ctx.fill(); } }
        if (purchased) { ctx.fillStyle = centerColor; ctx.font = "900 8px system-ui"; ctx.fillText("✓ FAAL", c.x, c.y - Math.round(size * .38)); }
        ctx.globalAlpha = 1; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        const landmarkId = window.StructureArt?.landmarkId(center.type, PLANET.id);
        if (!drawMapLandmark(landmarkId, level, c, purchased)) {
          ctx.fillStyle = purchased ? centerColor : "#90a4aa"; ctx.font = `bold ${Math.max(25, Math.round(size * .52)) * levelScale}px system-ui`; ctx.fillText(symbol, c.x, c.y - 5);
        }
        ctx.fillStyle = "#e8fbff"; ctx.font = "800 8px system-ui"; ctx.fillText(label, c.x, c.y + Math.round(size * .30));
        ctx.fillStyle = purchased ? centerColor : "#b3cbd4"; ctx.font = "bold 9px system-ui"; ctx.fillText(`S${level}/${maxLevel}`, c.x, c.y + Math.round(size * .50));
        ctx.restore();
      } else {
        ctx.fillStyle = "#743326"; ctx.beginPath(); ctx.arc(c.x,c.y,15,0,Math.PI*2); ctx.fill();
      }
    }
  });
  const drawRouteLinks = (parents, color, width) => { ctx.beginPath(); Object.entries(parents).forEach(([childKey, parentValue]) => { const parentKeys = Array.isArray(parentValue) ? parentValue : [parentValue]; parentKeys.filter(Boolean).forEach(parentKey => { const child = cellMap.get(childKey), parent = cellMap.get(parentKey); if (child && parent) { ctx.moveTo(child.x, child.y); ctx.lineTo(parent.x, parent.y); } }); }); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(); };
  // İlk rota hücresi şehirden ayrı kalır; fakat görsel patika kubbe sınırına
  // kadar uzanarak düşmanın gerçek hedefini açıkça gösterir.
  const drawCityRouteCaps = (color, width) => {
    const city = cellMap.get("0,0"), domeRadius = 300;
    ctx.beginPath();
    Object.entries(routeParents).forEach(([cellKey, parentValue]) => {
      const parents = Array.isArray(parentValue) ? parentValue : [parentValue];
      if (parents.some(Boolean)) return;
      const root = cellMap.get(cellKey); if (!root) return;
      const dx = root.x - city.x, dy = root.y - city.y, length = Math.hypot(dx, dy) || 1;
      ctx.moveTo(root.x, root.y);
      ctx.lineTo(city.x + dx / length * domeRadius, city.y + dy / length * domeRadius);
    });
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.stroke();
  };
  const pendingConnections = {};
  state.routeSelectionJunctions.forEach(link => { pendingConnections[link.childKey] ||= []; pendingConnections[link.childKey].push(link.parentKey); });
  state.routeSelectionGateLinks.forEach(link => { pendingConnections[link.gateKey] ||= []; pendingConnections[link.gateKey].push(link.parentKey); });
  const routeColor = PLANET.map.palette?.pathFill ? PLANET.map.palette.path : "#ff9b45";
  drawRouteLinks(routeParents, routeColor, 12); drawCityRouteCaps(routeColor, 12);
  drawRouteLinks(routeParents, "#ffe0a1", 3); drawCityRouteCaps("#ffe0a1", 3);
  drawRouteLinks(state.routeSelectionParents, "#e0a6ff", 8);
  ctx.save(); ctx.globalAlpha = .56; drawRouteLinks(pendingConnections, "#b698ff", 10); ctx.globalAlpha = 1; ctx.restore(); ctx.lineCap = "butt"; ctx.lineJoin = "miter";
}
// Fare çevresindeki üç hücrelik tarama, bütün haritayı ikinci kez dolaşmaz.
// Yalnızca önceden hesaplanmış 37 aday hücre çizilir; bu nedenle animasyon
// yoğun kule/düşman anlarında bile oyun döngüsüne ek yük getirmez.
function drawTerrainSignals() {
  const scan = state.terrainScan;
  if (!scan?.cell) return;
  const elapsed = performance.now() - scan.startedAt;
  TERRAIN_SCAN_OFFSETS.forEach(offset => {
    const cell = cellMap.get(key(scan.cell.q + offset.q, scan.cell.r + offset.r));
    const level = activeTerrainBonus(cell);
    if (!cell || !level) return;
    const bonus = TERRAIN_BONUSES[level], radius = Math.max(Math.abs(offset.q), Math.abs(offset.r), Math.abs(-offset.q - offset.r));
    const arrival = radius * 28, reveal = Math.max(0, Math.min(1, (elapsed - arrival) / 135));
    if (!reveal) return;
    const pulse = .78 + Math.sin(performance.now() / 220 + cell.q * .61 + cell.r * .47) * .16;
    ctx.save();
    hexPath(cell.x, cell.y, size - 8);
    ctx.globalAlpha = .105 * reveal * pulse; ctx.fillStyle = bonus.color; ctx.fill();
    ctx.globalAlpha = .72 * reveal; ctx.strokeStyle = bonus.color; ctx.lineWidth = level === 4 ? 2.8 : 2;
    ctx.setLineDash([5, 5]); ctx.lineDashOffset = -(performance.now() / 26 + radius * 4); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = .94 * reveal; ctx.fillStyle = bonus.color; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "800 16px system-ui"; ctx.fillText(bonus.mark, cell.x, cell.y - 7);
    ctx.globalAlpha = .92 * reveal; ctx.fillStyle = "#effbff"; ctx.font = "800 8px system-ui"; ctx.fillText(bonus.short, cell.x, cell.y + 11);
    ctx.restore();
  });
}
function drawCity() {
  ctx.save();
  const phase = (performance.now() - cityImpact.start) / 340;
  if (phase < 1 && !appSettings.reducedMotion) {
    const amplitude = cityImpact.strength * (1 - phase) ** 2;
    ctx.translate(amplitude * Math.cos(phase * 26), -0.65 * amplitude * Math.cos(phase * 39));
  }
  const c = cellMap.get("0,0");
  ctx.save(); ctx.translate(c.x,c.y); ctx.strokeStyle="#98efff"; ctx.fillStyle="rgba(100,227,255,.17)"; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(0,0,300,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle="#a7f4ff"; ctx.fillRect(-12,-82,24,96); ctx.fillStyle="#4fc9f7"; ctx.fillRect(-5,-113,10,34);
  ctx.fillStyle="#d9f8ff"; for(let i=0;i<8;i++){ const a=i*Math.PI/4; ctx.fillRect(Math.cos(a)*33-4,Math.sin(a)*25-4,8,8); } ctx.restore();
  const activeBuildings = Object.entries(state.buildings).filter(([, level]) => level > 0);
  const buildingVisuals = { lab: { color: "#59edff", radius: 29, glow: "#59edff" }, depot: { color: "#c294ff", radius: 23, glow: "#c294ff" }, market: { color: "#ffd45e", radius: 23, glow: "#ffd45e" } };
  activeBuildings.forEach(([id, level], index) => {
    const cell = cellMap.get(state.buildingCells[id]) || cityKeys && [...cityKeys].map(k => cellMap.get(k))[index];
    if (!cell) return;
    const visual = buildingVisuals[id] || { color: "#79e6bd", radius: 20, glow: null }, x = cell.x, y = cell.y;
    const tier = Math.max(1, level), scale = 1 + (tier - 1) * .18, radius = visual.radius * scale;
    const artId = window.StructureArt?.buildingId(id, PLANET.id);
    if (artId && window.StructureArt.drawBuilding(ctx, artId, tier, state.gameTime, x, y, size * .82)) {
      ctx.save(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "800 8px system-ui";
      ctx.fillStyle = "#07131c"; ctx.fillRect(x - 12, y + size * .48, 24, 10);
      ctx.fillStyle = "#eaf8ff"; ctx.fillText(`S${tier}`, x, y + size * .48 + 5); ctx.restore();
      return;
    }
    const pulse = .78 + Math.sin(state.gameTime * 2.1 + x * .013 + y * .009) * .12;
    ctx.save(); ctx.translate(x, y);
    ctx.globalAlpha = .10 + tier * .035; ctx.fillStyle = visual.color; ctx.beginPath(); ctx.arc(0, 0, radius * (1.45 + tier * .08), 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .88; ctx.strokeStyle = visual.color; ctx.shadowColor = visual.glow || visual.color; ctx.shadowBlur = (id === "lab" ? 20 : 13) + tier * 5; ctx.lineWidth = 1.7 + tier * .55;
    ctx.beginPath(); ctx.arc(0, 0, radius * 1.12, state.gameTime * .35, state.gameTime * .35 + Math.PI * 1.48); ctx.stroke();
    if (tier >= 2) {
      for (let pod = 0; pod < tier; pod++) { const angle = state.gameTime * .22 + pod * Math.PI * 2 / tier; ctx.fillStyle = visual.color; ctx.globalAlpha = .78; ctx.beginPath(); ctx.arc(Math.cos(angle) * radius * 1.1, Math.sin(angle) * radius * 1.1, 3.2 + tier, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1; ctx.fillStyle = visual.color; ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle="#102338"; ctx.font=`bold ${(id === "lab" ? 23 : 17) * scale}px system-ui`; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(CITY_BUILDINGS[id].icon, 0, 1);
    ctx.globalAlpha = .92; ctx.fillStyle = "#eefcff"; ctx.font = "800 8px system-ui"; ctx.fillText(`S${tier}`, 0, radius + 11);
    ctx.restore();
  });
  ctx.restore();
  const cityLabel = (PLANET.cityName || PLANET.name).toLocaleUpperCase("tr-TR");
  ctx.fillStyle = "#b9f7ff"; ctx.font = "bold 13px system-ui"; ctx.textAlign = "center"; ctx.fillText(`${cityLabel} · ${cityKeys.size} HÜCRE`, c.x, c.y + 287);
}
function drawTowers() {
  state.towers.forEach(t => {
    const type=TOWER_TYPES[t.type], target=firingTarget(t), flash=target?t.fireFlash:0; ctx.save(); ctx.translate(t.x,t.y);
    const towerColor = t.buff > 0 ? "#fff0a4" : type.color, tier = Math.max(1, t.level || 1), scale = 1 + (tier - 1) * .14, radius = 27 * scale;
    if (window.StructureArt?.drawTower) {
      const targetX = target ? target.x - t.x : 1, targetY = target ? target.y - t.y : 0;
      ctx.globalAlpha = .12 + Math.min(1, Math.max(0, (flash || 0) / .27)) * .08; ctx.fillStyle = towerColor; ctx.beginPath(); ctx.ellipse(0, size * .20, size * .30, size * .14, 0, 0, Math.PI * 2); ctx.fill();
      // The ground glow must not make the tower model transparent.
      ctx.globalAlpha = 1;
      const towerTime = !target && ["sniper","artillery","aegis","cannon"].includes(t.type) ? 0 : state.gameTime + Math.abs(t.x * .013 + t.y * .017) % 6.28;
      window.StructureArt.drawTower(ctx, t.type, tier, towerTime, 0, 0, size * .82, targetX, targetY,
        { fireFlash: flash, reducedMotion: appSettings.reducedMotion });
      ctx.globalAlpha = .96; ctx.fillStyle = "#0c1b25"; ctx.fillRect(-12, size * .51, 24, 10);
      ctx.fillStyle = "#f4fbff"; ctx.font = "800 8px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(`S${tier}`, 0, size * .51 + 5);
      if (t.buff > 0) { ctx.globalAlpha = .95; ctx.strokeStyle = "#ffcb6f"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, size * .50, 0, Math.PI * 2); ctx.stroke(); }
      const terrainBonus = terrainBonusForTower(t), terrain = TERRAIN_BONUSES[terrainBonus];
      if (terrainBonus && terrain) { ctx.globalAlpha = .9; ctx.strokeStyle = terrain.color; ctx.lineWidth = 1.7; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(0, 0, size * .53, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
      return;
    }
    const recoil = Math.max(0, flash || 0) / .18, spin = state.gameTime * (.55 + tier * .12);
    ctx.globalAlpha = .10 + tier * .035 + recoil * .12; ctx.fillStyle = towerColor; ctx.beginPath(); ctx.arc(0, 0, radius * (1.42 + recoil * .28), 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .86; ctx.strokeStyle = towerColor; ctx.shadowColor = towerColor; ctx.shadowBlur = 9 + tier * 4 + recoil * 15; ctx.lineWidth = 1.5 + tier * .7;
    ctx.beginPath(); ctx.arc(0, 0, radius * 1.14, spin, spin + Math.PI * (1.15 + tier * .12)); ctx.stroke();
    if (tier >= 2) {
      for (let pod = 0; pod < tier + 1; pod++) { const angle = spin + pod * Math.PI * 2 / (tier + 1); ctx.globalAlpha = .72 + recoil * .2; ctx.fillStyle = towerColor; ctx.beginPath(); ctx.arc(Math.cos(angle) * radius * 1.06, Math.sin(angle) * radius * 1.06, 3 + tier * 1.2, 0, Math.PI * 2); ctx.fill(); }
    }
    if (tier >= 3) { ctx.globalAlpha = .68; ctx.setLineDash([3, 4]); ctx.lineDashOffset = -state.gameTime * 17; ctx.beginPath(); ctx.arc(0, 0, radius * 1.32, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
    ctx.globalAlpha = 1; ctx.fillStyle = towerColor; ctx.beginPath(); ctx.arc(0, 0, radius, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = "#172231"; ctx.font = `bold ${27 * scale}px system-ui`; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(type.icon,0,1);
    ctx.globalAlpha = .95; ctx.fillStyle = "#f4fbff"; ctx.font = "800 8px system-ui"; ctx.fillText(`S${tier}`, 0, radius + 10);
    if(t.buff>0){ ctx.globalAlpha = 1; ctx.strokeStyle="#ffcb6f";ctx.lineWidth=3 + tier * .3;ctx.beginPath();ctx.arc(0,0,radius + 6,0,Math.PI*2);ctx.stroke(); }
    const terrainBonus = terrainBonusForTower(t), terrain = TERRAIN_BONUSES[terrainBonus];
    if (terrainBonus && terrain) { ctx.globalAlpha = .9; ctx.strokeStyle = terrain.color; ctx.lineWidth = 2; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(0, 0, radius + 8, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    ctx.restore();
  });
}
function drawGammaAuraRings() {
  if (!(state.perks.gammaRelay?.level || 0)) return;
  const runeGlyphs = ["ᚦ", "ᚱ", "ᛃ", "ᛉ", "ᛟ", "ᛚ", "ᛞ", "ᚲ"];
  state.towers.filter(tower => tower.type === "gamma").forEach(tower => {
    const radius = towerStats(tower).range, spin = appSettings.reducedMotion ? 0 : state.gameTime * .78;
    ctx.save();
    ctx.globalAlpha = .11; ctx.fillStyle = "#68f5a8"; ctx.beginPath(); ctx.arc(tower.x, tower.y, radius, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .72; ctx.strokeStyle = "#68f5a8"; ctx.shadowColor = "#68f5a8"; ctx.shadowBlur = 12; ctx.lineWidth = 2;
    ctx.setLineDash([10, 8]); ctx.lineDashOffset = -spin * 20; ctx.beginPath(); ctx.arc(tower.x, tower.y, radius, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    runeGlyphs.forEach((rune, index) => {
      const angle = spin + index * Math.PI * 2 / runeGlyphs.length, x = tower.x + Math.cos(angle) * radius, y = tower.y + Math.sin(angle) * radius;
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle + Math.PI / 2); ctx.fillStyle = "#c5ffe0"; ctx.font = "bold 15px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(rune, 0, 0); ctx.restore();
    });
    ctx.restore();
  });
}
function drawTowerRange() {
  const tower = flagOwner() || state.hoverTower || state.focusedTower; if (!tower) return;
  const type = TOWER_TYPES[tower.type], stats = towerStats(tower);
  ctx.save(); ctx.globalAlpha = .13; ctx.fillStyle = type.color; ctx.beginPath(); ctx.arc(tower.x, tower.y, stats.range, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = .75; ctx.strokeStyle = type.color; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.arc(tower.x, tower.y, stats.range, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}
function drawOutpostRange() {
  const center = state.hoverCenter?.type === "outpost" ? state.hoverCenter : state.focusedCenter?.type === "outpost" ? state.focusedCenter : null;
  if (!center || !centerLevel(center)) return;
  const cell = cellMap.get(key(center.q, center.r)), radius = outpostRange(center);
  ctx.save(); ctx.globalAlpha = .12; ctx.fillStyle = "#d7ff2f"; ctx.beginPath(); ctx.arc(cell.x, cell.y, radius, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = .8; ctx.strokeStyle = "#d7ff2f"; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(cell.x, cell.y, radius, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}
function drawUpgradePreview() {
  const tower = state.upgradePreviewTower;
  if (!tower || tower.level >= 3 || !state.towers.includes(tower)) return;
  const type = TOWER_TYPES[tower.type], nextStats = towerStats({ ...tower, level: tower.level + 1 });
  ctx.save(); ctx.globalAlpha = .10; ctx.fillStyle = "#d890ff"; ctx.beginPath(); ctx.arc(tower.x, tower.y, nextStats.range, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = .8; ctx.strokeStyle = "#e5a5ff"; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.arc(tower.x, tower.y, nextStats.range, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = type.color; ctx.restore();
}
function drawAimPreview() {
  if (!state.armedAbility || !state.aimPoint) return;
  const isShock = state.armedAbility === "shock", ability = PLANET.hero.abilities[state.armedAbility], radius = ability.radius, color = isShock ? "#6df2ff" : "#ffbd62";
  ctx.save(); ctx.globalAlpha = .18; ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(state.aimPoint.x, state.aimPoint.y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = .9; ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(state.aimPoint.x, state.aimPoint.y, radius, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}
function drawBuildPreview() {
  if (!state.selectedTower || state.armedAbility || !state.buildPreviewPoint) return;
  const type = TOWER_TYPES[state.selectedTower], preview = state.buildPreviewPoint, valid = canBuildTowerAt(preview.cell) && (state.selectedTower!=="outpost" || !!rallyPoint({...preview.cell,type:"outpost",level:1,terrainBonus:activeTerrainBonus(preview.cell)}));
  const terrainBonus = activeTerrainBonus(preview.cell), stats = towerStats({ type: state.selectedTower, level: 1, terrainBonus });
  ctx.save();
  ctx.globalAlpha = valid ? .12 : .08; ctx.fillStyle = valid ? type.color : "#ff5f62"; ctx.beginPath(); ctx.arc(preview.x, preview.y, stats.range, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = valid ? .7 : .55; ctx.strokeStyle = valid ? type.color : "#ff5f62"; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.arc(preview.x, preview.y, stats.range, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  if (terrainBonus) { const terrain = TERRAIN_BONUSES[terrainBonus]; ctx.globalAlpha = .8; ctx.strokeStyle = terrain.color; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(preview.x, preview.y, 25, 0, Math.PI * 2); ctx.stroke(); }
  ctx.globalAlpha = valid ? 1 : .48;
  if (!window.StructureArt?.drawTower(ctx, state.selectedTower, 1, state.gameTime, preview.x, preview.y, size * .82, 1, 0,
    { reducedMotion: appSettings.reducedMotion })) {
    ctx.fillStyle = type.color; ctx.beginPath(); ctx.arc(preview.x, preview.y, 18, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#172231"; ctx.font = "bold 18px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(type.icon, preview.x, preview.y + 1);
  }
  ctx.restore();
}
function drawCityBuildingPreview() {
  if (!state.selectedBuilding || !state.buildingPreviewPoint) return;
  const building = CITY_BUILDINGS[state.selectedBuilding], preview = state.buildingPreviewPoint, valid = canPlaceCityBuildingAt(preview.cell);
  const colors = { lab: "#59edff", depot: "#c294ff", market: "#ffd45e" }, color = colors[state.selectedBuilding] || "#79e6bd";
  ctx.save(); ctx.globalAlpha = valid ? .72 : .38; ctx.shadowColor = color; ctx.shadowBlur = 15;
  const artId = window.StructureArt?.buildingId(state.selectedBuilding, PLANET.id);
  if (!artId || !window.StructureArt.drawBuilding(ctx, artId, 1, state.gameTime, preview.x, preview.y, size * .82)) {
    ctx.fillStyle = valid ? color : "#ff5f62"; ctx.beginPath(); ctx.arc(preview.x, preview.y, state.selectedBuilding === "lab" ? 29 : 23, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = "#102338"; ctx.font = "bold " + (state.selectedBuilding === "lab" ? 23 : 17) + "px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(building.icon, preview.x, preview.y + 1);
  }
  ctx.restore();
}
function drawShields() {
  state.enemies.filter(enemy => enemy.shieldCarrier && enemy.shieldHp > 0).forEach(carrier => { ctx.save(); ctx.globalAlpha = .12; ctx.fillStyle = "#85eaff"; ctx.beginPath(); ctx.arc(carrier.x, carrier.y, carrier.shieldRadius, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = .8; ctx.strokeStyle = "#9af2ff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(carrier.x, carrier.y, carrier.shieldRadius, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); });
}
function aurexHeading(enemy) {
  const route = enemy.route || [];
  if (route.length < 2) return 0;
  const index = Math.max(0, Math.min(route.length - 2, Math.floor(enemy.progress || 0)));
  const from = route[index], to = route[index + 1];
  return Math.atan2(to.y - from.y, to.x - from.x);
}

function drawAurexLeg(hipX, hipY, side, phase, radius, farSide, frontLeg, flash, lunge) {
  const gait = Math.sin(phase + (frontLeg ? 0 : Math.PI) + (farSide ? Math.PI : 0));
  const lift = Math.max(0, Math.cos(phase + (frontLeg ? 0 : Math.PI) + (farSide ? Math.PI : 0)));
  const stride = gait * radius * (frontLeg ? .24 : .30) + (frontLeg ? lunge * radius * .72 : 0);
  const kneeX = hipX + stride * .48 + (frontLeg ? radius * .16 : -radius * .16);
  const kneeY = side * radius * .48;
  const footX = hipX + stride + (frontLeg ? radius * .26 : -radius * .24);
  const footY = side * (radius * .70 - lift * radius * .09);
  ctx.save();
  ctx.globalAlpha = farSide ? .76 : 1;
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = "#392219"; ctx.lineWidth = radius * .24;
  ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.lineTo(footX, footY); ctx.stroke();
  ctx.strokeStyle = flash ? "#fff5d8" : (farSide ? "#9a5430" : "#d68b3d"); ctx.lineWidth = radius * .13;
  ctx.beginPath(); ctx.moveTo(hipX, hipY); ctx.lineTo(kneeX, kneeY); ctx.lineTo(footX, footY); ctx.stroke();
  ctx.fillStyle = flash ? "#fff5d8" : "#6d3523";
  ctx.beginPath(); ctx.arc(kneeX, kneeY, radius * .13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#30201b"; ctx.lineWidth = radius * .07;
  for (let claw = 0; claw < 2; claw++) {
    const spread = (claw ? 1 : -1) * radius * .10;
    ctx.beginPath(); ctx.moveTo(footX, footY); ctx.lineTo(footX + radius * .12, footY + spread); ctx.stroke();
  }
  ctx.restore();
}

function drawAurex(enemy) {
  const r = enemy.radius, reduced = appSettings.reducedMotion;
  const phase = reduced ? 0 : state.gameTime * 11 + enemy.progress * 2.4;
  const routeEnd = (enemy.route || []).length - 1;
  const attackT = enemy.meleeTarget ? Math.max(0, Math.min(1, 1 - (enemy.guardCooldown ?? .65) / .9)) : 0;
  const lunge = reduced ? 0 : Math.sin(attackT * Math.PI);
  const swipe = reduced ? 0 : Math.max(0, 1 - Math.abs(attackT - .62) / .20);
  const recoil = reduced ? 0 : Math.max(0, 1 - attackT / .22);
  const bob = reduced ? 0 : Math.sin(phase * 2) * r * .045 - recoil * r * .07;
  const tailWag = reduced ? 0 : Math.sin(phase * .43) * r * .18;
  const flash = enemy.hit > 0;
  ctx.save();
  ctx.translate(enemy.x, enemyVisualY(enemy));
  ctx.rotate(aurexHeading(enemy));
  ctx.scale(enemyVisualScale(enemy), enemyVisualScale(enemy));
  ctx.translate(-recoil * r * .08, bob);
  ctx.lineCap = "round"; ctx.lineJoin = "round";

  // The far-side limbs sit behind the body; diagonal pairs drive a grounded run cycle.
  drawAurexLeg(-r * .52, -r * .22, -1, phase, r, true, false, flash, lunge);
  drawAurexLeg(r * .38, -r * .20, -1, phase, r, true, true, flash, lunge);

  // Long balancing tail, visibly segmented at its base and tapered to a hooked tip.
  ctx.fillStyle = "#552b20"; ctx.strokeStyle = "#30201b"; ctx.lineWidth = r * .12;
  ctx.beginPath(); ctx.moveTo(-r * .62, -r * .12); ctx.quadraticCurveTo(-r * 1.05, -r * .42 + tailWag, -r * 1.47, -r * .24 + tailWag); ctx.quadraticCurveTo(-r * 1.15, r * .04 + tailWag, -r * .68, r * .20); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = flash ? "#fff2d3" : "#c98239"; ctx.lineWidth = r * .10;
  ctx.beginPath(); ctx.moveTo(-r * .82, -r * .12); ctx.quadraticCurveTo(-r * 1.12, -r * .20 + tailWag, -r * 1.39, -r * .23 + tailWag); ctx.stroke();

  // Compact ribbed torso: the profile stays inside roughly one hex cell.
  ctx.fillStyle = flash ? "#fff3d3" : "#a95428"; ctx.strokeStyle = "#382119"; ctx.lineWidth = r * .15;
  ctx.beginPath(); ctx.moveTo(-r * .78, -r * .18); ctx.quadraticCurveTo(-r * .56, -r * .53, -r * .12, -r * .48); ctx.quadraticCurveTo(r * .35, -r * .50, r * .70, -r * .23); ctx.lineTo(r * .68, r * .25); ctx.quadraticCurveTo(r * .25, r * .49, -r * .24, r * .43); ctx.quadraticCurveTo(-r * .67, r * .34, -r * .78, -r * .18); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = flash ? "#fff9e9" : "#d99a4b";
  ctx.beginPath(); ctx.ellipse(-r * .02, r * .11, r * .53, r * .25, -.03, 0, Math.PI * 2); ctx.fill();
  // Three overlapping back plates and short swept spines make Aurex identifiable at game scale.
  for (let plate = 0; plate < 4; plate++) {
    const x = -r * .48 + plate * r * .29, y = -r * .31 - (plate === 1 || plate === 2 ? r * .035 : 0);
    ctx.fillStyle = flash ? "#fff8e5" : (plate % 2 ? "#f2bf55" : "#db9239");
    ctx.strokeStyle = "#4a291d"; ctx.lineWidth = r * .07;
    ctx.beginPath(); ctx.moveTo(x - r * .16, y + r * .10); ctx.lineTo(x - r * .09, y - r * .16); ctx.lineTo(x + r * .01, y - r * .38); ctx.lineTo(x + r * .12, y - r * .12); ctx.lineTo(x + r * .18, y + r * .10); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // Head and jaw reach toward a nearby defender; the lunge plays only while a melee target is held.
  ctx.save(); ctx.translate(lunge * r * .24, 0);
  ctx.fillStyle = flash ? "#fff3d3" : "#d98a37"; ctx.strokeStyle = "#382119"; ctx.lineWidth = r * .13;
  ctx.beginPath(); ctx.moveTo(r * .43, -r * .28); ctx.lineTo(r * .72, -r * .43); ctx.lineTo(r * 1.05, -r * .34); ctx.lineTo(r * 1.43, -r * .16); ctx.lineTo(r * 1.12, -r * .035); ctx.lineTo(r * .82, r * .06); ctx.lineTo(r * .52, r * .10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#381d19";
  ctx.beginPath(); ctx.moveTo(r * .91, -r * .04); ctx.lineTo(r * 1.40, -r * .14); ctx.lineTo(r * 1.16, r * (.10 + .50 * lunge)); ctx.lineTo(r * .89, r * .12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#f5d796"; ctx.lineWidth = r * .055;
  for (let tooth = 0; tooth < 3; tooth++) {
    const tx = r * (.99 + tooth * .105);
    ctx.beginPath(); ctx.moveTo(tx, -r * .035); ctx.lineTo(tx + r * .045, r * (.08 + .18 * lunge)); ctx.stroke();
  }
  // Eye, brow ridge and twin swept horns give the face a clear forward read.
  ctx.fillStyle = "#231816"; ctx.beginPath(); ctx.ellipse(r * .94, -r * .25, r * .16, r * .10, -.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = flash ? "#fff" : "#fff0a3"; ctx.beginPath(); ctx.arc(r * .97, -r * .25, r * .067, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#211611"; ctx.beginPath(); ctx.arc(r * .99, -r * .25, r * .031, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = flash ? "#fff6dc" : "#f2bf55"; ctx.lineWidth = r * .12;
  ctx.beginPath(); ctx.moveTo(r * .66, -r * .34); ctx.quadraticCurveTo(r * .87, -r * .62, r * 1.14, -r * .48); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(r * .76, -r * .30); ctx.quadraticCurveTo(r * .98, -r * .53, r * 1.27, -r * .39); ctx.stroke();
  ctx.restore();

  // Near-side legs swing opposite the far pair; claws and joint caps remain readable when scaled down.
  drawAurexLeg(-r * .52, r * .22, 1, phase, r, false, false, flash, lunge);
  drawAurexLeg(r * .38, r * .20, 1, phase, r, false, true, flash, lunge);
  if (swipe > 0) {
    ctx.save(); ctx.globalAlpha = swipe * .88; ctx.strokeStyle = "#ffe1a0"; ctx.shadowColor = "#ffb552"; ctx.shadowBlur = r * .16; ctx.lineWidth = r * .105;
    ctx.beginPath(); ctx.arc(r * 1.28, r * .10, r * .62, -1.48, .72); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = "#fff2cf"; ctx.lineWidth = r * .055;
    for (let slash = 0; slash < 3; slash++) {
      const x = r * (.88 + slash * .12), y = r * (-.48 + slash * .07);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + r * .30, y + r * .28, x + r * .52, y + r * .63); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}


function enemyMeleePhase(enemy) {
  if (!enemy.meleeTarget) return 0;
  if (Number.isFinite(enemy.guardCooldown)) return Math.max(0, Math.min(1, 1 - enemy.guardCooldown / .9));
  return (state.gameTime * 1.05) % 1;
}
function creatureLimb(x, y, length, angle, swing, color, width, claw = true) {
  const elbowX = x + Math.cos(angle + swing * .32) * length * .55;
  const elbowY = y + Math.sin(angle + swing * .32) * length * .55;
  const footX = x + Math.cos(angle + swing) * length;
  const footY = y + Math.sin(angle + swing) * length;
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.strokeStyle = "#211b20"; ctx.lineWidth = width * 1.65;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(elbowX, elbowY); ctx.lineTo(footX, footY); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(elbowX, elbowY); ctx.lineTo(footX, footY); ctx.stroke();
  ctx.fillStyle = "#30232a"; ctx.beginPath(); ctx.arc(elbowX, elbowY, width * .44, 0, Math.PI * 2); ctx.fill();
  if (claw) { ctx.strokeStyle = "#e8d4ae"; ctx.lineWidth = Math.max(1,width*.18); ctx.beginPath(); ctx.moveTo(footX,footY); ctx.lineTo(footX+Math.cos(angle+swing)*width*.95,footY+Math.sin(angle+swing)*width*.95); ctx.stroke(); }
}
function creatureAttack(enemy) {
  return appSettings.reducedMotion ? 0 : enemyMeleePhase(enemy);
}
function drawSarmCreature(enemy) {
  const r=enemy.radius, p=appSettings.reducedMotion?0:state.gameTime*8+enemy.progress*2.2;
  const attack=creatureAttack(enemy), flash=enemy.hit>0, c=flash?"#fff5e7":enemy.color;
  const colors={
    rollox:["#a6a39b","#e1d8bd","#4c5252"],cindervane:["#b85b66","#ffd087","#f3e3d3"],
    pyrewolf:["#b84d31","#fa9c42","#4b2524"],broodjaw:["#687e56","#d5bc88","#423c2c"],
    ossivar:["#aeb3a7","#d9cfb5","#413c40"],lumidrake:["#397dad","#a9e8ff","#21344b"]
  }[enemy.type]||[c,"#e4c27a","#29323a"];
  const body=colors[0], highlight=colors[1], dark=colors[2];
  ctx.save();ctx.translate(enemy.x,enemyVisualY(enemy));ctx.rotate(aurexHeading(enemy)+flightBank(enemy));ctx.scale(enemyVisualScale(enemy),enemyVisualScale(enemy));ctx.translate(0,Math.sin(p*1.7)*r*.035);ctx.lineCap="round";ctx.lineJoin="round";
  if(enemy.type==="rollox"){
    // A low armoured roller: nested shell rings remain its main silhouette.
    ctx.save();ctx.rotate(attack*Math.PI*1.45);
    ctx.fillStyle=dark;ctx.beginPath();ctx.ellipse(0,0,r*1.08,r*.78,0,0,Math.PI*2);ctx.fill();
    for(let i=0;i<5;i++){const x=-r*.78+i*r*.39;ctx.fillStyle=i%2?body:highlight;ctx.strokeStyle=dark;ctx.lineWidth=r*.07;ctx.beginPath();ctx.ellipse(x,-r*.04,r*.34,r*(.69-Math.abs(i-2)*.08),0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle="rgba(255,242,210,.32)";ctx.beginPath();ctx.ellipse(x-r*.06,-r*.27,r*.18,r*.12,-.35,0,Math.PI*2);ctx.fill();}
    ctx.restore();
    for(let k=0;k<4;k++)creatureLimb(-r*.58+k%2*r*1.12,r*(k<2?-.42:.42),r*.7,k<2?-1:1,Math.sin(p+k*Math.PI)*.28,highlight,r*.12,false);
    ctx.fillStyle=highlight;ctx.beginPath();ctx.moveTo(r*.55,-r*.25);ctx.lineTo(r*1.12,-r*.4);ctx.lineTo(r*1.03,0);ctx.lineTo(r*.55,r*.2);ctx.closePath();ctx.fill();
    ctx.fillStyle="#17171a";ctx.beginPath();ctx.arc(r*.92,-r*.17,r*.065,0,Math.PI*2);ctx.fill();
    if(attack>.42&&attack<.78){ctx.strokeStyle="#fff2cf";ctx.lineWidth=r*.09;ctx.beginPath();ctx.arc(0,0,r*1.18,-.6,.45);ctx.stroke();}
  } else if(enemy.type==="cindervane"){
    // Broad manta membranes, ribbed wing rays and twin ember streamers.
    const flap=Math.sin(p)*r*.22+(attack>.4?-r*.32:0);
    ctx.fillStyle=body;ctx.strokeStyle=dark;ctx.lineWidth=r*.09;ctx.beginPath();ctx.moveTo(-r*.4,0);ctx.quadraticCurveTo(-r*1.1,-r*.25,-r*1.62,-r*.75+flap);ctx.quadraticCurveTo(-r*1.22,r*.14,-r*.58,r*.34);ctx.lineTo(-r*.25,r*.16);ctx.lineTo(r*.14,r*.22);ctx.quadraticCurveTo(r*1.15,r*.16,r*1.58,-r*.66-flap);ctx.quadraticCurveTo(r*1.03,-r*.15,r*.44,-r*.28);ctx.closePath();ctx.fill();ctx.stroke();
    for(const s of [-1,1])for(let i=1;i<=3;i++){ctx.strokeStyle=highlight;ctx.globalAlpha=.78;ctx.lineWidth=r*.035;ctx.beginPath();ctx.moveTo(0,-r*.05);ctx.quadraticCurveTo(s*r*i*.2,-r*.1,s*r*(.45+i*.31),s*(r*.22+flap*.55));ctx.stroke();}ctx.globalAlpha=1;
    ctx.fillStyle=highlight;ctx.beginPath();ctx.moveTo(r*.24,-r*.16);ctx.lineTo(r*.65,-r*.2);ctx.lineTo(r*.92,-r*.07);ctx.lineTo(r*.61,r*.09);ctx.lineTo(r*.28,r*.06);ctx.closePath();ctx.fill();
    ctx.fillStyle="#fff4c1";ctx.beginPath();ctx.arc(r*.6,-r*.1,r*.055,0,Math.PI*2);ctx.fill();
    for(let s of [-1,1]){ctx.strokeStyle=dark;ctx.lineWidth=r*.1;ctx.beginPath();ctx.moveTo(-r*.45,s*r*.18);ctx.quadraticCurveTo(-r*.88,s*r*.45,-r*(1.15+attack*.28),s*r*(.65+attack*.16));ctx.stroke();ctx.strokeStyle=highlight;ctx.lineWidth=r*.035;ctx.beginPath();ctx.moveTo(-r*.8,s*r*.4);ctx.lineTo(-r*(1.23+attack*.28),s*r*(.67+attack*.16));ctx.stroke();}
  } else if(enemy.type==="pyrewolf"){
    // Lean runner with a separate shoulder mane, spring-loaded legs and a streaming tail.
    const lunge=Math.sin(attack*Math.PI), recoil=Math.max(0,1-attack/.18);
    ctx.strokeStyle=dark;ctx.lineWidth=r*.16;ctx.beginPath();ctx.moveTo(-r*.55,-r*.02);ctx.quadraticCurveTo(-r*1.05,-r*.28,-r*1.56,-r*.08+Math.sin(p*.45)*r*.1);ctx.stroke();
    for(let i=0;i<5;i++){const x=-r*.36+i*r*.2;ctx.fillStyle=i%2?highlight:"#f16836";ctx.beginPath();ctx.moveTo(x,-r*.32);ctx.lineTo(x+r*.18,-r*(.76+(i===2?.18:0)));ctx.lineTo(x+r*.29,-r*.22);ctx.closePath();ctx.fill();}
    ctx.fillStyle=body;ctx.strokeStyle=dark;ctx.lineWidth=r*.1;ctx.beginPath();ctx.ellipse(-r*.04,r*.02,r*.82,r*.38,-.08,0,Math.PI*2);ctx.fill();ctx.stroke();
    for(let k=0;k<4;k++)creatureLimb(k<2?r*.42:-r*.42,k%2?r*.2:-r*.12,r*.67,k<2?-.18:Math.PI+.12,Math.sin(p+(k%2)*Math.PI+(k<2?0:Math.PI))*r*.015+lunge*(k<2?.25:-.1),highlight,r*.105);
    ctx.save();ctx.translate(lunge*r*.26-recoil*r*.12,0);ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(r*.43,-r*.26);ctx.lineTo(r*.78,-r*.44);ctx.lineTo(r*1.34,-r*.18);ctx.lineTo(r*.89,r*.10);ctx.lineTo(r*.49,r*.14);ctx.closePath();ctx.fill();
    ctx.fillStyle="#26191b";ctx.beginPath();ctx.moveTo(r*.86,-r*.06);ctx.lineTo(r*1.3,-r*.14);ctx.lineTo(r*1.12,r*(.08+lunge*.38));ctx.lineTo(r*.88,r*.1);ctx.closePath();ctx.fill();
    for(let i=0;i<3;i++){ctx.fillStyle=highlight;ctx.beginPath();ctx.moveTo(r*(.93+i*.1),0);ctx.lineTo(r*(.99+i*.1),r*(.14+lunge*.18));ctx.lineTo(r*(.89+i*.1),r*.07);ctx.fill();}ctx.fillStyle="#ffed9a";ctx.beginPath();ctx.arc(r*.94,-r*.25,r*.055,0,Math.PI*2);ctx.fill();ctx.restore();
  } else if(enemy.type==="broodjaw"){
    // Broad brood abdomen, six jointed legs, paired ivory cutters and egg sacs.
    for(let k=0;k<6;k++){const side=k<3?-1:1, n=k%3;creatureLimb(-r*.28+n*r*.3,side*r*.12,r*.62,side*(.42+n*.28),Math.sin(p+k*Math.PI/3)*.2+(attack>.45&&attack<.8&&n===2?-.42:0),highlight,r*.115);}
    ctx.fillStyle=body;ctx.strokeStyle=dark;ctx.lineWidth=r*.11;ctx.beginPath();ctx.ellipse(-r*.22,0,r*.68,r*.45,-.12,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle=highlight;ctx.beginPath();ctx.ellipse(-r*.58,-r*.03,r*.35,r*.4,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    for(let i=0;i<4;i++){ctx.fillStyle=i%2?"#a5b78b":"#d5c999";ctx.beginPath();ctx.ellipse(-r*.6-i*r*.13,(i%2?-1:1)*r*.12,r*.11,r*.16,-.3,0,Math.PI*2);ctx.fill();}
    ctx.fillStyle="#281f1b";ctx.beginPath();ctx.moveTo(r*.08,-r*.18);ctx.lineTo(r*.78,-r*.3);ctx.lineTo(r*.48,0);ctx.lineTo(r*.78,r*.28);ctx.lineTo(r*.07,r*.19);ctx.closePath();ctx.fill();
    for(let s of [-1,1]){ctx.fillStyle=highlight;ctx.beginPath();ctx.moveTo(r*.28,s*r*.05);ctx.lineTo(r*.91,s*r*.2);ctx.lineTo(r*.42,s*r*(.28+attack*.16));ctx.closePath();ctx.fill();}
    ctx.fillStyle="#a8c77d";ctx.beginPath();ctx.ellipse(-r*.72,0,r*.16,r*.2,0,0,Math.PI*2);ctx.fill();
  } else if(enemy.type==="ossivar"){
    // A moving rib cage: exposed ribs, jointed femurs and hooked skull.
    ctx.strokeStyle=dark;ctx.lineWidth=r*.15;
    ctx.beginPath();ctx.moveTo(-r*.36,0);ctx.lineTo(r*.32,-r*.06);ctx.stroke();
    for(let i=0;i<5;i++){const x=-r*.28+i*r*.16;ctx.strokeStyle=i%2?highlight:"#ddd1b2";ctx.lineWidth=r*.075;ctx.beginPath();ctx.moveTo(x,-r*.04);ctx.quadraticCurveTo(x-r*.15,r*.18,x+r*.04,r*.33);ctx.stroke();ctx.beginPath();ctx.moveTo(x,-r*.04);ctx.quadraticCurveTo(x-r*.14,-r*.18,x+r*.04,-r*.32);ctx.stroke();}
    ctx.fillStyle=highlight;ctx.beginPath();ctx.ellipse(r*.51,-r*.12,r*.27,r*.21,-.25,0,Math.PI*2);ctx.fill();ctx.strokeStyle=dark;ctx.lineWidth=r*.06;ctx.stroke();
    ctx.fillStyle="#281e22";ctx.beginPath();ctx.ellipse(r*.61,-r*.14,r*.11,r*.07,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#fff0b7";ctx.beginPath();ctx.arc(r*.63,-r*.15,r*.04,0,Math.PI*2);ctx.fill();
    for(let s of [-1,1]){ctx.strokeStyle=dark;ctx.lineWidth=r*.11;ctx.beginPath();ctx.moveTo(r*.42,-r*.03);ctx.lineTo(r*.58,s*r*.22);ctx.lineTo(r*.91,s*r*(.36+attack*.2));ctx.stroke();ctx.strokeStyle=highlight;ctx.lineWidth=r*.05;ctx.beginPath();ctx.moveTo(r*.42,-r*.03);ctx.lineTo(r*.58,s*r*.22);ctx.lineTo(r*.91,s*r*(.36+attack*.2));ctx.stroke();}
    ctx.strokeStyle=highlight;ctx.lineWidth=r*.13;for(let k=0;k<2;k++)creatureLimb(-r*.21+k*r*.44,r*.1,r*.62,Math.PI/2,Math.sin(p+k*Math.PI)*.2,highlight,r*.09,true);
    ctx.strokeStyle=dark;ctx.lineWidth=r*.08;ctx.beginPath();ctx.moveTo(-r*.34,0);ctx.lineTo(-r*.72,r*.2);ctx.lineTo(-r*.92,r*.08);ctx.stroke();
  } else if(enemy.type==="lumidrake"){
    // Four-leg crystal drake with glacial glass wings and a long counterbalance tail.
    const flap=Math.sin(p*.8)*r*.16+(attack>.48&&attack<.72?r*.25:0);
    ctx.strokeStyle=dark;ctx.lineWidth=r*.12;ctx.beginPath();ctx.moveTo(-r*.56,0);ctx.quadraticCurveTo(-r*1.05,r*.2,-r*1.53,r*.08+Math.sin(p*.3)*r*.1);ctx.stroke();
    for(let i=0;i<4;i++)creatureLimb(i<2?r*.28:-r*.36,i%2?r*.16:-r*.14,r*.49,i<2?Math.PI/2:-Math.PI/2,Math.sin(p+i*Math.PI/2)*.16,highlight,r*.09);
    ctx.fillStyle=body;ctx.strokeStyle=dark;ctx.lineWidth=r*.1;ctx.beginPath();ctx.ellipse(-r*.05,r*.03,r*.67,r*.36,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    for(let s of [-1,1]){ctx.fillStyle=s<0?"#6cbbe5":"#4f9fce";ctx.beginPath();ctx.moveTo(-r*.08,s*r*.06);ctx.quadraticCurveTo(r*.2,s*r*(.55+flap),r*.82,s*r*(.82+flap));ctx.lineTo(r*.45,s*r*.15);ctx.closePath();ctx.fill();ctx.strokeStyle=highlight;ctx.lineWidth=r*.035;for(let i=1;i<=3;i++){ctx.beginPath();ctx.moveTo(r*.12,s*r*.1);ctx.lineTo(r*(.12+i*.17),s*r*(.18+i*.15+flap*.35));ctx.stroke();}}
    for(let i=0;i<4;i++){ctx.fillStyle=highlight;ctx.beginPath();ctx.moveTo(-r*.4+i*r*.28,-r*.24);ctx.lineTo(-r*.3+i*r*.28,-r*(.58+(i%2)*.08));ctx.lineTo(-r*.16+i*r*.28,-r*.16);ctx.closePath();ctx.fill();}
    ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(r*.36,-r*.2);ctx.lineTo(r*.72,-r*.36);ctx.lineTo(r*1.2,-r*.16);ctx.lineTo(r*.88,r*.08);ctx.lineTo(r*.45,r*.12);ctx.closePath();ctx.fill();
    ctx.fillStyle="#ffefab";ctx.beginPath();ctx.arc(r*.91,-r*.18,r*.05,0,Math.PI*2);ctx.fill();
  }
  if(enemy.meleeTarget&&attack>.58&&attack<.78&&!appSettings.reducedMotion){ctx.globalAlpha=.7;ctx.strokeStyle="#ffe8ba";ctx.lineWidth=Math.max(1,r*.08);ctx.beginPath();ctx.arc(r*.55,0,r*.48,-.9,.55);ctx.stroke();ctx.globalAlpha=1;}
  ctx.restore();
}

const ENEMY_VISUAL_FORMS={"venstag":"quadruped","alpha":"quadruped","tharok":"biped","tharokApex":"quadruped","pyrewolf":"quadruped","craghoof":"quadruped","ashpuma":"quadruped","morrowram":"quadruped","mossram":"quadruped","mossramElder":"quadruped","geodehorn":"quadruped","geodehornElder":"quadruped","steeltooth":"quadruped","acidBoar":"quadruped","thornDeer":"quadruped","mirrorChimera":"quadruped","chimeraPrime":"quadruped","ashStalker":"quadruped","skyreaver":"winged","aegisDrake":"winged","lumidrake":"winged","aeralith":"winged","sporekite":"winged","skydrake":"winged","hollowwing":"winged","hollowwingPrime":"winged","crystalRaven":"winged","falloutMoth":"winged","stormMatriarch":"winged","riftcaller":"arthropod","vesperclaw":"arthropod","lichenspider":"arthropod","latticeWeaver":"arthropod","bastionExo":"arthropod","bastionPrime":"arthropod","reefCrawler":"arthropod","isotopeWarden":"arthropod","riftRunner":"arthropod","radScorpion":"arthropod","trenchElder":"arthropod","rollox":"shell","bouldershell":"shell","veinback":"shell","roadbreaker":"shell","trenchTurtle":"shell","leadback":"shell","dreadmaw":"shell","sarmWarden":"serpent","aquiferEel":"serpent","razorsail":"fish","sinkjaw":"fish","tideHunter":"fish","needlefin":"fish","cindervane":"manta","gliderRay":"manta","rayMatriarch":"manta","shellwarden":"crab","brineCrab":"crab","coralWeaver":"cephalopod","broodNautilus":"cephalopod","abyssLeviathan":"cephalopod","sporekiteMatriarch":"mycelial","sporeling":"mycelial","rootstalker":"mycelial","burrowspore":"mycelial","sporeMedic":"mycelial","ashRaider":"biped","dawnSniper":"biped","coremaw":"biped","radScavenger":"biped","mutationCaller":"biped","gravemast":"colossus","sarmColossus":"colossus","twinshade":"colossus","reactorColossus":"colossus","wasteTitan":"colossus","riftling":"larva","hatchling":"larva","shardling":"larva","nautilusLarva":"larva","radLarva":"larva","ossivar":"skeleton","aurex":"quadruped","broodjaw":"arthropod"};
const ENEMY_VISUAL_EXTENTS = Object.freeze({quadruped:1.95,winged:2.25,arthropod:1.85,shell:1.65,serpent:2.05,fish:1.9,manta:2.25,crab:1.65,cephalopod:1.9,mycelial:1.65,biped:1.65,colossus:1.8,larva:1.7,skeleton:1.75});
const ENEMY_CUSTOM_VISUAL_EXTENTS = Object.freeze({aurex:1.85,rollox:1.7,cindervane:2.1,pyrewolf:2.2,broodjaw:1.9,ossivar:1.55,lumidrake:1.9});
const HEX_APOTHEM_RATIO = .8660254037844386;

function enemyRoadRadius(enemy) {
  const cellSize = typeof size === "number" ? size : 47;
  return Math.max(4, (cellSize - 3) * HEX_APOTHEM_RATIO - 5);
}
function enemyVisualExtent(enemy) {
  return ENEMY_CUSTOM_VISUAL_EXTENTS[enemy.type] || ENEMY_VISUAL_EXTENTS[ENEMY_VISUAL_FORMS[enemy.type]] || 2;
}
function enemyVisualScale(enemy) {
  const r = Math.max(1, enemy.radius || 10);
  // The cell's inscribed radius is the art boundary; boss and wing spans scale to it.
  return Math.min(1, enemyRoadRadius(enemy) / (r * enemyVisualExtent(enemy)));
}
function enemyVisualRadius(enemy) {
  return Math.max(2, (enemy.radius || 10) * enemyVisualScale(enemy));
}
function creatureShade(hex, amount) {
  const raw=/^#([0-9a-f]{6})$/i.exec(hex||"");
  if(!raw)return amount>0?"#e6d1a8":"#25232a";
  const n=parseInt(raw[1],16),parts=[n>>16,(n>>8)&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v+(amount>0?(255-v)*amount:v*amount)))));
  return "#"+parts.map(v=>v.toString(16).padStart(2,"0")).join("");
}
function creatureSeed(enemy) {
  const s=String(enemy.type||"")+String(enemy.name||"")+String(enemy.color||"");let h=17;
  for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
  return Math.abs(h)%997/997;
}
// Cadence, step amplitude, attack gesture and secondary anatomy by species.
const speciesMotion = {
  venstag:[8,.32,"rack"], tharokApex:[5,.39,"tusk"], craghoof:[6,.31,"ridge"],
  ashpuma:[10,.42,"whisker"], morrowram:[6,.36,"curl"], mossram:[5,.28,"curl"],
  mossramElder:[4,.37,"curl"], geodehorn:[6,.26,"crystal"], geodehornElder:[4,.34,"crystal"],
  steeltooth:[9,.26,"tusk"], acidBoar:[7,.41,"tusk"], thornDeer:[9,.39,"rack"],
  mirrorChimera:[8,.29,"fan"], chimeraPrime:[6,.43,"fan"], ashStalker:[10,.35,"ridge"],
  ashRaider:[9,.34,"ridge"], dawnSniper:[7,.26,"whisker"], coremaw:[5,.35,"tusk"],
  radScavenger:[8,.38,"crest"], mutationCaller:[6,.31,"fan"],
  skyreaver:[11,.44,"crest"], aegisDrake:[6,.34,"ridge"], aeralith:[8,.46,"crystal"],
  sporekite:[7,.42,"feelers"], skydrake:[9,.45,"ridge"], hollowwing:[10,.32,"whisker"],
  hollowwingPrime:[7,.49,"whisker"], crystalRaven:[12,.36,"crystal"], falloutMoth:[13,.31,"feelers"],
  stormMatriarch:[5,.54,"fan"], riftcaller:[6,.33,"feelers"], vesperclaw:[10,.39,"tusk"],
  lichenspider:[12,.28,"whisker"], latticeWeaver:[8,.32,"crystal"], bastionExo:[6,.28,"ridge"],
  bastionPrime:[4,.36,"ridge"], reefCrawler:[8,.37,"fan"], isotopeWarden:[5,.32,"crest"],
  riftRunner:[13,.36,"feelers"], radScorpion:[9,.33,"sting"], trenchElder:[4,.31,"tusk"],
  bouldershell:[5,.34,"ridge"], veinback:[6,.27,"crystal"], roadbreaker:[4,.42,"tusk"],
  trenchTurtle:[5,.26,"fan"], leadback:[4,.28,"ridge"], dreadmaw:[7,.4,"tusk"],
  sarmWarden:[5,.27,"crest"], aquiferEel:[10,.25,"whisker"], razorsail:[9,.32,"fan"],
  sinkjaw:[6,.38,"tusk"], tideHunter:[10,.36,"ridge"], needlefin:[12,.27,"crest"],
  gliderRay:[7,.43,"whisker"], rayMatriarch:[4,.51,"fan"], shellwarden:[5,.35,"ridge"],
  brineCrab:[9,.34,"feelers"], coralWeaver:[7,.28,"rack"], broodNautilus:[5,.31,"curl"],
  abyssLeviathan:[4,.4,"whisker"], sporekiteMatriarch:[4,.32,"fan"], sporeling_zidenh:[8,.37,"fan"], sporeling:[11,.3,"feelers"],
  rootstalker:[8,.41,"rack"], burrowspore:[6,.38,"ridge"], sporeMedic:[7,.29,"crest"],
  gravemast:[4,.36,"ridge"], sarmColossus:[3,.42,"rack"], twinshade:[6,.39,"fan"],
  reactorColossus:[4,.31,"crystal"], wasteTitan:[3,.38,"tusk"], riftling:[12,.31,"feelers"],
  hatchling:[9,.38,"crest"], shardling:[8,.29,"crystal"], nautilusLarva:[7,.3,"whisker"],
  radLarva:[11,.37,"sting"], alpha:[6,.42], tharok:[7,.38]
};
function drawProceduralCreature(enemy) {
  const profile=enemy.type==="sporeling" && typeof PLANET!=="undefined" ? speciesMotion["sporeling_"+PLANET.id] : null;
  const [tempo,stride,trait]=profile||speciesMotion[enemy.type]||[7,.22];
  const r=enemy.radius||12,form=ENEMY_VISUAL_FORMS[enemy.type]||(enemy.air?"winged":"quadruped");
  const seed=creatureSeed(enemy),p=appSettings.reducedMotion?0:state.gameTime*(tempo+seed*.55)+(enemy.progress||0)*2+seed*6;
  const attack=creatureAttack(enemy),base=enemy.hit>0?"#fff5e6":(enemy.color||"#a86b52");
  const light=enemy.hit>0?"#fffaf0":creatureShade(base,.52),dark=creatureShade(base,-.58),ink="#29252a";
  const sway=appSettings.reducedMotion?0:Math.sin(p)*.12;
  const limbSwing=appSettings.reducedMotion?0:Math.sin(p)*stride;
  const lunge=attack?Math.pow(Math.sin(Math.PI*attack),1+seed*3):0;
  ctx.save();ctx.translate(enemy.x,enemyVisualY(enemy));
  ctx.beginPath();ctx.arc(0,0,enemyRoadRadius(enemy),0,Math.PI*2);ctx.clip();
  ctx.rotate(aurexHeading(enemy)+flightBank(enemy));ctx.scale(enemyVisualScale(enemy),enemyVisualScale(enemy));ctx.translate(lunge*r*(.08+seed*.13),sway*r*(.23+seed*.32));
  ctx.rotate((seed-.5)*(.15*Math.sin(p)+lunge*.54));ctx.lineCap="round";ctx.lineJoin="round";
  const body=(x=-r*.08,y=0,rx=r*.68,ry=r*.34,rot=0)=>{ctx.fillStyle=base;ctx.strokeStyle=ink;ctx.lineWidth=r*.09;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2);ctx.fill();ctx.stroke()};
  const eye=(x=r*.72,y=-r*.12,size=.065)=>{ctx.fillStyle=ink;ctx.beginPath();ctx.ellipse(x,y,r*size*1.65,r*size,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff1ab";ctx.beginPath();ctx.arc(x+r*size*.25,y,r*size*.48,0,Math.PI*2);ctx.fill()};
  const horn=(x,y,len,angle,stroke=light,width=.09)=>{ctx.strokeStyle=ink;ctx.lineWidth=r*width*1.5;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(angle)*len*.58,y+Math.sin(angle)*len*.58-r*.08,x+Math.cos(angle)*len,y+Math.sin(angle)*len);ctx.stroke();ctx.strokeStyle=stroke;ctx.lineWidth=r*width;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(angle)*len*.58,y+Math.sin(angle)*len*.58-r*.08,x+Math.cos(angle)*len,y+Math.sin(angle)*len);ctx.stroke()};
  const plate=(x,y,w,h,angle=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillStyle=light;ctx.strokeStyle=dark;ctx.lineWidth=r*.055;ctx.beginPath();ctx.moveTo(-w*.55,h*.35);ctx.lineTo(-w*.38,-h*.25);ctx.lineTo(0,-h*.62);ctx.lineTo(w*.48,-h*.18);ctx.lineTo(w*.55,h*.38);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()};
  if(form==="quadruped"){
    const jump=lunge*r*.2;
    if(enemy.type==="alpha"){
      for(let i=0;i<7;i++)plate(r*(.48-i*.16),-r*(.33+.11*Math.sin(i*.55)),r*.36,r*(.55-i*.04),-.55+sway+lunge*.34);
      for(const side of [-1,1])horn(r*(.71+lunge*.22),-r*.2,r*.52,-2+side*.34+sway,"#ffe697",.12);
    }
    ctx.strokeStyle=dark;ctx.lineWidth=r*.13;ctx.beginPath();ctx.moveTo(-r*.55,0);ctx.quadraticCurveTo(-r*(1.05+seed*.2),-r*.4,-r*(1.35+seed*.4),-r*.12+sway*r);ctx.stroke();
    for(let k=0;k<4;k++)creatureLimb((k<2?r*.34:-r*.4),k%2?r*.12:-r*.1,r*(.55+(seed-.5)*.18),k<2?Math.PI/2:Math.PI/2,limbSwing*(k%2?-1:1)+(k<2?lunge*.55:0),light,r*.105);
    body(-r*.05,jump,r*(.66+seed*.15),r*(.32+seed*.06),-.05);
    ctx.save();ctx.translate(r*(.42+lunge*.22),-jump*.2);body(r*.34,-r*.08,r*.33,r*.21,-.1);
    ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(r*.42,-r*.01);ctx.lineTo(r*.82,-r*.11);ctx.lineTo(r*.65,r*(.12+lunge*.28));ctx.lineTo(r*.37,r*.12);ctx.closePath();ctx.fill();
    for(let i=0;i<3;i++){ctx.fillStyle=light;ctx.beginPath();ctx.moveTo(r*(.45+i*.1),r*.02);ctx.lineTo(r*(.5+i*.1),r*(.13+lunge*.15));ctx.lineTo(r*(.42+i*.1),r*.08);ctx.fill()}eye(r*.55,-r*.2,.065);ctx.restore();
    for(let i=0;i<3;i++)plate(-r*.34+i*r*.28,-r*(.29+(i===1?.05:0)),r*.23,r*.27,-.2);
    horn(r*.45,-r*.2,r*(.3+seed*.2),-1.9); if(seed>.48)horn(r*.62,-r*.18,r*.24,-2.15,light,.06);
  } else if(form==="winged"){
    const flap=limbSwing*r*.75+attack*r*.28;
    body(-r*.12,r*.03,r*.52,r*.26);
    for(const side of [-1,1]){ctx.fillStyle=base;ctx.strokeStyle=ink;ctx.lineWidth=r*.07;ctx.beginPath();ctx.moveTo(-r*.12,side*r*.03);ctx.quadraticCurveTo(r*.1,side*(r*.48+flap),r*(.35+seed*.4),side*(r*.88+flap));ctx.lineTo(r*.26,side*(r*.34+flap*.35));ctx.lineTo(-r*.37,side*r*.18);ctx.closePath();ctx.fill();ctx.stroke();for(let j=1;j<=3;j++){ctx.strokeStyle=light;ctx.lineWidth=r*.035;ctx.beginPath();ctx.moveTo(-r*.12,side*r*.06);ctx.lineTo(r*(.05+j*.1),side*(r*(.22+j*.15)+flap*.45));ctx.stroke()}}
    ctx.fillStyle=light;ctx.beginPath();ctx.moveTo(r*.2,-r*.18);ctx.lineTo(r*(.66+seed*.28),-r*.17);ctx.lineTo(r*.98,0);ctx.lineTo(r*.58,r*.12);ctx.lineTo(r*.22,r*.08);ctx.closePath();ctx.fill();eye(r*.62,-r*.09,.055);
    horn(r*.45,-r*.16,r*.3,-2.1,light,.065);
    for(let k=0;k<2;k++)creatureLimb(-r*.16+k*r*.36,r*.12,r*.38,Math.PI/2,limbSwing*(k?-1:1),light,r*.07,true);
    ctx.strokeStyle=dark;ctx.lineWidth=r*.07;ctx.beginPath();ctx.moveTo(-r*.52,0);ctx.quadraticCurveTo(-r*.95,r*.34,-r*(1.25+seed*.3),r*.1);ctx.stroke();
  } else if(form==="arthropod"){
    const legs=seed>.56?8:6;
    for(let k=0;k<legs;k++){const side=k%2?-1:1,row=Math.floor(k/2),x=-r*.42+row*r*.24;creatureLimb(x,side*r*.08,r*(.55+seed*.12),side*(.48+row*.27),limbSwing+(k%3===0?attack*.65:0),light,r*.07,true)}
    body(-r*.32,0,r*.4,r*.32,-.06);
    ctx.fillStyle=dark;ctx.beginPath();ctx.ellipse(r*.32,-r*.02,r*.35,r*.27,-.1,0,Math.PI*2);ctx.fill();plate(-r*.32,-r*.05,r*.53,r*.48,0);
    for(let k=0;k<Math.round(3+seed*3);k++)plate(-r*.7+k*r*.2,-r*.26,r*.19,r*.26,-.25);
    ctx.strokeStyle=light;ctx.lineWidth=r*.055;for(let side of [-1,1]){ctx.beginPath();ctx.moveTo(r*.46,side*r*.03);ctx.quadraticCurveTo(r*.76,side*r*.38,r*(.8+lunge*.5),side*r*(.52+attack*.4));ctx.stroke()}
    eye(r*.5,-r*.12,.05);horn(r*.5,-r*.2,r*.37,-2.4,light,.05);
  } else if(form==="shell"){
    for(let k=0;k<4;k++)creatureLimb(-r*.45+(k%2)*r*.9,k<2?-r*.12:r*.14,r*.58,k<2?-1:1,limbSwing*(k%2?-1:1)+attack*.22,light,r*.12);
    body(-r*.12,0,r*.76,r*.55);
    ctx.fillStyle=dark;ctx.strokeStyle=ink;ctx.lineWidth=r*.08;ctx.beginPath();ctx.ellipse(-r*.12,-r*.11,r*.66,r*.48,0,Math.PI,Math.PI*2);ctx.lineTo(r*.54,r*.08);ctx.quadraticCurveTo(-r*.13,r*.42,-r*.78,r*.08);ctx.closePath();ctx.fill();ctx.stroke();
    for(let k=0;k<5;k++)plate(-r*.58+k*r*.23,-r*.28,r*.25,r*.31,0);
    ctx.save();ctx.translate(r*(.5+lunge*.24),0);body(r*.33,-r*.04,r*.28,r*.19);eye(r*.47,-r*.13,.05);for(let side of [-1,1])horn(r*.38,side*r*.02,r*.17,-2.2+side*.25,light,.05);ctx.restore();
    if(attack>.55&&attack<.78){ctx.strokeStyle=light;ctx.lineWidth=r*.1;ctx.beginPath();ctx.moveTo(r*.55,r*.25);ctx.lineTo(r*1.2,r*.34);ctx.stroke()}
  } else if(form==="serpent"){
    for(let k=0;k<7;k++){const t=k/6,x=-r*1.02+t*r*1.7,y=Math.sin(p*.42+t*4+seed*5)*r*(.1+t*.15);ctx.fillStyle=k%2?base:light;ctx.strokeStyle=dark;ctx.lineWidth=r*.045;ctx.beginPath();ctx.ellipse(x,y,r*(.24-t*.1),r*(.2-t*.06),0,0,Math.PI*2);ctx.fill();ctx.stroke()}
    ctx.save();ctx.translate(r*(.62+lunge*.33),Math.sin(p*.6)*r*.08);body(r*.35,0,r*.34,r*.23);eye(r*.5,-r*.11,.055);ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(r*.52,r*.04);ctx.lineTo(r*.91,r*.09);ctx.lineTo(r*.56,r*(.17+attack*.18));ctx.fill();horn(r*.32,-r*.19,r*.31,-2.25,light,.06);ctx.restore();
    for(let i=0;i<3;i++)plate(-r*.26+i*r*.3,-r*.16,r*.2,r*.23,-.1);
  } else if(form==="fish"){
    body(-r*.02,0,r*.77,r*.39,0);
    ctx.fillStyle=light;ctx.strokeStyle=dark;ctx.lineWidth=r*.065;ctx.beginPath();ctx.moveTo(-r*.65,0);ctx.lineTo(-r*(1.35+seed*.25),-r*.48);ctx.lineTo(-r*1.22,r*.02);ctx.lineTo(-r*(1.36+seed*.25),r*.46);ctx.closePath();ctx.fill();ctx.stroke();
    for(let side of [-1,1]){ctx.fillStyle=base;ctx.beginPath();ctx.moveTo(-r*.12,side*r*.12);ctx.lineTo(r*.33,side*r*(.58+attack*.2));ctx.lineTo(r*.51,side*r*.12);ctx.closePath();ctx.fill();ctx.stroke()}
    ctx.beginPath();ctx.moveTo(-r*.24,-r*.27);ctx.lineTo(r*.1,-r*.66);ctx.lineTo(r*.44,-r*.23);ctx.closePath();ctx.fill();ctx.stroke();
    for(let g=0;g<3;g++){ctx.strokeStyle=light;ctx.lineWidth=r*.04;ctx.beginPath();ctx.arc(r*.2,-r*.01,r*(.19+g*.08),-.65,.65);ctx.stroke()}
    eye(r*.55,-r*.1,.065);ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(r*.55,r*.08);ctx.lineTo(r*.96,r*.12);ctx.lineTo(r*.59,r*(.21+lunge*.18));ctx.fill();
  } else if(form==="manta"){
    const flap=limbSwing*r*.8+attack*r*.3;
    ctx.fillStyle=base;ctx.strokeStyle=ink;ctx.lineWidth=r*.07;ctx.beginPath();ctx.moveTo(-r*.48,0);ctx.quadraticCurveTo(-r*1.0,-r*(.22+flap),-r*1.65,-r*(.62+flap));ctx.quadraticCurveTo(-r*1.28,r*.18,-r*.58,r*.34);ctx.lineTo(-r*.2,r*.16);ctx.lineTo(r*.2,r*.18);ctx.quadraticCurveTo(r*1.18,r*.1,r*1.62,-r*(.6+flap));ctx.quadraticCurveTo(r*1.1,-r*.2,r*.48,-r*.25);ctx.closePath();ctx.fill();ctx.stroke();
    for(let side of [-1,1])for(let k=1;k<=4;k++){ctx.strokeStyle=light;ctx.lineWidth=r*.035;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(side*r*k*.17,side*r*.08,side*r*(.36+k*.31),-side*r*(.18+k*.11+flap*.5));ctx.stroke()}
    ctx.fillStyle=light;ctx.beginPath();ctx.moveTo(r*.3,-r*.16);ctx.lineTo(r*.83,-r*.18);ctx.lineTo(r*1.1,0);ctx.lineTo(r*.74,r*.14);ctx.lineTo(r*.3,r*.09);ctx.closePath();ctx.fill();eye(r*.66,-r*.09,.05);
    ctx.strokeStyle=dark;ctx.lineWidth=r*.09;ctx.beginPath();ctx.moveTo(-r*.48,0);ctx.quadraticCurveTo(-r*.88,r*.45,-r*(1.35+seed*.4),r*.64);ctx.stroke();
  } else if(form==="crab"){
    body(-r*.16,0,r*.53,r*.4,0);
    for(let k=0;k<4;k++)for(let side of [-1,1])creatureLimb(-r*.42+k*r*.2,side*r*.1,r*.55,side*(.48+k*.2),limbSwing*(k%2?-1:1),light,r*.08);
    for(let side of [-1,1]){const pinch=attack>.4&&attack<.8?-.5:0;ctx.strokeStyle=dark;ctx.lineWidth=r*.14;ctx.beginPath();ctx.moveTo(r*.18,side*r*.1);ctx.lineTo(r*.55,side*r*.42);ctx.lineTo(r*(.9+lunge*.2),side*r*(.38+pinch));ctx.stroke();ctx.fillStyle=light;ctx.beginPath();ctx.moveTo(r*(.82+lunge*.2),side*r*.35);ctx.lineTo(r*1.18,side*r*.22);ctx.lineTo(r*1.1,side*r*.5);ctx.closePath();ctx.fill();horn(r*.42,side*r*.32,r*.2,-1.2,light,.08)}
    for(let k=0;k<4;k++)plate(-r*.45+k*r*.2,-r*.2,r*.2,r*.24,-.2);eye(r*.38,-r*.15,.05);
  } else if(form==="cephalopod"){
    ctx.fillStyle=base;ctx.strokeStyle=ink;ctx.lineWidth=r*.07;ctx.beginPath();ctx.ellipse(r*.2,-r*.23,r*.42,r*.46,-.25,0,Math.PI*2);ctx.fill();ctx.stroke();
    for(let k=0;k<8;k++){const angle=Math.PI*.65+k*Math.PI*.105;const len=r*(.95+((k+Math.floor(seed*5))%3)*.12);const ex=r*.05+Math.cos(angle)*len,ey=r*.06+Math.sin(angle)*len;ctx.strokeStyle=ink;ctx.lineWidth=r*.11;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(Math.cos(angle)*len*.55,Math.sin(angle)*len*.55+Math.sin(p+k)*r*.08,ex+lunge*r*.2,ey);ctx.stroke();ctx.strokeStyle=light;ctx.lineWidth=r*.055;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(Math.cos(angle)*len*.55,Math.sin(angle)*len*.55+Math.sin(p+k)*r*.08,ex+lunge*r*.2,ey);ctx.stroke();for(let s=1;s<=3;s++){ctx.fillStyle=light;ctx.beginPath();ctx.arc(ex*(s/4),ey*(s/4),r*.035,0,Math.PI*2);ctx.fill()}}
    eye(r*.37,-r*.36,.06);
  } else if(form==="mycelial"){
    for(let k=0;k<5;k++)creatureLimb(-r*.4+k*r*.18,r*.12,r*(.48+seed*.15),Math.PI/2+(k-2)*.45,limbSwing+k*.4+attack*.4,light,r*.07);
    ctx.strokeStyle=dark;ctx.lineWidth=r*.16;ctx.beginPath();ctx.moveTo(0,r*.12);ctx.quadraticCurveTo(r*.16,-r*.18,r*.35,-r*.5);ctx.stroke();
    ctx.fillStyle=base;ctx.strokeStyle=ink;ctx.lineWidth=r*.07;ctx.beginPath();ctx.ellipse(r*.38,-r*.56,r*(.4+seed*.16),r*(.22+seed*.08),-.1,Math.PI,Math.PI*2);ctx.quadraticCurveTo(r*.68,-r*.28,r*.16,-r*.34);ctx.closePath();ctx.fill();ctx.stroke();
    for(let k=0;k<4;k++){ctx.fillStyle=light;ctx.beginPath();ctx.arc(r*(.1+k*.16),-r*(.57+Math.sin(k+seed)*.05),r*.045,0,Math.PI*2);ctx.fill()}
    eye(r*.46,-r*.47,.05);for(let k=0;k<3;k++)horn(r*.2+k*r*.12,-r*.67,r*.22,-2.0+k*.28,light,.045);
  } else if(form==="biped"||form==="skeleton"){
    const torsoY=-r*(.12+sway*.48-lunge*.16);
    if(enemy.type==="tharok"){
      for(const side of [-1,1]){
        const a=-1.8+side*.63+sway+lunge*.52;
        horn(r*.3,torsoY-r*.44,r*.55,a,light,.12);
        horn(r*(.3+.32*Math.cos(a)),torsoY-r*.44+r*.32*Math.sin(a),r*.21,a+side*.7,light,.06);
        const shoulder=r*(.12+side*.16), elbow=shoulder+r*(.25+lunge*.19);
        const bend=torsoY+r*(.22+side*sway-lunge*.26);
        horn(shoulder,torsoY-r*.12,Math.hypot(elbow-shoulder,bend-torsoY+r*.12),Math.atan2(bend-torsoY+r*.12,elbow-shoulder),base,.16);
        creatureLimb(elbow,bend,r*.53,.85-lunge*1.18,side*limbSwing,light,r*.13);
      }
    }
    for(let s of [-1,1])creatureLimb(-r*.2+s*r*.2,r*.12,r*.68,Math.PI/2+s*.12,limbSwing*(s>0?-1:1),light,r*.11);
    body(-r*.12,torsoY,r*.42,r*.47,0);
    if(enemy.type!=="tharok")for(let s of [-1,1]){creatureLimb(-r*.35,torsoY-r*.12,r*.58,s<0?-.65:1.05,limbSwing+(s>0?attack*.9:0),light,r*.095);horn(-r*.12,torsoY+r*.34,r*.21,s<0?.4:2.6,light,.055)}
    if(form==="skeleton")for(let k=0;k<5;k++){ctx.strokeStyle=light;ctx.lineWidth=r*.045;ctx.beginPath();ctx.ellipse(-r*.12,torsoY-r*.2+k*r*.12,r*.29,r*.12,0,0,Math.PI*2);ctx.stroke()}
    ctx.fillStyle=light;ctx.beginPath();ctx.ellipse(r*.28,-r*.47,r*.25,r*.2,0,0,Math.PI*2);ctx.fill();eye(r*.39,-r*.48,.055);
    horn(r*.25,-r*.58,r*.28,-2.1,light,.06);
  } else if(form==="colossus"){
    body(-r*.12,-r*.15,r*.66,r*.54,0);
    for(let s of [-1,1]){creatureLimb(-r*.48,r*.08,r*.84,Math.PI/2+s*.08,limbSwing*(s>0?-1:1),light,r*.17,false);creatureLimb(r*.22,-r*.36,r*.7,s<0?-.8:.95,limbSwing+(s>0?attack*.8:0),light,r*.2,false)}
    ctx.fillStyle=base;ctx.strokeStyle=ink;ctx.lineWidth=r*.09;ctx.beginPath();ctx.ellipse(r*.4,-r*.63,r*.32,r*.27,0,0,Math.PI*2);ctx.fill();ctx.stroke();
    for(let k=0;k<4;k++)plate(-r*.48+k*r*.25,-r*.38,r*.28,r*.35,-.1);
    eye(r*.52,-r*.68,.06);horn(r*.23,-r*.82,r*.3,-2.2,light,.1);horn(r*.48,-r*.82,r*.22,-1.8,light,.08);
    if(attack>.55&&attack<.82){ctx.strokeStyle=light;ctx.lineWidth=r*.2;ctx.beginPath();ctx.moveTo(r*.5,-r*.1);ctx.lineTo(r*1.25,r*.08);ctx.stroke()}
  } else {
    // Compact segmented larva with hooked mouth and many short gripping prolegs.
    for(let k=0;k<7;k++){const x=-r*.82+k*r*.23,y=Math.sin(p*.45+k*.7)*r*.11;ctx.fillStyle=k%2?base:light;ctx.strokeStyle=dark;ctx.lineWidth=r*.05;ctx.beginPath();ctx.ellipse(x,y,r*(.25+(6-k)*.012),r*(.22+(6-k)*.01),0,0,Math.PI*2);ctx.fill();ctx.stroke();if(k%2===0)creatureLimb(x,y+r*.11,r*.3,Math.PI/2,limbSwing+k*.3,light,r*.06,true)}
    ctx.save();ctx.translate(lunge*r*.25,0);ctx.fillStyle=base;ctx.beginPath();ctx.ellipse(r*.79,-r*.08,r*.27,r*.22,0,0,Math.PI*2);ctx.fill();eye(r*.86,-r*.18,.045);horn(r*.91,r*.04,r*.23,.7,light,.05);ctx.restore();
  }
  // Independent joint tracks for paired horns, feelers, fins and tails.
  const flick=Math.sin(p*1.3)*.13, reach=.3+seed*.18;
  if(trait==="sting"){
    let x=-r*.54,y=0;
    for(let i=0;i<6;i++){
      const a=3.45+i*.59+flick+lunge*.52;
      horn(x,y,r*.21,a,i===5?light:base,.13-i*.014);
      x+=Math.cos(a)*r*.21;y+=Math.sin(a)*r*.21;
    }
  }else if(["ridge","crystal","fan","crest"].includes(trait)){
    const count={ridge:6,crystal:3,fan:5,crest:2}[trait];
    for(let i=0;i<count;i++){
      const u=i/(count-1),wave=Math.sin(p+i*.7);
      plate(r*((trait==="crest"?.48:-.55)+u*.52),-r*.27,
        r*(trait==="fan"?.35:.22),r*(reach+.14*wave+.28*lunge+(trait==="crystal"?.22:0)),
        -.7+u*.63+flick+lunge*.5);
    }
  }else if(trait==="curl"){
    ctx.strokeStyle=light;ctx.lineWidth=r*.12;
    ctx.beginPath();ctx.arc(r*.54,-r*.18,r*(.23+seed*.08),-.4+lunge,5+flick);ctx.stroke();
  }else if(trait){
    for(const side of [-1,1]){
      const a={rack:-1.7+side*.5,feelers:side*.68,whisker:side*.35,tusk:-.52+side*.26}[trait]+flick+side*lunge*.46;
      const x=r*.56,y=side*r*.16;
      horn(x,y,r*reach,a,light,trait==="tusk"?.13:.054);
      if(trait!=="tusk"){
        const tipX=x+r*reach*Math.cos(a),tipY=y+r*reach*Math.sin(a);
        horn(tipX,tipY,r*.25,a+side*(.38+flick*2),light,.038);
        if(trait==="rack")horn(tipX,tipY,r*.22,a-side*.68,light,.05);
      }
    }
  }
  if(enemy.meleeTarget&&attack>.58&&attack<.78&&!appSettings.reducedMotion){ctx.globalAlpha=.68;ctx.strokeStyle=light;ctx.lineWidth=Math.max(1,r*.09);ctx.beginPath();ctx.arc(r*.58,0,r*.46,-.85,.48);ctx.stroke();ctx.globalAlpha=1}
  ctx.restore();
}

// Per-creature phase stays out of saves and never consumes combat randomness.
const healerPhases = new WeakMap();
let healerSequence = 0;
function drawHealingAura(enemy, radius) {
  if (!enemy.healer || enemy.dead || enemy.hp <= 0) return;
  if (!healerPhases.has(enemy)) healerPhases.set(enemy, (++healerSequence * .618034) % 1);
  const quiet = appSettings.reducedMotion;
  const time = state.gameTime / 2.4 + healerPhases.get(enemy);
  const rise = radius * 6;
  const scale = Math.max(4.5, Math.min(7, radius * .4));
  ctx.save();
  ctx.shadowColor = "#20ef78";
  ctx.shadowBlur = 5;
  for (let i = 0; i < (quiet ? 2 : 4); i++) {
    const side = i % 2 ? 1 : -1;
    const t = quiet ? .34 : (time + i * .25) % 1;
    const drift = quiet ? 0 : Math.sin(t * 7 + i * 2.3) * .31 + Math.sin(t * 13 + i) * .09;
    const x = radius * (side * (1.32 - .72 * t) + drift);
    const y = -rise * t;
    const r = scale * (quiet ? 1 : .74 + .36 * Math.sin(Math.PI * t));
    ctx.save();
    ctx.translate(x,y);
    ctx.globalAlpha = quiet ? .6 : .78 * Math.min(1,t/.16,(1-t)/.38);
    ctx.fillStyle = i % 2 ? "#78ffa4" : "#41ff83";
    ctx.beginPath();
    if (i % 2) {
      // Two arcs share their tips, leaving the crescent's opening transparent.
      ctx.arc(0,0,r,Math.PI/3,5*Math.PI/3);
      ctx.quadraticCurveTo(-1.18*r,0,.5*r,.8660254*r);
    } else {
      ctx.rect(-r,-r*.32,2*r,.64*r);
      ctx.rect(-r*.32,-r,.64*r,2*r);
    }
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
function drawEnemies() {
  // Draw all ground projections before any creature so they never darken a neighbour.
  for(const e of state.enemies)if(e.air && !e.dead)drawFlightShadow(e);
  state.enemies.forEach(e => {
    ctx.save(); ctx.translate(e.x, enemyVisualY(e));
    if (e.portalEmpowered) { ctx.shadowColor = "#dfff55"; ctx.shadowBlur = 20; }
    const articulatedSarmTypes = ["aurex","rollox","cindervane","pyrewolf","broodjaw","ossivar","lumidrake"];
    const articulated = PLANET.id === "sarm" && articulatedSarmTypes.includes(e.type);
    if (articulated) {
      ctx.restore();
      if (e.type === "aurex") drawAurex(e); else drawSarmCreature(e);
      ctx.save(); ctx.translate(e.x, enemyVisualY(e));
      if (e.portalEmpowered) { ctx.shadowColor = "#dfff55"; ctx.shadowBlur = 20; }
    } else {
      ctx.restore();
      drawProceduralCreature(e);
      ctx.save(); ctx.translate(e.x, enemyVisualY(e));
    }
    ctx.shadowBlur = 0;
    if (e.meleeTarget && !appSettings.reducedMotion) {
      const strike = Math.max(0, Math.min(1, 1 - (e.guardCooldown ?? .65) / .9));
      ctx.globalAlpha = .72 * (1 - strike);
      ctx.strokeStyle = e.hit > 0 ? "#fff2c8" : "#ffcf87";
      ctx.lineWidth = Math.max(2, Math.min(5, size * .075));
      ctx.beginPath(); ctx.arc(0, 0, size * .48, -.82 + strike * .35, .36 + strike * .35); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    const artRadius = enemyVisualRadius(e), roadRadius = enemyRoadRadius(e);
    if (e.healer) drawHealingAura(e, artRadius);
    if ((e.freeze || 0) > 0 && !e.air) {
      const frost = Math.min(1, e.freeze / 4);
      ctx.save(); ctx.globalAlpha = .38 + frost * .34; ctx.fillStyle = "#a9f4ff"; ctx.shadowColor = "#86eaff"; ctx.shadowBlur = 9;
      ctx.beginPath(); ctx.moveTo(-artRadius * .76, artRadius * .18); ctx.lineTo(artRadius * .76, artRadius * .18); ctx.lineTo(artRadius * .58, artRadius * .82); ctx.lineTo(-artRadius * .58, artRadius * .82); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = .8; ctx.strokeStyle = "#e2fdff"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-artRadius * .38, artRadius * .34); ctx.lineTo(-artRadius * .08, artRadius * .72); ctx.lineTo(artRadius * .18, artRadius * .48); ctx.lineTo(artRadius * .43, artRadius * .78); ctx.stroke(); ctx.restore();
    }
    const aurex = e.type === "aurex";
    const outlineRadius = Math.max(3, Math.min(artRadius * 1.5, roadRadius - 3));
    if (e.boss) { ctx.strokeStyle = "#fff3b0"; ctx.lineWidth = 2.5; ctx.beginPath(); if (aurex) ctx.ellipse(0, 0, outlineRadius, outlineRadius * .72, 0, 0, Math.PI * 2); else ctx.arc(0, 0, outlineRadius, 0, Math.PI * 2); ctx.stroke(); }
    if (e.special) { ctx.strokeStyle = "#ff9f6b"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, Math.max(2, outlineRadius - 2), 0, Math.PI * 2); ctx.stroke(); }
    if (e.portalEmpowered) { ctx.strokeStyle = "#eaff72"; ctx.lineWidth = 2.2; ctx.shadowColor = "#dfff55"; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(0, 0, Math.max(2, outlineRadius - 4), 0, Math.PI * 2); ctx.stroke(); ctx.shadowBlur = 0; }
    if (e === state.selectedEnemy) { ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, Math.max(2, outlineRadius - 1), 0, Math.PI * 2); ctx.stroke(); }
    const ratio = Math.max(0, e.hp / e.maxHp || e.hp / ENEMIES[e.type].hp);
    const barWidth = Math.min(artRadius * 2, roadRadius * 1.05), barY = -roadRadius + 14;
    if (e.shieldCarrier) { const shieldRatio = Math.max(0, e.shieldHp / e.shieldMax); ctx.fillStyle = "#06212c"; ctx.fillRect(-barWidth / 2, barY - 4, barWidth, 3); ctx.fillStyle = "#7fefff"; ctx.fillRect(-barWidth / 2, barY - 4, barWidth * shieldRatio, 3); }
    ctx.fillStyle = "#260d0a"; ctx.fillRect(-barWidth / 2, barY, barWidth, 4); ctx.fillStyle = "#82ff98"; ctx.fillRect(-barWidth / 2, barY, barWidth * ratio, 4);
    ctx.restore();
  });
}
function drawRallyFlag(){
  const t=flagOwner();if(!t)return;
  const placing=state.flagTower===t;
  const p=placing && state.flagPoint ? flagPreview(t,state.flagPoint) : flagButton(t);
  const spot=p || state.flagPoint;
  const color=p?"#72ffcd":"#ff7278";
  ctx.save();ctx.translate(spot.x,spot.y);
  ctx.shadowBlur=8;ctx.shadowColor=color;
  ctx.fillStyle="#071c2f";ctx.strokeStyle=color;ctx.lineWidth=1.6;
  ctx.beginPath();ctx.arc(0,0,16,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.shadowBlur=0;ctx.strokeStyle="#ecffff";ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(-5,9);ctx.lineTo(-5,-9);ctx.stroke();
  ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-4,-9);ctx.lineTo(10,-5);ctx.lineTo(-4,1);ctx.fill();
  ctx.restore();
}
function drawGuardUnits() {
  if(state.gameOver || state.health<=0)return;
  state.towers.filter(tower => tower.type === "outpost").forEach(tower => (tower.guards || []).filter(guard => guard.station && guard.hp > 0).forEach(guard => {
    const {x,y,heading}=guard;
    const health = Math.max(0, guard.hp / guard.maxHp), sizePx = 21;
    const detailed = window.StructureArt?.drawGuard(ctx, x, y, state.gameTime, sizePx, "#59686a", heading, guard.id || 0);
    if (!detailed) {
      ctx.save(); ctx.translate(x, y); ctx.fillStyle = "#d6ff9c"; ctx.strokeStyle = "#24462a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#23452d"; ctx.font = "bold 10px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("⚔", 0, 1); ctx.restore();
    }
    ctx.save(); ctx.translate(x, y);
    if ((guard.strike || 0) > 0) { const strike = Math.min(1, guard.strike / .24); ctx.globalAlpha = strike; ctx.strokeStyle = "#efffb3"; ctx.shadowColor = "#d6ff9c"; ctx.shadowBlur = 8; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 13, -1.2, .8); ctx.stroke(); ctx.shadowBlur = 0; }
    ctx.fillStyle = "#15251a"; ctx.fillRect(-8, -17, 16, 3); ctx.fillStyle = "#baff85"; ctx.fillRect(-8, -17, 16 * health, 3); ctx.restore();
  }));
}
// Görsel lav mevcut patlama/yanma hasarına ek hasar vermez.
function drawLavaVisuals() {
  state.effects.forEach(effect => {
    if (effect.kind !== "lava" || !visibleImpact(effect) || effect.life <= 0) return;
    const age = effect.duration - effect.life;
    const fade = Math.min(1, effect.life / .3, age / .08 + .25);
    ctx.save();
    effect.routeCells.forEach((cell, index) => {
      const tier = effect.visualLevel || 1;
      ctx.save(); hexPath(cell.x, cell.y); ctx.clip();
      ctx.globalAlpha = .88 * fade; ctx.fillStyle = "#9c2410";
      ctx.fillRect(cell.x - size, cell.y - size, size * 2, size * 2);
      // Sabit sayıda akış ve kabarcık; parçacık/zamanlayıcı oluşturulmaz.
      const phase = age * 4 + index * 1.7;
      for (let vein = 0; vein < 3; vein++) {
        ctx.beginPath();
        for (let step = 0; step <= 6; step++) {
          const x = cell.x - size + step * size / 3;
          const y = cell.y + (vein - 1) * size * .45 + Math.sin(phase + step * .9 + vein) * size * .13;
          if (!step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = vein === 1 ? "#ffdd68" : "#ff7324";
        ctx.globalAlpha = (.6 + Math.sin(phase + vein) * .15) * fade;
        ctx.lineWidth = (vein === 1 ? 3 : 6) * (1 + (tier - 1) * .18); ctx.stroke();
        const bubblePhase = (age * 1.2 + vein * .31 + index * .17) % 1;
        ctx.globalAlpha = (1 - bubblePhase) * fade; ctx.fillStyle = "#ffbe42";
        ctx.beginPath(); ctx.arc(cell.x + Math.sin(index + vein * 2) * size * .5, cell.y + (vein - 1) * size * .4, 1.5 + bubblePhase * 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });
    ctx.restore();
  });
}
// Öncü Saldırı Karakolunun zehri yalnızca çizim katmanında yaşar; ek
// parçacık, zamanlayıcı veya hasar kaydı üretmez. Gerçek zehir/kanama etkisi
// update() içindeki outpostAffectsEnemy() kuralından gelir.
function drawOutpostPoisonZones() {
  const outposts = state.activeOutposts.length ? state.activeOutposts : RESOURCE_CENTERS.filter(center => center.type === "outpost" && centerLevel(center) > 0);
  if (!outposts.length || !path.length) return;
  outposts.forEach((center, centerIndex) => {
    const originCell = cellMap.get(key(center.q, center.r));
    if (!originCell) return;
    path.filter(cell => distance(cell, originCell) <= outpostRange(center) + size * .18).forEach((cell, cellIndex) => {
      const phase = state.gameTime * 2.2 + centerIndex * 1.7 + cellIndex * .81, pulse = .56 + Math.sin(phase) * .18;
      ctx.save(); hexPath(cell.x, cell.y, size - 5); ctx.clip();
      ctx.globalAlpha = .075 * pulse; ctx.fillStyle = "#b5ff65"; ctx.fillRect(cell.x - size, cell.y - size, size * 2, size * 2);
      ctx.globalAlpha = .32 * pulse; ctx.strokeStyle = "#a9ff76"; ctx.lineWidth = 1.4; ctx.setLineDash([5, 8]); ctx.lineDashOffset = -state.gameTime * 12 - cellIndex * 4;
      ctx.beginPath(); ctx.arc(cell.x, cell.y, size * (.25 + (cellIndex % 3) * .09), phase, phase + Math.PI * 1.2); ctx.stroke();
      ctx.restore();
    });
  });
}
// Cosmetic only. Keep the simulation's impact clock.
function drawAegisFlight(p, target, track, progress) {
  const n=p.level||1, quiet=appSettings.reducedMotion;
  const t=progress, scale=.78+n*.21;
  const vx=target.x-p.x, vy=enemyVisualY(target)-p.y;
  const d=Math.hypot(vx,vy), a=Math.atan2(vy,vx);
  const edge=Math.min(.35,enemyVisualRadius(target)/(d||1));
  const dx=vx*(1-edge),dy=vy*(1-edge);
  if(!track.startPoint){
    const reach=Math.min(size*.37,d*.36), side=size*.14;
    track.startPoint={x:reach*Math.cos(a)-side*Math.sin(a),y:reach*Math.sin(a)+side*Math.cos(a)};
    track.smoke=[];
  }
  const start=track.startPoint, lift=quiet?0:Math.min(d*.23,18+n*6);
  const u=t*(.65+.35*t);
  const x=start.x+(dx-start.x)*u, y=start.y+(dy-start.y)*u-4*lift*u*(1-u);
  const angle=Math.atan2(dy-start.y-4*lift*(1-2*u),dx-start.x);
  ctx.save();
  ctx.translate(p.x,p.y);
  if(!quiet){
    const trail=track.smoke;
    if(!trail.length || t-trail[trail.length-1].t>=.022){
      trail.push({x:x-6*scale*Math.cos(angle),y:y-6*scale*Math.sin(angle),t});
    }
    for(let i=0;i<trail.length;i++){
      const puff=trail[i], age=(t-puff.t)/(.32+n*.13);
      if(age>=1)continue;
      ctx.globalAlpha=.48*(1-age);
      ctx.fillStyle=i%3?"#e1e6e6":"#8494a4";
      ctx.beginPath();
      ctx.arc(puff.x+Math.sin(i*4)*age*5,puff.y-age*9,(2+age*6)*scale,0,Math.PI*2);
      ctx.fill();
    }
  }
  ctx.globalAlpha=1;
  ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);ctx.translate(-9,0);
  const shape=(color,points)=>{
    ctx.fillStyle=color;ctx.beginPath();
    for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
    ctx.closePath();ctx.fill();
  };
  const plume=10+4*n+(quiet?0:Math.sin(t*47)*2);
  ctx.shadowColor="#ff7121";ctx.shadowBlur=4+n;
  shape("#ff571c",[-5,-2.2,-10,-2.8,-6-plume,0,-10,2.8,-5,2.2]);
  shape("#ffda51",[-6,-1.9,-6-plume*.74,0,-6,1.9]);
  shape("#fffcea",[-6,-1.2,-6-plume*.42,0,-6,1.2]);
  ctx.shadowBlur=0;
  shape("#243749",[-7,-2.4,3,-2.4,9,0,3,2.4,-7,2.4]);
  shape("#d3e5ed",[-6,-1.8,3,-1.8,8,0,3,1.8,-6,1.8]);
  shape("#ffffff",[-6,-1.6,3,-1.6,6,-.4,-6,-.4]);
  shape("#ed5437",[3,-2,9,0,3,2]);
  for(const side of [-1,1]){
    shape("#467792",[-7,side,-8,side*(3.5+n*.5),-2,side]);
    if(n>1)shape("#7cbbd5",[-2,side,-3,side*3.5,1,side]);
  }
  if(n===3){ctx.fillStyle="#ffaf35";ctx.fillRect(1,-2,1.5,4);}
  ctx.restore();
}

function drawGarrisonBurst(p,t,n,dx,dy,unit){
  const count=4*n, quiet=appSettings.reducedMotion;
  ctx.lineCap="round";
  for(let i=0;i<count;i++){
    const u=(t-i*.52/(count-1))/(1-i*.52/(count-1));
    if(u<0||u>1||(quiet&&i>0))continue;
    const soldier=(i* (2*n-1))%(2*n);
    const x=unit*(-.36+.72* soldier/(2*n-1)), y=-unit*.22;
    const along=v=>[x+(dx-x)*v,y+(dy-y)*v];
    const tail=Math.max(0,u-Math.min(.32,(10+n*3)/(Math.hypot(dx-x,dy-y)||1)));
    ctx.shadowColor="#ff8625";ctx.shadowBlur=5;
    ctx.strokeStyle="#ff982b";ctx.lineWidth=2+n*.45;
    ctx.beginPath();ctx.moveTo(...along(tail));ctx.lineTo(...along(u));ctx.stroke();
    ctx.strokeStyle="#fffbc8";ctx.lineWidth=1.2;
    ctx.beginPath();ctx.moveTo(...along((tail+u)*.5));ctx.lineTo(...along(u));ctx.stroke();
    if(u<.3){
      ctx.fillStyle="#fff2a2";ctx.beginPath();ctx.arc(x,y,(4+n)*(1-u/.3),0,Math.PI*2);ctx.fill();
    }
  }
}
function drawHeavyShell(t,n,dx,dy,unit){
  const colors=[["#fca14c","#ffe28c"],["#3caaff","#8affff"],["#c371ff","#ffb5fa"]];
  const [shell,wake]=colors[n-1];
  const d=Math.hypot(dx,dy+.2*unit);
  ctx.translate(0,-.2*unit);ctx.rotate(Math.atan2(dy+.2*unit,dx));
  const start=Math.min(d*.6,unit*(1.01+n*.1));
  ctx.translate(start+(d-start)*t,0);
  const k=.85+.24*n;
  ctx.scale(k,k);ctx.translate(-15,0);ctx.shadowColor=shell;ctx.shadowBlur=6;
  for(let i=0;i<n+2;i++){
    const u=(i+(t*5)%1)/(n+2),r=8+u*(14+n*6);
    ctx.globalAlpha=(1-u)*.86;ctx.strokeStyle=wake;ctx.lineWidth=2.5-u;
    ctx.beginPath();ctx.ellipse(-7-u*52,0,r*.34,r,0,-1.96,1.96);ctx.stroke();
  }
  ctx.globalAlpha=1;ctx.fillStyle=shell;ctx.strokeStyle=wake;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(-12,-5);ctx.lineTo(3,-5);ctx.quadraticCurveTo(9,-5,15,0);
  ctx.quadraticCurveTo(9,5,3,5);ctx.lineTo(-12,5);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle="#344053";ctx.fillRect(-10,-5,3,10);
  ctx.fillStyle="#fffdeb";ctx.fillRect(-6,-3,11,1.7);
}
function drawTierShot(p) {
  const n=p.level||1, quiet=appSettings.reducedMotion;
  const t=Math.min(1,1-p.life/p.duration);
  const vx=p.target.x-p.x,vy=enemyVisualY(p.target)-p.y;
  const edge=Math.min(.35,enemyVisualRadius(p.target)/(Math.hypot(vx,vy)||1));
  const dx=vx*(1-edge),dy=vy*(1-edge);
  const unit=size*.82;
  ctx.save();
  ctx.translate(p.x,p.y);
  ctx.lineCap="round";
  if(p.towerType==="sniper")drawGarrisonBurst(p,t,n,dx,dy,unit);
  else if(p.towerType==="cannon")drawHeavyShell(t,n,dx,dy,unit);
  else if(p.towerType==="ice"){

    const R=Math.max(.1,Math.hypot(dx,dy)*t), spin=quiet?0:t*1.4;
    const fog=ctx.createRadialGradient(0,0,0,0,0,R);
    fog.addColorStop(0,"#e5ffff55");
    fog.addColorStop(.75,"#78cbff44");
    fog.addColorStop(1,"#acfaff12");
    ctx.fillStyle=fog;
    ctx.globalAlpha=quiet?.45:.35+.55*t;
    ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.clip();ctx.fill();
    for(let j=0;j<n;j++){
      ctx.strokeStyle=["#dbffffbb","#83d7ffbb","#ffffffcc"][j];
      ctx.lineWidth=1+j*.6;
      ctx.beginPath();
      for(let i=0;i<58;i++){
        const a=i*2.4+spin*(1+j*.25)+j, r=R*Math.sqrt((i+.5)/58);
        ctx.moveTo(r*Math.cos(a),r*Math.sin(a));
        ctx.arc(0,0,r,a,a+.025+(i%9===0?.48:.014*n));
      }
      ctx.stroke();
    }
  } else if(p.towerType==="artillery"){
    const a=Math.atan2(p.target.y-p.y,dx);
    const x=unit*(.32*Math.cos(a)-(n-1)*.095), y=unit*(-.8+.18*Math.sin(a));
    const lift=Math.min(110,28+Math.hypot(dx,dy)*.21)*(.75+.2*n);
    ctx.shadowColor="#ff541b";ctx.shadowBlur=4+n;
    for(let i=6*n;i>=0;i--){
      const u=Math.max(0,t-i*.016);
      ctx.fillStyle=i>4?"#ff6322":i?"#ffbd47":"#fffbd3";
      ctx.globalAlpha=1-i/(6*n+1);
      ctx.beginPath();ctx.arc(x+(dx-x)*u,y+(dy-y)*u-4*lift*u*(1-u),
        (2+n)*ctx.globalAlpha+.5,0,Math.PI*2);ctx.fill();
    }
  } else {
    const h=unit*.64, d=Math.hypot(dx,dy+h)*t;
    ctx.translate(0,-h);ctx.rotate(Math.atan2(dy+h,dx));
    if(p.towerType==="chain"){
      const bolt=(x,y,len,drift,count,width)=>{
        ctx.beginPath();ctx.moveTo(x,y);
        for(let i=1;i<=count;i++){
          const u=i/count;
          ctx.lineTo(x+len*u,y+drift*u+(i===count?0:Math.sin(i*37+x+Math.floor(t*6)*13)*Math.min(len*.14,4+n*3)));
        }
        ctx.strokeStyle="#9f65ff";ctx.lineWidth=width*2.4;ctx.stroke();
        ctx.strokeStyle="#edffff";ctx.lineWidth=width;ctx.stroke();
      };
      ctx.shadowColor="#8655ff";ctx.shadowBlur=4+n;
      for(let i=0;i<n*n;i++)bolt(d*(.15+.56*i/(n*n)),0,d*.19,(i%2?1:-1)*(9+n*6+i),5,.7+n*.16);
      bolt(0,0,d,0,9+n*3,1+n*.55);
    } else {
      ctx.shadowBlur=5;ctx.shadowColor="#ffb638";
      for(let i=0;i<2+n*2;i++){
        const u=1-i/(2+n*2);
        ctx.strokeStyle=["#fff3a6","#ffbf57","#fffde2"][i%n];
        ctx.lineWidth=1+n*.65;
        ctx.beginPath();ctx.ellipse(d*u-5,0,5,4+u*(9+n*7),0,-1.45,1.45);ctx.stroke();
      }
    }
  }
  ctx.restore();
}
function drawEmbers(e){
  if(appSettings.reducedMotion)return;
  const t=1-e.life/e.duration;
  ctx.save();ctx.globalAlpha=1-t;
  for(let i=0;i<7*e.visualLevel;i++){
    const a=i*2.4,r=t*(12+i%5*4+e.visualLevel*4);
    ctx.fillStyle=i%2?"#ff812e":"#fff19b";
    ctx.fillRect(e.x+r*Math.cos(a),e.y+r*Math.sin(a)*.55-42*t*(1-t),2.5,2.5);
  }
  ctx.restore();
}

// Outer flame, fuel plume, hot gas, core and stray sparks, from cool to hot tiers.
const dragonFire = [
  ["#c81916","#ff5314","#ffbb26","#fff7bc","#c7f465"],
  ["#293bea","#137cff","#33dcff","#eaffff","#aabaff"],
  ["#6516cc","#a542ff","#e49bff","#ffffff","#8eeaff"]
];
function drawFlameBreathProjectile(p) {
  const target=p.target;
  if(!p.resolved && !state.enemies.includes(target))return;
  const level=p.level||1, colors=dragonFire[level-1], quiet=appSettings.reducedMotion;
  const dx=target.x-p.x, dy=enemyVisualY(target)-p.y;
  const distanceToEdge=Math.max(0,Math.hypot(dx,dy)-enemyVisualRadius(target));
  const phase=Math.max(0,Math.min(1,1-p.life/p.duration));
  const nozzle=Math.min(size*.31,distanceToEdge*.25);
  const reach=(distanceToEdge-nozzle)*phase;
  if(reach<.01)return;
  const clock=quiet?0:state.gameTime*32/flameTimeScale+p.x*.17+p.y*.09;
  const spread=Math.min(25+level*4,reach*(.16+level*.022));
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(dy,dx));ctx.translate(nozzle,0);
  // Keep every burning fragment behind the advancing front, including at short range.
  ctx.beginPath();ctx.rect(-3,-80,reach+3,160);ctx.clip();
  const bend=u=>spread*u*(1-u)*(.7*Math.sin(u*11-clock)+.38*Math.sin(u*23-clock*1.6));
  const width=u=>2+spread*u*(1-.48*u);
  const jet=ctx.createLinearGradient(0,0,reach,0);
  jet.addColorStop(0,colors[3]);jet.addColorStop(.22,colors[2]);
  jet.addColorStop(.7,colors[1]);jet.addColorStop(1,colors[0]);
  ctx.shadowColor=colors[1];ctx.shadowBlur=quiet?0:10;
  ctx.fillStyle=jet;ctx.globalAlpha=.89;
  ctx.beginPath();
  for(const side of [1,-1])for(let i=0;i<=24;i++){
    const u=side===1?i/24:1-i/24;
    const ripple=1+.23*Math.sin(21*u-clock+side)+.12*Math.cos(39*u-clock*1.5+side);
    ctx.lineTo(reach*u,bend(u)+side*width(u)*ripple*Math.min(1,(1-u)*8));
  }
  ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  // A narrow pressure jet breaks up into rolling lobes and tapered tongues.
  for(let i=0;i<(quiet?8:20);i++){
    const u=(i*.618034+clock*.053%1+1)%1;
    const side=i%2?1:-1, radius=width(u)*(.47+.24*Math.sin(i*13+clock*.53));
    const x=reach*u, y=bend(u)+side*width(u)*(.52+.34*Math.sin(i*7+clock*.6));
    ctx.fillStyle=colors[i%3===0?0:1];ctx.globalAlpha=.55;
    ctx.beginPath();ctx.ellipse(x,y,radius*1.5,radius,side*.3,0,Math.PI*2);ctx.fill();
    const tip=Math.min(reach,x+radius*(1.9+.8*Math.cos(i+clock)));
    ctx.fillStyle=colors[i%3===0?1:2];ctx.globalAlpha=.81;
    ctx.beginPath();ctx.moveTo(x-radius,y);
    ctx.quadraticCurveTo(x,y-side*radius,tip,y+side*radius*.65);
    ctx.quadraticCurveTo(x,y+side*radius,x-radius,y);ctx.fill();
  }
  ctx.lineCap="round";
  for(const layer of [2,3]){
    ctx.strokeStyle=colors[layer];ctx.globalAlpha=.9;ctx.lineWidth=layer===2?5+level:2+level*.45;
    ctx.beginPath();
    for(let i=0;i<=16;i++){
      const u=i/16*(layer===2?.93:.62+.09*Math.sin(clock));
      ctx.lineTo(reach*u,bend(u)+u*2*Math.sin(24*u-clock));
    }
    ctx.stroke();
  }
  if(!quiet)for(let i=0;i<12;i++){
    const u=(i*.38197+clock*.079%1+1)%1, side=i%2?1:-1;
    const x=u*reach,y=bend(u)+side*width(u)*(1.15+.9*Math.sin(i*5)**2);
    ctx.strokeStyle=colors[i%5===0?4:3];ctx.lineWidth=1.35;ctx.globalAlpha=.9*(1-u*.65);
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+3+u*6,y+side*2);ctx.stroke();
  }
  ctx.restore();
}
function drawFlameImpact(e){
  const colors=dragonFire[(e.visualLevel||1)-1], age=1-e.life/e.duration;
  ctx.save();ctx.translate(e.x,e.y);ctx.globalAlpha=.72*(1-age);
  const radius=10+age*e.radius*.65;
  const glow=ctx.createRadialGradient(0,0,0,0,0,radius);
  glow.addColorStop(0,colors[3]);glow.addColorStop(.44,colors[2]);glow.addColorStop(1,colors[0]+"00");
  ctx.fillStyle=glow;ctx.fillRect(-radius,-radius,2*radius,2*radius);
  if(!appSettings.reducedMotion)for(let i=0;i<14;i++){
    const a=i*2.4, r=radius*(.63+.55*Math.sin(i*7)**2);
    ctx.fillStyle=colors[1+i%3];
    ctx.fillRect(r*Math.cos(a),r*Math.sin(a)-age*17,2,3);
  }
  ctx.restore();
}
const missileTracks=new WeakMap();
function drawHelios(p,target){
  const dx=target.x-p.x,dy=enemyVisualY(target)-p.y,d=Math.hypot(dx,dy);
  const time=appSettings.reducedMotion?0:state.gameTime;
  const scale=1+(p.level-1)*.22, hue=(160+time*210)%360;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(Math.atan2(dy,dx));ctx.lineCap="round";
  const steps=Math.max(16,Math.ceil(d/3));
  for(const strand of [-1,1,0]){
    ctx.beginPath();
    for(let i=0;i<=steps;i++){
      const u=i/steps,x=u*d,phase=x*.21-time*10;
      const y=Math.sin(Math.PI*u)*(1.6*Math.sin(phase)+strand*5.6*scale*Math.sin(phase*.76+time*4));
      ctx.lineTo(x,y);
    }
    ctx.strokeStyle=ctx.shadowColor="hsl("+((hue+strand*42+360)%360)+",100%,65%)";
    ctx.shadowBlur=strand?5:12;ctx.globalAlpha=strand?.56:.93;ctx.lineWidth=(strand?1.25:4.5)*scale;ctx.stroke();
    if(!strand){ctx.shadowBlur=0;ctx.strokeStyle="#f3ffff";ctx.lineWidth=1.45*scale;ctx.stroke();}
  }
  ctx.restore();
}
function drawProjectiles() {
  const visible=state.projectiles.filter(p=>p.life>0 && liveShotTarget(p));
  for(const p of contactsThisStep)if(state.active && !state.gameOver)visible.push(p);
  visible.forEach(p => {
    if(p.kind==="gammaBeam"){
      for(const target of p.targets)if(state.enemies.includes(target))drawHelios(p,target);
      return;
    }
    if(p.towerType==="aegis"){
      if(!missileTracks.has(p))missileTracks.set(p,{});
      return drawAegisFlight(p,p.target,missileTracks.get(p),1-p.life/p.duration);
    }
    if (p.kind === "flameBreath") return drawFlameBreathProjectile(p);
    drawTierShot(p);
  });
  for(const e of state.effects)if(e.weapon==="artillery" && visibleImpact(e))drawEmbers(e);
  state.effects.forEach(e => { if (e.kind === "lava" || !visibleImpact(e)) return; if(e.weapon==="flame")return drawFlameImpact(e); const life = e.duration || .34, intensity = e.visualLevel || 1; ctx.save(); ctx.globalAlpha = Math.min(1, e.life / life); ctx.strokeStyle = e.color; ctx.shadowColor = e.color; ctx.shadowBlur = 5 * intensity; ctx.lineWidth = 3 * (1 + (intensity - 1) * .3); ctx.beginPath(); ctx.arc(e.x, e.y-(e.airHit?12:0), e.radius * (1 - e.life / life * .25), 0, Math.PI * 2); ctx.stroke(); ctx.restore(); });
}
function drawLootChests() {
  state.lootChests.forEach(chest => {
    const scale = chest.scale || (chest.boss ? 1.7 : 1);
    const color = chest.boss ? "#a87cff" : chest.color;
    ctx.save(); ctx.translate(chest.x, chest.y); ctx.scale(scale, scale); ctx.shadowColor = color; ctx.shadowBlur = chest.boss ? 30 : 16;
    ctx.fillStyle = color; ctx.fillRect(-9, -6, 18, 13);
    ctx.fillStyle = chest.boss ? "#33205b" : "#422514"; ctx.fillRect(-9, -2, 18, 3);
    ctx.fillStyle = chest.accent || (chest.boss ? "#fff3a6" : "#fff0a3"); ctx.fillRect(-2, -6, 4, 13);
    if (chest.boss) { ctx.shadowColor = chest.accent || "#fff3a6"; ctx.shadowBlur = 13; ctx.strokeStyle = chest.accent || "#fff3a6"; ctx.lineWidth = 1.8; ctx.strokeRect(-10, -7, 20, 15); }
    ctx.shadowBlur = 0; ctx.restore();
  });
}
// Altitude is a screen-space offset only. Path position and targeting stay on the ground.
function flightPhase(enemy) {
  const seed=creatureSeed(enemy);
  return state.gameTime*(1.8+seed*.85)+(enemy.progress||0)*.72+seed*6.28;
}
function flightLift(enemy) {
  if(appSettings.reducedMotion || enemy.freeze>0)return 0;
  const phase=flightPhase(enemy);
  return .78*Math.sin(phase)+.22*Math.sin(phase*1.73+.6);
}
function enemyVisualY(enemy) {
  if(!enemy.air)return enemy.y;
  return enemy.y-Math.min(15,9+enemyVisualRadius(enemy)*.32)-flightLift(enemy)*3.6;
}
function flightBank(enemy) {
  if(!enemy.air || appSettings.reducedMotion || enemy.freeze>0)return 0;
  return .065*Math.cos(flightPhase(enemy));
}
function drawFlightShadow(enemy) {
  const lift=flightLift(enemy);
  const width=Math.min(enemyRoadRadius(enemy)*.86,enemyVisualRadius(enemy)*1.46);
  ctx.save();
  ctx.translate(enemy.x,enemy.y+size*.14);
  ctx.scale(width*(1+.09*lift),width*.39);
  ctx.globalAlpha*=.68-.14*lift;
  const shade=ctx.createRadialGradient(0,0,0,0,0,1);
  shade.addColorStop(0,"#040913");
  shade.addColorStop(.45,"rgba(4,9,19,.74)");
  shade.addColorStop(1,"rgba(4,9,19,0)");
  ctx.fillStyle=shade;
  ctx.fillRect(-1,-1,2,2);
  ctx.restore();
}
function renderCanvas2D() {
  drawBackground(); ctx.save(); ctx.translate(canvas.width / 2, canvas.height / 2); ctx.scale(state.zoom, state.zoom); ctx.translate(-canvas.width / 2 + state.camera.x, -canvas.height / 2 + state.camera.y);
  drawMap(); drawTerrainSignals(); drawLavaVisuals(); drawOutpostPoisonZones(); drawCity(); drawAimPreview(); drawBuildPreview(); drawCityBuildingPreview(); drawTowerRange(); drawGammaAuraRings(); drawOutpostRange(); drawUpgradePreview(); drawShields(); drawTowers(); drawProjectiles(); drawLootChests(); drawEnemies(); drawGuardUnits(); drawRallyFlag(); ctx.restore();
}
