// The view receives plain copies. Models, cameras and animation state never enter
// gameplay state or operation saves; installing a renderer cannot advance combat.
(() => {
  let renderer = null, nextId = 1;
  const ids = new WeakMap();
  const idFor = (object, prefix) => {
    if (!object) return null;
    if (!ids.has(object)) ids.set(object, `${prefix}-${nextId++}`);
    return ids.get(object);
  };
  const point = object => object ? { x: object.x, y: object.y } : null;
  const cellPoint = cell => cell ? { q: cell.q, r: cell.r, x: cell.x, y: cell.y } : null;
  const enemyPoint = enemy => enemy ? { id: idFor(enemy, "enemy"), x: enemy.x, y: enemy.y, air: Boolean(enemy.air), progress: enemy.progress || 0 } : null;
  function enemyAngle(enemy) {
    const route = enemy.route || [];
    const index = Math.min(Math.floor(Math.max(0, enemy.progress || 0)), Math.max(0, route.length - 2));
    const from = route[index], to = route[index + 1];
    return from && to ? Math.atan2(to.y - from.y, to.x - from.x) : 0;
  }
  function frame() {
    const selected = state.hoverTower || state.focusedTower;
    const selectionPoint = state.buildPreviewPoint || state.buildingPreviewPoint || state.aimPoint;
    const selectedCell = selectionPoint?.cell || (selectionPoint && pointToCell(selectionPoint.x, selectionPoint.y));
    const centerByKey = new Map(RESOURCE_CENTERS.map(center => [key(center.q, center.r), center]));
    const pendingKeys = new Set(state.routeSelections.map(cell => key(cell.q, cell.r)));
    const towerKeys = new Set(state.towers.map(tower => tower.cell));
    const towerView = tower => tower ? {
      id: idFor(tower, "tower"), type: tower.type, x: tower.x, y: tower.y,
      level: tower.level || 1, color: TOWER_TYPES[tower.type]?.color || "#9eefff",
      range: towerStats(tower).range, fireFlash: firingTarget(tower) ? tower.fireFlash || 0 : 0, buff: tower.buff || 0,
      target: enemyPoint(firingTarget(tower)),
      terrain: terrainBonusForTower(tower), selected: tower === selected,
    } : null;
    const selectedBuildType = state.selectedTower || null;
    const buildStats = selectedBuildType ? towerStats({ type: selectedBuildType, level: 1, terrainBonus: activeTerrainBonus(selectedCell) }) : null;
    return {
      time: state.gameTime, paused: Boolean(state.manualPaused || state.pausedForReward),
      speed: state.speedStages[state.speedIndex], active: state.active, gameOver: state.gameOver,
      wave: state.wave, planetId: PLANET.id, origin: { ...origin }, cellSize: size,
      camera: { ...state.camera }, zoom: state.zoom, canvas: { width: canvas.width, height: canvas.height },
      settings: { effects: appSettings.effects, reducedMotion: appSettings.reducedMotion },
      palette: { ...(PLANET.map.palette || {}) },
      cells: cells.map(cell => {
        const cellKey = key(cell.q, cell.r), resource = centerByKey.get(cellKey);
        return {
          ...cellPoint(cell), city: cityKeys.has(cellKey), path: pathKeys.has(cellKey), gate: gateKeys.has(cellKey),
          blocked: Boolean(cell.blocked), terrain: activeTerrainBonus(cell), pending: pendingKeys.has(cellKey),
          occupied: towerKeys.has(cellKey), resource: resource?.type || null,
        };
      }),
      path: path.map(cellPoint), routes: enemyPaths.map(route => route.map(cellPoint)),
      routeLinks: Object.entries(routeParents).flatMap(([childKey, parents]) => (Array.isArray(parents) ? parents : [parents]).filter(Boolean).map(parentKey => ({ from: cellPoint(cellMap.get(childKey)), to: cellPoint(cellMap.get(parentKey)) }))).filter(link => link.from && link.to),
      towers: state.towers.map(towerView),
      enemies: state.enemies.map(enemy => ({
        ...enemyPoint(enemy), type: enemy.type, radius: enemy.radius, hp: enemy.hp, maxHp: enemy.maxHp,
        boss: Boolean(enemy.boss), special: Boolean(enemy.special), color: enemy.color,
        shield: enemy.shieldHp || 0, shieldMax: enemy.shieldMax || 0, shieldRadius: enemy.shieldRadius || 0,
        freeze: enemy.freeze || 0, slow: enemy.slow || 0, burn: enemy.burn || 0, hit: enemy.hit || 0,
        portalEmpowered: Boolean(enemy.portalEmpowered), angle: enemyAngle(enemy), selected: enemy === state.selectedEnemy,
      })),
      projectiles: state.projectiles.filter(projectile => projectile.life > 0 && liveShotTarget(projectile)).map(projectile => ({
        id: idFor(projectile, "projectile"), x: projectile.x, y: projectile.y,
        target: enemyPoint(liveShotTarget(projectile)), targets: (projectile.targets || []).filter(e=>!e.dead && e.hp>0 && state.enemies.includes(e)).map(enemyPoint),
        towerType: projectile.towerType, kind: projectile.kind || "shot", color: projectile.color,
        level: projectile.level || 1, splash: projectile.splash || 0,
        life: projectile.life, duration: projectile.duration || .16,
      })),
      effects: state.effects.filter(visibleImpact).map(effect => ({
        id: idFor(effect, "effect"), kind: effect.kind || "impact", x: effect.x, y: effect.y,
        radius: effect.radius || 0, life: effect.life, duration: effect.duration || .34,
        color: effect.color || "#ff8b48", level: effect.visualLevel || 1,
        routeCells: (effect.routeCells || []).map(point),
      })),
      flag: flagOwner() ? {...(state.flagTower===flagOwner() && state.flagPoint ? flagPreview(flagOwner(),state.flagPoint) || state.flagPoint : flagButton(flagOwner()))} : null,
      guards: state.gameOver || state.health<=0 ? [] : state.towers.flatMap(tower => (tower.guards || []).filter(guard => guard.hp > 0 && guard.station).map(guard => ({
        id: idFor(guard, "guard"), x: guard.x, y: guard.y, hp: guard.hp, maxHp: guard.maxHp,
        strike: guard.strike || 0, level: tower.level, target: enemyPoint(guard.target),
      }))),
      resourceCenters: RESOURCE_CENTERS.map(center => ({ ...cellPoint(cellMap.get(key(center.q, center.r))), type: center.type, level: centerLevel(center), range: center.type === "outpost" ? outpostRange(center) : 0 })),
      buildings: Object.entries(state.buildings).filter(([, level]) => level > 0).map(([type, level]) => ({ type, level, ...point(cellMap.get(state.buildingCells[type]) || origin) })),
      lootChests: state.lootChests.map(chest => ({ x: chest.x, y: chest.y, boss: Boolean(chest.boss), color: chest.color, scale: chest.scale || 1 })),
      city: { ...point(cellMap.get("0,0") || origin), hp: state.health, maxHp: PLANET.city.maxHealth },
      selectedCell: cellPoint(selectedCell), selectedTower: towerView(selected), selectedBuildType,
      selectedBuilding: state.selectedBuilding || null, buildType: selectedBuildType,
      selectionPoint: point(selectionPoint), mouse: point(selectionPoint),
      buildPreview: selectedBuildType && selectionPoint ? {
        ...point(selectionPoint), ...cellPoint(selectedCell), type: selectedBuildType,
        valid: canBuildTowerAt(selectedCell), range: buildStats.range, color: TOWER_TYPES[selectedBuildType].color,
      } : null,
      ability: state.armedAbility ? { type: state.armedAbility, radius: PLANET.hero.abilities[state.armedAbility].radius, point: point(state.aimPoint) } : null,
    };
  }
  window.GamePresentation = Object.freeze({
    frame,
    setRenderer(nextRenderer) {
      if (nextRenderer && typeof nextRenderer.render !== "function") throw new TypeError("Renderer must implement render(frame)");
      if (renderer !== nextRenderer) renderer?.dispose?.();
      renderer = nextRenderer || null;
      return renderer;
    },
    render() {
      if (!renderer) return false;
      renderer.render(frame());
      return true;
    },
    screenToWorld(event) { return renderer?.screenToWorld?.(event) || null; },
  });
})();
