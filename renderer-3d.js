/* Sarm's optional WebGL presentation. It consumes copied frames and never owns
 * combat timers, input state, campaign data or saves. The host supplies the RAF. */
(() => {
  async function create(inputCanvas) {
    const THREE = await import("./vendor/three.module.js");
    const container = inputCanvas.parentElement;
    const smallScreen = Math.min(window.innerWidth, window.innerHeight) < 700;
    const webgl = new THREE.WebGLRenderer({ antialias: !smallScreen, alpha: false, powerPreference: "high-performance" });
    webgl.domElement.className = "sarm-three-canvas";
    webgl.domElement.setAttribute("aria-hidden", "true");
    Object.assign(webgl.domElement.style, { position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none" });
    webgl.setPixelRatio(Math.min(window.devicePixelRatio || 1, smallScreen ? 1.35 : 1.75));
    webgl.outputColorSpace = THREE.SRGBColorSpace;
    webgl.toneMapping = THREE.ACESFilmicToneMapping;
    webgl.toneMappingExposure = 1.2;
    webgl.shadowMap.enabled = true;
    webgl.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(webgl.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#080f1c");
    scene.fog = new THREE.FogExp2("#101724", .012);
    const camera = new THREE.OrthographicCamera(-25, 25, 18, -18, .1, 150);
    const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const yAxis = new THREE.Vector3(0, 1, 0), dummy = new THREE.Object3D();
    const materialCache = new Map(), geometryCache = new Map(), disposableMaterials = new Set();
    const towers = new Map(), enemies = new Map(), dying = new Map(), enemyPool = new Map();
    const terrainGroup = new THREE.Group(), cityGroup = new THREE.Group(), decoration = new THREE.Group();
    const modelGroup = new THREE.Group(), effectGroup = new THREE.Group();
    scene.add(terrainGroup, decoration, cityGroup, modelGroup, effectGroup);
    const stats = { fps: 0, drawCalls: 0, triangles: 0, entities: 0 };
    let currentFrame = null, terrainSignature = "", width = 0, height = 0, disposed = false;
    let sampleTime = performance.now(), sampleFrames = 0;
    const rand = seed => { const value = Math.sin(seed * 127.1 + 78.233) * 43758.5453; return value - Math.floor(value); };
    const geom = (name, createGeometry) => {
      if (!geometryCache.has(name)) geometryCache.set(name, createGeometry());
      return geometryCache.get(name);
    };
    function material(color, options = {}) {
      const cacheKey = JSON.stringify([color, options]);
      if (!materialCache.has(cacheKey)) materialCache.set(cacheKey, new THREE.MeshStandardMaterial({ color, roughness: .65, metalness: .28, ...options }));
      return materialCache.get(cacheKey);
    }
    function uniqueMaterial(options) {
      const result = new THREE.MeshBasicMaterial(options); disposableMaterials.add(result); return result;
    }
    function mesh(parent, geometry, mat, position = [0, 0, 0], scale = [1, 1, 1], shadow = true) {
      const object = new THREE.Mesh(geometry, mat);
      object.position.set(...position); object.scale.set(...scale);
      object.castShadow = shadow; object.receiveShadow = shadow; parent.add(object); return object;
    }
    const cylinder = geom("cylinder", () => new THREE.CylinderGeometry(1, 1, 1, 8));
    const hex = geom("hex", () => new THREE.CylinderGeometry(1, 1, 1, 6));
    const box = geom("box", () => new THREE.BoxGeometry(1, 1, 1));
    const sphere = geom("sphere", () => new THREE.SphereGeometry(1, 12, 8));
    const crystal = geom("crystal", () => new THREE.OctahedronGeometry(1, 0));
    const shell = geom("shell", () => new THREE.DodecahedronGeometry(1, 0));
    const torus = geom("torus", () => new THREE.TorusGeometry(1, .023, 5, 48));
    const plane = geom("plane", () => new THREE.PlaneGeometry(1, 1));
    const dark = material("#182431", { metalness: .75, roughness: .35 });
    const metal = material("#70828d", { metalness: .8, roughness: .4 });
    const white = material("#c0d5d5", { metalness: .55 });
    const cyan = material("#55ddec", { emissive: "#00afcb", emissiveIntensity: 1.1, metalness: .45 });
    const amber = material("#ffa357", { emissive: "#ff7d24", emissiveIntensity: 1.1 });
    scene.add(new THREE.HemisphereLight("#94cce7", "#5e2416", 2.2));
    const sunlight = new THREE.DirectionalLight("#ffd1a4", 3.4);
    sunlight.position.set(-14, 25, 7); sunlight.castShadow = true;
    sunlight.shadow.mapSize.set(smallScreen ? 512 : 1024, smallScreen ? 512 : 1024);
    Object.assign(sunlight.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 70 });
    sunlight.shadow.normalBias = .035; sunlight.shadow.bias = -.00015; scene.add(sunlight);
    const rimLight = new THREE.DirectionalLight("#44badd", 2); rimLight.position.set(8, 12, -20); scene.add(rimLight);
    function ring(parent, radius, color, y = .08, opacity = .9) {
      const mat = uniqueMaterial({ color, transparent: true, opacity, depthWrite: false });
      const object = mesh(parent, torus, mat, [0, y, 0], [radius, radius, radius], false);
      object.rotation.x = Math.PI / 2; return object;
    }
    // One draw call for the distant star field and one for all perimeter rocks.
    const starPositions = [];
    for (let index = 0; index < 300; index++) starPositions.push((rand(index * 3 + 1) - .5) * 130, 10 + rand(index * 3 + 2) * 58, (rand(index * 3 + 3) - .5) * 130);
    const starsGeometry = geom("stars", () => new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3)));
    const starsMaterial = new THREE.PointsMaterial({ color: "#a9cddd", size: .1, sizeAttenuation: true, transparent: true, opacity: .65 });
    disposableMaterials.add(starsMaterial); const stars = new THREE.Points(starsGeometry, starsMaterial); decoration.add(stars);
    const ground = mesh(decoration, cylinder, material("#231e20", { roughness: .95, metalness: .1 }), [0, -1.25, 0], [18.5, .65, 18.5]);
    mesh(decoration, hex, material("#2b2628", { roughness: .9 }), [0, -.75, 0], [17.8, .7, 17.8]);
    const rockCount = 78;
    const rocks = new THREE.InstancedMesh(shell, material("#633d32", { roughness: 1, metalness: .05 }), rockCount);
    for (let index = 0; index < rockCount; index++) {
      const angle = index / rockCount * Math.PI * 2, radius = 17 + rand(index + 17) * 2.6, scale = .25 + rand(index + 9) * .85;
      dummy.position.set(Math.cos(angle) * radius, -.55 + scale * .25, Math.sin(angle) * radius);
      dummy.rotation.set(rand(index + 4), rand(index + 5) * Math.PI, rand(index + 6));
      dummy.scale.set(scale, scale * (.7 + rand(index + 7)), scale * 1.3); dummy.updateMatrix(); rocks.setMatrixAt(index, dummy.matrix);
    }
    rocks.castShadow = true; rocks.receiveShadow = true; decoration.add(rocks);
    const cityBase = mesh(cityGroup, hex, dark, [0, .1, 0], [2.5, .26, 2.5]);
    ring(cityGroup, 2.7, "#49c7da", .11, .9); ring(cityGroup, 2.9, "#24404b", .07, .8);
    const cityDomeGeometry = geom("dome", () => new THREE.SphereGeometry(3.05, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2));
    const domeMaterial = new THREE.MeshPhysicalMaterial({ color: "#72ddeb", emissive: "#167185", emissiveIntensity: .3, metalness: .1, roughness: .15, transparent: true, opacity: .13, side: THREE.DoubleSide, depthWrite: false });
    disposableMaterials.add(domeMaterial); mesh(cityGroup, cityDomeGeometry, domeMaterial, [0, .12, 0], [1, 1, 1], false);
    const domeRibs = geom("dome-ribs", () => new THREE.EdgesGeometry(new THREE.SphereGeometry(3.07, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2), 22));
    const ribsMaterial = new THREE.LineBasicMaterial({ color: "#6de3ed", transparent: true, opacity: .17 }); disposableMaterials.add(ribsMaterial);
    const ribs = new THREE.LineSegments(domeRibs, ribsMaterial); ribs.position.y = .13; cityGroup.add(ribs);
    mesh(cityGroup, hex, metal, [0, .65, 0], [.46, 1.1, .46]);
    mesh(cityGroup, hex, white, [0, 1.38, 0], [.29, .6, .29]);
    mesh(cityGroup, cylinder, cyan, [0, 1.9, 0], [.08, .5, .08]);
    for (let index = 0; index < 6; index++) {
      const angle = index * Math.PI / 3, x = Math.cos(angle) * 1.4, z = Math.sin(angle) * 1.4, h = .45 + rand(index + 70) * .7;
      mesh(cityGroup, box, index % 2 ? metal : white, [x, h / 2 + .22, z], [.46, h, .58]);
      mesh(cityGroup, box, cyan, [x, h + .24, z], [.32, .035, .38], false);
    }
    const cityBeacon = mesh(cityGroup, sphere, cyan, [0, 2.21, 0], [.12, .12, .12], false);
    function healthBar(parent, y, length = 1.1) {
      const group = new THREE.Group(); group.position.y = y; parent.add(group);
      mesh(group, plane, material("#172027", { roughness: 1 }), [0, 0, 0], [length, .095, 1], false);
      const fill = mesh(group, plane, material("#81e5a0", { emissive: "#2b934a", emissiveIntensity: .45 }), [0, 0, .003], [length - .035, .055, 1], false);
      return { group, fill, length: length - .035 };
    }
    const cityHealth = healthBar(cityGroup, 3.45, 2.2);
    function toWorld(x, y) {
      return new THREE.Vector3((x - currentFrame.origin.x) / currentFrame.cellSize, 0, (y - currentFrame.origin.y) / currentFrame.cellSize);
    }
    function logical(world) { return { x: world.x * currentFrame.cellSize + currentFrame.origin.x, y: world.z * currentFrame.cellSize + currentFrame.origin.y }; }
    function buildTerrain(frame) {
      const signature = frame.cells.map(cell => `${cell.q},${cell.r}:${+cell.path}${+cell.city}${+cell.pending}`).join("|") + JSON.stringify(frame.routeLinks);
      if (signature === terrainSignature) return;
      terrainSignature = signature;
      while (terrainGroup.children.length) {
        const child = terrainGroup.children[0]; terrainGroup.remove(child); child.dispose?.();
      }
      const groups = [frame.cells.filter(cell => !cell.path && !cell.city), frame.cells.filter(cell => cell.path), frame.cells.filter(cell => cell.city)];
      const materials = [material("#6e4d3d", { roughness: .95, metalness: .1 }), material("#915233", { emissive: "#b34410", emissiveIntensity: .22, roughness: .75 }), material("#354c54", { emissive: "#194c5d", emissiveIntensity: .4 })];
      const rim = new THREE.InstancedMesh(hex, material("#1c252d", { metalness: .55 }), frame.cells.length);
      frame.cells.forEach((cell, index) => {
        const p = toWorld(cell.x, cell.y); dummy.position.set(p.x, -.19, p.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(.995, .27, .995); dummy.updateMatrix(); rim.setMatrixAt(index, dummy.matrix);
      });
      rim.receiveShadow = true; terrainGroup.add(rim);
      groups.forEach((groupCells, groupIndex) => {
        if (!groupCells.length) return;
        const tiles = new THREE.InstancedMesh(hex, materials[groupIndex], groupCells.length);
        groupCells.forEach((cell, index) => {
          const p = toWorld(cell.x, cell.y); dummy.position.set(p.x, -.035, p.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(.94, .16, .94); dummy.updateMatrix(); tiles.setMatrixAt(index, dummy.matrix);
          const tint = new THREE.Color().setHSL(groupIndex === 2 ? .54 : .045, groupIndex === 2 ? .25 : .28, .68 + rand(cell.q * 11 + cell.r * 7 + 91) * .22);
          tiles.setColorAt(index, tint);
        });
        tiles.receiveShadow = true; terrainGroup.add(tiles);
      });
      if (frame.routeLinks.length) {
        const links = new THREE.InstancedMesh(box, material("#ffb06e", { emissive: "#f15b15", emissiveIntensity: .8, roughness: .7 }), frame.routeLinks.length);
        frame.routeLinks.forEach((link, index) => {
          const from = toWorld(link.from.x, link.from.y), to = toWorld(link.to.x, link.to.y), delta = to.clone().sub(from);
          dummy.position.copy(from).add(to).multiplyScalar(.5); dummy.position.y = .07;
          dummy.rotation.set(0, Math.atan2(delta.x, delta.z), 0); dummy.scale.set(.1, .015, delta.length()); dummy.updateMatrix(); links.setMatrixAt(index, dummy.matrix);
        });
        terrainGroup.add(links);
      }
      // Narrow illuminated center markings make the threatening corridor readable.
      const pathCells = frame.cells.filter(cell => cell.path);
      if (pathCells.length) {
        const markers = new THREE.InstancedMesh(hex, amber, pathCells.length);
        pathCells.forEach((cell, index) => { const p = toWorld(cell.x, cell.y); dummy.position.set(p.x, .08, p.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(.14, .02, .14); dummy.updateMatrix(); markers.setMatrixAt(index, dummy.matrix); });
        terrainGroup.add(markers);
      }
    }
    // These materials are exclusive to towers; city and terrain retain their own palette.
    const towerShadow = material("#354753", { metalness: .58, roughness: .47 });
    const towerSteel = material("#788b95", { metalness: .58, roughness: .42 });
    const towerEdge = material("#a3b4b7", { metalness: .46, roughness: .5 });
    const towerColors = {
      sniper:"#d6b87e", artillery:"#d6956b", aegis:"#74bdd6", outpost:"#92b985",
      ice:"#8fcbdc", chain:"#ad94d0", flame:"#d67b61", gamma:"#8dbd82",
      resonator:"#cfb66c", cannon:"#b8a991"
    };
    function createTower(type) {
      const color = towerColors[type] || "#91b6c3";
      const lamp = material(color, { emissive: color, emissiveIntensity: .24, metalness: .25, roughness: .48 });
      const group = new THREE.Group(), head = new THREE.Group(); group.add(head); head.position.y = .67;
      mesh(group, hex, towerShadow, [0, .16, 0], [.62, .3, .62]);
      mesh(group, hex, towerSteel, [0, .36, 0], [.46, .16, .46]);
      for (let index = 0; index < 3; index++) { const a = index * Math.PI * 2 / 3; mesh(group, box, towerShadow, [Math.cos(a) * .48, .3, Math.sin(a) * .48], [.18, .38, .18]); }
      const tint = type === "ice" ? material("#8eeeff", { emissive: "#258bb7", emissiveIntensity: .25, metalness: .35 }) : type === "aegis" ? lamp : towerEdge;
      mesh(head, box, towerShadow, [0, 0, 0], [.65, .29, .65]);
      const barrels = [];
      if (type === "ice") {
        mesh(head, crystal, tint, [0, .41, 0], [.28, .55, .28]);
        const halo = ring(head, .47, "#77e9ff", .23, .8);
        for (let index = 0; index < 3; index++) { const angle = index * Math.PI * 2 / 3; mesh(head, crystal, tint, [Math.cos(angle) * .31, .3, Math.sin(angle) * .31], [.13, .27, .13]); }
        group.userData.halo = halo;
      } else if (type === "aegis") {
        mesh(head, box, towerSteel, [0, .18, 0], [.4, .33, .42]);
        for (const side of [-1, 1]) {
          mesh(head, box, tint, [side * .36, .16, .08], [.23, .36, .72]);
          for (const offset of [-.08, .08]) mesh(head, cylinder, towerShadow, [side * .36 + offset, .18, .46], [.048, .045, .048]).rotation.x = Math.PI / 2;
        }
        mesh(head, sphere, lamp, [0, .49, 0], [.14, .12, .14], false);
        const radar = mesh(head, box, lamp, [0, .61, 0], [.48, .04, .11], false); group.userData.radar = radar;
      } else {
        mesh(head, box, tint, [0, .13, .1], [.42, .34, .72]);
        for (const side of [-1, 1]) {
          const barrel = mesh(head, box, towerShadow, [side * .15, .15, .69], [.13, .13, .85]);
          mesh(head, box, lamp, [side * .15, .23, .69], [.055, .035, .8], false);
          barrel.userData.restZ = barrel.position.z; barrels.push(barrel);
        }
        mesh(head, sphere, lamp, [0, .34, .04], [.08, .08, .08], false);
      }
      for (const side of [-1, 1]) {
        mesh(group, box, lamp, [side * .36, .37, .32], [.16, .055, .10], false);
      }
      const indicator = mesh(head, sphere, lamp, [0, .39, -.22], [.075, .075, .075], false);
      const muzzle = mesh(head, sphere, amber, [0, .12, 1.15], [.11, .11, .11], false); muzzle.visible = false;
      group.userData = { ...group.userData, head, barrels, muzzle, indicator, type, lastAngle: 0 };
      modelGroup.add(group); return group;
    }
    function wingGeometry(side) {
      return geom(`wing-${side}`, () => {
        const geometry = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([0, 0, .12, side * 1.2, .05, -.28, side * .62, 0, .62, 0, 0, .12, side * .62, 0, .62, side * .2, 0, .45], 3));
        geometry.computeVertexNormals(); return geometry;
      });
    }
    function createEnemy(view) {
      const poolKey = `${view.type}:${+view.air}:${+view.boss}`;
      const cached = enemyPool.get(poolKey)?.pop();
      if (cached) { cached.visible = true; cached.scale.setScalar(1); return cached; }
      const group = new THREE.Group(), anatomy = new THREE.Group(); group.add(anatomy);
      const skin = material(view.color || "#bf7145", { roughness: .85, metalness: view.type === "rollox" ? .48 : .12 });
      const armor = material(view.boss ? "#683e37" : view.type === "rollox" ? "#6c6557" : "#70543f", { roughness: .55, metalness: .45 });
      const eye = material(view.boss ? "#ffb253" : "#f6d78a", { emissive: view.boss ? "#ff6a23" : "#e6a82c", emissiveIntensity: 1.1 });
      const body = mesh(anatomy, shell, skin, [0, .42, 0], view.air ? [.28, .22, .55] : [.4, .32, .54]);
      const legs = [], wings = [];
      if (view.air) {
        for (const side of [-1, 1]) {
          const hinge = new THREE.Group(); hinge.position.set(side * .16, .44, -.03); anatomy.add(hinge);
          mesh(hinge, wingGeometry(side), material(view.color || "#d18455", { side: THREE.DoubleSide, roughness: .8 }), [0, 0, 0], [1, 1, 1]); wings.push({ hinge, side });
        }
        mesh(anatomy, crystal, armor, [0, .41, -.63], [.1, .1, .4]);
      } else {
        mesh(anatomy, shell, armor, [0, .59, -.08], [.43, .17, .44]);
        for (const side of [-1, 1]) for (let index = 0; index < 3; index++) {
          const pivot = new THREE.Group(); pivot.position.set(side * .3, .27, (index - 1) * .31); anatomy.add(pivot);
          const limb = mesh(pivot, box, armor, [side * .2, -.13, .03], [.4, .11, .12]); limb.rotation.z = side * .55;
          legs.push({ pivot, phase: index * Math.PI / 2 + (side > 0 ? Math.PI : 0) });
        }
      }
      mesh(anatomy, shell, skin, [0, .42, .5], [.26, .2, .25]);
      for (const side of [-1, 1]) mesh(anatomy, sphere, eye, [side * .14, .49, .68], [.065, .055, .045], false);
      if (view.boss) for (const side of [-1, 1]) {
        const horn = mesh(anatomy, crystal, armor, [side * .25, .45, .8], [.12, .12, .34]); horn.rotation.y = side * .35;
        mesh(anatomy, crystal, eye, [side * .21, .88, -.13], [.07, .25, .07], false);
      }
      const frost = mesh(anatomy, crystal, material("#a3e9ff", { transparent: true, opacity: .4, emissive: "#227fa7", emissiveIntensity: .6, depthWrite: false }), [0, .3, 0], [.55, .55, .65], false); frost.visible = false;
      const flame = mesh(anatomy, crystal, amber, [0, .8, -.15], [.15, .37, .16], false); flame.visible = false;
      const hp = healthBar(group, view.air ? 1.1 : 1.1, view.boss ? 1.35 : 1.05);
      group.userData = { poolKey, body, skin, anatomy, legs, wings, frost, flame, hp, baseScale: 1, bornAt: currentFrame.time };
      modelGroup.add(group); return group;
    }
    function recycleEnemy(group) {
      group.visible = false; group.userData.anatomy.rotation.set(0, 0, 0);
      const key = group.userData.poolKey;
      if (!enemyPool.has(key)) enemyPool.set(key, []);
      const pool = enemyPool.get(key); if (pool.length < 24) pool.push(group); else modelGroup.remove(group);
    }
    const rangeRing = ring(effectGroup, 1, "#87e8ee", .1, .72);
    const previewRing = ring(effectGroup, 1, "#7deedc", .12, .7);
    const selectionHex = mesh(effectGroup, hex, uniqueMaterial({ color: "#8de9e2", wireframe: true, transparent: true, opacity: .8, depthWrite: false }), [0, .08, 0], [.96, .03, .96], false);
    const abilityRing = ring(effectGroup, 1, "#ffba69", .15, .8);
    const beamPool = Array.from({ length: 32 }, () => {
      const object = mesh(effectGroup, cylinder, uniqueMaterial({ color: "#bff8ff", transparent: true, opacity: .9, depthWrite: false }), [0, 0, 0], [1, 1, 1], false); object.visible = false; return object;
    });
    const effectPool = Array.from({ length: 36 }, () => { const object = ring(effectGroup, 1, "#ffb47d", .12, .8); object.visible = false; return object; });
    function updateHealth(bar, ratio) {
      const value = Math.max(0, Math.min(1, ratio || 0)); bar.group.quaternion.copy(camera.quaternion);
      bar.fill.scale.x = bar.length * value; bar.fill.position.x = -(bar.length * (1 - value)) / 2;
    }
    function updateModels(frame) {
      const activeTowers = new Set(frame.towers.map(tower => tower.id));
      towers.forEach((group, id) => { if (!activeTowers.has(id)) { modelGroup.remove(group); towers.delete(id); } });
      frame.towers.forEach(view => {
        let group = towers.get(view.id);
        if (!group) { group = createTower(view.type); towers.set(view.id, group); }
        const p = toWorld(view.x, view.y), data = group.userData;
        group.position.copy(p); group.userData.pick = { x: view.x, y: view.y };
        const tierScale = 1 + (view.level - 1) * .12; group.scale.setScalar(tierScale);
        if (view.target) data.lastAngle = Math.atan2(view.target.x - view.x, view.target.y - view.y);
        data.head.rotation.y = data.lastAngle;
        const recoil = frame.settings.reducedMotion ? 0 : Math.min(1, view.fireFlash / .22);
        data.barrels.forEach(barrel => { barrel.position.z = barrel.userData.restZ - recoil * .16; });
        data.muzzle.visible = recoil > .68 && view.type === "sniper";
        const pulse = frame.settings.reducedMotion ? 0 : Math.sin(frame.time * 2.1 + view.x * .013 + view.y * .017);
        data.indicator.scale.setScalar(.075 + pulse * .007 + recoil * .009);
        if (data.halo) data.halo.rotation.z = frame.settings.reducedMotion ? 0 : frame.time * .8;
        if (data.radar) data.radar.rotation.y = frame.settings.reducedMotion ? 0 : frame.time * 1.7;
      });
      const activeEnemies = new Set(frame.enemies.map(enemy => enemy.id));
      enemies.forEach((group, id) => {
        if (!activeEnemies.has(id)) { enemies.delete(id); group.userData.deathTime = frame.time; dying.set(id, group); }
      });
      frame.enemies.forEach(view => {
        let group = enemies.get(view.id);
        if (!group) {
          group = dying.get(view.id) || createEnemy(view); dying.delete(view.id); enemies.set(view.id, group);
        }
        const p = toWorld(view.x, view.y), data = group.userData;
        data.baseScale = Math.max(.45, (view.radius / frame.cellSize) * (view.boss ? 1.65 : 2));
        const animation = frame.settings.reducedMotion || view.freeze > 0 ? 0 : 1;
        const bob = animation ? Math.sin(frame.time * (view.air ? 7 : 11) + view.progress * 3) * (view.air ? .1 : .025) : 0;
        group.position.set(p.x, (view.air ? 1.25 : .06) + bob, p.z);
        group.rotation.y = Math.PI / 2 - view.angle; group.scale.setScalar(data.baseScale);
        data.legs.forEach(({ pivot, phase }) => { pivot.rotation.x = Math.sin(frame.time * 12 + phase) * .42 * animation; });
        data.wings.forEach(({ hinge, side }) => { hinge.rotation.z = Math.sin(frame.time * 9) * .43 * side * animation; });
        data.body.material = view.hit > 0 && !frame.settings.reducedMotion ? white : data.skin;
        data.frost.visible = view.freeze > 0; data.flame.visible = view.burn > 0;
        if (data.flame.visible) data.flame.scale.y = .32 + Math.sin(frame.time * 15) * .07 * animation;
        data.hp.group.rotation.set(0, 0, 0); data.hp.group.quaternion.copy(group.quaternion).invert().multiply(camera.quaternion);
        const ratio = Math.max(0, Math.min(1, view.hp / view.maxHp)); data.hp.fill.scale.x = data.hp.length * ratio; data.hp.fill.position.x = -(data.hp.length * (1 - ratio)) / 2;
        group.userData.pick = { x: view.x, y: view.y }; data.hp.group.visible = view.hp < view.maxHp || view.boss || view.selected;
      });
      dying.forEach((group, id) => {
        const age = (frame.time - group.userData.deathTime) / .32;
        if (age >= 1 || age < 0) { dying.delete(id); recycleEnemy(group); return; }
        group.scale.setScalar(group.userData.baseScale * Math.max(.02, 1 - age));
        group.userData.anatomy.rotation.z = age * .9; group.userData.hp.group.visible = false; group.userData.pick = null;
      });
      cityGroup.position.copy(toWorld(frame.city.x, frame.city.y)); updateHealth(cityHealth, frame.city.hp / frame.city.maxHp);
      cityBeacon.scale.setScalar(frame.settings.reducedMotion ? .12 : .12 + Math.sin(frame.time * 2) * .018);
    }
    const soldiers=[], flag=new THREE.Group(), rays=[];
    effectGroup.add(flag);
    mesh(flag,cylinder,white,[0,.24,0],[.018,.48,.018]);
    mesh(flag,box,cyan,[.14,.39,0],[.28,.16,.04]);
    function drawRay(start,end,index,frame){
      const axis=end.clone().sub(start), side=axis.clone().cross(yAxis).normalize();
      const up=side.clone().cross(axis).normalize();
      const time=frame.settings.reducedMotion?0:frame.time;
      if(!rays[index])rays[index]=[-1,0,1].map(strand=>{
        const geo=new THREE.BufferGeometry();
        geo.setAttribute("position",new THREE.BufferAttribute(new Float32Array(65*3),3));
        const line=new THREE.Line(geo,new THREE.LineBasicMaterial({transparent:true,opacity:strand?.55:1}));
        line.frustumCulled=false;effectGroup.add(line);return line;
      });
      rays[index].forEach((line,j)=>{
        line.visible=true;
        line.material.color.setHSL(((160+time*210+(j-1)*42)%360)/360,1,j===1?.8:.62);
        const pos=line.geometry.attributes.position;
        for(let i=0;i<=64;i++){
          const u=i/64,a=u*axis.length()*10-time*10,w=Math.sin(Math.PI*u);
          const v=start.clone().addScaledVector(axis,u).addScaledVector(side,w*(.03*Math.sin(a)+(j-1)*.1*Math.sin(a*.8))).addScaledVector(up,w*(j-1)*.1*Math.cos(a*.8));
          pos.setXYZ(i,v.x,v.y,v.z);
        }
        pos.needsUpdate=true;
      });
    }
    function updateEffects(frame) {
      rays.forEach(group=>group.forEach(line=>line.visible=false));
      flag.visible=!!frame.flag;
      if(frame.flag)flag.position.copy(toWorld(frame.flag.x,frame.flag.y));
      soldiers.forEach(g=>g.visible=false);
      frame.guards.forEach((guard,i)=>{
        if(!soldiers[i]){
          const g=new THREE.Group();effectGroup.add(g);soldiers.push(g);
          mesh(g,cylinder,metal,[0,.22,0],[.105,.28,.105]);
          mesh(g,sphere,white,[0,.42,0],[.11,.11,.11]);
          mesh(g,box,cyan,[0,.44,.085],[.16,.05,.06]);
          mesh(g,box,dark,[.1,.29,.15],[.07,.07,.36]);
        }
        const g=soldiers[i];g.visible=true;g.position.copy(toWorld(guard.x,guard.y));
        if(guard.target){const p=toWorld(guard.target.x,guard.target.y);g.lookAt(p.x,g.position.y,p.z);}
      });
      rangeRing.visible = Boolean(frame.selectedTower);
      if (frame.selectedTower) { rangeRing.position.copy(toWorld(frame.selectedTower.x, frame.selectedTower.y)); rangeRing.position.y = .13; rangeRing.scale.setScalar(frame.selectedTower.range / frame.cellSize); }
      const preview = frame.buildPreview;
      previewRing.visible = Boolean(preview); selectionHex.visible = Boolean(frame.selectedCell);
      if (preview) {
        previewRing.position.copy(toWorld(preview.x, preview.y)); previewRing.position.y = .14; previewRing.scale.setScalar(preview.range / frame.cellSize);
        previewRing.material.color.set(preview.valid ? "#73e4c6" : "#ec705b");
      }
      if (frame.selectedCell) { selectionHex.position.copy(toWorld(frame.selectedCell.x, frame.selectedCell.y)); selectionHex.position.y = .16; selectionHex.material.color.set(preview && !preview.valid ? "#ec705b" : "#86eee7"); }
      abilityRing.visible = Boolean(frame.ability?.point);
      if (frame.ability?.point) { abilityRing.position.copy(toWorld(frame.ability.point.x, frame.ability.point.y)); abilityRing.position.y = .15; abilityRing.scale.setScalar(frame.ability.radius / frame.cellSize); }
      beamPool.forEach(object => { object.visible = false; }); effectPool.forEach(object => { object.visible = false; });
      const intensity = Math.max(0, Math.min(1, frame.settings.effects / 100));
      const beamBudget = Math.round(beamPool.length * intensity), ringBudget = Math.round(effectPool.length * intensity);
      let beamIndex = 0, ringIndex = 0, rayIndex=0;
      frame.projectiles.forEach(view => {
        const targets = view.targets.length ? view.targets : view.target ? [view.target] : [];
        targets.forEach(target => {
          if (beamIndex >= beamBudget) return;
          const object = beamPool[beamIndex++], start = toWorld(view.x, view.y), end = toWorld(target.x, target.y);
          start.y = 1.05; end.y = target.air ? 1.55 : .42;
          if(view.kind==="gammaBeam"){drawRay(start,end,rayIndex++,frame);return;}
          const t=1-view.life/view.duration;
          end.lerp(start,1-t);
          if(view.towerType==="artillery" || view.towerType==="aegis")end.y+=4*t*(1-t);
          if(["aegis","artillery","sniper","cannon"].includes(view.towerType))start.lerp(end,.89);
          const delta=end.clone().sub(start);
          object.visible=true;object.position.copy(start).add(end).multiplyScalar(.5);
          object.quaternion.setFromUnitVectors(yAxis,delta.clone().normalize());
          object.scale.set(.038,delta.length(),.038);
          object.material.color.set(view.color || "#a4efff");object.material.opacity=.92;
        });
      });
      frame.effects.forEach(view => {
        if (ringIndex >= ringBudget) return;
        const object = effectPool[ringIndex++], p = toWorld(view.x, view.y), age = Math.max(0, 1 - view.life / view.duration);
        object.visible = true; object.position.set(p.x, .16, p.z); object.scale.setScalar(Math.max(.15, view.radius / frame.cellSize) * (.5 + age * .5));
        object.material.color.set(view.color || "#ffa35b"); object.material.opacity = Math.max(0, 1 - age) * .8;
      });
    }
    function updateCamera(frame) {
      const rect = inputCanvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0 && (width !== rect.width || height !== rect.height)) {
        width = rect.width; height = rect.height; webgl.setSize(width, height, false);
      }
      const aspect = Math.max(.35, width / Math.max(1, height));
      const baseViewHeight = Math.max(23, 34 / Math.max(.75, aspect / 1.4));
      const viewHeight = baseViewHeight / Math.max(.45, frame.zoom);
      camera.left = -viewHeight * aspect / 2; camera.right = viewHeight * aspect / 2; camera.top = viewHeight / 2; camera.bottom = -viewHeight / 2;
      // The existing input system stores pan in canvas pixels. Resolve those
      // offsets along the camera's ground-plane axes so a drag follows the finger.
      const horizontal = Math.hypot(11, 20), elevationSin = 22 / Math.hypot(horizontal, 22);
      const unit = baseViewHeight / Math.max(1, inputCanvas.height);
      const target = new THREE.Vector3(0, .2, -1.4)
        .addScaledVector(new THREE.Vector3(20 / horizontal, 0, -11 / horizontal), -frame.camera.x * unit)
        .addScaledVector(new THREE.Vector3(-11 / horizontal, 0, -20 / horizontal), frame.camera.y * unit / elevationSin);
      camera.position.copy(target).add(new THREE.Vector3(11, 22, 20)); camera.lookAt(target); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    }
    function screenToWorld(event) {
      if (!currentFrame || disposed) return null;
      const rect = inputCanvas.getBoundingClientRect();
      pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      // Return the entity's logical center when a raised model is hit. Otherwise
      // the board-plane intersection retains exact hex building coordinates.
      const pickable = [...towers.values(), ...enemies.values()];
      const hits = raycaster.intersectObjects(pickable, true);
      for (const hit of hits) {
        let object = hit.object;
        while (object && !object.userData.pick) object = object.parent;
        if (object?.userData.pick) return { ...object.userData.pick };
      }
      const intersection = new THREE.Vector3();
      return raycaster.ray.intersectPlane(groundPlane, intersection) ? logical(intersection) : null;
    }
    function project(x, y, elevation = 0) {
      if (!currentFrame || disposed) return null;
      const rect = inputCanvas.getBoundingClientRect(), position = toWorld(x, y); position.y = elevation; position.project(camera);
      return { x: rect.left + (position.x + 1) * rect.width / 2, y: rect.top + (1 - position.y) * rect.height / 2 };
    }
    function render(frame) {
      if (disposed) return;
      currentFrame = frame; updateCamera(frame); buildTerrain(frame); updateModels(frame); updateEffects(frame);
      webgl.render(scene, camera);
      stats.drawCalls = webgl.info.render.calls; stats.triangles = webgl.info.render.triangles; stats.entities = frame.enemies.length + frame.towers.length;
      const now = performance.now(); sampleFrames++;
      if (now - sampleTime >= 750) { stats.fps = Math.round(sampleFrames * 1000 / (now - sampleTime)); sampleTime = now; sampleFrames = 0; }
    }
    function dispose() {
      if (disposed) return; disposed = true;
      rays.forEach(group=>group.forEach(line=>{line.geometry.dispose();line.material.dispose();}));
      geometryCache.forEach(geometry => geometry.dispose()); materialCache.forEach(mat => mat.dispose()); disposableMaterials.forEach(mat => mat.dispose());
      scene.traverse(object => { if (object.isInstancedMesh) object.dispose(); });
      webgl.dispose(); webgl.domElement.remove(); towers.clear(); enemies.clear(); dying.clear(); enemyPool.clear();
    }
    return { render, screenToWorld, project, dispose, stats, canvas: webgl.domElement };
  }
  window.Sarm3D = Object.freeze({ create });
})();
