/* ==========================================================================
   buildings.js — 渔协仓库（半拉起卷帘门）、候船室（落地玻璃窗）、
   短防波堤与红白灯塔、山坡与瓦顶民家、远处防波堤、淡金色光柱
   ========================================================================== */
export function buildBuildings(ctx) {
  const { THREE, palette: P, layout: L } = ctx;
  const QT = L.quayTop, H = L.half;
  const g = ctx.group('buildings');

  /* ---------------- 贴图 ---------------- */

  const wallTex = ctx.canvasTexture(512, 512, (c, w, h) => {
    c.fillStyle = '#d3d7d3'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const v = 190 + Math.floor(Math.random() * 55);
      c.fillStyle = `rgba(${v},${v + 3},${v - 2},0.30)`;
      c.fillRect(Math.random() * w, Math.random() * h, 2.4, 2.4);
    }
    // 墙板竖向分缝
    for (let i = 1; i < 7; i++) {
      c.fillStyle = 'rgba(126,136,138,0.34)';
      c.fillRect(i * w / 7, 0, 3, h);
    }
    // 水渍与霉斑
    for (let i = 0; i < 46; i++) {
      const x = Math.random() * w;
      const grd = c.createLinearGradient(0, h * 0.45, 0, h);
      grd.addColorStop(0, 'rgba(118,132,134,0.0)');
      grd.addColorStop(0.5, 'rgba(112,128,130,0.22)');
      grd.addColorStop(1, 'rgba(96,116,118,0.0)');
      c.fillStyle = grd; c.fillRect(x, h * 0.45, 4 + Math.random() * 10, h * 0.55);
    }
  }, { repeat: [1.6, 1] });

  const roofTex = ctx.canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#8a6f66'; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 12; r++) {
      c.fillStyle = r % 2 ? '#7d6259' : '#947970';
      c.fillRect(0, r * (h / 12), w, h / 12 - 2);
      c.fillStyle = 'rgba(60,44,40,0.35)';
      c.fillRect(0, r * (h / 12) + h / 12 - 3, w, 3);
    }
    for (let i = 0; i < 260; i++) {
      c.fillStyle = `rgba(${150 + Math.random() * 60},${140 + Math.random() * 50},${130},0.22)`;
      c.fillRect(Math.random() * w, Math.random() * h, 3, 2);
    }
  }, { repeat: [2, 2] });

  const tileTex = ctx.canvasTexture(128, 128, (c, w, h) => {
    c.fillStyle = '#6b5149'; c.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) {
      for (let k = 0; k < 8; k++) {
        c.fillStyle = r % 2 ? '#7a5f55' : '#63493f';
        c.beginPath();
        c.arc(k * 16 + 8 + (r % 2) * 8, r * 16 + 8, 9, 0, Math.PI * 2);
        c.fill();
      }
    }
  }, { repeat: [2, 2] });

  const shutterTex = ctx.canvasTexture(256, 256, (c, w, h) => {
    c.fillStyle = '#b9c0c1'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 24; i++) {
      c.fillStyle = i % 2 ? '#a9b1b2' : '#c2c9ca';
      c.fillRect(0, i * (h / 24), w, h / 24 - 2);
      c.fillStyle = 'rgba(84,94,98,0.40)';
      c.fillRect(0, i * (h / 24) + h / 24 - 3, w, 3);
    }
    for (let i = 0; i < 120; i++) {
      c.fillStyle = `rgba(148,96,54,${0.10 + Math.random() * 0.26})`;
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 12, 0, Math.PI * 2); c.fill();
    }
  });

  const boardTex = ctx.canvasTexture(256, 160, (c, w, h) => {
    c.fillStyle = '#2f3d36'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#9aa090'; c.lineWidth = 5; c.strokeRect(6, 6, w - 12, h - 12);
    c.fillStyle = '#e8efdd';
    c.font = 'bold 20px sans-serif'; c.fillText('競値 本日', 16, 30);
    c.font = '17px sans-serif';
    [['アジ', '420'], ['サバ', '310'], ['イワシ', '180'], ['カレイ', '520'], ['タイ', '780']].forEach((r, i) => {
      c.fillText(r[0], 22, 58 + i * 20);
      c.fillText(r[1], 150, 58 + i * 20);
    });
    for (let i = 0; i < 90; i++) {
      c.fillStyle = `rgba(220,232,214,${0.04 + Math.random() * 0.12})`;
      c.fillRect(Math.random() * w, Math.random() * h, 4 + Math.random() * 12, 2);
    }
  });

  const timetableTex = ctx.canvasTexture(256, 176, (c, w, h) => {
    c.fillStyle = '#e6e2d4'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#3d4a52'; c.fillRect(0, 0, w, 30);
    c.fillStyle = '#f0eee4'; c.font = 'bold 17px sans-serif'; c.fillText('発着 時刻表', 62, 22);
    c.strokeStyle = '#9aa2a0'; c.lineWidth = 1.4;
    for (let i = 0; i < 8; i++) {
      c.beginPath(); c.moveTo(10, 44 + i * 17); c.lineTo(w - 10, 44 + i * 17); c.stroke();
    }
    c.fillStyle = '#4a5560'; c.font = '13px sans-serif';
    ['07:20  沖島', '08:40  斗美', '10:15  斗美', '12:00  沖島', '14:30  斗美', '16:10  沖島', '17:45  斗美'].forEach((s, i) => {
      c.fillText(s, 16, 40 + i * 17);
    });
    for (let i = 0; i < 200; i++) {
      c.fillStyle = `rgba(200,196,182,${0.1 + Math.random() * 0.3})`;
      c.fillRect(Math.random() * w, Math.random() * h, 3 + Math.random() * 8, 2);
    }
  });

  const clockTex = ctx.canvasTexture(128, 128, (c, w, h) => {
    c.fillStyle = '#efece2'; c.beginPath(); c.arc(w / 2, h / 2, 58, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#4a5257'; c.lineWidth = 5; c.beginPath(); c.arc(w / 2, h / 2, 58, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#3d464b'; c.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.beginPath();
      c.moveTo(w / 2 + Math.sin(a) * 48, h / 2 - Math.cos(a) * 48);
      c.lineTo(w / 2 + Math.sin(a) * 54, h / 2 - Math.cos(a) * 54);
      c.stroke();
    }
    c.lineWidth = 4; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 20, h / 2 - 30); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 - 8, h / 2 + 34); c.stroke();
  });

  const lhStripeTex = ctx.canvasTexture(128, 256, (c, w, h) => {
    c.fillStyle = '#f2f0ea'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#c9463c';
    c.fillRect(0, h * 0.10, w, h * 0.16);
    c.fillRect(0, h * 0.42, w, h * 0.16);
    c.fillRect(0, h * 0.74, w, h * 0.16);
    for (let i = 0; i < 200; i++) {
      c.fillStyle = `rgba(210,206,196,${0.08 + Math.random() * 0.24})`;
      c.fillRect(Math.random() * w, Math.random() * h, 3, 2);
    }
    for (let i = 0; i < 40; i++) {
      c.fillStyle = `rgba(150,100,60,${0.08 + Math.random() * 0.2})`;
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 9, 0, Math.PI * 2); c.fill();
    }
  });

  const foliageTex = ctx.canvasTexture(128, 128, (c, w, h) => {
    c.fillStyle = '#5f9160'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const v = 90 + Math.floor(Math.random() * 90);
      c.fillStyle = `rgba(${v - 20},${v + 30},${v - 10},0.42)`;
      c.beginPath(); c.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 9, 0, Math.PI * 2); c.fill();
    }
  });

  /* ---------------- 材质 ---------------- */

  const matWall = ctx.registerMaterial('buildingWall', {
    kind: 'rigid', color: 0xd7dbd7, roughness: 0.86, metalness: 0.03, map: wallTex,
    edgeWidth: 0.012, edgeTint: 0x2b363a, edgeAmount: 0.9,
  });
  const matWallInner = ctx.registerMaterial('buildingWallInner', { kind: 'toony', color: 0xcfd4cf });
  const matRoof = ctx.registerMaterial('buildingRoof', {
    kind: 'rigid', color: 0x9aa2a2, roughness: 0.8, metalness: 0.06, map: roofTex,
    edgeWidth: 0.014, edgeTint: 0x2a3236, edgeAmount: 1.0,
  });
  const matTile = ctx.registerMaterial('houseTile', {
    kind: 'rigid', color: 0x8a6f66, roughness: 0.85, metalness: 0.02, map: tileTex,
    edgeWidth: 0.02, edgeTint: 0x2b201c, edgeAmount: 1.0,
  });
  const matHouseWall = ctx.registerMaterial('houseWall', { kind: 'toony', color: 0xe4e1d6 });
  const matHouseWall2 = ctx.registerMaterial('houseWall2', { kind: 'toony', color: 0xd6d2c4 });
  const matShutter = ctx.registerMaterial('shutter', {
    kind: 'rigid', color: 0xc0c7c8, roughness: 0.72, metalness: 0.22, map: shutterTex,
    edgeWidth: 0.014, edgeTint: 0x252d31, edgeAmount: 1.0,
  });
  const matGlassBig = ctx.registerMaterial('buildingGlass', {
    kind: 'toony', color: 0x9dbcc2, transparent: true, opacity: 0.30, depthWrite: false, soft: true, side: THREE.DoubleSide,
  });
  const matWindowFrame = ctx.registerMaterial('windowFrame', {
    kind: 'rigid', color: 0x99a4a6, roughness: 0.55, metalness: 0.35, edgeWidth: 0.018, edgeTint: 0x232c30,
  });
  const matFloor = ctx.registerMaterial('indoorFloor', {
    kind: 'rigid', color: 0x9fa8a8, roughness: 0.42, metalness: 0.08, edgeWidth: 0.008, edgeTint: 0x2a3337,
  });
  const matCeiling = ctx.registerMaterial('indoorCeiling', { kind: 'toony', color: 0xd8dcd6 });
  const matBoard = ctx.registerMaterial('auctionBoard', { kind: 'toony', color: 0xffffff, map: boardTex });
  const matTimetable = ctx.registerMaterial('timetable', { kind: 'toony', color: 0xffffff, map: timetableTex });
  const matClock = ctx.registerMaterial('wallClock', { kind: 'toony', color: 0xffffff, map: clockTex });
  const matIce = ctx.registerMaterial('iceCube', {
    kind: 'toony', color: 0xe4f0f2, transparent: true, opacity: 0.78, soft: true,
  });
  const matFreezer = ctx.registerMaterial('freezer', {
    kind: 'rigid', color: 0xc6cdd0, roughness: 0.5, metalness: 0.25, edgeWidth: 0.016, edgeTint: 0x242c30,
  });
  const matScale = ctx.registerMaterial('scaleMetal', {
    kind: 'rigid', color: 0x8f9a9c, roughness: 0.45, metalness: 0.55, edgeWidth: 0.018, edgeTint: 0x22292d,
  });
  const matBoot = ctx.registerMaterial('rubberBoot', { kind: 'toony', color: 0x3f5f68 });
  const matBootLight = ctx.registerMaterial('rubberBootLight', { kind: 'toony', color: 0x6f8f7a });
  const matWoodChair = ctx.registerMaterial('benchWood', {
    kind: 'toony', color: 0xa8895f, grain: true, grainScale: 7, grainAmt: 0.24,
  });
  const matRadio = ctx.registerMaterial('oldRadio', {
    kind: 'rigid', color: 0x8a8078, roughness: 0.7, metalness: 0.15, edgeWidth: 0.018, edgeTint: 0x2a241f,
  });
  const matKettle = ctx.registerMaterial('kettle', {
    kind: 'rigid', color: 0xb9c0c2, roughness: 0.32, metalness: 0.65, edgeWidth: 0.018, edgeTint: 0x22282b,
  });
  const matPothos = ctx.registerMaterial('pothos', { kind: 'toony', color: 0x4f8a52, side: THREE.DoubleSide });
  const matPot = ctx.registerMaterial('flowerPot', { kind: 'toony', color: 0xb07a52 });
  const matBreakwater = ctx.registerMaterial('breakwater', {
    kind: 'rigid', color: 0xa8b0b2, roughness: 0.95, metalness: 0.02, edgeWidth: 0.010, edgeTint: 0x28343a, edgeAmount: 0.85,
  });
  const matLighthouse = ctx.registerMaterial('lighthouse', {
    kind: 'rigid', color: 0xf4f2ec, roughness: 0.7, metalness: 0.05, map: lhStripeTex,
    edgeWidth: 0.014, edgeTint: 0x2a3236, edgeAmount: 1.0,
  });
  const matLampRoom = ctx.registerMaterial('lighthouseLamp', {
    kind: 'toony', color: 0xfff2d2, emissive: 0xffd873, emissiveIntensity: 0.0,
  });
  const matFoliage = ctx.registerMaterial('treeFoliage', {
    kind: 'toony', color: 0x5f9160, map: foliageTex,
  });
  const matFoliageDark = ctx.registerMaterial('treeFoliageDark', { kind: 'toony', color: 0x3f6a49 });
  const matTrunk = ctx.registerMaterial('treeTrunk', { kind: 'toony', color: 0x6a5540 });
  const matHillGrass = ctx.registerMaterial('hillGrass', { kind: 'toony', color: 0x74a06a });
  const matHillRock = ctx.registerMaterial('hillRock', { kind: 'toony', color: 0x9aa094 });

  const treeSway = ctx.registerSwayMaterial('treeSway', {
    colorA: 0x4f8154, colorB: 0x86ad6e, amp: 0.055, speed: 1.0, phase: 0.8, topY: 1.4, side: THREE.DoubleSide,
  });

  function mesh(geo, mat, x, y, z, opts) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (opts) {
      if (opts.rx) m.rotation.x = opts.rx;
      if (opts.ry) m.rotation.y = opts.ry;
      if (opts.rz) m.rotation.z = opts.rz;
      if (opts.noShadow) m.castShadow = false; else m.castShadow = true;
      if (opts.renderOrder !== undefined) m.renderOrder = opts.renderOrder;
    } else { m.castShadow = true; }
    m.receiveShadow = true;
    g.add(m);
    return m;
  }

  /* ======================================================================
     渔协仓库：半拉起卷帘门，内部可见
     ====================================================================== */
  const WH = { cx: -3.8, cz: -4.95, w: 3.0, d: 2.3, h: 2.35 };
  {
    const b = new THREE.Group();
    b.position.set(WH.cx, QT, WH.cz);
    b.rotation.y = 0.06;
    g.add(b);

    const wallT = 0.08;
    // 地板与天花板
    const floor = new THREE.Mesh(new THREE.BoxGeometry(WH.w, 0.10, WH.d), matFloor);
    floor.position.y = 0.05; floor.receiveShadow = true; b.add(floor);
    const ceil = new THREE.Mesh(new THREE.BoxGeometry(WH.w, 0.08, WH.d), matCeiling);
    ceil.position.y = WH.h; ceil.castShadow = true; b.add(ceil);

    // 后墙（-z）
    const back = new THREE.Mesh(new THREE.BoxGeometry(WH.w, WH.h, wallT), matWall);
    back.position.set(0, WH.h / 2, -WH.d / 2); back.castShadow = true; back.receiveShadow = true; b.add(back);
    // 左墙（-x）
    const left = new THREE.Mesh(new THREE.BoxGeometry(wallT, WH.h, WH.d), matWall);
    left.position.set(-WH.w / 2, WH.h / 2, 0); left.castShadow = true; left.receiveShadow = true; b.add(left);
    // 右墙（+x）带高窗
    const rightLow = new THREE.Mesh(new THREE.BoxGeometry(wallT, WH.h * 0.52, WH.d), matWall);
    rightLow.position.set(WH.w / 2, WH.h * 0.26, 0); rightLow.castShadow = true; b.add(rightLow);
    const rightTop = new THREE.Mesh(new THREE.BoxGeometry(wallT, WH.h * 0.20, WH.d), matWall);
    rightTop.position.set(WH.w / 2, WH.h * 0.90, 0); rightTop.castShadow = true; b.add(rightTop);
    const rightPierA = new THREE.Mesh(new THREE.BoxGeometry(wallT, WH.h * 0.28, 0.20), matWall);
    rightPierA.position.set(WH.w / 2, WH.h * 0.66, -WH.d * 0.36); b.add(rightPierA);
    const rightPierB = rightPierA.clone(); rightPierB.position.z = WH.d * 0.36; b.add(rightPierB);
    // 高窗玻璃
    const hiGlass = new THREE.Mesh(new THREE.BoxGeometry(0.03, WH.h * 0.28, WH.d * 0.72), matGlassBig);
    hiGlass.position.set(WH.w / 2, WH.h * 0.66, 0); b.add(hiGlass);
    for (let i = 0; i < 4; i++) {
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.05, WH.h * 0.28, 0.05), matWindowFrame);
      mull.position.set(WH.w / 2 + 0.02, WH.h * 0.66, -WH.d * 0.36 + i * (WH.d * 0.24));
      b.add(mull);
    }

    // 前墙（+z）卷帘门洞
    const doorW = 1.75, doorH = 1.95;
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(WH.w, WH.h - doorH, wallT), matWall);
    lintel.position.set(0, doorH + (WH.h - doorH) / 2, WH.d / 2); lintel.castShadow = true; b.add(lintel);
    [-1, 1].forEach(s => {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry((WH.w - doorW) / 2, doorH, wallT), matWall);
      jamb.position.set(s * (doorW + (WH.w - doorW) / 2) / 2, doorH / 2, WH.d / 2);
      jamb.castShadow = true; b.add(jamb);
    });
    // 卷帘（半拉起：只覆盖上部 40%）
    const shutterUp = doorH * 0.42;
    const shutter = new THREE.Mesh(new THREE.BoxGeometry(doorW, shutterUp, 0.05), matShutter);
    shutter.position.set(0, doorH - shutterUp / 2, WH.d / 2 - 0.03);
    shutter.castShadow = true; b.add(shutter);
    const shutterRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, doorW, 12).rotateZ(Math.PI / 2), matShutter);
    shutterRoll.position.set(0, doorH - shutterUp - 0.05, WH.d / 2 - 0.05); b.add(shutterRoll);
    const shutterRail = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.12, 0.09, 0.10), matWindowFrame);
    shutterRail.position.set(0, doorH + 0.05, WH.d / 2 - 0.02); b.add(shutterRail);
    // 卷帘把手
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 7).rotateZ(Math.PI / 2), matWindowFrame);
    handle.position.set(0, doorH - shutterUp - 0.20, WH.d / 2 - 0.08); b.add(handle);

    // 门侧的小窗与门牌
    const sideWindow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.03), matGlassBig);
    sideWindow.position.set(-WH.w * 0.30, WH.h * 0.62, WH.d / 2 + 0.02); b.add(sideWindow);
    const signBoard = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.30, 0.04), ctx.getMaterial('harborSign') || matWall);
    signBoard.position.set(0, WH.h + 0.28, WH.d / 2 - 0.02); b.add(signBoard);

    // 屋顶（微坡）
    const roofGeo = new THREE.BoxGeometry(WH.w + 0.34, 0.12, WH.d + 0.34);
    const roof = new THREE.Mesh(roofGeo, matRoof);
    roof.position.y = WH.h + 0.20; roof.rotation.z = 0.05; roof.castShadow = true; roof.receiveShadow = true; b.add(roof);
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(WH.w + 0.4, 0.16, 0.34), matRoof);
    ridge.position.set(0, WH.h + 0.30, -0.1); ridge.rotation.z = 0.05; b.add(ridge);
    // 屋顶通风口
    const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.26, 10), matWindowFrame);
    vent.position.set(-0.7, WH.h + 0.36, 0.4); b.add(vent);

    /* ---- 仓库内部 ---- */
    const inner = new THREE.Group();
    b.add(inner);
    ctx.addInterior(inner);

    // 成垛的鱼箱
    const fbGeo = ctx.sharedGeo.fishBox || new THREE.BoxGeometry(0.44, 0.22, 0.30);
    const matFB = ctx.getMaterial('fishBoxQuay') || ctx.registerMaterial('fishBoxIndoor', { kind: 'toony', color: 0xeef1ea });
    const matFBWet = ctx.getMaterial('fishBoxQuayWet') || ctx.registerMaterial('fishBoxIndoorWet', { kind: 'toony', color: 0xdde3e0 });
    const dry = [], wet = [];
    for (let i = 0; i < 14; i++) {
      const col = i % 5, row = Math.floor(i / 5);
      dry.push({
        x: -WH.w * 0.32 + col * 0.46 + (ctx.rnd() - 0.5) * 0.06,
        y: 0.11 + row * 0.235,
        z: -WH.d * 0.28 + (ctx.rnd() - 0.5) * 0.24,
        ry: (ctx.rnd() - 0.5) * 0.24, s: 1,
      });
    }
    for (let i = 0; i < 6; i++) {
      wet.push({
        x: -WH.w * 0.30 + (i % 3) * 0.46, y: 0.11 + Math.floor(i / 3) * 0.235 + 0.72,
        z: -WH.d * 0.26, ry: (ctx.rnd() - 0.5) * 0.3, s: 1,
      });
    }
    ctx.instancedStatic(fbGeo, matFB, dry.map(d => ({ ...d, x: d.x + WH.cx, y: d.y + QT, z: d.z + WH.cz })));
    ctx.instancedStatic(fbGeo, matFBWet, wet.map(d => ({ ...d, x: d.x + WH.cx, y: d.y + QT, z: d.z + WH.cz })));

    // 冰柜
    const fz = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.78, 0.66), matFreezer);
    fz.position.set(WH.w * 0.26, 0.39, -WH.d * 0.30); fz.castShadow = true; fz.receiveShadow = true; inner.add(fz);
    const fzLid = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.07, 0.68), matFreezer);
    fzLid.position.set(WH.w * 0.26, 0.80, -WH.d * 0.30); inner.add(fzLid);
    const fzHandle = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.05), matScale);
    fzHandle.position.set(WH.w * 0.26, 0.84, -WH.d * 0.30 + 0.34); inner.add(fzHandle);

    // 磅秤
    const scaleBase = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.12, 0.46), matScale);
    scaleBase.position.set(WH.w * 0.20, 0.86, WH.d * 0.16); scaleBase.castShadow = true; inner.add(scaleBase);
    const scalePost = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.72, 8), matScale);
    scalePost.position.set(WH.w * 0.20, 0.42, WH.d * 0.16); inner.add(scalePost);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 14).rotateX(Math.PI / 2), matFreezer);
    dial.position.set(WH.w * 0.20, 0.98, WH.d * 0.16); inner.add(dial);

    // 挂墙雨靴
    [[-WH.w * 0.46, 1.05, -0.5], [-WH.w * 0.46, 1.05, 0.0], [-WH.w * 0.46, 1.05, 0.5]].forEach(([bx, by, bz], i) => {
      const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.10, 0.36, 9), i % 2 ? matBootLight : matBoot);
      boot.position.set(bx + 0.14, by, bz);
      boot.rotation.set(0.10, 0, 0.06);
      inner.add(boot);
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), i % 2 ? matBootLight : matBoot);
      toe.position.set(bx + 0.14, by - 0.16, bz + 0.07); toe.scale.set(1, 0.7, 1.4); inner.add(toe);
    });
    const bootRail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 1.4), matScale);
    bootRail.position.set(-WH.w / 2 + 0.10, 1.32, 0); inner.add(bootRail);

    // 黑板（拍卖价格）
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.80, 0.04), matBoard);
    board.position.set(-0.2, 1.62, -WH.d / 2 + 0.06); inner.add(board);

    // 地面水渍反光 + 散落冰块
    const puddleMat = ctx.getMaterial('quayPuddle');
    if (puddleMat) {
      const ip = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20), puddleMat);
      ip.rotation.x = -Math.PI / 2;
      ip.position.set(-0.3, 0.115, 0.35);
      ip.renderOrder = 7;
      inner.add(ip);
      const ip2 = new THREE.Mesh(new THREE.CircleGeometry(0.38, 18), puddleMat);
      ip2.rotation.x = -Math.PI / 2;
      ip2.position.set(0.7, 0.115, -0.30);
      ip2.renderOrder = 7;
      inner.add(ip2);
    }
    const iceGeo = new THREE.BoxGeometry(0.09, 0.07, 0.08);
    const iceList = [];
    for (let i = 0; i < 22; i++) {
      iceList.push({
        x: WH.cx + (ctx.rnd() - 0.5) * WH.w * 0.8,
        y: QT + 0.14,
        z: WH.cz + (ctx.rnd() - 0.5) * WH.d * 0.75,
        rx: ctx.rnd() * 3, ry: ctx.rnd() * 3, s: 0.7 + ctx.rnd() * 0.8,
      });
    }
    ctx.instancedStatic(iceGeo, matIce, iceList, { noShadow: true });

    // 天花粼光（水面反光投射到仓库天花板）
    ctx.causticCeiling({
      x: WH.cx, y: QT + WH.h - 0.06, z: WH.cz,
      w: WH.w * 0.92, d: WH.d * 0.92, opacity: 0.46, scale: 0.19, color: 0xfff0cc,
    });

    /* ---- 淡金色光柱：穿过高窗与卷帘门 ---- */
    const shaftMat = ctx.registerMaterial('lightShaft', { kind: 'volume', color: 0xfff0c8, opacity: 0.075, sharp: 0.85 });
    const sunDir = ctx.sunDir;
    function shaft(wid, len, from) {
      const geo = new THREE.BoxGeometry(wid, len, wid * 0.75);
      const m = new THREE.Mesh(geo, shaftMat);
      const dir = sunDir.clone().normalize();
      m.position.copy(from).addScaledVector(dir, len * 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      m.renderOrder = 8;
      g.add(m);
      ctx.addVolume(m);
      ctx.addMotion(m, (o, t) => {
        o.scale.x = 1 + Math.sin(t * 0.55 + from.x) * 0.06;
        o.scale.z = 1 + Math.cos(t * 0.42 + from.z) * 0.08;
      });
      return m;
    }
    shaft(0.28, 2.0, new THREE.Vector3(WH.cx + WH.w / 2 - 0.1, QT + WH.h * 0.66, WH.cz - 0.6));
    shaft(0.20, 1.7, new THREE.Vector3(WH.cx + WH.w / 2 - 0.1, QT + WH.h * 0.66, WH.cz + 0.6));
    shaft(0.30, 1.6, new THREE.Vector3(WH.cx, QT + 1.85, WH.cz + WH.d / 2));

    ctx.warehouse = { group: b, spec: WH };
  }

  /* ======================================================================
     候船室：落地玻璃窗，内部木长椅、时刻表、收音机、热水壶、绿萝、歪斜挂钟
     ====================================================================== */
  const WR = { cx: -4.7, cz: 1.6, w: 2.2, d: 2.0, h: 2.1 };
  {
    const b = new THREE.Group();
    b.position.set(WR.cx, QT, WR.cz);
    b.rotation.y = -0.08;
    g.add(b);
    const wallT = 0.07;

    const floor = new THREE.Mesh(new THREE.BoxGeometry(WR.w, 0.12, WR.d), matFloor);
    floor.position.y = 0.06; floor.receiveShadow = true; b.add(floor);
    const ceil = new THREE.Mesh(new THREE.BoxGeometry(WR.w, 0.08, WR.d), matCeiling);
    ceil.position.y = WR.h; ceil.castShadow = true; b.add(ceil);

    // 后墙（-x，靠岸内侧）与两端墙
    const back = new THREE.Mesh(new THREE.BoxGeometry(wallT, WR.h, WR.d), matWall);
    back.position.set(-WR.w / 2, WR.h / 2, 0); back.castShadow = true; back.receiveShadow = true; b.add(back);
    const endA = new THREE.Mesh(new THREE.BoxGeometry(WR.w, WR.h, wallT), matWall);
    endA.position.set(0, WR.h / 2, -WR.d / 2); endA.castShadow = true; b.add(endA);
    const endB = new THREE.Mesh(new THREE.BoxGeometry(WR.w, WR.h * 0.42, wallT), matWall);
    endB.position.set(0, WR.h * 0.79, WR.d / 2); endB.castShadow = true; b.add(endB);
    const endBLow = new THREE.Mesh(new THREE.BoxGeometry(WR.w * 0.18, WR.h, wallT), matWall);
    endBLow.position.set(-WR.w * 0.41, WR.h / 2, WR.d / 2); b.add(endBLow);

    // 落地玻璃窗（+x 面，朝向水域）
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.03, WR.h * 0.86, WR.d * 0.94), matGlassBig);
    glass.position.set(WR.w / 2, WR.h * 0.46, 0); b.add(glass);
    // 窗框与竖梁
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, WR.d), matWindowFrame);
    sill.position.set(WR.w / 2, WR.h * 0.03, 0); b.add(sill);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.10, WR.d), matWindowFrame);
    head.position.set(WR.w / 2, WR.h * 0.92, 0); b.add(head);
    for (let i = 0; i < 3; i++) {
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.07, WR.h * 0.86, 0.07), matWindowFrame);
      mull.position.set(WR.w / 2, WR.h * 0.46, -WR.d * 0.47 + i * (WR.d * 0.47));
      b.add(mull);
    }
    // 门（敞开）
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.05, WR.h * 0.82, 0.62), matWall);
    doorLeaf.position.set(WR.w / 2 - 0.02, WR.h * 0.43, WR.d * 0.42);
    doorLeaf.rotation.y = -0.9;
    doorLeaf.castShadow = true; b.add(doorLeaf);

    // 屋檐
    const eave = new THREE.Mesh(new THREE.BoxGeometry(WR.w + 0.5, 0.10, WR.d + 0.5), matRoof);
    eave.position.y = WR.h + 0.16; eave.rotation.z = 0.07; eave.castShadow = true; b.add(eave);
    const roofTop = new THREE.Mesh(new THREE.BoxGeometry(WR.w + 0.34, 0.14, WR.d + 0.34), matRoof);
    roofTop.position.y = WR.h + 0.30; roofTop.rotation.z = 0.07; roofTop.castShadow = true; b.add(roofTop);
    ctx.addDripSource(WR.cx + Math.sin(-0.08) * (WR.d / 2 + 0.2), QT + WR.h + 0.10, WR.cz + Math.cos(-0.08) * (WR.d / 2 + 0.2), 3.0);

    /* ---- 候船室内部 ---- */
    const inner = new THREE.Group();
    b.add(inner);
    ctx.addInterior(inner);

    // 木长椅（两排）
    [-0.45, 0.45].forEach((bz, bi) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.42), matWoodChair);
      seat.position.set(-0.10, 0.46, bz); seat.castShadow = true; inner.add(seat);
      const backr = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.42, 0.06), matWoodChair);
      backr.position.set(-0.10, 0.70, bz - 0.20); backr.castShadow = true; inner.add(backr);
      [-0.62, 0.62].forEach(sx => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.42, 0.40), matWoodChair);
        leg.position.set(-0.10 + sx, 0.21, bz); inner.add(leg);
      });
    });

    // 褪色的航班时刻表
    const tt = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.72), matTimetable);
    tt.rotation.y = -Math.PI / 2;
    tt.position.set(-WR.w / 2 + 0.05, 1.36, -0.20);
    inner.add(tt);
    const ttFrame = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.80, 1.14), matWindowFrame);
    ttFrame.position.set(-WR.w / 2 + 0.035, 1.36, -0.20); inner.add(ttFrame);

    // 老式收音机
    const radio = new THREE.Group();
    const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.18), matRadio);
    radio.add(rBody);
    const rGrill = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.14, 0.02), ctx.getMaterial('shutter') || matRadio);
    rGrill.position.set(-0.05, 0.01, 0.10); radio.add(rGrill);
    const rKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 10).rotateX(Math.PI / 2), matScale);
    rKnob.position.set(0.11, -0.04, 0.10); radio.add(rKnob);
    const rAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.30, 5), matScale);
    rAnt.position.set(0.12, 0.24, 0); rAnt.rotation.z = -0.35; radio.add(rAnt);
    radio.position.set(-WR.w * 0.22, 1.06, 0.62);
    radio.castShadow = true;
    inner.add(radio);
    const radioShelf = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.05, 0.30), matWoodChair);
    radioShelf.position.set(-WR.w * 0.22, 0.92, 0.62); inner.add(radioShelf);

    // 角落的热水壶
    const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.26, 12), matKettle);
    kettle.position.set(WR.w * 0.28, 0.19, -WR.d * 0.32); kettle.castShadow = true; inner.add(kettle);
    const kLid = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.42), matKettle);
    kLid.position.set(WR.w * 0.28, 0.33, -WR.d * 0.32); inner.add(kLid);
    const kSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 0.20, 8), matKettle);
    kSpout.position.set(WR.w * 0.28 + 0.14, 0.26, -WR.d * 0.32); kSpout.rotation.z = -0.85; inner.add(kSpout);
    const kettleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.06, 12), matScale);
    kettleBase.position.set(WR.w * 0.28, 0.12, -WR.d * 0.32); inner.add(kettleBase);

    // 一盆绿萝
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.22, 12), matPot);
    pot.position.set(WR.w * 0.30, 0.17, WR.d * 0.30); pot.castShadow = true; inner.add(pot);
    const leafGeo = new THREE.PlaneGeometry(0.16, 0.14);
    const leafList = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + ctx.rnd();
      const r = 0.06 + ctx.rnd() * 0.16;
      leafList.push({
        x: WR.cx + WR.w * 0.30 + Math.cos(a) * r,
        y: QT + 0.30 + ctx.rnd() * 0.22,
        z: WR.cz + WR.d * 0.30 + Math.sin(a) * r,
        rx: -Math.PI / 2 + 0.5 + ctx.rnd() * 0.7, ry: a, s: 0.8 + ctx.rnd() * 0.7,
      });
    }
    ctx.instancedStatic(leafGeo, matPothos, leafList, { noShadow: true });
    const vine = new THREE.Mesh(ctx.tubeGeometry([
      { x: 0, y: 0.34, z: 0 }, { x: 0.12, y: 0.26, z: 0.10 }, { x: 0.20, y: 0.12, z: 0.14 }, { x: 0.22, y: -0.02, z: 0.12 },
    ], 0.014, 12, 5), matPothos);
    vine.position.set(WR.w * 0.30, 0.10, WR.d * 0.30);
    inner.add(vine);

    // 略微歪斜的挂钟
    const clock = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 18).rotateX(Math.PI / 2), matClock);
    clock.position.set(-WR.w * 0.10, 1.66, -WR.d / 2 + 0.06);
    clock.rotation.z = 0.12;
    inner.add(clock);
    ctx.addMotion(clock, (o, t) => { o.rotation.z = 0.12 + Math.sin(t * 0.35) * 0.010; });

    // 室内粼光（透过落地玻璃的水面反光）
    ctx.causticCeiling({
      x: WR.cx, y: QT + WR.h - 0.06, z: WR.cz,
      w: WR.w * 0.9, d: WR.d * 0.9, opacity: 0.40, scale: 0.22, color: 0xeef6ff,
    });

    // 光柱穿过落地玻璃
    const shaftMat = ctx.getMaterial('lightShaft') || ctx.registerMaterial('lightShaft', { kind: 'volume', color: 0xfff0c8, opacity: 0.14 });
    const dir = ctx.sunDir.clone().normalize();
    [[0.30, 2.4, -0.5], [0.22, 2.0, 0.4]].forEach(([wid, len, oz]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(wid, len, wid * 0.7), shaftMat);
      const from = new THREE.Vector3(WR.cx + WR.w / 2, QT + WR.h * 0.62, WR.cz + oz);
      m.position.copy(from).addScaledVector(dir, len * 0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      m.renderOrder = 8;
      g.add(m); ctx.addVolume(m);
    });

    ctx.waitingRoom = { group: b, spec: WR };
  }

  /* ======================================================================
     短防波堤 + 红白灯塔
     ====================================================================== */
  const BW = L.breakwater;
  {
    const len = BW.x1 - BW.x0;
    const body = new THREE.Mesh(new THREE.BoxGeometry(len, 1.5, 1.05), matBreakwater);
    body.position.set((BW.x0 + BW.x1) / 2, L.waterTop - 0.35, BW.z);
    body.castShadow = true; body.receiveShadow = true; g.add(body);
    const top = new THREE.Mesh(new THREE.BoxGeometry(len + 0.1, 0.18, 1.35), ctx.getMaterial('concreteTop') || matBreakwater);
    top.position.set((BW.x0 + BW.x1) / 2, L.waterTop + 0.49, BW.z);
    top.receiveShadow = true; g.add(top);
    // 堤脚消波块：沿防波堤两侧水线排成一串，直接复用四脚几何而不是方块
    const tetGeo = ctx.sharedGeo.tetrapod;
    const tetList = [];
    for (let i = 0; i < 12; i++) {
      const s = 0.46 + ctx.rnd() * 0.14;
      const bx = BW.x0 + 0.45 + i * (len / 12);
      // 只占堤内侧与堤外侧各一排，不超出底座边界
      [-0.46, 0.44].forEach((dz) => {
        tetList.push({
          x: bx + (ctx.rnd() - 0.5) * 0.18,
          y: L.waterTop - 0.20 * s,
          z: BW.z + dz + (ctx.rnd() - 0.5) * 0.12,
          rx: (ctx.rnd() - 0.5) * 0.18, ry: ctx.rnd() * Math.PI * 2, rz: (ctx.rnd() - 0.5) * 0.18, s,
        });
      });
    }
    ctx.instancedStatic(
      tetGeo || new THREE.BoxGeometry(0.7, 0.42, 0.5),
      ctx.getMaterial('tetrapodWet') || matBreakwater, tetList
    );

    // 堤端灯塔
    const LX = BW.x1 - 0.45, LZ = BW.z;
    const towerH = 2.05;
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.48, towerH, 16), matLighthouse);
    tower.position.set(LX, L.waterTop + 0.58 + towerH / 2, LZ);
    tower.castShadow = true; tower.receiveShadow = true; g.add(tower);
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.10, 16), matWindowFrame);
    gallery.position.set(LX, L.waterTop + 0.58 + towerH + 0.05, LZ); g.add(gallery);
    const lampRoom = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.52, 14), matLampRoom);
    lampRoom.position.set(LX, L.waterTop + 0.58 + towerH + 0.36, LZ);
    lampRoom.castShadow = true; g.add(lampRoom);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const mull = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.52, 0.05), matWindowFrame);
      mull.position.set(LX + Math.cos(a) * 0.32, L.waterTop + 0.58 + towerH + 0.36, LZ + Math.sin(a) * 0.32);
      g.add(mull);
    }
    const dome = new THREE.Mesh(new THREE.ConeGeometry(0.40, 0.44, 14), ctx.getMaterial('lighthouseRed') || ctx.registerMaterial('lighthouseRed', {
      kind: 'rigid', color: 0xc9463c, roughness: 0.7, metalness: 0.08, edgeWidth: 0.016, edgeTint: 0x2a1a18,
    }));
    dome.position.set(LX, L.waterTop + 0.58 + towerH + 0.84, LZ);
    dome.castShadow = true; g.add(dome);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), matWindowFrame);
    finial.position.set(LX, L.waterTop + 0.58 + towerH + 1.10, LZ); g.add(finial);

    // 灯塔光：白天极偶然亮起一次
    const beacon = new THREE.PointLight(0xffd873, 0.0, 9, 1.8);
    beacon.position.set(LX, L.waterTop + 0.58 + towerH + 0.36, LZ);
    g.add(beacon);
    const beamGeo = new THREE.ConeGeometry(0.9, 5.2, 12, 1, true);
    const beamMat = ctx.registerMaterial('beaconBeam', {
      kind: 'volume', color: 0xfff0c0, opacity: 0.0, sharp: 0.2,
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(LX, L.waterTop + 0.58 + towerH + 0.36, LZ);
    beam.rotation.z = -Math.PI / 2;
    beam.rotation.y = 2.2;
    beam.renderOrder = 9;
    g.add(beam);
    ctx.addVolume(beam);

    let beaconNext = 26 + ctx.rnd() * 40;
    let beaconT = -1;
    ctx.addBreaker((t, dt) => {
      if (beaconT < 0) {
        if (t > beaconNext) { beaconT = 0; }
      } else {
        beaconT += dt;
        const k = beaconT < 0.6 ? beaconT / 0.6 : Math.max(0, 1 - (beaconT - 0.6) / 2.4);
        beacon.intensity = 3.4 * k;
        beamMat.uniforms.uOpacity.value = 0.22 * k;
        beam.rotation.y = 2.2 + beaconT * 1.4;
        if (beaconT > 3.2) {
          beaconT = -1; beacon.intensity = 0; beamMat.uniforms.uOpacity.value = 0;
          beaconNext = t + 45 + ctx.rnd() * 70;
        }
      }
    });
    ctx.lighthouseReflection = { x: LX, z: LZ };
    ctx.lighthouse = { x: LX, z: LZ };

    // 堤端小系船柱与绳
    [[BW.x0 + 0.6], [BW.x0 + 2.0]].forEach(([bx]) => {
      const geo = ctx.sharedGeo.bollard;
      if (geo) ctx.instancedStatic(geo, ctx.getMaterial('bollardCast') || matWindowFrame, [{ x: bx, y: L.waterTop + 0.58, z: BW.z - 0.45, s: 0.8 }]);
    });
  }

  /* ======================================================================
     山坡角：绿树与瓦顶民家
     ====================================================================== */
  const HI = L.hill;
  {
    const hillGroup = new THREE.Group();
    g.add(hillGroup);

    // 坡体：从堤岸顶面向上隆起
    const hillGeo = new THREE.PlaneGeometry(HI.x1 - HI.x0, HI.z1 - HI.z0, 22, 22);
    hillGeo.rotateX(-Math.PI / 2);
    {
      const pos = hillGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        const nx = (x - (HI.x0 + HI.x1) / 2) / ((HI.x1 - HI.x0) / 2);
        const nz = (z - (HI.z0 + HI.z1) / 2) / ((HI.z1 - HI.z0) / 2);
        const d = Math.max(Math.abs(nx), Math.abs(nz));
        let h = Math.max(0, 1.05 - d * d * 0.95);
        h += Math.sin(x * 1.6) * 0.09 + Math.cos(z * 1.9) * 0.07 + Math.sin((x + z) * 2.7) * 0.05;
        pos.setY(i, h);
      }
      hillGeo.computeVertexNormals();
    }
    const hill = new THREE.Mesh(hillGeo, matHillGrass);
    hill.position.set((HI.x0 + HI.x1) / 2, QT, (HI.z0 + HI.z1) / 2);
    hill.receiveShadow = true; hill.castShadow = true;
    hillGroup.add(hill);

    // 坡脚挡墙
    const retaining = new THREE.Mesh(new THREE.BoxGeometry(HI.x1 - HI.x0, QT - L.waterTop + 0.4, 0.22), ctx.getMaterial('concreteSection') || matBreakwater);
    retaining.position.set((HI.x0 + HI.x1) / 2, (QT + L.waterTop) / 2 - 0.1, HI.z0 - 0.11);
    hillGroup.add(retaining);
    const retaining2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, QT - L.waterTop + 0.4, HI.z1 - HI.z0), ctx.getMaterial('concreteSection') || matBreakwater);
    retaining2.position.set(HI.x0 + 0.11, (QT + L.waterTop) / 2 - 0.1, (HI.z0 + HI.z1) / 2);
    hillGroup.add(retaining2);

    // 坡面岩石与草地层次
    const rockGeo = new THREE.IcosahedronGeometry(0.22, 0);
    const rockList = [];
    for (let i = 0; i < 26; i++) {
      const x = HI.x0 + 0.5 + ctx.rnd() * (HI.x1 - HI.x0 - 1.0);
      const z = HI.z0 + 0.5 + ctx.rnd() * (HI.z1 - HI.z0 - 1.0);
      rockList.push({ x, y: QT + 0.30 + ctx.rnd() * 0.5, z, rx: ctx.rnd() * 3, ry: ctx.rnd() * 3, s: 0.6 + ctx.rnd() * 1.1 });
    }
    ctx.instancedStatic(rockGeo, matHillRock, rockList);

    // 树：树干 + 摆动树冠（实例化）
    const trunkGeo = ctx.mergeGeos([
      new THREE.CylinderGeometry(0.055, 0.085, 0.95, 7).translate(0, 0.475, 0),
      new THREE.CylinderGeometry(0.03, 0.045, 0.42, 6).translate(0.14, 0.86, 0.05).rotateZ(-0.5),
    ]);
    const trunkList = [];
    const canopyGeo = new THREE.IcosahedronGeometry(0.46, 1);
    const canopyList = [], canopyDarkList = [];
    const treeSpots = [
      [-6.0, 3.0], [-5.3, 6.0], [-4.5, 2.8], [-3.2, 6.0], [-6.1, 5.3],
      [-2.6, 5.5], [-3.5, 2.8],
    ];
    treeSpots.forEach(([tx, tz], i) => {
      const nx = (tx - (HI.x0 + HI.x1) / 2) / ((HI.x1 - HI.x0) / 2);
      const nz = (tz - (HI.z0 + HI.z1) / 2) / ((HI.z1 - HI.z0) / 2);
      const d = Math.max(Math.abs(nx), Math.abs(nz));
      const baseY = QT + Math.max(0, 1.05 - d * d * 0.95);
      const sc = 0.62 + ctx.rnd() * 0.40;
      trunkList.push({ x: tx, y: baseY, z: tz, ry: ctx.rnd() * 3, s: sc });
      // 两团树冠（主团 + 侧团）：轮廓更像手绘树，不糊成一整块绿
      const cy = baseY + 0.94 * sc;
      const main = i % 2 === 0 ? canopyList : canopyDarkList;
      const side = i % 2 === 0 ? canopyDarkList : canopyList;
      main.push({ x: tx, y: cy, z: tz, rx: ctx.rnd() * 0.35, ry: ctx.rnd() * 3, s: sc * 1.05 });
      side.push({ x: tx + 0.32 * sc, y: cy - 0.24 * sc, z: tz - 0.18 * sc, rx: ctx.rnd() * 0.35, ry: ctx.rnd() * 3, s: sc * 0.74 });
    });
    ctx.instancedStatic(trunkGeo, matTrunk, trunkList);
    ctx.instancedStatic(canopyGeo, matFoliage, canopyList);
    ctx.instancedStatic(canopyGeo, matFoliageDark, canopyDarkList);

    // 瓦顶民家（三户）
    function house(x, z, ry, sc) {
      const gp = new THREE.Group();
      gp.position.set(x, QT, z); gp.rotation.y = ry; gp.scale.setScalar(sc);
      hillGroup.add(gp);
      const w2 = 1.15, d2 = 0.95, hh = 0.82;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w2, hh, d2), ctx.rnd() < 0.5 ? matHouseWall : matHouseWall2);
      body.position.y = hh / 2; body.castShadow = true; body.receiveShadow = true; gp.add(body);
      // 四坡瓦顶
      const roofGeo = new THREE.CylinderGeometry(0.02, w2 * 0.78, 0.52, 4, 1, false);
      roofGeo.rotateY(Math.PI / 4);
      roofGeo.scale(1, 1, d2 / w2 * 1.15);
      const roof = new THREE.Mesh(roofGeo, matTile);
      roof.position.y = hh + 0.26; roof.castShadow = true; gp.add(roof);
      const eave = new THREE.Mesh(new THREE.BoxGeometry(w2 + 0.30, 0.06, d2 + 0.30), matTile);
      eave.position.y = hh + 0.02; eave.castShadow = true; gp.add(eave);
      // 窗与门
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.04), ctx.getMaterial('buildingGlass') || matHouseWall);
      win.position.set(-0.28, 0.48, d2 / 2 + 0.02); gp.add(win);
      const win2 = win.clone(); win2.position.x = 0.30; gp.add(win2);
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.48, 0.04), ctx.getMaterial('benchWood') || matHouseWall);
      door.position.set(0.02, 0.24, d2 / 2 + 0.02); gp.add(door);
      return gp;
    }
    house(-5.15, 4.25, 0.46, 1.06);
    house(-3.75, 5.10, -0.58, 0.96);
    house(-2.85, 3.55, 1.18, 0.84);

    // 坡顶的小电线杆
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.9, 8), ctx.getMaterial('lampPole') || matTrunk);
    pole.position.set(-4.4, QT + 1.05, 3.6); pole.castShadow = true; hillGroup.add(pole);
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.05, 0.05), ctx.getMaterial('lampPole') || matTrunk);
    cross.position.set(-4.4, QT + 1.88, 3.6); hillGroup.add(cross);
    const wireGeo = ctx.tubeGeometry([
      { x: -4.4, y: QT + 1.86, z: 3.6 }, { x: -3.0, y: QT + 1.60, z: 2.6 }, { x: -2.05, y: QT + 2.10, z: 1.4 },
    ], 0.014, 16, 5);
    hillGroup.add(new THREE.Mesh(wireGeo, ctx.getMaterial('powerWire') || matTrunk));
  }

  /* ======================================================================
     远处海面隐约更长的防波堤（底座之外）
     ====================================================================== */
  {
    const farMat = ctx.registerMaterial('farBreakwater', {
      kind: 'toony', color: 0x9fb4bb, transparent: true, opacity: 0.62, soft: true,
    });
    const far = new THREE.Mesh(new THREE.BoxGeometry(17.0, 0.55, 0.7), farMat);
    far.position.set(2.0, L.waterTop + 0.10, 16.5);
    far.castShadow = false;
    g.add(far);
    for (let i = 0; i < 5; i++) {
      const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.0, 8), farMat);
      t2.position.set(-5.0 + i * 3.6, L.waterTop + 0.75, 16.5);
      g.add(t2);
    }
    // 远处更小的灯塔剪影
    const farTower = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 1.9, 10), farMat);
    farTower.position.set(9.2, L.waterTop + 1.1, 16.5);
    g.add(farTower);
    const farTowerTop = new THREE.Mesh(new THREE.ConeGeometry(0.30, 0.42, 10), farMat);
    farTowerTop.position.set(9.2, L.waterTop + 2.25, 16.5);
    g.add(farTowerTop);

    // 远处雾气（极淡、缓慢流动）
    const fogMat = ctx.registerMaterial('seaFog', { kind: 'fog', color: 0xe8f2f2, opacity: 0.30, speed: 0.009 });
    [[2.0, 12.5, 16.0, 4.2], [-4.0, 10.0, 13.0, 3.4], [8.0, 14.0, 11.0, 3.0]].forEach(([fx, fy, fz, fw]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(fw * 2.4, fy - L.waterTop + 1.6), fogMat);
      m.position.set(fx, (fy + L.waterTop) / 2, fz);
      m.renderOrder = 9;
      g.add(m);
      ctx.addVolume(m);
      ctx.addMotion(m, (o, t) => {
        o.position.x = fx + Math.sin(t * 0.07 + fz) * 0.7;
        o.material.opacity = 0.22 + 0.12 * (0.5 + 0.5 * Math.sin(t * 0.11 + fz * 0.4));
      });
    });
  }
}
