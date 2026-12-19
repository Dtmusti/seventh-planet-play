/* Demo orchestration only. The simulation is shared with the campaign. */
(() => {
  if (!window.SARM_DEMO) {
    const play = document.getElementById('menu-play');
    if (play) {
      const link = document.createElement('a');
      link.href = 'index.html?planet=sarm&demo=3d';
      link.className = 'menu-demo-link';
      link.textContent = 'Sarm 3B · 5 dalga ↗';
      play.insertAdjacentElement('afterend', link);
    }
    return;
  }
  const demo = GAME_DATA.demos.sarm3d;
  document.title = 'SEVENTH PLANET — Sarm 3B Demo';
  document.querySelector('.topbar h1').textContent = 'Sarm · 3B · İlk 5 dalga';
  document.querySelector('.topbar .eyebrow').textContent = 'SEVENTH PLANET / 3B OYNANIŞ DEMOSU';
  const wrap = document.querySelector('.battlefield-wrap');
  document.querySelector('.app-shell > footer').textContent = 'Sarm’ın ilk beş dalgası · Demo ilerlemesi bu cihazda ayrı kaydedilir.';
  const status = document.createElement('div');
  status.id = 'demo-render-status'; status.className = 'demo-render-status'; status.setAttribute('role', 'status');
  status.textContent = '3B sahne hazırlanıyor…'; wrap.append(status);
  const completion = document.createElement('section');
  completion.id = 'demo-completion'; completion.className = 'demo-completion hidden';
  completion.setAttribute('role', 'dialog'); completion.setAttribute('aria-modal', 'true');
  completion.setAttribute('aria-label', 'Sarm demo sonucu');
  completion.innerHTML = '<div><p class="eyebrow">SAVUNMA TAMAMLANDI</p><h2>Kızıl Kubbe ayakta.</h2><p>Beş dalgayı da durdurdun. Şehir güvende.</p><button id="demo-replay" type="button">Tekrar oyna</button><a href="index.html">Ana menüye dön</a></div>';
  wrap.append(completion);
  function showCompletion() {
    completion.classList.remove('hidden');
    ui.start.disabled = true;
  }
  function restart() {
    completion.classList.add('hidden');
    resetRun(false, false);
  }
  document.getElementById('demo-replay').onclick = restart;
  window.addEventListener('sarm-demo-complete', showCompletion);
  if (state.completed) showCompletion();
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
  // Orthographic projection is affine on the board. Use the same transform for
  // campaign markings and the inverse ray used by the WebGL input handler.
  function paintGround(project) {
    const rect = canvas.getBoundingClientRect();
    const a = project(0,0), b = project(100,0), c = project(0,100);
    drawBackground();
    ctx.save();
    ctx.scale(canvas.width / rect.width, canvas.height / rect.height);
    ctx.transform((b.x-a.x)/100,(b.y-a.y)/100,(c.x-a.x)/100,(c.y-a.y)/100,a.x-rect.left,a.y-rect.top);
    drawMap(); drawTerrainSignals(); drawLavaVisuals(); drawOutpostPoisonZones();
    drawCity(); drawCityBuildingPreview(); drawOutpostRange(); drawUpgradePreview();
    for (const enemy of state.enemies) {
      if (enemy.dead) continue;
      if (enemy.air) drawFlightShadow(enemy);
      if (enemy.healer) {
        ctx.save(); ctx.translate(enemy.x,enemyVisualY(enemy));
        drawHealingAura(enemy, enemyVisualRadius(enemy)); ctx.restore();
      }
    }
    drawShields(); drawLootChests(); drawGammaAuraRings();
    ctx.restore();
  }
  async function load3D() {
    try {
      const view = await window.Sarm3D.create(canvas, paintGround);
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
