/* ==========================================================================
   boats.js — 三艘白色小型渔船 + 一艘带驾驶舱的游钓船
   船舷救生圈、旧轮胎护舷、桅杆/天线/雷达罩/遮阳铁架、舱内可见细节
   ========================================================================== */
export function buildBoats(ctx) {
  const { THREE, palette: P, layout: L } = ctx;
  const WT = L.waterTop, W = L.water;
  const g = ctx.group('boats');

  /* ---------------- 贴图 ---------------- */

  const hullTex = ctx.canvasTexture(512, 256, (c, w, h) => {
    c.fillStyle = '#f2f6f4'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const v = 214 + Math.floor(Math.random() * 40);
      c.fillStyle = `rgba(${v},${v + 3},${v},0.30)`;
      c.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    // 水线污渍与锈痕
    for (let i = 0; i < 26; i++) {
      const x = Math.random() * w, y = h * 0.62 + Math.random() * h * 0.3;
      c.fillStyle = `rgba(${150 + Math.random() * 40},${140 + Math.random() * 30},${120},${0.04 + Math.random() * 0.07})`;
      c.fillRect(x, y, 3 + Math.random() * 16, 2 + Math.random() * 9);
    }
    // 蓝色船名条
    c.fillStyle = '#2f5f74'; c.fillRect(0, h * 0.50, w, h * 0.07);
  });

  const rustTex = ctx.canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#e2e6e3'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = 3 + Math.random() * 12;
      const grd = c.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, 'rgba(154,104,62,0.13)');
      grd.addColorStop(0.55, 'rgba(140,92,54,0.055)');
      grd.addColorStop(1, 'rgba(140,92,54,0)');
      c.fillStyle = grd; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    // 舱顶与舷边的淡流水痕（三渲二：细长色块，不糊成一片）
    for (let i = 0; i < 22; i++) {
      const x = Math.random() * w, y = Math.random() * h * 0.7;
      c.fillStyle = 'rgba(150,158,158,0.10)';
      c.fillRect(x, y, 1.5, 6 + Math.random() * 16);
    }
  });

  const chartTex = ctx.canvasTexture(128, 96, (c, w, h) => {
    c.fillStyle = '#eae3cd'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#7fa8b5'; c.lineWidth = 1.4;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(6, 12 + i * 13);
      c.bezierCurveTo(w * 0.35, 6 + i * 13, w * 0.6, 22 + i * 13, w - 6, 10 + i * 13);
      c.stroke();
    }
    c.strokeStyle = '#b9a06a'; c.lineWidth = 1;
    for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(i * 15, 0); c.lineTo(i * 15 + 6, h); c.stroke(); }
    c.fillStyle = '#3d5560'; c.font = 'bold 9px sans-serif'; c.fillText('潮位表', 8, 12);
  });

  const screenTex = ctx.canvasTexture(64, 64, (c, w, h) => {
    c.fillStyle = '#0d2630'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(120,220,190,0.55)'; c.lineWidth = 1;
    for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(w / 2, h / 2, i * 8, 0, Math.PI * 2); c.stroke(); }
    c.strokeStyle = 'rgba(150,235,205,0.85)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w * 0.86, h * 0.22); c.stroke();
    c.fillStyle = 'rgba(190,255,220,0.9)';
    [[0.3, 0.35], [0.62, 0.62], [0.45, 0.72], [0.72, 0.44]].forEach(([a, b]) => { c.fillRect(a * w, b * h, 3, 3); });
  });

  const sonarTex = ctx.canvasTexture(64, 48, (c, w, h) => {
    c.fillStyle = '#101f28'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(120,200,230,0.30)'; c.fillRect(0, h * 0.55, w, h * 0.45);
    c.strokeStyle = 'rgba(180,240,255,0.75)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(0, h * 0.55);
    for (let x = 0; x <= w; x += 4) c.lineTo(x, h * (0.52 + 0.10 * Math.sin(x * 0.4) + 0.05 * Math.sin(x * 1.1)));
    c.stroke();
    c.fillStyle = 'rgba(255,225,150,0.9)';
    [[0.2, 0.68], [0.55, 0.74], [0.78, 0.63]].forEach(([a, b]) => c.fillRect(a * w, b * h, 4, 2));
  });

  const photoTex = ctx.canvasTexture(64, 48, (c, w, h) => {
    c.fillStyle = '#cfe0e2'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7fa66f'; c.fillRect(0, h * 0.66, w, h * 0.34);
    c.fillStyle = '#8fb0b8'; c.fillRect(0, h * 0.42, w, h * 0.24);
    c.fillStyle = '#c9cfc7'; c.fillRect(w * 0.18, h * 0.28, w * 0.22, h * 0.34);
    c.fillStyle = '#6d7f86'; c.fillRect(w * 0.52, h * 0.30, w * 0.16, h * 0.30);
    c.strokeStyle = '#f4f6f2'; c.lineWidth = 3; c.strokeRect(1.5, 1.5, w - 3, h - 3);
  });

  const charmTex = ctx.canvasTexture(48, 64, (c, w, h) => {
    c.fillStyle = '#d9c9a2'; c.fillRect(w * 0.2, h * 0.18, w * 0.6, h * 0.62);
    c.strokeStyle = '#8a6b3a'; c.lineWidth = 2; c.strokeRect(w * 0.2, h * 0.18, w * 0.6, h * 0.62);
    c.fillStyle = '#7a4a2a'; c.font = 'bold 11px serif'; c.fillText('安全', w * 0.26, h * 0.44);
    c.fillStyle = '#b8352c'; c.fillRect(w * 0.32, h * 0.52, w * 0.36, 5);
  });

  /* ---------------- 材质 ---------------- */

  const matHull = ctx.registerMaterial('hull', {
    kind: 'rigid', color: P.hullWhite, roughness: 0.55, metalness: 0.04, map: hullTex,
    edgeWidth: 0.014, edgeTint: 0x27353a, edgeAmount: 1.0,
  });
  const matHullInner = ctx.registerMaterial('hullInner', {
    kind: 'toony', color: 0xe4eae8,
  });
  const matDeck = ctx.registerMaterial('boatDeck', {
    kind: 'toony', color: 0xdfe6e4, grain: true, grainScale: 8, grainAmt: 0.12,
  });
  const matCabin = ctx.registerMaterial('cabin', {
    kind: 'rigid', color: P.cabinWhite, roughness: 0.5, metalness: 0.05, map: rustTex,
    edgeWidth: 0.016, edgeTint: 0x253237, edgeAmount: 1.0,
  });
  const matCabinMetal = ctx.registerMaterial('cabinMetal', {
    kind: 'rigid', color: 0xdfe5e3, roughness: 0.42, metalness: 0.22,
    edgeWidth: 0.018, edgeTint: 0x243136, edgeAmount: 1.0,
  });
  const matGlass = ctx.registerMaterial('boatGlass', {
    kind: 'toony', color: 0x8fb6bd, transparent: true, opacity: 0.34, depthWrite: false, soft: true,
  });
  const matGlassFrame = ctx.registerMaterial('glassFrame', {
    kind: 'rigid', color: 0xa8b2b4, roughness: 0.45, metalness: 0.35, edgeWidth: 0.02, edgeTint: 0x222d31,
  });
  const matMast = ctx.registerMaterial('mast', {
    kind: 'rigid', color: 0xd4dcd9, roughness: 0.6, metalness: 0.18, edgeWidth: 0.02, edgeTint: 0x263237,
  });
  const matIronDark = ctx.registerMaterial('boatIron', {
    kind: 'rigid', color: P.ironDark, roughness: 0.72, metalness: 0.45, edgeWidth: 0.02, edgeTint: 0x14191c,
  });
  const matRust = ctx.registerMaterial('boatRust', {
    kind: 'rigid', color: P.rust, roughness: 0.86, metalness: 0.35, edgeWidth: 0.02, edgeTint: 0x2a1710,
  });
  const matRubber = ctx.registerMaterial('rubberFender', {
    kind: 'toony', color: 0x39403f, grain: true, grainScale: 6, grainAmt: 0.2,
  });
  const matRingO = ctx.registerMaterial('lifeRing', { kind: 'toony', color: P.lifeRingOrange });
  const matRingW = ctx.registerMaterial('lifeRingWhite', { kind: 'toony', color: P.lifeRingWhite });
  const matStripe = ctx.registerMaterial('hullStripe', { kind: 'toony', color: P.hullStripe });
  const matWood = ctx.registerMaterial('boatWood', {
    kind: 'toony', color: P.woodWarm, grain: true, grainScale: 9, grainAmt: 0.22,
  });
  const matWoodGrey = ctx.registerMaterial('boatWoodGrey', {
    kind: 'toony', color: P.woodGrey, grain: true, grainScale: 10, grainAmt: 0.24,
  });
  const matScreen = ctx.registerMaterial('radarScreen', {
    kind: 'toony', color: 0x0f2b34, emissive: 0x4fd0b0, emissiveIntensity: 0.85, map: screenTex,
  });
  const matSonar = ctx.registerMaterial('sonarScreen', {
    kind: 'toony', color: 0x14242e, emissive: 0x5fbcd8, emissiveIntensity: 0.7, map: sonarTex,
  });
  const matYellowCoat = ctx.registerMaterial('rainCoat', { kind: 'toony', color: 0xe8c248 });
  const matThermos = ctx.registerMaterial('thermos', {
    kind: 'rigid', color: 0x9ea8ab, roughness: 0.35, metalness: 0.6, edgeWidth: 0.02, edgeTint: 0x1f262a,
  });
  const matEnamel = ctx.registerMaterial('enamelCup', { kind: 'toony', color: 0xf1efe6 });
  const matEnamelDark = ctx.registerMaterial('enamelDark', { kind: 'toony', color: 0x2f4a56 });
  const matChart = ctx.registerMaterial('chartPaper', { kind: 'toony', color: 0xeae3cd, map: chartTex });
  const matPhoto = ctx.registerMaterial('photoPaper', { kind: 'toony', color: 0xffffff, map: photoTex });
  const matCharm = ctx.registerMaterial('charmPaper', { kind: 'toony', color: 0xffffff, map: charmTex });
  const matCanopy = ctx.registerMaterial('canopy', {
    kind: 'toony', color: 0xe9ece7, side: THREE.DoubleSide,
  });
  const matCanopyStripe = ctx.registerMaterial('canopyStripe', { kind: 'toony', color: 0x3f7f8c, side: THREE.DoubleSide });

  const ropeDry = ctx.registerMaterial('ropeDry', {
    kind: 'toony', color: P.ropeOrange, grain: true, grainScale: 12, grainAmt: 0.25,
  });
  const ropeWet = ctx.registerMaterial('ropeWet', {
    kind: 'toony', color: P.ropeWet, grain: true, grainScale: 12, grainAmt: 0.22,
  });

  /* ---------------- 船体几何 ---------------- */
  function hullShape(len, beam, depth) {
    const s = new THREE.Shape();
    const hl = len / 2, hb = beam / 2;
    s.moveTo(-hl * 0.98, -hb * 0.86);
    s.lineTo(hl * 0.52, -hb);
    s.quadraticCurveTo(hl * 1.02, -hb * 0.62, hl, 0);
    s.quadraticCurveTo(hl * 1.02, hb * 0.62, hl * 0.52, hb);
    s.lineTo(-hl * 0.98, hb * 0.86);
    s.quadraticCurveTo(-hl * 1.04, 0, -hl * 0.98, -hb * 0.86);
    return s;
  }

  function buildHull(len, beam, depth) {
    const shape = hullShape(len, beam, depth);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: depth * 0.62, bevelEnabled: true, bevelThickness: depth * 0.16,
      bevelSize: beam * 0.07, bevelSegments: 3, curveSegments: 14, steps: 1,
    });
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, -depth * 0.30, 0);
    return geo;
  }

  function deckShape(len, beam) {
    const s = hullShape(len * 0.94, beam * 0.84, 0.01);
    const geo = new THREE.ShapeGeometry(s, 14);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }

  /* ---------------- 单船构建 ---------------- */

  function makeBoat(cfg) {
    const boat = new THREE.Group();
    boat.position.set(cfg.x, WT, cfg.z);
    boat.rotation.y = cfg.ry;
    g.add(boat);

    const len = cfg.len, beam = cfg.beam, depth = cfg.depth;
    const hull = new THREE.Mesh(buildHull(len, beam, depth), matHull);
    hull.castShadow = true; hull.receiveShadow = true;
    boat.add(hull);

    // 船底深色防污漆带
    const bottom = new THREE.Mesh(buildHull(len * 0.96, beam * 0.9, depth * 0.42), matStripe);
    bottom.position.y = -depth * 0.42;
    boat.add(bottom);

    // 甲板
    const deck = new THREE.Mesh(deckShape(len, beam), matDeck);
    deck.position.y = depth * 0.52;
    deck.receiveShadow = true;
    boat.add(deck);

    // 舷内凹陷（让甲板看起来有内部空间）
    const inner = new THREE.Mesh(deckShape(len * 0.82, beam * 0.68), matHullInner);
    inner.position.y = depth * 0.34;
    boat.add(inner);

    // 护舷木条
    const rubRail = new THREE.Mesh(
      ctx.tubeGeometry([
        { x: -len * 0.46, y: depth * 0.46, z: beam * 0.47 },
        { x: -len * 0.1, y: depth * 0.46, z: beam * 0.50 },
        { x: len * 0.35, y: depth * 0.46, z: beam * 0.48 },
        { x: len * 0.86, y: depth * 0.44, z: beam * 0.30 },
        { x: len * 0.98, y: depth * 0.40, z: 0 },
      ], 0.045, 26, 6), matWoodGrey);
    rubRail.castShadow = true; boat.add(rubRail);

    // 船舷色条
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(len * 0.9, 0.075, 0.02), matStripe);
    stripe.position.set(0, depth * 0.10, beam * 0.47); boat.add(stripe);
    const stripe2 = stripe.clone(); stripe2.position.z = -beam * 0.47; boat.add(stripe2);

    /* ---- 驾驶舱 ---- */
    const cabX = cfg.cabX, cabZ = 0;
    const cab = new THREE.Group();
    cab.position.set(cabX, depth * 0.52, cabZ);
    boat.add(cab);

    const cw = cfg.cabW, cd = cfg.cabD, ch = cfg.cabH;
    // 舱体：三面墙 + 顶
    const wallT = 0.045;
    const back = new THREE.Mesh(new THREE.BoxGeometry(wallT, ch, cd), matCabin);
    back.position.set(-cw / 2, ch / 2, 0); back.castShadow = true; back.receiveShadow = true; cab.add(back);
    const sideA = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, wallT), matCabin);
    sideA.position.set(0, ch / 2, cd / 2); sideA.castShadow = true; sideA.receiveShadow = true; cab.add(sideA);
    const sideB = sideA.clone(); sideB.position.z = -cd / 2; cab.add(sideB);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(cw + 0.10, 0.06, cd + 0.10), matCabinMetal);
    roof.position.set(0, ch + 0.03, 0); roof.castShadow = true; roof.receiveShadow = true; cab.add(roof);
    const floor = new THREE.Mesh(new THREE.BoxGeometry(cw, 0.04, cd), matDeck);
    floor.position.set(0, 0.02, 0); cab.add(floor);

    // 前窗玻璃 + 侧窗
    const glassFront = new THREE.Mesh(new THREE.BoxGeometry(0.02, ch * 0.62, cd * 0.86), matGlass);
    glassFront.position.set(cw / 2, ch * 0.52, 0); cab.add(glassFront);
    const glassSideA = new THREE.Mesh(new THREE.BoxGeometry(cw * 0.62, ch * 0.56, 0.02), matGlass);
    glassSideA.position.set(cw * 0.12, ch * 0.55, cd / 2 + 0.005); cab.add(glassSideA);
    const glassSideB = glassSideA.clone(); glassSideB.position.z = -cd / 2 - 0.005; cab.add(glassSideB);

    // 窗框
    const frameMat = matGlassFrame;
    const mkFrame = (w2, h2, x, y, z, ry) => {
      const f = new THREE.Group();
      const barH = 0.035;
      const top = new THREE.Mesh(new THREE.BoxGeometry(w2, barH, barH), frameMat); top.position.set(0, h2 / 2, 0); f.add(top);
      const bot = top.clone(); bot.position.y = -h2 / 2; f.add(bot);
      const l = new THREE.Mesh(new THREE.BoxGeometry(barH, h2, barH), frameMat); l.position.set(-w2 / 2, 0, 0); f.add(l);
      const r = l.clone(); r.position.x = w2 / 2; f.add(r);
      const mid = new THREE.Mesh(new THREE.BoxGeometry(barH * 0.7, h2, barH), frameMat); f.add(mid);
      f.position.set(x, y, z); f.rotation.y = ry || 0;
      f.children.forEach(c2 => { c2.castShadow = true; });
      cab.add(f);
    };
    mkFrame(cd * 0.86, ch * 0.62, cw / 2 + 0.012, ch * 0.52, 0, Math.PI / 2);
    mkFrame(cw * 0.62, ch * 0.56, cw * 0.12, ch * 0.55, cd / 2 + 0.014, 0);
    mkFrame(cw * 0.62, ch * 0.56, cw * 0.12, ch * 0.55, -cd / 2 - 0.014, 0);

    /* ---- 舱内细节（可透过玻璃看到） ---- */
    const interior = new THREE.Group();
    cab.add(interior);
    ctx.addInterior(interior);

    // 控制台
    const console1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, ch * 0.44, cd * 0.72), matCabinMetal);
    console1.position.set(cw / 2 - 0.14, ch * 0.26, 0); console1.castShadow = true; interior.add(console1);
    const consoleTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, cd * 0.74), matDeck);
    consoleTop.position.set(cw / 2 - 0.12, ch * 0.48, 0); interior.add(consoleTop);

    // 船舵
    const wheel = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.022, 6, 18), matWood);
    wheel.add(rim);
    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.30, 5), matWood);
      spoke.rotation.z = (i / 5) * Math.PI * 2;
      wheel.add(spoke);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 8), matIronDark);
    hub.rotation.x = Math.PI / 2; wheel.add(hub);
    wheel.position.set(cw / 2 - 0.20, ch * 0.50, 0);
    wheel.rotation.set(Math.PI / 2 - 0.32, 0, 0);
    wheel.children.forEach(c2 => { c2.castShadow = true; });
    interior.add(wheel);
    ctx.addMotion(wheel, (o, t) => { o.rotation.z = Math.sin(t * 0.42) * 0.22; });

    // 雷达屏 + 鱼探仪
    const radar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.19, 0.24), matScreen);
    radar.position.set(cw / 2 - 0.10, ch * 0.60, cd * 0.20); interior.add(radar);
    const sonar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.19), matSonar);
    sonar.position.set(cw / 2 - 0.10, ch * 0.56, -cd * 0.22); interior.add(sonar);
    ctx.addMotion(radar, (o, t) => { o.material.emissiveIntensity = 0.62 + 0.36 * (0.5 + 0.5 * Math.sin(t * 2.4)); });
    ctx.addMotion(sonar, (o, t) => { o.material.emissiveIntensity = 0.52 + 0.30 * (0.5 + 0.5 * Math.sin(t * 1.7 + 1.1)); });

    // 夹在板上的海图与潮汐表
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.24, 0.30), matDeck);
    board.position.set(-cw / 2 + 0.06, ch * 0.58, cd * 0.22); interior.add(board);
    const chart = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.17), matChart);
    chart.rotation.y = Math.PI / 2; chart.position.set(-cw / 2 + 0.075, ch * 0.60, cd * 0.22); interior.add(chart);
    const tide = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.15), matChart);
    tide.rotation.y = Math.PI / 2; tide.position.set(-cw / 2 + 0.075, ch * 0.36, -cd * 0.18); interior.add(tide);

    // 保温壶 + 搪瓷杯
    const flask = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.19, 10), matThermos);
    flask.position.set(cw / 2 - 0.24, ch * 0.50 + 0.10, -cd * 0.30); flask.castShadow = true; interior.add(flask);
    const flaskCap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.05, 10), matEnamelDark);
    flaskCap.position.set(cw / 2 - 0.24, ch * 0.50 + 0.21, -cd * 0.30); interior.add(flaskCap);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.032, 0.07, 10), matEnamel);
    cup.position.set(cw / 2 - 0.30, ch * 0.50 + 0.04, -cd * 0.16); interior.add(cup);
    const cup2 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.030, 0.065, 10), matEnamel);
    cup2.position.set(cw / 2 - 0.34, ch * 0.50 + 0.035, cd * 0.34); interior.add(cup2);

    // 挂在钩上的黄色雨衣
    const coat = new THREE.Mesh(
      ctx.mergeGeos([
        new THREE.BoxGeometry(0.14, 0.30, 0.06).translate(0, 0, 0),
        new THREE.BoxGeometry(0.05, 0.22, 0.05).translate(-0.11, -0.04, 0),
        new THREE.BoxGeometry(0.05, 0.22, 0.05).translate(0.11, -0.04, 0),
      ]), matYellowCoat);
    coat.position.set(-cw / 2 + 0.10, ch * 0.62, -cd * 0.30);
    coat.castShadow = true; interior.add(coat);
    const hook = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), matIronDark);
    hook.position.set(-cw / 2 + 0.10, ch * 0.80, -cd * 0.30); interior.add(hook);
    ctx.addMotion(coat, (o, t) => { o.rotation.z = Math.sin(t * 0.85 + cfg.ph) * 0.05; });

    // 贴在窗边的护身符与渔获照片
    const charm = new THREE.Mesh(new THREE.PlaneGeometry(0.10, 0.13), matCharm);
    charm.rotation.y = Math.PI / 2; charm.position.set(cw / 2 - 0.055, ch * 0.72, cd * 0.36); interior.add(charm);
    const photo = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.11), matPhoto);
    photo.rotation.y = Math.PI / 2; photo.position.set(cw / 2 - 0.055, ch * 0.30, cd * 0.40); interior.add(photo);
    const photo2 = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.09), matPhoto);
    photo2.rotation.y = Math.PI / 2; photo2.position.set(cw / 2 - 0.055, ch * 0.44, -cd * 0.42); interior.add(photo2);

    // 舱内座椅
    const seat = new THREE.Mesh(new THREE.BoxGeometry(cw * 0.55, 0.05, 0.20), matWood);
    seat.position.set(-cw * 0.10, 0.24, 0); seat.castShadow = true; interior.add(seat);
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(cw * 0.55, 0.20, 0.045), matWood);
    seatBack.position.set(-cw * 0.10, 0.36, -0.11); interior.add(seatBack);

    /* ---- 桅杆 / 天线 / 雷达罩 / 遮阳铁架 ---- */
    const mastH = cfg.mastH;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.05, mastH, 8), matMast);
    mast.position.set(cfg.mastX, depth * 0.52 + ch + mastH / 2, 0);
    mast.castShadow = true; boat.add(mast);
    // 桅杆顶端（世界坐标）：供海鸥停栖
    ctx.boatMasts.push({
      x: cfg.x + Math.cos(cfg.ry) * cfg.mastX,
      y: WT + depth * 0.52 + ch + mastH * 0.92,
      z: cfg.z - Math.sin(cfg.ry) * cfg.mastX,
    });

    // 雷达罩
    if (cfg.radarDome) {
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), matCabin);
      dome.position.set(cfg.mastX, depth * 0.52 + ch + mastH * 0.62, 0);
      dome.castShadow = true; boat.add(dome);
      const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.10, 10), matIronDark);
      domeBase.position.set(cfg.mastX, depth * 0.52 + ch + mastH * 0.62 - 0.06, 0); boat.add(domeBase);
      ctx.addMotion(dome, (o, t) => { o.rotation.y = Math.sin(t * 0.30 + cfg.ph) * 1.1 + t * 0.12; });
    }

    // 鞭状天线
    [[0.02, 0.9, 0.16], [0.015, 0.62, -0.14]].forEach(([ar, ah, az], i) => {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(ar * 0.4, ar, ah, 6), matIronDark);
      ant.position.set(cfg.mastX + (i ? 0.16 : -0.14), depth * 0.52 + ch + ah / 2, az);
      ant.castShadow = true; boat.add(ant);
      ctx.addMotion(ant, (o, t) => { o.rotation.z = Math.sin(t * 2.1 + i * 1.4 + cfg.ph) * 0.045; });
    });

    // 横桁与信号灯
    const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.62, 6), matMast);
    yard.rotation.z = Math.PI / 2;
    yard.position.set(cfg.mastX, depth * 0.52 + ch + mastH * 0.86, 0);
    yard.castShadow = true; boat.add(yard);
    const navLight = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 6),
      ctx.registerMaterial('navLightRed', { kind: 'toony', color: 0xd0524a, emissive: 0x8c2a20, emissiveIntensity: 0.5 }));
    navLight.position.set(cfg.mastX, depth * 0.52 + ch + mastH * 0.95, 0); boat.add(navLight);

    // 遮阳铁架（船尾）
    if (cfg.canopy) {
      const cw2 = cfg.canopyW, cd2 = cfg.canopyD, chh = cfg.canopyH;
      const px = cfg.canopyX;
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, chh, 6), matMast);
        post.position.set(px + sx * cw2 / 2, depth * 0.52 + chh / 2, sz * cd2 / 2);
        post.castShadow = true; boat.add(post);
      });
      const canopyGeo = new THREE.PlaneGeometry(cw2 + 0.16, cd2 + 0.16, 6, 4);
      {
        const pos = canopyGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i), y = pos.getY(i);
          pos.setZ(i, -Math.pow(x / (cw2 * 0.5), 2) * 0.06 - Math.pow(y / (cd2 * 0.5), 2) * 0.04);
        }
        canopyGeo.computeVertexNormals();
      }
      const canopy = new THREE.Mesh(canopyGeo, matCanopy);
      canopy.rotation.x = -Math.PI / 2;
      canopy.position.set(px, depth * 0.52 + chh, 0);
      canopy.castShadow = true; boat.add(canopy);
      // 条纹边
      const trim = new THREE.Mesh(new THREE.PlaneGeometry(cw2 + 0.18, 0.11), matCanopyStripe);
      trim.position.set(px, depth * 0.52 + chh - 0.10, cd2 / 2 + 0.09);
      trim.rotation.x = 0.10; boat.add(trim);
      ctx.addMotion(canopy, (o, t) => { o.rotation.z = Math.sin(t * 1.25 + cfg.ph) * 0.012; });
    }

    /* ---- 船舷救生圈与轮胎护舷 ---- */
    const ringGeo = ctx.registerShared('ring', new THREE.TorusGeometry(0.135, 0.045, 7, 16));
    const ringW = new THREE.Mesh(ringGeo, matRingW);
    const ringO = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.048, 7, 16), matRingO);
    const rx = cfg.ringX;
    ringO.position.set(rx, depth * 0.30, beam * 0.46);
    ringO.rotation.set(Math.PI / 2 - 0.12, 0, 0.10);
    ringO.castShadow = true; boat.add(ringO);
    ringW.position.set(rx, depth * 0.30, beam * 0.455);
    ringW.rotation.set(Math.PI / 2 - 0.12, 0, 0.10);
    boat.add(ringW);
    ctx.addMotion(ringO, (o, t) => { o.rotation.z = 0.10 + Math.sin(t * 0.9 + cfg.ph) * 0.06; });
    ctx.addMotion(ringW, (o, t) => { o.rotation.z = 0.10 + Math.sin(t * 0.9 + cfg.ph) * 0.06; });

    const tireGeo = ctx.registerShared('tire', new THREE.TorusGeometry(0.21, 0.085, 8, 14));
    const tireList = [];
    cfg.fenders.forEach((fz, i) => {
      tireList.push({ x: -len * 0.10 + fz * len * 0.5, y: depth * 0.16, z: beam * 0.46, rx: Math.PI / 2 - 0.10, ry: 0, rz: (i % 2 ? 0.2 : -0.15), s: 1 });
    });
    ctx.instancedStatic(tireGeo, matRubber, tireList);
    ctx.addEmitter((t, dt) => {
      ctx._fenderAcc = (ctx._fenderAcc || 0) + dt;
      if (ctx._fenderAcc > 4.2 && ctx.rnd() < 0.4) {
        ctx._fenderAcc = 0;
        const wx = boat.position.x, wz = boat.position.z;
        if (ctx.spawnRipple) ctx.spawnRipple(wx + Math.sin(t) * 0.4, ctx.waterHeight(wx, wz, t) + 0.02, wz, 0.14, 1.6);
      }
    });

    /* ---- 船尾细节 ---- */
    if (cfg.sternBox) {
      const box1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.46), matWoodGrey);
      box1.position.set(-len * 0.36, depth * 0.66, 0); box1.castShadow = true; boat.add(box1);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.48), matDeck);
      lid.position.set(-len * 0.36, depth * 0.80, 0); boat.add(lid);
    }
    if (cfg.crateStack) {
      const crateGeo = ctx.sharedGeo.crate || ctx.registerShared('crate', new THREE.BoxGeometry(0.34, 0.20, 0.26));
      const matCrateBlue = ctx.registerMaterial('crateBlue', { kind: 'toony', color: P.crateBlue });
      const matCrateWhite = ctx.registerMaterial('crateWhite', { kind: 'toony', color: P.crateWhite });
      const blueList = [], whiteList = [];
      for (let i = 0; i < cfg.crateStack; i++) {
        const item = {
          x: -len * 0.20 + (i % 2) * 0.06, y: depth * 0.62 + Math.floor(i / 2) * 0.21,
          z: (i % 3 - 1) * 0.20, ry: (ctx.rnd() - 0.5) * 0.3, s: 1,
        };
        (i % 2 ? blueList : whiteList).push(item);
      }
      ctx.instancedStatic(crateGeo, matCrateBlue, blueList);
      ctx.instancedStatic(crateGeo, matCrateWhite, whiteList);
    }

    /* ---- 船内鱼箱与渔具 ---- */
    const fishBoxGeo = ctx.sharedGeo.fishBox || ctx.registerShared('fishBox', new THREE.BoxGeometry(0.40, 0.19, 0.28));
    const boxList = [];
    for (let i = 0; i < (cfg.boxes || 3); i++) {
      boxList.push({
        x: -len * 0.30 + i * 0.30, y: depth * 0.46 + (i % 2) * 0.20,
        z: (ctx.rnd() - 0.5) * beam * 0.4, ry: (ctx.rnd() - 0.5) * 0.5, s: 0.9 + ctx.rnd() * 0.2,
      });
    }
    const matFishBox = ctx.registerMaterial('fishBoxMat', { kind: 'toony', color: 0xeef1ec });
    ctx.instancedStatic(fishBoxGeo, matFishBox, boxList);

    /* ---- 动态：随水摇晃 ---- */
    const baseRy = cfg.ry;
    ctx.addMotion(boat, (o, t) => {
      const h = ctx.waterHeight(cfg.x, cfg.z, t);
      o.position.y = h - 0.10;
      o.rotation.z = Math.sin(t * 0.86 + cfg.ph) * 0.030 + Math.sin(t * 1.63 + cfg.ph * 1.7) * 0.014;
      o.rotation.x = Math.cos(t * 0.72 + cfg.ph * 0.8) * 0.024;
      o.rotation.y = baseRy + Math.sin(t * 0.34 + cfg.ph) * 0.016;
    });

    return boat;
  }

  /* ---------------- 泊位布置 ---------------- */

  ctx.boatReflections = [];
  ctx.lampReflections = ctx.lampReflections || [];
  ctx.gullReflections = [];
  ctx.boatMasts = [];

  const boats = [
    {
      x: 1.35, z: W.z0 + 1.15, ry: -0.16, len: 3.6, beam: 1.42, depth: 0.86,
      cabX: 0.62, cabW: 1.10, cabD: 1.12, cabH: 0.92, mastX: 0.62, mastH: 1.35,
      radarDome: true, canopy: true, canopyX: -1.02, canopyW: 1.30, canopyD: 1.20, canopyH: 1.05,
      ringX: 1.42, fenders: [-0.5, 0.05, 0.6], sternBox: true, boxes: 3, ph: 0.4,
    },
    {
      x: 3.35, z: W.z0 + 1.72, ry: -0.30, len: 3.1, beam: 1.30, depth: 0.80,
      cabX: 0.42, cabW: 0.98, cabD: 1.02, cabH: 0.86, mastX: 0.42, mastH: 1.55,
      radarDome: false, canopy: true, canopyX: -0.92, canopyW: 1.16, canopyD: 1.06, canopyH: 0.98,
      ringX: 1.18, fenders: [-0.45, 0.15], sternBox: false, boxes: 4, ph: 2.1,
    },
    {
      x: 5.10, z: W.z0 + 2.70, ry: -0.62, len: 4.0, beam: 1.50, depth: 0.92,
      cabX: 0.72, cabW: 1.22, cabD: 1.20, cabH: 1.00, mastX: 0.72, mastH: 1.72,
      radarDome: true, canopy: true, canopyX: -1.20, canopyW: 1.42, canopyD: 1.28, canopyH: 1.12,
      ringX: 1.55, fenders: [-0.55, -0.05, 0.5], sternBox: true, boxes: 3, ph: 4.0,
    },
    {
      x: W.x0 + 1.20, z: 1.15, ry: Math.PI / 2 - 0.12, len: 2.7, beam: 1.18, depth: 0.74,
      cabX: 0.30, cabW: 0.86, cabD: 0.94, cabH: 0.80, mastX: 0.30, mastH: 1.20,
      radarDome: false, canopy: false, canopyX: -0.8, canopyW: 1.0, canopyD: 1.0, canopyH: 0.9,
      ringX: 1.0, fenders: [-0.4, 0.2], sternBox: true, boxes: 2, ph: 5.3,
    },
  ];

  boats.forEach((cfg, i) => {
    const boat = makeBoat(cfg);
    ctx.boatReflections.push({
      x: cfg.x, z: cfg.z, ry: cfg.ry, ph: cfg.ph,
      w: 22 + cfg.len * 12, d: 12 + cfg.beam * 12,
    });
    // 船舷滴水
    ctx.addDripSource(cfg.x + Math.sin(cfg.ry) * cfg.beam * 0.4, L.waterTop + 0.28,
      cfg.z + Math.cos(cfg.ry) * cfg.beam * 0.4, 3.4 + i * 0.9);
    // 舱顶粼光
    ctx.causticCeiling({
      x: cfg.x + Math.cos(cfg.ry) * cfg.cabX, y: L.waterTop + cfg.cabH + cfg.depth * 0.52 - 0.05,
      z: cfg.z, w: cfg.cabW * 0.9, d: cfg.cabD * 0.9, opacity: 0.42, scale: 0.22,
    });
  });

  /* ---------------- 粗缆绳：绕柱数圈后垂入水中 ---------------- */

  const bollards = ctx.bollardSites || [];
  const ropeMatDry = ropeDry, ropeMatWet = ropeWet;

  bollards.slice(0, 6).forEach((b, bi) => {
    const nearest = boats.reduce((best, c2, i2) => {
      const d = Math.hypot(c2.x - b.x, c2.z - b.z);
      return d < best.d ? { d, i: i2 } : best;
    }, { d: 1e9, i: 0 });
    const cfg = boats[nearest.i];
    const anchor = { x: cfg.x - Math.sin(cfg.ry) * cfg.len * 0.42, z: cfg.z - Math.cos(cfg.ry) * cfg.len * 0.42 };

    const pts = [];
    const from = new THREE.Vector3(anchor.x, L.waterTop + 0.30, anchor.z);
    const to = new THREE.Vector3(b.x, L.quayTop + 0.42, b.z);
    const dir = to.clone().sub(from);
    const perp = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
    // 绕柱三圈
    const coils = 3;
    const R = 0.20;
    for (let i = 0; i <= 30; i++) {
      const t = i / 30;
      const base = from.clone().lerp(to.clone().multiplyScalar(1).set(to.x, to.y, to.z), t);
      if (t > 0.55) {
        const k = (t - 0.55) / 0.45;
        const ang = k * coils * Math.PI * 2 + bi;
        base.x += Math.cos(ang) * R * (0.6 + k * 0.5) * perp.x;
        base.z += Math.cos(ang) * R * (0.6 + k * 0.5) * perp.z;
        base.y += Math.sin(ang) * 0.05;
      }
      base.y += Math.sin(t * Math.PI) * -0.34;   // 垂度
      pts.push(base);
    }
    // 垂入水中的一段
    const tail = pts[pts.length - 1].clone();
    for (let i = 1; i <= 6; i++) {
      pts.push(new THREE.Vector3(
        tail.x + perp.x * 0.02 * i,
        tail.y - i * 0.28,
        tail.z + perp.z * 0.02 * i
      ));
    }

    const geo = ctx.tubeGeometry(pts, 0.045, 40, 7);
    const rope = new THREE.Mesh(geo, bi % 2 ? ropeMatWet : ropeMatDry);
    rope.castShadow = true;
    g.add(rope);

    // 时紧时松
    const baseScale = 1;
    ctx.addMotion(rope, (o, t) => {
      const k = 1 + Math.sin(t * 0.62 + bi * 1.3) * 0.012;
      o.scale.set(1, k, 1);
      o.position.y = Math.sin(t * 0.62 + bi * 1.3) * 0.022;
    });
  });

  /* ---------------- 码头边缘的备用缆绳与系缆耳 ---------------- */
  const cleatGeo = ctx.mergeGeos([
    new THREE.CylinderGeometry(0.03, 0.03, 0.30, 6).rotateZ(Math.PI / 2),
    new THREE.CylinderGeometry(0.045, 0.045, 0.10, 6).translate(-0.13, 0.04, 0),
    new THREE.CylinderGeometry(0.045, 0.045, 0.10, 6).translate(0.13, 0.04, 0),
  ]);
  const cleatList = [];
  for (let i = 0; i < 9; i++) {
    const onFront = i < 5;
    if (onFront) cleatList.push({ x: -1.2 + i * 1.5, y: L.quayTop + 0.06, z: L.water.z0 - 0.28, ry: (ctx.rnd() - 0.5) * 0.4, s: 1 });
    else cleatList.push({ x: L.water.x0 - 0.28, y: L.quayTop + 0.06, z: L.water.z0 + 0.8 + (i - 5) * 1.3, ry: Math.PI / 2, s: 1 });
  }
  ctx.instancedStatic(cleatGeo, matIronDark, cleatList);

  ctx.boatsGroup = g;
  ctx.boatConfigs = boats;
}
