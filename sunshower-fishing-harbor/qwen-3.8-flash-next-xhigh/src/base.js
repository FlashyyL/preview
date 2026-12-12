/* ==========================================================================
   base.js — 正方形底座：混凝土码头块、岸壁剖面、水下剖面、消波块
   ========================================================================== */
export function buildBase(ctx) {
  const { THREE, palette: P, layout: L, tex: T } = ctx;
  const H = L.half, BOT = L.baseBottom, QT = L.quayTop, WT = L.waterTop, BED = L.bedTop;
  const W = L.water, HI = L.hill;
  const g = ctx.group('base');

  /* ---------------- 贴图 ---------------- */

  // 混凝土砌块剖面：层层砌筑 + 深浅潮位线
  const sectionTex = ctx.canvasTexture(1024, 1024, (c, W2, H2) => {
    c.fillStyle = '#b9bfc2'; c.fillRect(0, 0, W2, H2);
    const rows = 15, rh = H2 / rows;
    for (let r = 0; r < rows; r++) {
      const cols = 5 + (r % 3);
      const shift = (r % 2) ? 0.5 : 0.18;
      for (let k = -1; k < cols; k++) {
        const x0 = ((k + shift) / cols) * W2, x1 = ((k + 1 + shift) / cols) * W2;
        const tone = 172 + Math.floor(Math.random() * 46);
        const warm = Math.random() < 0.3 ? 8 : 0;
        c.fillStyle = `rgb(${tone + warm},${tone + 2},${tone - 4})`;
        c.fillRect(x0 + 2, r * rh + 2, (x1 - x0) - 4, rh - 4);
        // 砌块内麻点
        for (let s = 0; s < 26; s++) {
          const v = 120 + Math.floor(Math.random() * 110);
          c.fillStyle = `rgba(${v},${v},${v},0.30)`;
          c.fillRect(x0 + 2 + Math.random() * ((x1 - x0) - 6), r * rh + 2 + Math.random() * (rh - 6), 2.4, 2.4);
        }
      }
      // 灰缝阴影
      c.fillStyle = 'rgba(96,104,108,0.42)';
      c.fillRect(0, r * rh, W2, 3);
    }
    // 潮位线：深浅不一的水平带
    const bands = [
      { y: 0.10, h: 0.055, col: 'rgba(58,96,92,0.34)' },
      { y: 0.17, h: 0.030, col: 'rgba(74,112,104,0.26)' },
      { y: 0.235, h: 0.045, col: 'rgba(46,84,86,0.30)' },
      { y: 0.32, h: 0.022, col: 'rgba(96,124,112,0.22)' },
      { y: 0.045, h: 0.030, col: 'rgba(122,140,128,0.24)' },
    ];
    bands.forEach(b => {
      c.fillStyle = b.col;
      c.fillRect(0, H2 - b.y * H2 - b.h * H2, W2, b.h * H2);
    });
    // 水渍垂流
    for (let i = 0; i < 46; i++) {
      const x = Math.random() * W2, len = (0.08 + Math.random() * 0.30) * H2;
      const grd = c.createLinearGradient(0, H2 * 0.30, 0, H2 * 0.30 + len);
      grd.addColorStop(0, 'rgba(120,140,142,0.0)');
      grd.addColorStop(0.4, 'rgba(96,118,122,0.20)');
      grd.addColorStop(1, 'rgba(70,96,102,0.0)');
      c.fillStyle = grd; c.fillRect(x, H2 * 0.30, 3 + Math.random() * 7, len);
    }
    // 底部潮湿加深 + 海藻绿
    const gb = c.createLinearGradient(0, H2, 0, H2 * 0.72);
    gb.addColorStop(0, 'rgba(44,78,78,0.55)');
    gb.addColorStop(1, 'rgba(44,78,78,0.0)');
    c.fillStyle = gb; c.fillRect(0, H2 * 0.72, W2, H2 * 0.28);
  });

  // 堤岸顶面：磨损、水渍、伸缩缝
  const topTex = ctx.canvasTexture(1024, 1024, (c, W2, H2) => {
    c.fillStyle = '#c9cdcf'; c.fillRect(0, 0, W2, H2);
    for (let i = 0; i < 4200; i++) {
      const v = 168 + Math.floor(Math.random() * 74);
      c.fillStyle = `rgba(${v},${v + 2},${v - 2},0.34)`;
      c.fillRect(Math.random() * W2, Math.random() * H2, 2.2, 2.2);
    }
    // 伸缩缝
    c.strokeStyle = 'rgba(92,102,106,0.55)'; c.lineWidth = 3;
    for (let i = 1; i < 4; i++) {
      c.beginPath(); c.moveTo(i * W2 / 4, 0); c.lineTo(i * W2 / 4 + 8, H2); c.stroke();
      c.beginPath(); c.moveTo(0, i * H2 / 4); c.lineTo(W2, i * H2 / 4 - 6); c.stroke();
    }
    // 湿润水渍斑块
    for (let i = 0; i < 34; i++) {
      const x = Math.random() * W2, y = Math.random() * H2, r = 30 + Math.random() * 130;
      const grd = c.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, 'rgba(126,146,150,0.34)');
      grd.addColorStop(0.7, 'rgba(132,152,154,0.14)');
      grd.addColorStop(1, 'rgba(132,152,154,0)');
      c.fillStyle = grd; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
    // 磨损划痕
    for (let i = 0; i < 70; i++) {
      c.strokeStyle = `rgba(214,218,218,${0.10 + Math.random() * 0.22})`;
      c.lineWidth = 1 + Math.random() * 2;
      c.beginPath();
      const x = Math.random() * W2, y = Math.random() * H2;
      c.moveTo(x, y); c.lineTo(x + (Math.random() - 0.5) * 120, y + (Math.random() - 0.5) * 120);
      c.stroke();
    }
  }, { repeat: [2, 2] });

  const topMapDry = ctx.cloneRepeat(topTex, 2, 2);
  const topMapWet = ctx.cloneRepeat(topTex, 1.1, 1.1);

  /* ---------------- 材质 ---------------- */

  const matSection = ctx.registerMaterial('concreteSection', {
    kind: 'rigid', color: 0xc6cacc, roughness: 0.94, metalness: 0.02,
    map: sectionTex, edgeWidth: 0.010, edgeTint: 0x2b3a3f, edgeAmount: 0.85,
  });
  const matQuayTop = ctx.registerMaterial('concreteTop', {
    kind: 'rigid', color: 0xd5dadb, roughness: 0.72, metalness: 0.03,
    map: topMapDry, edgeWidth: 0.008, edgeTint: 0x2f3d42, edgeAmount: 0.55,
  });
  const matQuayTopWet = ctx.registerMaterial('concreteTopWet', {
    kind: 'rigid', color: 0xb9c7c9, roughness: 0.42, metalness: 0.06,
    map: topMapWet, edgeWidth: 0.008, edgeTint: 0x2b383d, edgeAmount: 0.5,
  });
  const matQuayMass = ctx.registerMaterial('concreteMass', {
    kind: 'rigid', color: 0xb4babd, roughness: 0.95, metalness: 0.02,
    edgeWidth: 0.009, edgeTint: 0x2c3a40, edgeAmount: 0.7,
  });
  const matBedSlab = ctx.registerMaterial('bedSlab', {
    kind: 'rigid', color: P.concreteBed, roughness: 0.98, metalness: 0.0,
    edgeWidth: 0.008, edgeTint: 0x1d2b31, edgeAmount: 0.6,
  });
  const matRock = ctx.registerMaterial('seaRock', {
    kind: 'rigid', color: 0x6d7f83, roughness: 0.92, metalness: 0.02,
    edgeWidth: 0.018, edgeTint: 0x24333a, edgeAmount: 0.9,
  });
  const matChain = ctx.registerMaterial('chainIron', {
    kind: 'rigid', color: 0x5b5f60, roughness: 0.62, metalness: 0.72,
    edgeWidth: 0.02, edgeTint: 0x1d2225, edgeAmount: 0.8,
  });
  const matTireOld = ctx.registerMaterial('tireSunken', {
    kind: 'rigid', color: 0x3a4145, roughness: 0.9, metalness: 0.05,
    edgeWidth: 0.016, edgeTint: 0x141a1d, edgeAmount: 0.9,
  });
  const matTetrapod = ctx.registerMaterial('tetrapod', {
    kind: 'toony', color: 0x9ba4a7, grain: true, grainScale: 4.0, grainAmt: 0.20,
  });
  const matTetrapodWet = ctx.registerMaterial('tetrapodWet', {
    kind: 'toony', color: 0x7f8d91, grain: true, grainScale: 4.5, grainAmt: 0.16,
  });

  const kelpSway = ctx.registerSwayMaterial('kelpSway', {
    colorA: P.kelp, colorB: P.kelpLite, amp: 0.10, speed: 1.35, phase: 1.1, topY: 0.62, side: THREE.DoubleSide,
  });
  const grassSway = ctx.registerSwayMaterial('seagrassSway', {
    colorA: 0x2f6b4c, colorB: 0x6fa872, amp: 0.20, speed: 0.95, phase: 1.5, topY: 0.72, side: THREE.DoubleSide,
  });

  /* ---------------- 底座主体 ---------------- */

  function box(w, h, d, mat, x, y, z, opts) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = !(opts && opts.noShadow);
    m.receiveShadow = true;
    if (opts && opts.renderOrder !== undefined) m.renderOrder = opts.renderOrder;
    g.add(m);
    return m;
  }

  // 全宽底板（从床面以下到底座底）
  box(H * 2, BED - BOT, H * 2, matBedSlab, 0, (BOT + BED) / 2, 0);

  // 码头前堤带（z: -H .. W.z0，全宽）
  const frontD = W.z0 + H;
  box(H * 2, QT - BED, frontD, matQuayMass, 0, (BED + QT) / 2, (-H + W.z0) / 2);
  // 码头左岸臂（x: -H .. W.x0，z: W.z0 .. H）
  const armW = W.x0 + H, armD = H - W.z0;
  box(armW, QT - BED, armD, matQuayMass, (-H + W.x0) / 2, (BED + QT) / 2, (W.z0 + H) / 2);

  // 堤岸顶面（干燥 / 湿润分区）
  const topFront = box(H * 2, 0.14, frontD, matQuayTop, 0, QT - 0.07, (-H + W.z0) / 2);
  topFront.material = matQuayTop;
  const topArm = box(armW, 0.14, armD, matQuayTopWet, (-H + W.x0) / 2, QT - 0.07, (W.z0 + H) / 2);

  // 外壁剖面贴面层（薄板覆盖四个外侧面，提供砌筑块与潮位线细节）
  const panel = (w, h, x, y, z, ry, tex) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matSection);
    m.position.set(x, y, z); m.rotation.y = ry;
    m.receiveShadow = true; g.add(m); return m;
  };
  const massH = QT - BOT;
  // 近侧（z = -H）：全宽混凝土剖面
  panel(H * 2, massH, 0, BOT + massH / 2, -H - 0.012, 0);
  // 左側（x = -H）：混凝土剖面
  panel(H * 2, massH, -H - 0.012, BOT + massH / 2, 0, Math.PI / 2);
  // 远侧（z = +H）：左半混凝土（岸臂 + 山坡角）
  panel(armW, massH, (-H + W.x0) / 2, BOT + massH / 2, H + 0.012, Math.PI);
  // 右侧（x = +H）：近半混凝土（前堤带）
  panel(frontD, massH, H + 0.012, BOT + massH / 2, (-H + W.z0) / 2, -Math.PI / 2);
  // 右侧远半：底板厚度剖面（水下部分可见）
  panel(W.z1 - W.z0, BED - BOT, H + 0.012, BOT + (BED - BOT) / 2, (W.z0 + W.z1) / 2, -Math.PI / 2);
  // 远侧：底板厚度剖面（水域下方）
  panel(W.x1 - W.x0, BED - BOT, (W.x0 + W.x1) / 2, BOT + (BED - BOT) / 2, H + 0.012, Math.PI);
  // 水域外立面：紧贴半透明水体剖面的内侧加深带（让水下床面与剖面更分明）
  const bedlineMat = ctx.registerMaterial('bedLine', { kind: 'toony', color: 0x39656f, transparent: true, opacity: 0.62 });
  [H - 0.03, W.x1 - 0.03].forEach((px, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(i === 0 ? W.z1 - W.z0 : W.x1 - W.x0, BED - BOT), bedlineMat);
    if (i === 0) { m.position.set(px, BOT + (BED - BOT) / 2, (W.z0 + W.z1) / 2); m.rotation.y = -Math.PI / 2; }
    else { m.position.set((W.x0 + W.x1) / 2, BOT + (BED - BOT) / 2, px); m.rotation.y = Math.PI; }
    m.renderOrder = 1; g.add(m);
  });

  /* ---------------- 面向水域的岸壁细节 ---------------- */

  // 岸壁内侧（面向水域）：z = W.z0 面（x: W.x0..W.x1）与 x = W.x0 面（z: W.z0..W.z1）
  const wallA = new THREE.Mesh(
    new THREE.PlaneGeometry(W.x1 - W.x0, QT - BOT),
    matSection
  );
  wallA.position.set((W.x0 + W.x1) / 2, BOT + (QT - BOT) / 2, W.z0 + 0.012);
  wallA.rotation.y = 0;
  wallA.rotation.y = Math.PI;   // 朝向 +z 水域
  wallA.rotation.y = 0;
  wallA.lookAt(new THREE.Vector3((W.x0 + W.x1) / 2, BOT + (QT - BOT) / 2, W.z0 + 2));
  wallA.receiveShadow = true; g.add(wallA);

  const wallB = new THREE.Mesh(
    new THREE.PlaneGeometry(W.z1 - W.z0, QT - BOT),
    matSection
  );
  wallB.position.set(W.x0 + 0.012, BOT + (QT - BOT) / 2, (W.z0 + W.z1) / 2);
  wallB.rotation.y = Math.PI / 2;
  wallB.receiveShadow = true; g.add(wallB);

  // 潮位线：水平深色带（两条水面高度）
  const tideMat = ctx.registerMaterial('tideLine', { kind: 'toony', color: 0x40655f, transparent: true, opacity: 0.78 });
  const tideMat2 = ctx.registerMaterial('tideLine2', { kind: 'toony', color: 0x5c7f74, transparent: true, opacity: 0.55 });
  [[WT + 0.16, tideMat2], [WT - 0.06, tideMat], [WT - 0.62, tideMat2]].forEach(([yy, mm]) => {
    const a = new THREE.Mesh(new THREE.BoxGeometry(W.x1 - W.x0 + 0.02, 0.09, 0.03), mm);
    a.position.set((W.x0 + W.x1) / 2, yy, W.z0 + 0.03); g.add(a);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.09, W.z1 - W.z0 + 0.02), mm);
    b.position.set(W.x0 + 0.03, yy, (W.z0 + W.z1) / 2); g.add(b);
  });

  // 藤壶 / 牡蛎壳：实例化小凸起，密集在潮位线附近
  const barnacleGeo = new THREE.SphereGeometry(0.075, 6, 4, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const matBarnacle = ctx.registerMaterial('barnacle', { kind: 'toony', color: P.barnacle });
  const matOyster = ctx.registerMaterial('oyster', { kind: 'toony', color: P.oyster });
  const barnList = [], oysterList = [];
  const wallLenA = W.x1 - W.x0, wallLenB = W.z1 - W.z0;
  for (let i = 0; i < 190; i++) {
    const side = i % 2;
    let x, z, ry;
    if (side === 0) { x = W.x0 + 0.25 + ctx.rnd() * (wallLenA - 0.5); z = W.z0 + 0.05; ry = 0; }
    else { x = W.x0 + 0.05; z = W.z0 + 0.25 + ctx.rnd() * (wallLenB - 0.5); ry = Math.PI / 2; }
    const y = WT - 0.95 + ctx.rnd() * 1.25;
    const s = 0.55 + ctx.rnd() * 1.15;
    (ctx.rnd() < 0.62 ? barnList : oysterList).push({
      x, y, z, rx: Math.PI / 2, ry, rz: ctx.rnd() * 0.6, s: s * 0.9,
    });
  }
  ctx.instancedStatic(barnacleGeo, matBarnacle, barnList, { noShadow: true });
  ctx.instancedStatic(barnacleGeo, matOyster, oysterList, { noShadow: true });

  // 海藻：沿岸壁水面线摆动
  function bladeGeometry(h, w) {
    const pos = [], idx = [], nor = [], uv = [];
    const seg = 5;
    for (let i = 0; i <= seg; i++) {
      const t = i / seg, y = t * h, taper = 1 - t * 0.72;
      const sway = Math.sin(t * 2.2) * 0.05 * h;
      pos.push(-w * 0.5 * taper + sway, y, 0, w * 0.5 * taper + sway, y, 0);
      nor.push(0, 0, 1, 0, 0, 1);
      uv.push(0, t, 1, t);
      if (i < seg) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const gg = new THREE.BufferGeometry();
    gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    gg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    gg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    gg.setIndex(idx);
    return gg;
  }
  const kelpGeo = bladeGeometry(0.62, 0.13);
  const kelpList = [];
  for (let i = 0; i < 46; i++) {
    if (i % 2 === 0) {
      kelpList.push({ x: W.x0 + 0.35 + ctx.rnd() * (wallLenA - 0.7), y: WT - 0.72 - ctx.rnd() * 0.5, z: W.z0 + 0.10, ry: (ctx.rnd() - 0.5) * 1.2, s: 0.7 + ctx.rnd() * 0.9 });
    } else {
      kelpList.push({ x: W.x0 + 0.10, y: WT - 0.72 - ctx.rnd() * 0.5, z: W.z0 + 0.35 + ctx.rnd() * (wallLenB - 0.7), ry: Math.PI / 2 + (ctx.rnd() - 0.5) * 1.0, s: 0.7 + ctx.rnd() * 0.9 });
    }
  }
  ctx.instancedStatic(kelpGeo, kelpSway, kelpList, { noShadow: true });

  // 系船环：沿岸壁向下延伸的锈铁环
  const ringGeo = new THREE.TorusGeometry(0.13, 0.035, 6, 12);
  const matRingRust = ctx.registerMaterial('moorRingRust', {
    kind: 'rigid', color: P.rust, roughness: 0.85, metalness: 0.55, edgeWidth: 0.02, edgeTint: 0x2b1a10,
  });
  const ringList = [];
  for (let i = 0; i < 7; i++) {
    ringList.push({ x: W.x0 + 0.8 + i * 1.15, y: WT - 0.35 - (i % 3) * 0.42, z: W.z0 + 0.12, rx: Math.PI / 2, rz: (i % 2) ? 0.3 : -0.25, s: 1 });
  }
  for (let i = 0; i < 5; i++) {
    ringList.push({ x: W.x0 + 0.12, y: WT - 0.4 - (i % 2) * 0.5, z: W.z0 + 0.9 + i * 1.0, rx: Math.PI / 2, ry: Math.PI / 2, s: 1 });
  }
  ctx.instancedStatic(ringGeo, matRingRust, ringList);

  // 锈蚀铁梯：两根竖轨 + 横档，沿岸壁向下延伸
  const matLadder = ctx.registerMaterial('rustLadder', {
    kind: 'rigid', color: 0x8a5a34, roughness: 0.88, metalness: 0.45, edgeWidth: 0.018, edgeTint: 0x2a1710,
  });
  const ladderGeo = ctx.mergeGeos([
    new THREE.BoxGeometry(0.055, 3.0, 0.055).translate(-0.19, 0, 0),
    new THREE.BoxGeometry(0.055, 3.0, 0.055).translate(0.19, 0, 0),
    ...Array.from({ length: 9 }, (_, i) => new THREE.BoxGeometry(0.42, 0.045, 0.05).translate(0, -1.35 + i * 0.34, 0)),
  ]);
  [[W.x0 + 0.16, 2.9, W.z0 + 2.4], [W.x0 + 0.16, 2.9, W.z0 + 5.0], [W.x0 + 3.1, 2.9, W.z0 + 0.18]].forEach(([lx, ly, lz]) => {
    const m = new THREE.Mesh(ladderGeo, matLadder);
    m.position.set(lx, ly, lz);
    if (lz <= W.z0 + 0.3) m.rotation.y = Math.PI / 2;
    m.castShadow = true; m.receiveShadow = true; g.add(m);
  });

  /* ---------------- 水体剖面（半透明青绿） ---------------- */

  const shellMat = ctx.registerShellMaterial('harborShell', {
    shallow: P.seaNear, mid: P.seaMid, deep: P.seaDeep,
    opacity: 0.62, topY: WT, bottomY: BED,
  });
  const waterBlock = box(W.x1 - W.x0, WT - BED, W.z1 - W.z0, shellMat,
    (W.x0 + W.x1) / 2, (BED + WT) / 2, (W.z0 + W.z1) / 2, { noShadow: true });
  waterBlock.renderOrder = 2;

  // 水下床面：碎石海床
  const bedPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(W.x1 - W.x0, W.z1 - W.z0, 24, 24),
    ctx.registerMaterial('bedFloor', { kind: 'rigid', color: 0x5f7176, roughness: 1.0, metalness: 0.0 })
  );
  {
    const pos = bedPlane.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, (Math.sin(x * 1.7) * 0.06 + Math.cos(y * 2.1) * 0.05 + Math.sin((x + y) * 3.3) * 0.03));
    }
    bedPlane.geometry.computeVertexNormals();
  }
  bedPlane.rotation.x = -Math.PI / 2;
  bedPlane.position.set((W.x0 + W.x1) / 2, BED + 0.02, (W.z0 + W.z1) / 2);
  bedPlane.receiveShadow = true;
  g.add(bedPlane);

  const rockGeo = new THREE.IcosahedronGeometry(0.18, 0);
  const rockList = [];
  for (let i = 0; i < 210; i++) {
    rockList.push({
      x: W.x0 + 0.3 + ctx.rnd() * (W.x1 - W.x0 - 0.6),
      y: BED + 0.05 + ctx.rnd() * 0.06,
      z: W.z0 + 0.3 + ctx.rnd() * (W.z1 - W.z0 - 0.6),
      rx: ctx.rnd() * 3, ry: ctx.rnd() * 3, rz: ctx.rnd() * 3,
      sx: 0.6 + ctx.rnd() * 1.5, sy: 0.4 + ctx.rnd() * 0.8, sz: 0.6 + ctx.rnd() * 1.4,
    });
  }
  ctx.instancedStatic(rockGeo, matRock, rockList);

  // 沉底的旧轮胎
  const oldTire = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.17, 8, 16), matTireOld);
  oldTire.position.set(1.6, BED + 0.20, 3.4);
  oldTire.rotation.set(Math.PI / 2 - 0.24, 0.5, 0.2);
  oldTire.castShadow = true; oldTire.receiveShadow = true; g.add(oldTire);
  const oldTire2 = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.15, 8, 14), matTireOld);
  oldTire2.position.set(4.6, BED + 0.18, 5.1);
  oldTire2.rotation.set(Math.PI / 2 + 0.12, -0.7, 0.1);
  oldTire2.castShadow = true; g.add(oldTire2);

  // 锚链：沿床面蜿蜒的链环
  const linkGeo = new THREE.TorusGeometry(0.115, 0.036, 5, 10);
  const chainList = [];
  {
    const pts = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22;
      pts.push(new THREE.Vector3(
        0.6 + t * 4.6,
        BED + 0.16 + Math.sin(t * 5.2) * 0.05,
        1.4 + t * 3.0 + Math.sin(t * 3.1) * 0.7
      ));
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const mid = a.clone().lerp(b, 0.5);
      const dir = b.clone().sub(a);
      chainList.push({
        x: mid.x, y: mid.y, z: mid.z,
        rx: Math.PI / 2, ry: Math.atan2(dir.z, dir.x) + (i % 2 ? Math.PI / 2 : 0), rz: 0,
        s: 1,
      });
    }
  }
  ctx.instancedStatic(linkGeo, matChain, chainList);

  // 锚头
  const anchorMat = ctx.registerMaterial('anchorIron', {
    kind: 'rigid', color: 0x4f585d, roughness: 0.7, metalness: 0.6, edgeWidth: 0.016, edgeTint: 0x1a2226,
  });
  {
    const anchor = new THREE.Group();
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 8), anchorMat);
    shank.rotation.z = Math.PI / 2 - 0.25; anchor.add(shank);
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.06, 6, 12, Math.PI), anchorMat);
    crown.rotation.set(Math.PI / 2, 0, 0.9); crown.position.set(-0.3, -0.12, 0); anchor.add(crown);
    const fluke = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 5), anchorMat);
    fluke.rotation.z = -Math.PI / 2 - 0.5; fluke.position.set(-0.42, 0.12, 0.08); anchor.add(fluke);
    anchor.position.set(0.9, BED + 0.24, 1.5);
    anchor.rotation.y = 0.6;
    anchor.castShadow = true; g.add(anchor);
  }

  // 海草丛
  const grassGeo = bladeGeometry(0.72, 0.11);
  const grassList = [];
  const tufts = [[0.4, 5.6], [2.6, 1.1], [3.9, 2.6], [5.4, 1.0], [5.9, 4.4], [2.2, 5.9], [4.4, 5.9], [1.2, 2.6]];
  tufts.forEach(([tx, tz]) => {
    for (let i = 0; i < 11; i++) {
      grassList.push({
        x: tx + (ctx.rnd() - 0.5) * 1.0, y: BED + 0.04, z: tz + (ctx.rnd() - 0.5) * 1.0,
        ry: ctx.rnd() * Math.PI, s: 0.65 + ctx.rnd() * 0.85,
      });
    }
  });
  ctx.instancedStatic(grassGeo, grassSway, grassList, { noShadow: true });

  // 水下小鱼：成群游动
  const fishGeo = ctx.mergeGeos([
    new THREE.SphereGeometry(0.11, 7, 5).scale(1.9, 0.78, 0.62),
    new THREE.ConeGeometry(0.09, 0.16, 4).rotateZ(Math.PI / 2).translate(-0.22, 0, 0),
  ]);
  const matFish = ctx.registerMaterial('baitFish', { kind: 'toony', color: 0xa9c4c8 });
  const matFish2 = ctx.registerMaterial('baitFishWarm', { kind: 'toony', color: 0xd8c9a4 });
  const fishData = [];
  for (let i = 0; i < 16; i++) {
    fishData.push({
      x: 0, y: 0, z: 0,
      cx: W.x0 + 1.0 + ctx.rnd() * (W.x1 - W.x0 - 2.0),
      cz: W.z0 + 1.0 + ctx.rnd() * (W.z1 - W.z0 - 2.0),
      r: 0.7 + ctx.rnd() * 1.9,
      h: BED + 0.45 + ctx.rnd() * 0.85,
      ph: ctx.rnd() * 6.28,
      sp: 0.5 + ctx.rnd() * 0.9,
      sc: 0.7 + ctx.rnd() * 0.7,
    });
  }
  ctx.instancedMotion(fishGeo, matFish, fishData, (mesh, t, dt, list, m4, q, e) => {
    for (let i = 0; i < list.length; i++) {
      const f = list[i];
      const a = t * f.sp + f.ph;
      const x = f.cx + Math.cos(a) * f.r;
      const z = f.cz + Math.sin(a * 0.82) * f.r;
      const y = f.h + Math.sin(t * 1.6 + f.ph) * 0.10;
      const heading = Math.atan2(Math.cos(a * 0.82) * 0.82, -Math.sin(a));
      e.set(0, heading + Math.PI / 2, Math.sin(a * 2.1) * 0.12);
      q.setFromEuler(e);
      m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(f.sc, f.sc, f.sc));
      mesh.setMatrixAt(i, m4);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  /* ---------------- 消波块（テトラポッド） ---------------- */

  const tetGeo = ctx.tetrapodGeometry(1.0);
  ctx.registerShared('tetrapod', tetGeo);

  /* 立放约定：三脚下探 0.62、顶腿朝天 1.31（相对中心），因此落地时中心离地 0.62 */
  const TETRA_SEAT = 0.62, TETRA_H = 1.92;
  const tilt = (amt) => [(ctx.rnd() - 0.5) * amt, ctx.rnd() * Math.PI * 2, (ctx.rnd() - 0.5) * amt];

  const tetraDry = [], tetraWet = [];
  const tetraSpots = [
    // 底座远角水域边缘（均向内收，腿脚不超出底座立面）
    [5.55, 5.72, 0.62], [4.4, 5.86, 0.55], [5.82, 4.6, 0.66],
    [3.3, 5.9, 0.52], [5.72, 3.2, 0.56],
    // 近角水域
    [5.72, -1.1, 0.58], [5.6, -2.6, 0.5],
    // 防波堤外侧堆：沿堤脚排成一串，读得出消波块的连续剪影
    [0.7, 6.02, 0.5], [1.6, 6.06, 0.55], [2.6, 6.08, 0.5],
    [3.6, 6.04, 0.55], [4.5, 6.06, 0.52],
  ];
  tetraSpots.forEach(([x, z, s]) => {
    // 跨在水线上：腿插进水中、顶腿露出水面
    const [rx, ry, rz] = tilt(0.24);
    tetraWet.push({ x, y: WT - 0.30 * s, z, rx, ry, rz, s });
  });

  // 堤面角落：立放一圈，上面再叠一只，腿脚轮廓清楚可读
  [
    [5.95, -5.85, 0.52], [5.05, -5.35, 0.46], [5.55, -4.75, 0.44],
  ].forEach(([x, z, s]) => {
    const [rx, ry, rz] = tilt(0.16);
    tetraDry.push({ x, y: QT + TETRA_SEAT * s, z, rx, ry, rz, s });
  });
  tetraDry.push({ x: 5.5, y: QT + TETRA_SEAT * 0.46 + TETRA_H * 0.46 * 0.92, z: -5.45, rx: 0.10, ry: 1.15, rz: 0.06, s: 0.46 });
  [
    [5.72, 5.36, 0.56], [5.1, 5.9, 0.5],
  ].forEach(([x, z, s]) => {
    const [rx, ry, rz] = tilt(0.22);
    tetraWet.push({ x, y: WT - 0.30 * s, z, rx, ry, rz, s });
  });
  ctx.instancedStatic(tetGeo, matTetrapodWet, tetraWet);
  ctx.instancedStatic(tetGeo, matTetrapod, tetraDry);

  // 消波块位置的浪花记录点（供水体模块生成翻涌浪花）
  ctx.tetrapodSites = tetraSpots.map(([x, z, s]) => ({ x, z, s }));

  /* ---------------- 底座边缘收边 ---------------- */

  const matEdge = ctx.registerMaterial('baseEdge', {
    kind: 'rigid', color: 0x9fa8ac, roughness: 0.95, metalness: 0.02, edgeWidth: 0.014, edgeTint: 0x222f34, edgeAmount: 1.0,
  });
  /* 收边只覆盖混凝土岸壁段；水域一侧的外立面留给半透明水体剖面 */
  function edgeSpan(axis, sign, a0, a1) {
    const isX = axis === 'x';
    const len = a1 - a0;
    if (len <= 0.01) return null;
    const c = (a0 + a1) / 2;
    const bar = box(isX ? 0.16 : len + 0.16, QT - BOT + 0.02, isX ? len + 0.16 : 0.16,
      matEdge, isX ? sign * H : c, BOT + (QT - BOT) / 2, isX ? c : sign * H);
    bar.material = matSection;
    return bar;
  }
  edgeSpan('z', -1, -H, H);      // 近侧：全宽混凝土
  edgeSpan('x', -1, -H, H);      // 左侧：全深混凝土
  edgeSpan('z', 1, -H, W.x0);    // 远侧：岸臂 + 山坡角混凝土
  edgeSpan('x', 1, -H, W.z0);    // 右侧：前堤带混凝土

  /* 水体剖面的水位线收边：让半透明青绿剖面读起来像被切开的水体 */
  const matWaterRim = ctx.registerMaterial('waterProfileRim', {
    kind: 'toony', color: 0xbfe6e0, transparent: true, opacity: 0.80, soft: true, depthWrite: false,
  });
  const matWaterRimDeep = ctx.registerMaterial('waterProfileRimDeep', {
    kind: 'toony', color: 0x2b7f92, transparent: true, opacity: 0.55, soft: true, depthWrite: false,
  });
  [[H + 0.016, 'x', W.z0, W.z1], [H + 0.016, 'z', W.x0, W.x1]].forEach(() => {});
  // x = +H 面的水体剖面收边
  [WT + 0.03, BED + 0.06].forEach((yy, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.03, i === 0 ? 0.11 : 0.07, W.z1 - W.z0), i === 0 ? matWaterRim : matWaterRimDeep);
    m.position.set(H + 0.016, yy, (W.z0 + W.z1) / 2);
    m.renderOrder = 4; g.add(m);
  });
  // z = +H 面的水体剖面收边
  [WT + 0.03, BED + 0.06].forEach((yy, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(W.x1 - W.x0, i === 0 ? 0.11 : 0.07, 0.03), i === 0 ? matWaterRim : matWaterRimDeep);
    m.position.set((W.x0 + W.x1) / 2, yy, H + 0.016);
    m.renderOrder = 4; g.add(m);
  });

  ctx.baseGroup = g;
  ctx.baseMaterials = { matQuayTop, matQuayTopWet, matSection, topTex };
  ctx.bladeGeometry = bladeGeometry;
}
