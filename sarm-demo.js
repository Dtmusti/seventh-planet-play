/* Demo orchestration only. The simulation is shared with the campaign. */
(() => {
  if (!window.SARM_DEMO) {
    const play = document.getElementById('menu-play');
    if (play) {
      const link = document.createElement('a');
      link.href = 'index.html?planet=sarm&demo=3d';
      link.className = 'menu-demo-link';
      link.textContent = 'Sarm 3B demosunu dene ↗';
      play.insertAdjacentElement('afterend', link);
    }
    return;
  }
  const demo = GAME_DATA.demos.sarm3d;
  document.title = 'SEVENTH PLANET — Sarm 3B Demo';
  document.querySelector('.topbar h1').textContent = 'Sarm · İlk Savunma';
  document.querySelector('.topbar .eyebrow').textContent = 'SEVENTH PLANET / 3B OYNANIŞ DEMOSU';
  document.querySelector('.app-shell > footer').textContent = 'Bilgisayar ve mobil için ilk görsel deneme. Demo kaydı kampanyandan ayrıdır.';
  const column = document.querySelector('.battlefield-column');
  const wrap = document.querySelector('.battlefield-wrap');
  const intro = document.createElement('section');
  intro.className = 'demo-stage-head';
  intro.innerHTML = '<div><span class="demo-live-dot"></span><strong>Kızıl Kubbe / Savunma Sektörü 01</strong><p>Hazır savunmanı incele, kule ekle ve üç saldırıyı durdur.</p></div><a href="index.html">Ana menü ↗</a>';
  column.prepend(intro);
  const dock = document.createElement('section');
  dock.className = 'demo-control-dock';
  dock.setAttribute('aria-label', 'Demo savaş kontrolleri');
  dock.append(ui.start, ui.pause, document.querySelector('.speed-stat'), ui.newOperation);
  wrap.insertAdjacentElement('afterend', dock);
  ui.newOperation.textContent = 'Demoyu yeniden başlat';
  ui.pause.textContent = 'Duraklat / Devam';
  const tools = document.createElement('div');
  tools.className = 'demo-camera-tools';
  tools.innerHTML = '<button type="button" data-camera="out" aria-label="Uzaklaştır">−</button><button type="button" data-camera="home" aria-label="Kamerayı ortala">⌖</button><button type="button" data-camera="in" aria-label="Yakınlaştır">+</button>';
  wrap.append(tools);
  tools.addEventListener('click', event => {
    const action = event.target.dataset.camera;
    if (!action) return;
    if (action === 'home') { state.camera = { x: 0, y: 0 }; state.zoom = 1; }
    else state.zoom = Math.max(.5, Math.min(1.7, state.zoom * (action === 'in' ? 1.15 : 1 / 1.15)));
    saveGame();
  });
  const status = document.createElement('div');
  status.id = 'demo-render-status'; status.className = 'demo-render-status'; status.setAttribute('role', 'status');
  status.textContent = '3B sahne hazırlanıyor…'; wrap.append(status);
  const help = document.createElement('p'); help.className = 'demo-map-help';
  help.textContent = 'Bir kuleye dokun: incele / yükselt · Sürükle: haritayı kaydır · İki parmak: yakınlaştır';
  dock.insertAdjacentElement('afterend', help);
  const completion = document.createElement('section');
  completion.id = 'demo-completion'; completion.className = 'demo-completion hidden';
  completion.setAttribute('role', 'dialog'); completion.setAttribute('aria-modal', 'true');
  completion.setAttribute('aria-label', 'Sarm demo sonucu');
  completion.innerHTML = '<div><p class="eyebrow">SAVUNMA TAMAMLANDI</p><h2>Kızıl Kubbe ayakta.</h2><p>İlk 3B Sarm denemesi tamamlandı. Sonraki aşama, görsel tarzı ve gerçek cihaz performansını değerlendirmek.</p><button id="demo-replay" type="button">Tekrar oyna</button><a href="index.html">Ana menüye dön</a></div>';
  wrap.append(completion);
  function seedDemo() {
    path = demo.fixedPath.map(([q, r]) => cellMap.get(key(q, r)));
    routeParents = {};
    path.forEach((cell, index) => { routeParents[key(cell.q, cell.r)] = index ? key(path[index - 1].q, path[index - 1].r) : null; });
    routeJunctionKeys = new Set(); refreshRoute();
    state.towers = demo.initialTowers.map(entry => {
      const cell = cellMap.get(key(entry.q, entry.r));
      return { x: cell.x, y: cell.y, cell: key(cell.q, cell.r), type: entry.type, constructionCost: { ...TOWER_TYPES[entry.type].cost }, terrainBonus: activeTerrainBonus(cell), cooldown: .1, buff: 0, level: entry.level, priorities: ['nearest', 'random', 'random'], autoUpgrade: false, autoUpgradeOrder: null, focusFire: true, focusTarget: null };
    });
    state.focusedTower = null;
    state.camera = { x: 0, y: 0 }; state.zoom = 1;
    setBanner('Savunman hazır. Kulelerini incele, ardından ilk dalgayı başlat.');
    updateUI(); saveGame();
  }
  function showCompletion() {
    state.lootChests = [];
    ui.rewardModal.classList.add('hidden');
    completion.classList.remove('hidden');
    ui.start.disabled = true; saveGame();
    document.getElementById('demo-replay').focus({ preventScroll: true });
  }
  let lastReset = -Infinity;
  function restart(event) {
    if (event) { event.preventDefault(); event.stopImmediatePropagation(); }
    if (performance.now() - lastReset < 350) return;
    lastReset = performance.now();
    completion.classList.add('hidden');
    ui.gameOverModal.classList.add('hidden');
    ui.rewardModal.classList.add('hidden');
    ui.modal.classList.add('hidden');
    resetRun(); seedDemo();
  }
  ui.newOperation.addEventListener('pointerup', restart, true);
  ui.newOperation.addEventListener('click', restart, true);
  document.getElementById('demo-replay').addEventListener('click', restart);
  window.addEventListener('sarm-demo-complete', showCompletion);
  // The defeat panel's normal continue action also starts this exact demo layout.
  ui.continueRun.addEventListener('click', restart, true);
  if (!restoredOperation) seedDemo();
  else if (state.completed) showCompletion();
  ui.mission.textContent = 'Üç dalga, üç kule türü. Kara ve hava tehdidini karşıla; finalde Aurex Alpha’yı durdur.';
  document.querySelector('.build-panel > h3').textContent = 'Mira Saren / Komutan';
  document.querySelector('.build-panel > .muted').textContent = 'Yetenek seç, sonra haritada bir hücreye dokun.';
  // Keep the same game commands for touch; intercept only a two-finger gesture.
  const fingers = new Map(); let pinchDistance = 0, pinching = false;
  canvas.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (fingers.size >= 2) {
      pinching = true; state.mapDrag = null; state.skipCanvasClickUntil = performance.now() + 600;
      const [a, b] = [...fingers.values()]; pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      event.preventDefault(); event.stopImmediatePropagation();
    }
  }, true);
  canvas.addEventListener('pointermove', event => {
    if (!fingers.has(event.pointerId)) return;
    fingers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (!pinching) return;
    event.preventDefault(); event.stopImmediatePropagation();
    if (fingers.size < 2) return;
    const [a, b] = [...fingers.values()], next = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinchDistance > 5) state.zoom = Math.max(.5, Math.min(1.7, state.zoom * next / pinchDistance));
    pinchDistance = next;
  }, true);
  const releaseTouch = event => {
    fingers.delete(event.pointerId);
    if (!pinching) return;
    event.preventDefault(); event.stopImmediatePropagation();
    state.skipCanvasClickUntil = performance.now() + 500;
    if (!fingers.size) { pinching = false; pinchDistance = 0; saveGame(); }
  };
  canvas.addEventListener('pointerup', releaseTouch, true);
  canvas.addEventListener('pointercancel', releaseTouch, true);
  const visibilityPause = () => {
    if (document.hidden && state.active && !state.manualPaused) { state.manualPaused = true; state.lastTime = 0; updateUI(); saveGame(); }
  };
  document.addEventListener('visibilitychange', visibilityPause);
  window.SarmDemo = { restart: () => restart(), definition: demo };
  window.Sarm3DReady = false;
  async function load3D() {
    try {
      const view = await window.Sarm3D.create(canvas);
      let sampleAt = performance.now(), frames = 0;
      const render = view.render.bind(view);
      view.render = frame => {
        render(frame); frames++;
        const now = performance.now();
        if (now - sampleAt > 750) {
          const fps = Math.round(frames * 1000 / (now - sampleAt));
          status.textContent = `3B · ${fps} FPS · ${state.manualPaused ? 'Duraklatıldı' : 'Sarm savunması'}`;
          status.dataset.fps = String(fps); sampleAt = now; frames = 0;
        }
        if (state.completed) ui.start.disabled = true;
      };
      window.SarmDemo.view = view;
      GamePresentation.setRenderer(view);
      document.body.classList.add('demo-webgl-ready');
      window.Sarm3DReady = true;
      status.textContent = '3B sahne hazır';
    } catch (error) {
      window.Sarm3DReady = 'fallback';
      status.textContent = 'Bu cihazda 3B açılamadı. 2B görünümle oynayabilirsin.';
      const button = document.createElement('button'); button.type = 'button'; button.textContent = '3B’yi tekrar dene'; button.onclick = () => { button.remove(); load3D(); };
      status.append(button);
      console.warn('Sarm 3D fallback:', error.message);
    }
  }
  load3D();
})();
