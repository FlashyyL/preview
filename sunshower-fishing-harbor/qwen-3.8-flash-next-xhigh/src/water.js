/* ==========================================================================
   water.js — 港湾水面、色块化倒影、消波块间浪花、堤岸水洼、落水珠
   ========================================================================== */
export function buildWater(ctx) {
  const { THREE, palette: P, layout: L, tex: T } = ctx;
  const H = L.half, WT = L.waterTop, QT = L.quayTop, BED = L.bedTop;
  const W = L.water;
  const g = ctx.group('water');

  /* ---------------- 水面 ---------------- */
  const waterMat = ctx.registerMaterial('harborWater', {
    kind: 'water',
    colA: P.seaNear, colB: P.seaMid, colC: P.seaDeep, colD: P.seaAbyss,
    waveAmp: 0.068, poster: 4.0, opacity: 0.965, sparkle: 1.0, scale: 1.0,
    side: THREE.FrontSide,
  });

  const waterGeo = new THREE.PlaneGeometry(W.x1 - W.x0, W.z1 - W.z0, 128, 128);
  waterGeo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.set((W.x0 + W.x1) / 2, WT, (W.z0 + W.z1) / 2);
  water.receiveShadow = false;
  water.renderOrder = 3;
  g.add(water);
  ctx.waterSurface = { mesh: water, mat: waterMat, top: WT };

  /* 水面高度查询（CPU 侧近似，与着色器同一组波） */
  ctx.waterHeight = function (x, z, t) {
    const w1 = Math.sin((x * 1.25 + z * 0.85) + t * 1.15);
    const w2 = Math.sin((x * 0.62 - z * 1.72) - t * 0.83);
    const w3 = Math.sin((x * 2.95 + z * 2.35) + t * 2.25);
    return WT + (w1 * 0.55 + w2 * 0.42 + w3 * 0.26) * 0.062;
  };

  /* ---------------- 岸缘水线：贴岸的浅色水带与湿痕 ---------------- */
  const shoreMat = ctx.registerMaterial('shoreLine', {
    kind: 'toony', color: 0x9fd8d0, transparent: true, opacity: 0.42, soft: true,
  });
  const shoreA = new THREE.Mesh(new THREE.PlaneGeometry(W.x1 - W.x0, 0.55), shoreMat);
  shoreA.rotation.x = -Math.PI / 2;
  shoreA.position.set((W.x0 + W.x1) / 2, WT + 0.012, W.z0 + 0.28);
  shoreA.renderOrder = 4; g.add(shoreA);
  const shoreB = new THREE.Mesh(new THREE.PlaneGeometry(0.55, W.z1 - W.z0), shoreMat);
  shoreB.rotation.x = -Math.PI / 2;
  shoreB.position.set(W.x0 + 0.28, WT + 0.012, (W.z0 + W.z1) / 2);
  shoreB.renderOrder = 4; g.add(shoreB);
  ctx.addMotion(shoreA, (o, t) => { o.material.opacity = 0.26 + 0.20 * (0.5 + 0.5 * Math.sin(t * 0.9)); });
  ctx.addMotion(shoreB, (o, t) => { o.material.opacity = 0.24 + 0.22 * (0.5 + 0.5 * Math.sin(t * 0.78 + 1.4)); });

  /* ---------------- 消波块间的翻涌浪花 ---------------- */
  const foamMat = ctx.registerMaterial('surfFoam', {
    kind: 'volume', color: 0xf2fbf8, opacity: 0.42, sharp: 0.8,
  });
  const surfSites = ctx.tetrapodSites || [];
  surfSites.forEach((s, i) => {
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * s.s, 1.5 * s.s, 6, 6), foamMat);
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(s.x, WT + 0.05, s.z);
    patch.renderOrder = 5;
    ctx.addVolume(patch);
    ctx.addMotion(patch, (o, t) => {
      const ph = i * 1.7;
      const k = 0.5 + 0.5 * Math.sin(t * 1.05 + ph) * Math.sin(t * 0.42 + ph * 0.6);
      o.scale.set(1 + k * 0.35, 1, 1 + k * 0.3);
      o.rotation.z = Math.sin(t * 0.5 + ph) * 0.4;
    });
  });

  // 沿整个岸缘的细碎浪沫带（实例化小片）
  const foamFlake = new THREE.PlaneGeometry(0.7, 0.42);
  const flakeMat = ctx.registerMaterial('foamFlake', {
    kind: 'toony', color: 0xf7fcfa, transparent: true, opacity: 0.40, alphaMap: T.foam, soft: true, depthWrite: false,
  });
  const flakeList = [];
  for (let i = 0; i < 26; i++) {
    flakeList.push({ x: W.x0 + 0.6 + (i / 26) * (W.x1 - W.x0 - 1.2), y: WT + 0.03, z: W.z0 + 0.35, rx: -Math.PI / 2, ry: ctx.rnd() * 0.4, s: 0.7 + ctx.rnd() * 0.8 });
  }
  for (let i = 0; i < 20; i++) {
    flakeList.push({ x: W.x0 + 0.35, y: WT + 0.03, z: W.z0 + 0.6 + (i / 20) * (W.z1 - W.z0 - 1.2), rx: -Math.PI / 2, ry: Math.PI / 2, s: 0.65 + ctx.rnd() * 0.8 });
  }
  ctx.instancedStatic(foamFlake, flakeMat, flakeList, { noShadow: true, renderOrder: 5 });

  /* ---------------- 堤岸水洼：倒映船只、灯柱、剖面 ---------------- */

  // 倒影画布：水面基底 + 堤岸剖面剪影 + 船只 + 灯柱 + 海鸥
  ctx.registerReflectionPainter((c, S, t) => {
    // 水域基底（青绿深浅）
    c.fillStyle = '#46a2ab';
    c.fillRect(0, 0, S, S);
    c.fillStyle = '#5fb9b8';
    c.fillRect(0, S * 0.10, S, S * 0.34);
    c.fillStyle = '#2c8095';
    c.fillRect(0, S * 0.62, S, S * 0.38);

    // 堤岸与岸壁剖面剪影（世界坐标 -> 画布）
    const toU = (x) => ((x + 7.2) / 14.4) * S;
    const toV = (z) => ((z + 7.2) / 14.4) * S;

    c.fillStyle = 'rgba(127,139,142,0.58)';
    c.fillRect(toU(-7.2), toV(-7.2), toU(L.quayInnerX) - toU(-7.2), S);
    c.fillRect(toU(-7.2), toV(-7.2), S, toV(L.quayInnerZ) - toV(-7.2));

    // 堤岸设施色块剪影（鱼箱/贩卖机/告示牌/硬箱/晒网架/舢板）
    (ctx.quayReflections || []).forEach(q => {
      c.save();
      c.globalAlpha = 0.46;
      c.fillStyle = q.col;
      const u0 = toU(q.x - q.w / 2), v0 = toV(q.z - q.d / 2);
      c.fillRect(u0, v0, toU(q.x + q.w / 2) - u0, toV(q.z + q.d / 2) - v0);
      c.globalAlpha = 0.30;
      c.fillStyle = '#f4f8f4';
      c.fillRect(u0, v0, toU(q.x + q.w / 2) - u0, 5);
      c.restore();
    });

    // 消波块灰白剪影
    c.fillStyle = '#9fb0b2';
    (ctx.tetrapodSites || []).forEach(s => {
      c.beginPath();
      c.arc(toU(s.x), toV(s.z), 14 * s.s, 0, Math.PI * 2);
      c.fill();
    });

    // 堤岸水洼侧：把港湾内容镜像到岸缘另一侧（水洼能采到船只与水色）
    const EZ = L.quayInnerZ, EX = L.quayInnerX;
    const MZ = 4.6, MX = 4.6;   // 镜像带深度：覆盖堤岸上全部水洼
    c.fillStyle = 'rgba(46,126,134,0.52)';
    c.fillRect(toU(EX), toV(EZ - MZ), toU(W.x1) - toU(EX), toV(EZ) - toV(EZ - MZ));
    c.fillRect(toU(EX - MX), toV(EZ), toU(EX) - toU(EX - MX), toV(W.z1) - toV(EZ));
    // 镜像带内的浅青水色块（让水洼底色是港湾水而不是堤岸灰）
    c.fillStyle = 'rgba(126,205,203,0.30)';
    for (let i = 0; i < 10; i++) {
      const mx = EX + 0.6 + ((i * 1.73) % (W.x1 - EX - 1.0));
      const mz = EZ - 0.7 - ((i * 1.31) % (MZ - 1.0));
      c.fillRect(toU(mx), toV(mz), 34, 22);
    }
    for (let i = 0; i < 8; i++) {
      const mx = EX - 0.7 - ((i * 1.19) % (MX - 1.0));
      const mz = EZ + 0.6 + ((i * 1.97) % (W.z1 - EZ - 1.0));
      c.fillRect(toU(mx), toV(mz), 22, 34);
    }

    // 船只倒影（由 boats 模块登记的动态矩形）
    const drawBoat = (bx, bz, bry, b, wob) => {
      c.save();
      c.translate(toU(bx), toV(bz));
      c.rotate(bry + Math.sin(t * 0.7 + b.ph) * 0.04);
      // 船位深青水块：倒影边缘的利落碎块
      c.fillStyle = '#1d6f83';
      c.fillRect(-b.w * 0.62, -b.d * 0.64 + wob * 0.2, b.w * 1.24, b.d * 1.28);
      // 船身白色块
      c.fillStyle = '#f7fbf8';
      c.fillRect(-b.w * 0.5, -b.d * 0.5 + wob * 0.2, b.w, b.d);
      // 舱体浅灰块
      c.fillStyle = '#e6eeec';
      c.fillRect(-b.w * 0.32, -b.d * 0.30 + wob * 0.3, b.w * 0.64, b.d * 0.55);
      // 船底深青阴影
      c.fillStyle = '#0f3b49';
      c.fillRect(-b.w * 0.52, b.d * 0.34, b.w * 1.04, b.d * 0.26);
      // 桅杆细线
      c.strokeStyle = '#e2ece8';
      c.lineWidth = 3;
      c.beginPath(); c.moveTo(0, -b.d * 0.2); c.lineTo(wob * 0.5, -b.d * 0.95); c.stroke();
      c.restore();
    };
    (ctx.boatReflections || []).forEach(b => {
      const wob = Math.sin(t * 1.1 + b.ph) * 5;
      drawBoat(b.x, b.z, b.ry, b, wob);
      drawBoat(b.x, 2 * EZ - b.z, -b.ry, b, wob);      // 前堤水洼
      drawBoat(2 * EX - b.x, b.z, -b.ry, b, wob);      // 左岸臂水洼
    });

    // 灯柱暖金剪影（岸侧本体 + 镜像到水域，供水面色块倒影采样）
    const drawLamp = (lx, lz, ph) => {
      const cx = toU(lx), cz = toV(lz);
      const wob = Math.sin(t * 0.9 + ph) * 6;
      c.save();
      c.fillStyle = 'rgba(255,214,132,0.72)';
      c.fillRect(cx - 5, cz - 28, 10, 56);
      c.fillStyle = 'rgba(255,240,204,0.92)';
      c.beginPath(); c.arc(cx + wob * 0.3, cz - 32, 10, 0, Math.PI * 2); c.fill();
      c.restore();
    };
    (ctx.lampReflections || []).forEach(l => {
      drawLamp(l.x, l.z, l.ph);
      if (l.z < EZ) drawLamp(l.x, 2 * EZ - l.z, l.ph);
      if (l.x < EX) drawLamp(2 * EX - l.x, l.z, l.ph);
    });

    // 灯塔红白剪影
    if (ctx.lighthouseReflection) {
      const l = ctx.lighthouseReflection;
      const cx = toU(l.x), cz = toV(l.z);
      c.fillStyle = '#f2f0ea'; c.fillRect(cx - 9, cz - 30, 18, 60);
      c.fillStyle = '#c9463c'; c.fillRect(cx - 9, cz - 12, 18, 12);
      c.fillStyle = '#c9463c'; c.fillRect(cx - 9, cz + 12, 18, 12);
    }

    // 掠水海鸥白点
    (ctx.gullReflections || []).forEach(p => {
      c.fillStyle = 'rgba(248,252,250,0.72)';
      c.beginPath(); c.ellipse(toU(p.x), toV(p.z), 8, 5, 0, 0, Math.PI * 2); c.fill();
    });
  });

  const puddleMat = ctx.registerPuddleMaterial('quayPuddle', {
    map: ctx.reflectionTexture, sky: 0xc2d8dc, rippleSpeed: 1.5, amp: 0.008, opacity: 0.98,
  });

  // 水洼全部落在混凝土面上（前景堤岸带 z<=quayInnerZ 或左岸臂 x<=quayInnerX）
  const puddles = [
    [-4.6, -5.2, 1.5, 1.1], [-2.4, -5.7, 1.7, 1.2], [-0.2, -4.4, 1.3, 1.0],
    [2.6, -5.0, 1.6, 1.2], [4.9, -3.6, 1.3, 1.0], [1.2, -3.3, 1.4, 1.0],
    [-3.9, -2.7, 1.4, 1.0], [3.4, -3.0, 1.2, 0.9], [-5.2, 0.8, 1.6, 1.2],
    [-3.6, 3.2, 1.5, 1.1], [-5.5, 4.6, 1.3, 1.0], [-4.9, -1.3, 1.3, 1.0],
  ];
  const puddleRimMat = ctx.registerMaterial('puddleRim', {
    kind: 'toony', color: 0x6f8489, transparent: true, opacity: 0.34, soft: true, depthWrite: false,
  });
  puddles.forEach(([x, z, w, d], i) => {
    const rr = Math.max(w, d) * 0.5;
    const m = new THREE.Mesh(new THREE.CircleGeometry(rr, 26), puddleMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, QT + 0.014, z);
    m.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
    m.renderOrder = 6;
    g.add(m);
    const rim = new THREE.Mesh(new THREE.RingGeometry(rr * 0.94, rr * 1.06, 26), puddleRimMat);
    rim.rotation.x = -Math.PI / 2;
    rim.position.set(x, QT + 0.010, z);
    rim.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
    rim.renderOrder = 5;
    g.add(rim);
    ctx.addMotion(m, (o, t) => {
      o.material.opacity = 0.90 + 0.07 * Math.sin(t * 0.6 + i);
    });
  });

  // 大面积湿痕（无倒影，仅天光反射的浅亮片）
  const sheenMat = ctx.registerMaterial('wetSheen', {
    kind: 'toony', color: 0xb6c6c9, transparent: true, opacity: 0.34, soft: true, depthWrite: false,
  });
  for (let i = 0; i < 16; i++) {
    const r = 0.6 + ctx.rnd() * 1.7;
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 16), sheenMat);
    m.rotation.x = -Math.PI / 2;
    let x, z;
    if (ctx.rnd() < 0.55) { x = -6.0 + ctx.rnd() * 12.0; z = -6.0 + ctx.rnd() * 3.8; }
    else { x = -6.0 + ctx.rnd() * 3.8; z = -1.8 + ctx.rnd() * 7.6; }
    m.position.set(x, QT + 0.009, z);
    m.renderOrder = 5;
    g.add(m);
  }

  /* ---------------- 落水珠发射器注册点 ---------------- */
  ctx.dripSources = [];
  ctx.addEmitter((t, dt) => {
    for (const s of ctx.dripSources) {
      s.next -= dt;
      if (s.next <= 0) {
        s.next = s.interval * (0.6 + ctx.rnd() * 0.9);
        ctx.spawnDrop(s.x + (ctx.rnd() - 0.5) * 0.08, s.y, s.z + (ctx.rnd() - 0.5) * 0.08, -2.6 - ctx.rnd(), 0.85);
        if (ctx.spawnRipple) {
          const y = ctx.waterHeight ? ctx.waterHeight(s.x, s.z, t) : L.waterTop;
          ctx.spawnRipple(s.x, y + 0.02, s.z, 0.11, 1.5);
        }
      }
    }
  });
  ctx.addDripSource = function (x, y, z, interval) {
    ctx.dripSources.push({ x, y, z, interval: interval || 3.2, next: ctx.rnd() * 3.0 });
  };

  /* ---------------- 水面持续涟漪 ---------------- */
  ctx.addEmitter((t, dt) => {
    ctx._ripAcc = (ctx._ripAcc || 0) + dt;
    if (ctx._ripAcc > 0.16) {
      ctx._ripAcc = 0;
      const x = W.x0 + 0.5 + ctx.rnd() * (W.x1 - W.x0 - 1.0);
      const z = W.z0 + 0.5 + ctx.rnd() * (W.z1 - W.z0 - 1.0);
      ctx.spawnRipple(x, ctx.waterHeight(x, z, t) + 0.02, z, 0.09, 1.8);
    }
  });

  /* ---------------- 雨点落到堤岸与水面的涟漪 ---------------- */
  ctx.addEmitter((t, dt) => {
    ctx._rainAcc = (ctx._rainAcc || 0) + dt;
    if (ctx._rainAcc > 0.09) {
      ctx._rainAcc = 0;
      if (ctx.rnd() < 0.55) {
        const x = W.x0 + 0.4 + ctx.rnd() * (W.x1 - W.x0 - 0.8);
        const z = W.z0 + 0.4 + ctx.rnd() * (W.z1 - W.z0 - 0.8);
        ctx.spawnRipple(x, ctx.waterHeight(x, z, t) + 0.02, z, 0.075, 1.25);
      } else {
        const onArm = ctx.rnd() < 0.35;
        const x = onArm ? (-6.0 + ctx.rnd() * 3.8) : (-6.0 + ctx.rnd() * 12.2);
        const z = onArm ? (-1.8 + ctx.rnd() * 7.8) : (-6.0 + ctx.rnd() * 3.8);
        ctx.spawnRipple(x, QT + 0.02, z, 0.06, 1.0);
      }
    }
  });
}
