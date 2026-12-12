/* ==========================================================================
   quay_props.js — 堤岸设施：护轮坎警示条、台阶与上下船平台、系船柱、灯柱、
   鱼箱与周转筐、渔网架、绞盘与吊杆、浮标、贩卖机、滑道与舢板、告示牌、
   风向袋与小旗、乐器硬箱与透明雨伞、架空电线
   ========================================================================== */
export function buildQuayProps(ctx) {
  const { THREE, palette: P, layout: L } = ctx;
  const QT = L.quayTop, H = L.half, W = L.water;
  const g = ctx.group('quay_props');

  /* ---------------- 贴图 ---------------- */

  const hazardTex = ctx.canvasTexture(256, 64, (c, w, h) => {
    c.fillStyle = '#f3c420'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#24282b';
    const band = 26;
    for (let x = -h; x < w; x += band * 2) {
      c.beginPath();
      c.moveTo(x, 0); c.lineTo(x + band, 0); c.lineTo(x + band + h, h); c.lineTo(x + h, h);
      c.closePath(); c.fill();
    }
    // 磨损
    for (let i = 0; i < 260; i++) {
      c.fillStyle = `rgba(${190 + Math.random() * 60},${190 + Math.random() * 50},${180},${0.10 + Math.random() * 0.25})`;
      c.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 5, 2);
    }
    for (let i = 0; i < 40; i++) {
      c.fillStyle = `rgba(150,140,110,${0.10 + Math.random() * 0.2})`;
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 8, 0, Math.PI * 2); c.fill();
    }
  }, { repeat: [3, 1] });

  const signTex = ctx.canvasTexture(320, 200, (c, w, h) => {
    c.fillStyle = '#dfe3dd'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#8d9490'; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
    // 褪色蓝底
    c.fillStyle = 'rgba(74,116,140,0.30)'; c.fillRect(16, 16, w - 32, h - 32);
    c.fillStyle = '#3c4a52';
    c.font = 'bold 46px "Noto Sans JP","Yu Gothic",sans-serif';
    c.fillText('第三漁港', 34, 74);
    c.fillStyle = '#8a3f36';
    c.font = 'bold 34px "Noto Sans JP","Yu Gothic",sans-serif';
    c.fillText('落水注意', 42, 132);
    c.fillStyle = '#4a5560';
    c.font = '22px "Noto Sans JP","Yu Gothic",sans-serif';
    c.fillText('立入 午後五時まで', 30, 172);
    // 褪色与锈斑
    for (let i = 0; i < 300; i++) {
      c.fillStyle = `rgba(226,230,224,${0.06 + Math.random() * 0.22})`;
      c.fillRect(Math.random() * w, Math.random() * h, 3 + Math.random() * 9, 2 + Math.random() * 5);
    }
    for (let i = 0; i < 26; i++) {
      c.fillStyle = `rgba(150,98,58,${0.10 + Math.random() * 0.22})`;
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 12, 0, Math.PI * 2); c.fill();
    }
  });

  const buoyNumberTex = ctx.canvasTexture(128, 128, (c, w, h) => {
    c.fillStyle = '#e6e3da'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#3c4a52';
    c.font = 'bold 62px sans-serif';
    c.fillText('7', 44, 84);
    for (let i = 0; i < 160; i++) {
      c.fillStyle = `rgba(210,206,196,${0.1 + Math.random() * 0.3})`;
      c.fillRect(Math.random() * w, Math.random() * h, 3, 3);
    }
  });

  const netTex = ctx.canvasTexture(128, 128, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = 'rgba(122,132,118,0.85)'; c.lineWidth = 1.6;
    const step = 13;
    for (let i = -h; i < w + h; i += step) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
      c.beginPath(); c.moveTo(i + h, 0); c.lineTo(i, h); c.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    return t;
  });
  // 上面回调返回 texture 会被 canvasTexture 忽略；改为手工构造 alpha 网格
  const netAlpha = ctx.canvasTexture(128, 128, (c, w, h) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.4;
    const step = 13;
    for (let i = -h; i < w + h; i += step) {
      c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke();
      c.beginPath(); c.moveTo(i + h, 0); c.lineTo(i, h); c.stroke();
    }
  }, { repeat: [3, 2] });

  const vendingTex = ctx.canvasTexture(256, 384, (c, w, h) => {
    c.fillStyle = '#d7dbd8'; c.fillRect(0, 0, w, h);
    // 面板分区
    c.fillStyle = '#c3c9c7'; c.fillRect(w * 0.52, h * 0.06, w * 0.42, h * 0.52);
    c.fillStyle = '#b6bcb9'; c.fillRect(w * 0.06, h * 0.62, w * 0.40, h * 0.30);
    // 灯箱
    c.fillStyle = '#f6e7b6'; c.fillRect(w * 0.08, h * 0.08, w * 0.40, h * 0.22);
    c.fillStyle = '#c9553f'; c.fillRect(w * 0.10, h * 0.24, w * 0.36, h * 0.05);
    // 饮料窗格（带深色窗框，读成货柜而不是彩块）
    c.fillStyle = '#5d666b';
    c.fillRect(w * 0.545, h * 0.085, w * 0.41, h * 0.47);
    for (let r = 0; r < 4; r++) {
      for (let k = 0; k < 3; k++) {
        c.fillStyle = ['#7fb0a2', '#d0765a', '#8fa6c4', '#c9b46a', '#a98f6c', '#6f9f8f', '#c46a6a', '#8ca8b0', '#b8a47c', '#7fa88c', '#c98a5a', '#8f9fc0'][r * 3 + k];
        c.fillRect(w * 0.575 + k * (w * 0.125), h * 0.115 + r * (h * 0.105), w * 0.085, h * 0.075);
      }
    }
    // 取货口与投币口
    c.fillStyle = '#4a5257'; c.fillRect(w * 0.10, h * 0.72, w * 0.32, h * 0.10);
    c.fillStyle = '#3f474c'; c.fillRect(w * 0.52, h * 0.66, w * 0.14, h * 0.05);
    // 锈迹与水渍（小片、低浓度：白天光下读成旧机器而不是锈斑怪兽）
    for (let i = 0; i < 80; i++) {
      c.fillStyle = `rgba(150,96,54,${0.07 + Math.random() * 0.16})`;
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 6, 0, Math.PI * 2); c.fill();
    }
    for (let i = 0; i < 34; i++) {
      c.fillStyle = `rgba(90,104,108,${0.06 + Math.random() * 0.12})`;
      c.fillRect(Math.random() * w, h * 0.3 + Math.random() * h * 0.6, 2 + Math.random() * 4, 10 + Math.random() * 34);
    }
  });

  const blackboardTex = ctx.canvasTexture(256, 160, (c, w, h) => {
    c.fillStyle = '#2f3d36'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#9aa090'; c.lineWidth = 5; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#e8efdd';
    c.font = 'bold 22px sans-serif'; c.fillText('競値 本日', 18, 34);
    c.font = '18px sans-serif';
    const rows = [['アジ', '420'], ['サバ', '310'], ['イワシ', '180'], ['カレイ', '520'], ['タイ', '780']];
    rows.forEach((r, i) => { c.fillText(r[0], 24, 66 + i * 22); c.fillText(r[1], 150, 66 + i * 22); });
    for (let i = 0; i < 120; i++) {
      c.fillStyle = `rgba(220,232,214,${0.04 + Math.random() * 0.12})`;
      c.fillRect(Math.random() * w, Math.random() * h, 4 + Math.random() * 12, 2);
    }
  });

  /* ---------------- 材质 ---------------- */

  const matHazard = ctx.registerMaterial('hazardStripe', {
    kind: 'rigid', color: 0xf6d46a, roughness: 0.72, metalness: 0.05, map: hazardTex,
    edgeWidth: 0.012, edgeTint: 0x2a2420, edgeAmount: 0.8,
  });
  const matCurb = ctx.registerMaterial('curbConcrete', {
    kind: 'rigid', color: 0xbcc1c3, roughness: 0.9, metalness: 0.03, edgeWidth: 0.012, edgeTint: 0x2b383d,
  });
  const matIronCast = ctx.registerMaterial('bollardCast', {
    kind: 'rigid', color: 0x2f383d, roughness: 0.68, metalness: 0.55, edgeWidth: 0.014, edgeTint: 0x11171a, edgeAmount: 1.0,
  });
  const matIronCastRust = ctx.registerMaterial('bollardCastRust', {
    kind: 'rigid', color: 0x4a4340, roughness: 0.8, metalness: 0.42, edgeWidth: 0.014, edgeTint: 0x171211, edgeAmount: 1.0,
  });
  const matLampPole = ctx.registerMaterial('lampPole', {
    kind: 'rigid', color: 0x8f9a9d, roughness: 0.6, metalness: 0.45, edgeWidth: 0.016, edgeTint: 0x222b2f,
  });
  const matLampShade = ctx.registerMaterial('lampShade', {
    kind: 'toony', color: 0xe9ece7, emissive: 0xffe6ae, emissiveIntensity: 0.26,
  });
  const matLampGlow = ctx.registerMaterial('lampGlowDisc', {
    kind: 'toony', color: 0xfff6e0, emissive: 0xffe9b8, emissiveIntensity: 0.85, transparent: true, opacity: 0.92, depthWrite: false,
  });
  const matWire = ctx.registerMaterial('powerWire', {
    kind: 'toony', color: 0x2f3639,
  });
  const matCrateBlue = ctx.registerMaterial('crateBlueStack', { kind: 'toony', color: P.crateBlue });
  const matCrateBlueLt = ctx.registerMaterial('crateBlueStackLt', { kind: 'toony', color: P.crateBlueLt });
  const matFishBox = ctx.registerMaterial('fishBoxQuay', {
    kind: 'toony', color: 0xeef1ea, grain: true, grainScale: 7, grainAmt: 0.12,
  });
  const matFishBoxWet = ctx.registerMaterial('fishBoxQuayWet', {
    kind: 'toony', color: 0xdde3e0, grain: true, grainScale: 7, grainAmt: 0.14,
  });
  const matNet = ctx.registerMaterial('fishingNet', {
    kind: 'toony', color: 0x8b9a86, alphaMap: netAlpha, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false,
  });
  const matFloat = ctx.registerMaterial('netFloat', { kind: 'toony', color: 0xd9682f });
  const matFloatW = ctx.registerMaterial('netFloatWhite', { kind: 'toony', color: 0xece7dc });
  const matWinch = ctx.registerMaterial('winchIron', {
    kind: 'rigid', color: 0x6d5a44, roughness: 0.82, metalness: 0.4, edgeWidth: 0.016, edgeTint: 0x241a12, edgeAmount: 1.0,
  });
  const matBuoy = ctx.registerMaterial('mooringBuoy', {
    kind: 'toony', color: 0xdfe3dd, map: buoyNumberTex,
  });
  const matBuoyBand = ctx.registerMaterial('mooringBuoyBand', { kind: 'toony', color: P.red });
  const matBucket = ctx.registerMaterial('bucket', { kind: 'toony', color: 0x4f7f8c });
  const matBucketRust = ctx.registerMaterial('bucketRust', { kind: 'toony', color: 0x9c7a52 });
  const matPoleWood = ctx.registerMaterial('netPoleWood', {
    kind: 'toony', color: P.woodGrey, grain: true, grainScale: 8, grainAmt: 0.22,
  });
  const matSign = ctx.registerMaterial('harborSign', {
    kind: 'rigid', color: 0xdfe3dd, roughness: 0.8, metalness: 0.04, map: signTex, edgeWidth: 0.014, edgeTint: 0x2b3336,
  });
  const matVending = ctx.registerMaterial('vending', {
    kind: 'rigid', color: 0xd7dbd8, roughness: 0.72, metalness: 0.14, map: vendingTex, edgeWidth: 0.014, edgeTint: 0x272f33,
  });
  const matVendingGlow = ctx.registerMaterial('vendingLightbox', {
    kind: 'toony', color: 0xf6e7b6, emissive: 0xffdc94, emissiveIntensity: 0.7,
  });
  const matSlipway = ctx.registerMaterial('slipway', {
    kind: 'rigid', color: 0x9fa8ab, roughness: 0.7, metalness: 0.12, edgeWidth: 0.012, edgeTint: 0x263034,
  });
  const matSampan = ctx.registerMaterial('sampanWood', {
    kind: 'toony', color: 0xb2854f,
  });
  const matSampanLight = ctx.registerMaterial('sampanWoodLight', {
    kind: 'toony', color: 0xd8b483,
  });
  const matSampanDark = ctx.registerMaterial('sampanWoodDark', {
    kind: 'toony', color: 0x6b4a2c,
  });
  const matSampanRim = ctx.registerMaterial('sampanWoodRim', {
    kind: 'toony', color: 0xe4d8bd,
  });
  const matCase = ctx.registerMaterial('instrumentCase', {
    kind: 'rigid', color: 0x9fa6aa, roughness: 0.52, metalness: 0.35, edgeWidth: 0.014, edgeTint: 0x22292d, edgeAmount: 1.0,
  });
  const matCaseDark = ctx.registerMaterial('instrumentCaseTrim', { kind: 'toony', color: 0x3d4549 });
  const matUmbrella = ctx.registerMaterial('umbrellaCanopy', {
    kind: 'toony', color: 0xd7e6e8, transparent: true, opacity: 0.36, side: THREE.DoubleSide, soft: true, depthWrite: false,
  });
  const matUmbrellaRib = ctx.registerMaterial('umbrellaRib', { kind: 'toony', color: 0x8d9598 });
  const matUmbrellaShaft = ctx.registerMaterial('umbrellaShaft', {
    kind: 'rigid', color: 0x6f7a7e, roughness: 0.4, metalness: 0.4,
  });

  const matRopeDry = ctx.registerMaterial('ropeDry', {
    kind: 'toony', color: P.ropeOrange, grain: true, grainScale: 12, grainAmt: 0.25,
  });
  const matRopeWet = ctx.registerMaterial('ropeWet', {
    kind: 'toony', color: P.ropeWet, grain: true, grainScale: 12, grainAmt: 0.22,
  });
  const matChain = ctx.getMaterial('chainIron') || ctx.registerMaterial('chainIron', {
    kind: 'rigid', color: P.ironMid, roughness: 0.85, metalness: 0.45, edgeWidth: 0.018, edgeTint: 0x161c1f,
  });

  const windsockSway = ctx.registerSwayMaterial('windsockSway', {
    colorA: 0xe8842f, colorB: 0xf3c420, amp: 0.20, speed: 2.4, phase: 0.9, topY: 0.5, side: THREE.DoubleSide, opacity: 0.96,
  });
  const flagSway = ctx.registerSwayMaterial('flagSway', {
    colorA: 0x4f7f9c, colorB: 0xd9e4e6, amp: 0.16, speed: 3.1, phase: 1.3, topY: 0.42, side: THREE.DoubleSide, opacity: 0.95,
  });
  const netSway = ctx.registerSwayMaterial('netSway', {
    colorA: 0x9fb2a4, colorB: 0xc8d5c7, amp: 0.06, speed: 1.5, phase: 1.9, topY: 0.85,
    side: THREE.DoubleSide, opacity: 0.94, alphaMap: netAlpha, depthWrite: false,
  });

  /* ---------------- 工具 ---------------- */

  function mesh(geo, mat, x, y, z, opts) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = !(opts && opts.noShadow);
    m.receiveShadow = true;
    if (opts && opts.ry) m.rotation.y = opts.ry;
    if (opts && opts.rx) m.rotation.x = opts.rx;
    if (opts && opts.renderOrder !== undefined) m.renderOrder = opts.renderOrder;
    g.add(m);
    return m;
  }

  /* ---------------- 护轮坎 + 黄黑警示条 ---------------- */

  const curbH = 0.34, curbT = 0.30;
  // 前景岸缘（z = W.z0）：留出台阶口与滑道口，让坡道/台阶真正接到堤岸顶
  const curbGaps = [[-1.7, 1.3], [3.3, 5.4]];
  const curbSegs = [];
  let curbCursor = W.x0 - 0.2;
  curbGaps.forEach(([g0, g1]) => {
    if (g0 > curbCursor) curbSegs.push([curbCursor, g0]);
    curbCursor = Math.max(curbCursor, g1);
  });
  if (curbCursor < W.x1 + 0.2) curbSegs.push([curbCursor, W.x1 + 0.2]);
  const hazardTops = [];
  curbSegs.forEach(([cx0, cx1]) => {
    const len = cx1 - cx0, cx = (cx0 + cx1) / 2;
    mesh(new THREE.BoxGeometry(len, curbH, curbT), matCurb, cx, QT + curbH / 2, W.z0 - curbT / 2);
    hazardTops.push(mesh(new THREE.PlaneGeometry(len, curbT), matHazard,
      cx, QT + curbH + 0.008, W.z0 - curbT / 2, { rx: -Math.PI / 2, noShadow: true }));
    mesh(new THREE.PlaneGeometry(len, curbH * 0.62), matHazard,
      cx, QT + curbH * 0.42, W.z0 + 0.008, { noShadow: true });
  });
  hazardTops.forEach((o) => ctx.addLOD(o, (obj, d) => { obj.visible = d > 0.05; }));
  // 左岸缘（x = W.x0）
  mesh(new THREE.BoxGeometry(curbT, curbH, W.z1 - W.z0 - 1.4), matCurb,
    W.x0 - curbT / 2, QT + curbH / 2, (W.z0 + 1.4 + W.z1) / 2);

  // 警示条：护轮坎顶面与临水面
  const hazardTopArm = mesh(new THREE.PlaneGeometry(curbT, W.z1 - W.z0 - 1.4), matHazard,
    W.x0 - curbT / 2, QT + curbH + 0.008, (W.z0 + 1.4 + W.z1) / 2, { rx: -Math.PI / 2, noShadow: true });
  const hazardFaceArm = mesh(new THREE.PlaneGeometry(curbH * 0.62, W.z1 - W.z0 - 1.4), matHazard,
    W.x0 + 0.008, QT + curbH * 0.42, (W.z0 + 1.4 + W.z1) / 2, { ry: Math.PI / 2, noShadow: true });
  ctx.addLOD(hazardTopArm, (o, d) => { o.visible = d > 0.05; });

  /* ---------------- 矮混凝土台阶 + 略低的上下船平台 ---------------- */

  const stairX = -0.2, stairZ = W.z0;              // 台阶口正对水边（z = -2.0）
  const steps = 3, rise = 0.18, run = 0.46;
  // 最高一级在最内侧，逐级向水面下降，最低一级正好落在水线
  for (let i = 0; i < steps; i++) {
    const w2 = 2.1 - i * 0.06;
    const y = QT - (i + 1) * rise;
    mesh(new THREE.BoxGeometry(w2, rise, run), matCurb, stairX, y + rise / 2, stairZ - run * (steps - i + 0.5));
  }
  // 略低的上下船平台：压在堤岸边缘、向水面探出一截
  const platformY = QT - steps * rise;             // 1.46，顶面 1.64 略高于水面
  const platformZ = stairZ + 0.30;
  mesh(new THREE.BoxGeometry(2.4, 0.18, 1.10), matSlipway, stairX, platformY + 0.09, platformZ);
  [-1.02, 0.0, 1.02].forEach((sx) => {
    mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.0, 9), matLampPole, stairX + sx, platformY - 0.90, platformZ + 0.34);
  });
  mesh(new THREE.BoxGeometry(2.4, 0.26, 0.14), matCurb, stairX, platformY + 0.13, platformZ - 0.56);
  // 平台边扶手
  [-1.15, 1.15].forEach((sx) => {
    const postG = [];
    for (let i = 0; i < 3; i++) {
      postG.push(new THREE.CylinderGeometry(0.035, 0.035, 0.85, 7).translate(0, 0.42, -0.42 + i * 0.42));
    }
    postG.push(new THREE.CylinderGeometry(0.032, 0.032, 1.35, 7).rotateX(Math.PI / 2).translate(0, 0.84, 0));
    mesh(ctx.mergeGeos(postG), matLampPole, stairX + sx, platformY + 0.18, platformZ);
  });
  // 台阶旁入水短梯
  mesh(ctx.mergeGeos([
    new THREE.CylinderGeometry(0.04, 0.04, 2.2, 7).translate(-0.16, 0, 0),
    new THREE.CylinderGeometry(0.04, 0.04, 2.2, 7).translate(0.16, 0, 0),
    ...Array.from({ length: 7 }, (_, i) => new THREE.CylinderGeometry(0.03, 0.03, 0.36, 6).rotateZ(Math.PI / 2).translate(0, -0.9 + i * 0.3, 0)),
  ]), matIronCastRust, stairX + 1.4, QT - 0.9, W.z0 + 0.22);

  /* ---------------- 黑色铸铁系船柱 ---------------- */

  const bollardGeo = ctx.registerShared('bollard', ctx.mergeGeos([
    new THREE.CylinderGeometry(0.155, 0.20, 0.72, 12).translate(0, 0.36, 0),
    new THREE.SphereGeometry(0.175, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55).translate(0, 0.70, 0),
    new THREE.TorusGeometry(0.185, 0.035, 6, 14).rotateX(Math.PI / 2).translate(0, 0.52, 0),
    new THREE.CylinderGeometry(0.235, 0.25, 0.10, 12).translate(0, 0.05, 0),
  ]));
  const allBollards = L.bollards.concat(L.bollardsFront);
  ctx.instancedStatic(bollardGeo, matIronCast, allBollards.map(b => ({ x: b.x, y: QT, z: b.z, ry: ctx.rnd() * 0.4, s: 1 })));
  // 个别柱带锈色变体
  ctx.instancedStatic(bollardGeo, matIronCastRust, [
    { x: L.bollards[2].x, y: QT, z: L.bollards[2].z, ry: 0.6, s: 0.95 },
    { x: L.bollardsFront[1].x, y: QT, z: L.bollardsFront[1].z, ry: 0.2, s: 1.05 },
  ]);

  /* ---------------- 码头灯柱（顶端圆环形灯罩） ---------------- */

  ctx.lampReflections = [];
  function lampPost(x, z) {
    const gp = new THREE.Group();
    gp.position.set(x, QT, z); g.add(gp);
    const poleH = 3.1;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.088, poleH, 10), matLampPole);
    pole.position.y = poleH / 2; pole.castShadow = true; gp.add(pole);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.16, 10), matCurb);
    base.position.y = 0.08; base.castShadow = true; gp.add(base);
    // 灯头：扁平罩 + 下方发光面，读成路灯而不是圆盘
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.20, 14, 1, true), matLampPole);
    shade.position.y = poleH + 0.16; shade.rotation.x = Math.PI;
    shade.castShadow = true; gp.add(shade);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(0.19, 14), matLampGlow);
    glow.position.y = poleH + 0.055; glow.rotation.x = Math.PI / 2;
    glow.renderOrder = 6; gp.add(glow);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.5), matLampPole);
    cap.position.y = poleH + 0.26; gp.add(cap);
    // 灯罩滴水点
    ctx.addDripSource(x, QT + poleH - 0.02, z, 4.6);
    ctx.lampReflections.push({ x, z, ph: ctx.rnd() * 6.28 });
    return gp;
  }
  const lampPosts = [
    lampPost(-3.9, W.z0 - 0.62),
    lampPost(1.9, W.z0 - 0.62),
    lampPost(W.x0 - 0.62, 2.1),
    lampPost(W.x0 - 0.62, 5.0),
  ];
  ctx.lampPosts = [
    { x: -3.9, z: W.z0 - 0.62, y: QT + 3.20 },
    { x: 1.9, z: W.z0 - 0.62, y: QT + 3.20 },
    { x: W.x0 - 0.62, z: 2.1, y: QT + 3.20 },
    { x: W.x0 - 0.62, z: 5.0, y: QT + 3.20 },
  ];

  // 纤细电线：从灯柱上方斜斜穿过天空
  // 每根灯柱的挂线高度略有错落、弧垂明显：避免电线在天空里读成等高的水平横杆
  const wireY = lampPosts.map((gp, i) => QT + 2.94 - (i % 2) * 0.26 - (i === 2 ? 0.14 : 0));
  const wirePairs = [[0, 1], [2, 3], [1, 2]];
  wirePairs.forEach(([a, b], i) => {
    const pa = lampPosts[a].position, pb = lampPosts[b].position;
    const A = new THREE.Vector3(pa.x, wireY[a], pa.z);
    const B = new THREE.Vector3(pb.x, wireY[b], pb.z);
    const pts = [];
    const n = 22;
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const p = A.clone().lerp(B, t);
      p.y -= Math.sin(t * Math.PI) * (0.52 + (i % 2) * 0.20);
      pts.push(p);
    }
    const wire = new THREE.Mesh(ctx.tubeGeometry(pts, 0.014, 26, 5), matWire);
    wire.castShadow = false;
    g.add(wire);
    ctx.addMotion(wire, (o, t) => {
      o.position.x = Math.sin(t * 1.4 + i) * 0.014;
      o.position.z = Math.cos(t * 1.1 + i * 1.7) * 0.014;
    });
  });
  // 引向岸外的电线：终点压低到坡顶电线杆的高度，贴着岸走，不再高高地横切天空
  [[-4.40, 3.60, 1.98], [-6.20, 4.50, 2.30], [-6.20, -3.40, 2.05]].forEach(([ex, ez, ey], i) => {
    const ai = (i + 2) % 4;
    const pa = lampPosts[ai].position;
    const A = new THREE.Vector3(pa.x, wireY[ai], pa.z);
    const B = new THREE.Vector3(ex, QT + ey, ez);
    const pts = [];
    for (let k = 0; k <= 20; k++) {
      const t = k / 20;
      const p = A.clone().lerp(B, t);
      p.y -= Math.sin(t * Math.PI) * 0.38;
      pts.push(p);
    }
    g.add(new THREE.Mesh(ctx.tubeGeometry(pts, 0.012, 24, 5), matWire));
  });

  /* ---------------- 鱼箱与周转筐叠放 ---------------- */

  const boxGeo = ctx.registerShared('fishBox', new THREE.BoxGeometry(0.44, 0.22, 0.30));
  const crateGeo = ctx.registerShared('crate', new THREE.BoxGeometry(0.40, 0.24, 0.30));
  const wetBoxGeo = new THREE.BoxGeometry(0.44, 0.22, 0.30);

  function stack(x, z, ry, spec) {
    const dry = [], wet = [], blue = [], blueLt = [];
    /* 两列三层成垛：箱子按层往上码，而不是同高度互相穿插 */
    let level = 0, slot = 0;
    spec.forEach(([type, count]) => {
      for (let i = 0; i < count; i++) {
        const off = new THREE.Vector3(slot === 0 ? -0.24 : 0.24, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
        const item = {
          x: x + off.x + (ctx.rnd() - 0.5) * 0.05,
          y: QT + 0.115 + level * 0.235,
          z: z + off.z + (ctx.rnd() - 0.5) * 0.05,
          ry: ry + (ctx.rnd() - 0.5) * 0.30,
          s: 1,
        };
        if (type === 'dry') dry.push(item);
        else if (type === 'wet') wet.push(item);
        else if (type === 'blue') blue.push(item);
        else blueLt.push(item);
        slot++;
        if (slot === 2) { slot = 0; level++; }
      }
    });
    // 木托盘底座：把整堆锚在堤面上
    const pallet = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.055, 0.72), matSlipway);
    pallet.position.set(x, QT + 0.028, z); pallet.rotation.y = ry;
    pallet.castShadow = true; pallet.receiveShadow = true; g.add(pallet);
    ctx.instancedStatic(boxGeo, matFishBox, dry);
    ctx.instancedStatic(wetBoxGeo, matFishBoxWet, wet);
    ctx.instancedStatic(crateGeo, matCrateBlue, blue);
    ctx.instancedStatic(crateGeo, matCrateBlueLt, blueLt);
  }
  stack(-4.6, -4.4, 0.15, [['dry', 4, 0], ['blue', 2, 0]]);
  stack(-5.3, -2.6, -0.25, [['blue', 4, 0], ['wet', 2, 0]]);
  stack(-2.9, -5.6, 0.4, [['dry', 3, 0], ['blue', 2, 0]]);
  stack(W.x0 - 1.0, 3.6, 1.4, [['wet', 4, 0], ['blue', 2, 0]]);
  stack(W.x0 - 1.4, 5.4, 1.7, [['dry', 2, 0], ['blue', 2, 0]]);
  stack(3.55, -5.05, -0.35, [['blue', 3, 0], ['dry', 3, 0]]);

  /* ---------------- 晒网铁架与缀满浮球的绳串 ---------------- */

  function netRack(x, z, ry) {
    const gp = new THREE.Group();
    gp.position.set(x, QT, z); gp.rotation.y = ry; g.add(gp);
    const W2 = 2.4, Hh = 1.9;
    [-W2 / 2, W2 / 2].forEach((sx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, Hh, 8), matLampPole);
      leg.position.set(sx, Hh / 2, 0); leg.castShadow = true; gp.add(leg);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.34), matCurb);
      foot.position.set(sx, 0.03, 0); gp.add(foot);
    });
    const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, W2 + 0.2, 8).rotateZ(Math.PI / 2), matLampPole);
    topBar.position.y = Hh; topBar.castShadow = true; gp.add(topBar);
    const midBar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, W2 + 0.2, 8).rotateZ(Math.PI / 2), matLampPole);
    midBar.position.y = Hh * 0.62; gp.add(midBar);
    // 斜撑
    [-1, 1].forEach(s => {
      const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), matLampPole);
      brace.position.set(s * W2 / 2, 0.5, -0.32);
      brace.rotation.set(0.55, 0, s * 0.5);
      gp.add(brace);
    });
    // 晾晒的渔网（摆动）
    for (let i = 0; i < 3; i++) {
      const netGeo = new THREE.PlaneGeometry(0.72, 1.30, 6, 10);
      const net = new THREE.Mesh(netGeo, netSway);
      net.position.set(-0.80 + i * 0.80, Hh - 0.72, 0.02);
      gp.add(net);
    }
    // 浮球绳串：小球贴着渔网下缘下垂，不读成一串大糖果
    const floatGeo = new THREE.SphereGeometry(0.045, 7, 5);
    const fl = [], fw = [];
    for (let i = 0; i < 26; i++) {
      const t = i / 25;
      const px = -W2 / 2 + 0.10 + t * (W2 - 0.20);
      const py = Hh * 0.62 - 0.16 - Math.sin(t * Math.PI) * 0.42;
      (i % 5 === 0 ? fw : fl).push({ x: px, y: py, z: 0.02, s: 0.85 + ctx.rnd() * 0.3 });
    }
    const gpFloat = new THREE.Group();
    ctx.instancedStatic(floatGeo, matFloat, fl.map(f => ({ ...f, x: f.x + x, z: f.z + z, y: f.y + QT })));
    ctx.instancedStatic(floatGeo, matFloatW, fw.map(f => ({ ...f, x: f.x + x, z: f.z + z, y: f.y + QT })));
    return gp;
  }
  netRack(-5.0, 0.9, 1.45);
  netRack(-5.4, 3.2, 1.6);
  netRack(-5.9, -4.9, 0.25);

  /* ---------------- 手摇绞盘与小型吊杆 ---------------- */

  {
    const gp = new THREE.Group();
    gp.position.set(-3.0, QT, -3.1); gp.rotation.y = 0.35; g.add(gp);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.52, 0.42), matWinch);
    frame.position.y = 0.36; frame.castShadow = true; gp.add(frame);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.46, 14).rotateZ(Math.PI / 2), matWinch);
    drum.position.set(0, 0.46, 0); drum.castShadow = true; gp.add(drum);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 8).rotateZ(Math.PI / 2), matIronCast);
    axle.position.set(0, 0.46, 0); gp.add(axle);
    // 摇柄
    const handle = new THREE.Group();
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.34, 7), matIronCast);
    arm.position.y = 0.17; handle.add(arm);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.20, 8).rotateZ(Math.PI / 2), matCaseDark);
    grip.position.set(0.16, 0.34, 0); handle.add(grip);
    handle.position.set(0.36, 0.46, 0);
    gp.add(handle);
    ctx.addMotion(handle, (o, t) => { o.rotation.x = t * 0.42; });
    // 绞盘上的绳卷
    const ropeCoil = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.055, 7, 18), matRopeDry);
    ropeCoil.rotation.x = Math.PI / 2; ropeCoil.position.set(0, 0.46, 0); gp.add(ropeCoil);
    // 支撑腿
    [-0.30, 0.30].forEach(sx => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.22, 0.46), matCurb);
      leg.position.set(sx, 0.11, 0); gp.add(leg);
    });
  }

  // 小型吊杆（derrick）
  {
    const gp = new THREE.Group();
    gp.position.set(W.x0 - 1.2, QT, 0.4); gp.rotation.y = 1.25; g.add(gp);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.10, 2.6, 10), matWinch);
    mast.position.y = 1.3; mast.castShadow = true; gp.add(mast);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 2.2, 9), matWinch);
    boom.position.set(0.85, 2.10, 0);
    boom.rotation.z = -Math.PI / 2 + 0.42;
    boom.castShadow = true; gp.add(boom);
    // 拉杆
    const stay = new THREE.Mesh(ctx.tubeGeometry([
      { x: 0, y: 2.55, z: 0 }, { x: 1.85, y: 1.95, z: 0 }, { x: 1.9, y: 1.9, z: 0 },
    ], 0.022, 14, 5), matWire);
    gp.add(stay);
    // 滑轮与吊钩
    const block = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.07), matIronCast);
    block.position.set(1.82, 1.72, 0); gp.add(block);
    const hook = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.022, 6, 12, Math.PI * 1.4), matIronCast);
    hook.position.set(1.82, 1.56, 0); hook.rotation.set(Math.PI / 2, 0, 0.4); gp.add(hook);
    const hookLine = new THREE.Mesh(ctx.tubeGeometry([{ x: 1.85, y: 2.0, z: 0 }, { x: 1.82, y: 1.72, z: 0 }], 0.016, 8, 5), matWire);
    gp.add(hookLine);
    ctx.addMotion(block, (o, t) => { o.position.y = 1.72 + Math.sin(t * 0.55) * 0.05; });
    ctx.addMotion(hook, (o, t) => { o.position.y = 1.56 + Math.sin(t * 0.55) * 0.05; o.rotation.y = Math.sin(t * 0.7) * 0.2; });
    // 底座
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 0.14, 12), matCurb);
    base.position.y = 0.07; gp.add(base);
  }

  /* ---------------- 系船浮标（褪色编号） ---------------- */

  const buoyMat = matBuoy;
  [[3.2, 4.4], [5.0, 0.6], [0.6, 3.4]].forEach(([bx, bz], i) => {
    const gp = new THREE.Group();
    gp.position.set(bx, L.waterTop, bz); g.add(gp);
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 12), buoyMat);
    body.scale.set(1, 1.25, 1); body.castShadow = true; gp.add(body);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.345, 0.345, 0.16, 16), matBuoyBand);
    band.position.y = 0.02; gp.add(band);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.34, 8), matIronCast);
    top.position.y = 0.48; gp.add(top);
    const flaglet = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.13), flagSway);
    flaglet.position.set(0.10, 0.66, 0); gp.add(flaglet);
    const chain = new THREE.Mesh(ctx.tubeGeometry([
      { x: 0, y: -0.30, z: 0 }, { x: 0.2, y: -0.9, z: 0.1 }, { x: -0.1, y: -1.5, z: -0.1 }, { x: 0.1, y: -2.1, z: 0 },
    ], 0.03, 14, 5), matChain);
    gp.add(chain);
    ctx.addMotion(gp, (o, t) => {
      const h = ctx.waterHeight(bx, bz, t);
      o.position.y = h - 0.06;
      o.rotation.z = Math.sin(t * 0.9 + i * 1.4) * 0.09;
      o.rotation.x = Math.cos(t * 0.75 + i) * 0.07;
    });
  });

  /* ---------------- 靠墙的长柄网兜与水桶 ---------------- */

  const matNetBag = ctx.registerMaterial('netBag', {
    kind: 'toony', color: 0x9db4a6, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false,
  });
  function netPole(x, z, ry) {
    const gp = new THREE.Group();
    gp.position.set(x, QT, z); gp.rotation.y = ry; g.add(gp);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 2.1, 8), matPoleWood);
    pole.position.y = 1.05; pole.castShadow = true; gp.add(pole);
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.020, 6, 16), ctx.getMaterial('lampPole') || matIronCast);
    hoop.position.set(0.06, 2.06, 0); hoop.rotation.set(Math.PI / 2 - 0.35, 0, 0.2); gp.add(hoop);
    const bag = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), matNetBag);
    bag.position.set(0.06, 1.98, 0); bag.rotation.x = -0.35; bag.renderOrder = 6; gp.add(bag);
    gp.rotation.z = 0.16;
    return gp;
  }
  netPole(-5.85, -1.4, 0.4);
  netPole(-5.85, -0.7, 0.2);
  netPole(W.x0 - 0.55, 4.5, 1.35);

  [[-5.6, -1.9], [-5.6, 1.9], [W.x0 - 0.7, 0.2]].forEach(([bx, bz], i) => {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.16, 0.34, 14), i === 1 ? matBucketRust : matBucket);
    b.position.set(bx, QT + 0.17, bz);
    b.castShadow = true; b.receiveShadow = true; g.add(b);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.018, 6, 16).rotateX(Math.PI / 2), matIronCast);
    rim.position.set(bx, QT + 0.34, bz); g.add(rim);
  });
  // 倒扣的桶
  const tipped = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.16, 0.34, 14), matBucket);
  tipped.position.set(-4.1, QT + 0.16, -2.2); tipped.rotation.set(0, 0, Math.PI / 2 - 0.15);
  tipped.castShadow = true; g.add(tipped);

  /* ---------------- 自动贩卖机（锈蚀遮雨檐，灯箱微亮） ---------------- */

  {
    const gp = new THREE.Group();
    gp.position.set(-5.35, QT, -5.35); gp.rotation.y = 0.78; g.add(gp);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.05, 0.72), matVending);
    body.position.y = 1.03; body.castShadow = true; body.receiveShadow = true; gp.add(body);
    const lightbox = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.44, 0.05), matVendingGlow);
    lightbox.position.set(-0.28, 1.72, 0.37); gp.add(lightbox);
    ctx.addMotion(lightbox, (o, t) => {
      o.material.emissiveIntensity = 0.52 + 0.28 * (0.5 + 0.5 * Math.sin(t * 0.9)) + (Math.sin(t * 11.3) > 0.985 ? 0.35 : 0);
    });
    // 锈蚀遮雨檐
    const awning = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.07, 0.62), matWinch);
    awning.position.set(0, 2.16, 0.28); awning.rotation.x = 0.12; awning.castShadow = true; gp.add(awning);
    [-0.66, 0.66].forEach(sx => {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.06), matWinch);
      bracket.position.set(sx, 2.00, 0.10); bracket.rotation.x = 0.5; gp.add(bracket);
    });
    const dripEdge = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.05, 0.05), matWinch);
    dripEdge.position.set(0, 2.10, 0.58); gp.add(dripEdge);
    ctx.addDripSource(-5.35 + Math.sin(0.78) * 0.58, QT + 2.08, -5.35 + Math.cos(0.78) * 0.58, 2.6);
    // 基座
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.14, 0.84), matCurb);
    plinth.position.y = 0.07; gp.add(plinth);
  }

  /* ---------------- 斜坡式滑道 + 倒扣的小木舢板 ---------------- */

  {
    const gp = new THREE.Group();
    gp.position.set(4.3, QT, W.z0 - 0.1); gp.rotation.y = -0.12; g.add(gp);
    // 斜坡：近端与堤岸顶齐平（留出护轮坎缺口），远端向下探入水中
    const slopeLen = 3.95, slopeTilt = 0.34;
    const slopeDir = new THREE.Vector3(0, -Math.sin(slopeTilt), Math.cos(slopeTilt));
    const slopeMid = new THREE.Vector3(0, -0.78, slopeLen * 0.42);
    const slope = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, slopeLen), matSlipway);
    slope.position.copy(slopeMid);
    slope.rotation.x = slopeTilt;
    slope.castShadow = true; slope.receiveShadow = true; gp.add(slope);
    // 两侧导轨
    [-0.84, 0.84].forEach(sx => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.24, slopeLen), matCurb);
      rail.position.set(sx, slopeMid.y + 0.07, slopeMid.z);
      rail.rotation.x = slopeTilt; rail.castShadow = true; gp.add(rail);
    });
    // 横向防滑纹（沿斜面均匀分布）
    for (let i = 0; i < 10; i++) {
      const s = (i / 9 - 0.5) * (slopeLen - 0.4);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.045, 0.09), matHazard);
      bar.position.copy(slopeMid).addScaledVector(slopeDir, s);
      bar.position.y += 0.10;
      bar.rotation.x = slopeTilt; gp.add(bar);
    }
    // 半拖上岸、倒扣的小木舢板（船头沿滑道朝水、船底朝上）
    const sampan = new THREE.Group();
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-1.02, -0.30);
    hullShape.lineTo(0.48, -0.44);
    hullShape.quadraticCurveTo(1.04, -0.24, 1.14, 0);
    hullShape.quadraticCurveTo(1.04, 0.24, 0.48, 0.44);
    hullShape.lineTo(-1.02, 0.30);
    hullShape.lineTo(-1.02, -0.30);
    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 0.30, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 1, curveSegments: 12, steps: 1,
    });
    hullGeo.rotateX(-Math.PI / 2);
    hullGeo.scale(1, 0.72, 1);          // 倒扣后保留船体厚度，读得出壳而不是薄板
    hullGeo.computeBoundingBox();
    const hullTop = hullGeo.boundingBox.max.y;
    const hullBot = hullGeo.boundingBox.min.y;
    const hull = new THREE.Mesh(hullGeo, matSampan);
    hull.castShadow = true; hull.receiveShadow = true; sampan.add(hull);
    // 龙骨：倒扣后最高的那条脊，明确“这是一艘船”
    const keel = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.075, 0.20), matSampanDark);
    keel.position.set(0.04, hullTop + 0.030, 0); keel.castShadow = true; sampan.add(keel);
    // 船底斜板：浅色平涂分块，顺着舷侧往下收
    [-0.30, -0.15, 0.15, 0.30].forEach((sz) => {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(1.92 - Math.abs(sz) * 1.1, 0.045, 0.12), matSampanLight);
      plank.position.set(0.04, hullTop - 0.020 - Math.abs(sz) * 0.055, sz);
      plank.rotation.z = -Math.sign(sz) * 0.20;
      sampan.add(plank);
    });
    // 横向肋材：压在板缝之上的船底骨架
    [-0.72, -0.16, 0.52].forEach((sx) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.055, 0.80 - Math.abs(sx + 0.1) * 0.12), matSampanDark);
      frame.position.set(sx, hullTop + 0.008, 0); sampan.add(frame);
    });
    // 舷缘压边：倒扣后位于最低一圈，浅色漆边勾出船口轮廓
    const rimPts = hullShape.getPoints(30).map(p => ({ x: p.x, y: hullBot + 0.02, z: -p.y }));
    rimPts.push(rimPts[0]);
    const rim = new THREE.Mesh(ctx.tubeGeometry(rimPts, 0.052, 44, 6), matSampanRim);
    rim.castShadow = true; sampan.add(rim);
    // 拖上岸时垫在船底的两条滑轨
    [-0.24, 0.24].forEach((sz) => {
      const skid = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.07, 0.10), matSampanDark);
      skid.position.set(0.04, hullBot - 0.018, sz); sampan.add(skid);
    });
    sampan.scale.setScalar(1.0);
    // 船体骑在斜面上：船尾留在坡顶、船头顺坡探入水中，滑轨底面贴着坡面而不是悬在半空
    const boatS = 0.12;
    const boatAt = slopeMid.clone().addScaledVector(slopeDir, boatS);
    sampan.position.copy(boatAt).add(new THREE.Vector3(0.06, 0.133 - hullBot, 0));
    sampan.rotation.set(slopeTilt - 0.02, -Math.PI / 2 + 0.08, -0.05);
    gp.add(sampan);
    ctx.addDripSource(4.35, QT - 0.30, -0.30, 3.4);
    // 滑道顶的系桩 + 拉住船尾的缆绳（贴着滑道面下垂，不悬空）
    const bitAt = slopeMid.clone().addScaledVector(slopeDir, -1.35);
    const bit = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.062, 0.40, 9), matIronCastRust);
    bit.position.set(0.52, bitAt.y + 0.28, bitAt.z); bit.castShadow = true; gp.add(bit);
    const bitRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.018, 6, 12).rotateX(Math.PI / 2), matIronCast);
    bitRing.position.set(0.52, bitAt.y + 0.46, bitAt.z); gp.add(bitRing);
    const ropePts = [-1.16, -0.92, -0.66, -0.42].map((s, i) => {
      const p = slopeMid.clone().addScaledVector(slopeDir, s);
      return { x: 0.46 - i * 0.11, y: p.y + 0.11 - Math.sin((i / 3) * Math.PI) * 0.05, z: p.z };
    });
    const rope = new THREE.Mesh(ctx.tubeGeometry(ropePts, 0.026, 16, 6), matRopeWet);
    rope.castShadow = true; gp.add(rope);
  }

  /* ---------------- 褪色告示牌 ---------------- */

  {
    const gp = new THREE.Group();
    gp.position.set(-2.6, QT, -4.9); gp.rotation.y = 0.22; g.add(gp);
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.78, 0.05), matSign);
    board.position.y = 1.30; board.castShadow = true; gp.add(board);
    [-0.55, 0.55].forEach(sx => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.35, 8), matPoleWood);
      post.position.set(sx, 0.68, 0); post.castShadow = true; gp.add(post);
    });
    const brace = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 0.05), matPoleWood);
    brace.position.y = 0.52; gp.add(brace);
    ctx.addMotion(board, (o, t) => { o.rotation.z = Math.sin(t * 0.6) * 0.012; });
  }
  // 第二块小告示牌（防波堤方向）
  {
    const gp = new THREE.Group();
    gp.position.set(1.4, QT, -2.9); gp.rotation.y = -0.4; g.add(gp);
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.50, 0.04), matSign);
    board.position.y = 1.06; board.castShadow = true; gp.add(board);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.1, 8), matPoleWood);
    post.position.y = 0.55; gp.add(post);
  }

  /* ---------------- 风向袋与小旗 ---------------- */

  function windsock(x, z) {
    const gp = new THREE.Group();
    gp.position.set(x, QT, z); g.add(gp);
    const poleH = 2.4;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, poleH, 8), matLampPole);
    pole.position.y = poleH / 2; pole.castShadow = true; gp.add(pole);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.10, 10), matCurb);
    foot.position.y = 0.05; foot.castShadow = true; gp.add(foot);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.55, 7).rotateZ(Math.PI / 2), matLampPole);
    arm.position.set(0.26, poleH - 0.06, 0); gp.add(arm);
    // 锥形风向袋：三段拼色，段间留出轮廓线，读得出“袋”而不是一整片色块
    const sockParts = [];
    [[0.19, 0.155], [0.155, 0.122], [0.122, 0.09]].forEach(([rNear, rFar], bi) => {
      const seg = new THREE.CylinderGeometry(rFar, rNear, 0.21, 10, 2, true);
      seg.rotateZ(-Math.PI / 2);
      seg.translate(0.11 + bi * 0.21, 0, 0);
      sockParts.push(seg);
    });
    const sockGeo = ctx.mergeGeos(sockParts);
    const sock = new THREE.Mesh(sockGeo, windsockSway);
    sock.position.set(0.24, poleH - 0.06, 0);
    gp.add(sock);
    const sockMouth = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.016, 6, 12).rotateY(Math.PI / 2), matIronCast);
    sockMouth.position.set(0.255, poleH - 0.06, 0);
    gp.add(sockMouth);
    // 小旗
    const flagGeo = new THREE.PlaneGeometry(0.42, 0.26, 6, 4);
    const flag = new THREE.Mesh(flagGeo, flagSway);
    flag.position.set(0.22, poleH - 0.62, 0.02);
    gp.add(flag);
    ctx.addMotion(flag, (o, t) => { o.rotation.z = Math.sin(t * 0.7) * 0.10 - 0.05; });
    return gp;
  }
  windsock(-1.05, -3.15);
  windsock(-5.9, 5.9);

  /* ---------------- 人刚离开的痕迹：两只乐器硬箱 + 透明雨伞 ---------------- */

  function instrumentCase(x, z, ry, sc) {
    const gp = new THREE.Group();
    gp.position.set(x, QT, z); gp.rotation.y = ry; gp.scale.setScalar(sc || 1);
    g.add(gp);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.26, 0.40), matCase);
    body.position.y = 0.13; body.castShadow = true; body.receiveShadow = true; gp.add(body);
    // 上盖圆弧：只把顶面做圆，整体仍是长方箱，不会读成一团灰色胶囊
    const lidGeo = new THREE.CylinderGeometry(0.13, 0.13, 1.02, 14, 1, false).rotateZ(Math.PI / 2);
    lidGeo.scale(1, 1, 0.72);
    const lid = new THREE.Mesh(lidGeo, matCase);
    lid.position.set(0, 0.26, 0); lid.castShadow = true; gp.add(lid);
    // 箱盖缝 + 四角护角（深色，明确轮廓线）
    const lidSeam = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.026, 0.42), matCaseDark);
    lidSeam.position.y = 0.185; gp.add(lidSeam);
    [[-0.51, -0.20], [-0.51, 0.20], [0.51, -0.20], [0.51, 0.20]].forEach(([sx, sz]) => {
      const corner = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.30, 0.055), matCaseDark);
      corner.position.set(sx, 0.15, sz); gp.add(corner);
    });
    // 提手（侧面向外拱起）与锁扣
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.026, 6, 14, Math.PI), matCaseDark);
    handle.position.set(0, 0.20, 0.20); handle.rotation.x = Math.PI / 2; gp.add(handle);
    [-0.34, 0.34].forEach(sx => {
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.10, 0.05), matCaseDark);
      latch.position.set(sx, 0.15, 0.215); gp.add(latch);
    });
    // 贴纸（褪色的渔获照片）
    const sticker = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), ctx.getMaterial('photoPaper') || matCaseDark);
    sticker.position.set(0.14, 0.10, 0.202); gp.add(sticker);
    return gp;
  }
  instrumentCase(-1.62, -4.30, 0.26, 1.0);
  instrumentCase(-0.58, -4.62, -0.52, 0.94);

  // 透明雨伞：斜靠在台阶边，伞面挂着雨珠
  {
    const gp = new THREE.Group();
    gp.position.set(stairX + 1.05, QT, W.z0 - 0.75);
    gp.rotation.set(0.10, -0.5, 1.16);
    g.add(gp);
    // 伞面（半球，透明）
    const canopyGeo = new THREE.SphereGeometry(0.46, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const canopy = new THREE.Mesh(canopyGeo, matUmbrella);
    canopy.rotation.x = Math.PI;
    canopy.position.y = 0.10;
    canopy.renderOrder = 7;
    gp.add(canopy);
    // 伞骨
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.47, 5), matUmbrellaRib);
      rib.position.set(Math.cos(a) * 0.22, 0.14, Math.sin(a) * 0.22);
      rib.rotation.set(Math.PI / 2 - 0.62, 0, -a + Math.PI / 2);
      rib.rotation.x = -0.62;
      rib.rotation.z = -a;
      rib.rotation.order = 'YZX';
      rib.rotation.y = -a;
      rib.rotation.x = Math.PI / 2 - 0.72;
      gp.add(rib);
    }
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.78, 8), matUmbrellaShaft);
    shaft.position.y = -0.28; shaft.castShadow = true; gp.add(shaft);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.16, 8), matCaseDark);
    grip.position.y = -0.70; gp.add(grip);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), matCaseDark);
    tip.position.y = 0.30; gp.add(tip);
    ctx.addDripSource(stairX + 1.05, QT + 0.10, W.z0 - 0.75, 2.2);
    ctx.addMotion(gp, (o, t) => { o.rotation.z = 1.16 + Math.sin(t * 0.55) * 0.012; });
  }

  /* ---------------- 堤岸上的零散细节 ---------------- */

  // 系缆用的盘绳（地上盘成一圈）
  const coilGeo = new THREE.TorusGeometry(0.30, 0.040, 7, 20);
  [[-2.2, -3.6], [3.0, -3.2], [W.x0 - 0.9, 1.7]].forEach(([cx, cz], i) => {
    const m1 = i === 1 ? matRopeWet : matRopeDry;
    const c1 = new THREE.Mesh(coilGeo, m1);
    c1.rotation.x = Math.PI / 2;
    c1.position.set(cx, QT + 0.040, cz);
    c1.scale.set(1, 1, 0.55);
    c1.castShadow = true; g.add(c1);
    const c2 = new THREE.Mesh(coilGeo, i === 1 ? matRopeDry : matRopeWet);
    c2.rotation.x = Math.PI / 2;
    c2.position.set(cx + 0.05, QT + 0.098, cz - 0.04);
    c2.scale.set(0.76, 0.76, 0.50);
    c2.castShadow = true; g.add(c2);
  });

  // 散落的小物：塑料桶盖、绳头、空瓶
  const litterMat = ctx.registerMaterial('litter', { kind: 'toony', color: 0xb8c2c4 });
  for (let i = 0; i < 14; i++) {
    const onArm = ctx.rnd() < 0.4;
    const x = onArm ? (-5.9 + ctx.rnd() * 3.6) : (-5.8 + ctx.rnd() * 11.6);
    const z = onArm ? (-1.6 + ctx.rnd() * 7.4) : (-6.0 + ctx.rnd() * 3.6);
    const it = new THREE.Mesh(new THREE.CylinderGeometry(0.06 + ctx.rnd() * 0.08, 0.07 + ctx.rnd() * 0.08, 0.04, 10), litterMat);
    it.position.set(x, QT + 0.02, z);
    it.rotation.set(Math.PI / 2, 0, ctx.rnd() * 3);
    g.add(it);
  }

  /* 堤岸设施剪影（供水洼采样：鱼箱、贩卖机、告示牌、硬箱、晒网架） */
  ctx.quayReflections = [
    { x: -4.6, z: -4.4, w: 1.1, d: 0.9, col: '#e6ece7' },
    { x: -5.3, z: -2.6, w: 1.1, d: 0.9, col: '#3f6f9c' },
    { x: -2.9, z: -5.6, w: 1.0, d: 0.8, col: '#e6ece7' },
    { x: -3.0, z: 3.6, w: 1.1, d: 0.9, col: '#3f6f9c' },
    { x: -3.4, z: 5.4, w: 1.0, d: 0.8, col: '#e6ece7' },
    { x: 3.9, z: -5.4, w: 1.0, d: 0.8, col: '#3f6f9c' },
    { x: -5.35, z: -5.35, w: 1.4, d: 1.0, col: '#cfd6d3' },
    { x: -2.6, z: -4.9, w: 1.2, d: 0.5, col: '#dfe3dd' },
    { x: -1.62, z: -4.30, w: 1.0, d: 0.5, col: '#9fa6aa' },
    { x: -0.58, z: -4.62, w: 1.0, d: 0.5, col: '#9fa6aa' },
    { x: -5.0, z: 0.9, w: 2.4, d: 0.6, col: '#9fb2a4' },
    { x: -5.4, z: 3.2, w: 2.4, d: 0.6, col: '#9fb2a4' },
    { x: 4.35, z: 0.35, w: 2.6, d: 1.7, col: '#b2854f' },
  ];

  ctx.quayMaterials = { matCurb, matIronCast, matSign, blackboardTex };
}
