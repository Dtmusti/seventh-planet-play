// High fidelity map sprites from the approved six-planet creature concept atlases.
// Gameplay remains authoritative for movement, targeting, health and damage.
(() => {
  const MODELS = {"sarm":{"aurex":{"planet":"sarm","cell":0,"cols":5,"rows":4},"rollox":{"planet":"sarm","cell":1,"cols":5,"rows":4},"cindervane":{"planet":"sarm","cell":2,"cols":5,"rows":4},"pyrewolf":{"planet":"sarm","cell":3,"cols":5,"rows":4},"broodjaw":{"planet":"sarm","cell":4,"cols":5,"rows":4},"ossivar":{"planet":"sarm","cell":5,"cols":5,"rows":4},"lumidrake":{"planet":"sarm","cell":6,"cols":5,"rows":4},"aegisDrake":{"planet":"sarm","cell":7,"cols":5,"rows":4},"venstag":{"planet":"sarm","cell":8,"cols":5,"rows":4},"skyreaver":{"planet":"sarm","cell":9,"cols":5,"rows":4},"riftcaller":{"planet":"sarm","cell":10,"cols":5,"rows":4},"riftling":{"planet":"sarm","cell":11,"cols":5,"rows":4},"alpha":{"planet":"sarm","cell":12,"cols":5,"rows":4},"tharok":{"planet":"sarm","cell":13,"cols":5,"rows":4},"gravemast":{"planet":"sarm","cell":14,"cols":5,"rows":4},"tharokApex":{"planet":"sarm","cell":15,"cols":5,"rows":4},"dreadmaw":{"planet":"sarm","cell":16,"cols":5,"rows":4},"sarmWarden":{"planet":"sarm","cell":17,"cols":5,"rows":4},"sarmColossus":{"planet":"sarm","cell":18,"cols":5,"rows":4},"hatchling":{"planet":"sarm","cell":19,"cols":5,"rows":4}},"syame":{"razorsail":{"planet":"syame","cell":0,"cols":4,"rows":3},"aeralith":{"planet":"syame","cell":1,"cols":4,"rows":3},"vesperclaw":{"planet":"syame","cell":2,"cols":4,"rows":3},"sporekite":{"planet":"syame","cell":3,"cols":4,"rows":3},"skydrake":{"planet":"syame","cell":4,"cols":4,"rows":3},"craghoof":{"planet":"syame","cell":5,"cols":4,"rows":3},"ashpuma":{"planet":"syame","cell":6,"cols":4,"rows":3},"bouldershell":{"planet":"syame","cell":7,"cols":4,"rows":3},"morrowram":{"planet":"syame","cell":8,"cols":4,"rows":3},"lichenspider":{"planet":"syame","cell":9,"cols":4,"rows":3},"sporekiteMatriarch":{"planet":"syame","cell":10,"cols":4,"rows":3},"sporeling":{"planet":"syame","cell":11,"cols":4,"rows":3}},"zidenh":{"veinback":{"planet":"zidenh","cell":0,"cols":4,"rows":4},"sinkjaw":{"planet":"zidenh","cell":1,"cols":4,"rows":4},"rootstalker":{"planet":"zidenh","cell":2,"cols":4,"rows":4},"geodehorn":{"planet":"zidenh","cell":3,"cols":4,"rows":4},"aquiferEel":{"planet":"zidenh","cell":4,"cols":4,"rows":4},"burrowspore":{"planet":"zidenh","cell":5,"cols":4,"rows":4},"hollowwing":{"planet":"zidenh","cell":6,"cols":4,"rows":4},"mossram":{"planet":"zidenh","cell":7,"cols":4,"rows":4},"latticeWeaver":{"planet":"zidenh","cell":8,"cols":4,"rows":4},"coremaw":{"planet":"zidenh","cell":9,"cols":4,"rows":4},"sporeling":{"planet":"zidenh","cell":10,"cols":4,"rows":4},"geodehornElder":{"planet":"zidenh","cell":11,"cols":4,"rows":4},"mossramElder":{"planet":"zidenh","cell":12,"cols":4,"rows":4},"hollowwingPrime":{"planet":"zidenh","cell":13,"cols":4,"rows":4}},"mihsal":{"ashRaider":{"planet":"mihsal","cell":0,"cols":4,"rows":4},"dawnSniper":{"planet":"mihsal","cell":1,"cols":4,"rows":4},"roadbreaker":{"planet":"mihsal","cell":2,"cols":4,"rows":4},"bastionExo":{"planet":"mihsal","cell":3,"cols":4,"rows":4},"steeltooth":{"planet":"mihsal","cell":4,"cols":4,"rows":4},"acidBoar":{"planet":"mihsal","cell":5,"cols":4,"rows":4},"crystalRaven":{"planet":"mihsal","cell":6,"cols":4,"rows":4},"thornDeer":{"planet":"mihsal","cell":7,"cols":4,"rows":4},"mirrorChimera":{"planet":"mihsal","cell":8,"cols":4,"rows":4},"twinshade":{"planet":"mihsal","cell":9,"cols":4,"rows":4},"shardling":{"planet":"mihsal","cell":10,"cols":4,"rows":4},"bastionPrime":{"planet":"mihsal","cell":11,"cols":4,"rows":4},"chimeraPrime":{"planet":"mihsal","cell":12,"cols":4,"rows":4}},"alis":{"reefCrawler":{"planet":"alis","cell":0,"cols":4,"rows":4},"tideHunter":{"planet":"alis","cell":1,"cols":4,"rows":4},"trenchTurtle":{"planet":"alis","cell":2,"cols":4,"rows":4},"shellwarden":{"planet":"alis","cell":3,"cols":4,"rows":4},"needlefin":{"planet":"alis","cell":4,"cols":4,"rows":4},"brineCrab":{"planet":"alis","cell":5,"cols":4,"rows":4},"gliderRay":{"planet":"alis","cell":6,"cols":4,"rows":4},"coralWeaver":{"planet":"alis","cell":7,"cols":4,"rows":4},"broodNautilus":{"planet":"alis","cell":8,"cols":4,"rows":4},"abyssLeviathan":{"planet":"alis","cell":9,"cols":4,"rows":4},"nautilusLarva":{"planet":"alis","cell":10,"cols":4,"rows":4},"trenchElder":{"planet":"alis","cell":11,"cols":4,"rows":4},"rayMatriarch":{"planet":"alis","cell":12,"cols":4,"rows":4}},"mozel":{"radScavenger":{"planet":"mozel","cell":0,"cols":4,"rows":4},"ashStalker":{"planet":"mozel","cell":1,"cols":4,"rows":4},"leadback":{"planet":"mozel","cell":2,"cols":4,"rows":4},"isotopeWarden":{"planet":"mozel","cell":3,"cols":4,"rows":4},"riftRunner":{"planet":"mozel","cell":4,"cols":4,"rows":4},"radScorpion":{"planet":"mozel","cell":5,"cols":4,"rows":4},"falloutMoth":{"planet":"mozel","cell":6,"cols":4,"rows":4},"sporeMedic":{"planet":"mozel","cell":7,"cols":4,"rows":4},"mutationCaller":{"planet":"mozel","cell":8,"cols":4,"rows":4},"reactorColossus":{"planet":"mozel","cell":9,"cols":4,"rows":4},"radLarva":{"planet":"mozel","cell":10,"cols":4,"rows":4},"wasteTitan":{"planet":"mozel","cell":11,"cols":4,"rows":4},"stormMatriarch":{"planet":"mozel","cell":12,"cols":4,"rows":4}}};
  const sheets = Object.create(null);
  for (const planet of ["sarm", "syame", "zidenh", "mihsal", "alis", "mozel"]) {
    const image = new Image();
    image.decoding = "async";
    image.src = `assets/enemy-design-atlas/${planet}.png`;
    sheets[planet] = image;
  }
  function draw(ctx, enemy, gameTime, cellRadius) {
    const planet = PLANET.id;
    const model = MODELS[planet]?.[enemy.type];
    const image = model && sheets[model.planet];
    if (!model || !image || !image.complete || !image.naturalWidth) return false;
    const frameW = image.naturalWidth / model.cols;
    const frameH = image.naturalHeight / model.rows;
    const col = model.cell % model.cols, row = Math.floor(model.cell / model.cols);
    const x = col * frameW, y = row * frameH;
    const width = Math.min(cellRadius * 1.48, cellRadius * 1.48 * frameW / frameH);
    const height = Math.min(cellRadius * 1.32, width * frameH / frameW);
    const bob = appSettings.reducedMotion ? 0 : Math.sin(gameTime * 8.4 + (enemy.progress || 0) * 2.8) * cellRadius * .035;
    const heading = typeof aurexHeading === "function" ? aurexHeading(enemy) : 0;
    ctx.save();
    ctx.translate(0, bob);
    if (Math.cos(heading) < 0) ctx.scale(-1, 1);
    ctx.beginPath();
    for (let i=0;i<6;i++) {
      const a=Math.PI/3*i-Math.PI/6, px=Math.cos(a)*cellRadius*.84, py=Math.sin(a)*cellRadius*.84;
      i ? ctx.lineTo(px,py) : ctx.moveTo(px,py);
    }
    ctx.closePath(); ctx.clip();
    if (enemy.portalEmpowered) { ctx.shadowColor="#dfff55"; ctx.shadowBlur=12; }
    ctx.drawImage(image, x, y, frameW, frameH, -width/2, -height/2 + cellRadius*.12, width, height);
    if (enemy.hit > 0) {
      ctx.globalCompositeOperation="source-atop"; ctx.globalAlpha=.48; ctx.fillStyle="#ffffff";
      ctx.fillRect(-width/2,-height/2,width,height);
    }
    ctx.restore();
    return true;
  }
  window.EnemyAtlasArt = Object.freeze({ draw, count: 85 });
})();
