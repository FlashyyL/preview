/* ==========================================================================
   sky_life.js — 薄云、海鸥（盘旋 / 掠水 / 停栖）、极偶发的淡彩虹
   ========================================================================== */
export function buildSkyLife(ctx) {
  const { THREE, palette: P, layout: L } = ctx;
  const QT = L.quayTop, WT = L.waterTop;
  const g = ctx.group('sky_life');

  /* ---------------- 薄云：缓慢移动，使地面明暗与光柱强弱轻微变化 ---------------- */
  const cloudMat = ctx.registerMaterial('cloudBank', {
    kind: 'cloud', color: 0xffffff, opacity: 0.42, speed: 0.011,
  });
  const cloudBank = [];
  [[-14, 22, -10, 26, 9], [8, 26, 16, 30, 11], [22, 20, -18, 22, 8], [-24, 28, 12, 26, 10]].forEach(([cx, cy, cz, w, h], i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), cloudMat);
    m.position.set(cx, cy, cz);
    m.rotation.x = -Math.PI / 2 + 0.18;
    m.rotation.z = i * 0.4;
    m.renderOrder = 1;
    m.frustumCulled = false;
    g.add(m);
    ctx.addVolume(m);
    cloudBank.push({ m, x0: cx, y0: cy, z0: cz, phase: i * 1.7 });
  });
  ctx.addMotion(null, (o, t) => {
    for (const c of cloudBank) {
      c.m.position.x = c.x0 + Math.sin(t * 0.017 + c.phase) * 4.2;
      c.m.position.y = c.y0 + Math.sin(t * 0.024 + c.phase * 2.1) * 0.7;
      c.m.material.opacity = 0.30 + 0.16 * (0.5 + 0.5 * Math.sin(t * 0.021 + c.phase));
    }
  });

  /* ---------------- 海鸥 ---------------- */
  const matGull = ctx.registerMaterial('gullBody', { kind: 'toony', color: 0xf2f5f2 });
  const matWing = ctx.registerMaterial('gullWing', { kind: 'toony', color: 0xdfe6e6, side: THREE.DoubleSide });
  const matBeak = ctx.registerMaterial('gullBeak', { kind: 'toony', color: 0xe8a83c });
  const matInk = ctx.getMaterial('inkLine') || matBeak;

  function makeGull(scale) {
    const grp = new THREE.Group();
    const bodyGeo = ctx.mergeGeos([
      new THREE.SphereGeometry(0.11, 10, 7).scale(1.0, 0.85, 2.1).translate(0, 0, 0),
      new THREE.SphereGeometry(0.062, 9, 7).translate(0, 0.035, 0.22),
      new THREE.BoxGeometry(0.055, 0.022, 0.10).translate(0, 0.030, 0.31),
      new THREE.ConeGeometry(0.05, 0.14, 7).rotateX(Math.PI / 2).translate(0, 0.005, -0.26),
    ]);
    const body = new THREE.Mesh(bodyGeo, matGull);
    body.castShadow = true;
    grp.add(body);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.020, 0.075, 6).rotateX(-Math.PI / 2), matBeak);
    beak.position.set(0, 0.028, 0.35); grp.add(beak);
    [-1, 1].forEach(s => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 6, 5), matInk);
      eye.position.set(s * 0.036, 0.052, 0.25); grp.add(eye);
    });

    const wings = [];
    [-1, 1].forEach(s => {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0.055);
      shape.quadraticCurveTo(0.20, 0.10, 0.42, 0.012);
      shape.lineTo(0.44, -0.030);
      shape.quadraticCurveTo(0.20, -0.022, 0.02, -0.060);
      shape.lineTo(0, 0.055);
      const geo = new THREE.ShapeGeometry(shape, 8);
      geo.rotateX(-Math.PI / 2);
      const w = new THREE.Mesh(geo, matWing);
      w.position.set(s * 0.055, 0.045, -0.02);
      w.scale.x = s;
      w.castShadow = true;
      grp.add(w);
      wings.push({ mesh: w, side: s });
    });

    const legs = [];
    [-1, 1].forEach(s => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.12, 5), matBeak);
      leg.position.set(s * 0.035, -0.09, 0.02);
      grp.add(leg);
      legs.push(leg);
    });

    grp.scale.setScalar(scale);
    g.add(grp);
    return { grp, wings, legs };
  }

  /* ---- 盘旋滑翔的一群 ---- */
  const flock = [];
  for (let i = 0; i < 5; i++) {
    const bird = makeGull(0.72 + ctx.rnd() * 0.34);
    flock.push({
      ...bird,
      mode: 'circle',
      r: 3.0 + ctx.rnd() * 2.2,
      cx: 1.2 + ctx.rnd() * 2.2,
      cz: 0.4 + ctx.rnd() * 2.6,
      y: 2.7 + ctx.rnd() * 1.5,
      speed: 0.30 + ctx.rnd() * 0.22,
      phase: ctx.rnd() * Math.PI * 2,
      bank: 0.22 + ctx.rnd() * 0.16,
      nextSkim: 14 + ctx.rnd() * 40,
      skimT: -1,
      flapSpeed: 3.4 + ctx.rnd() * 1.6,
    });
  }

  /* ---- 停栖在护轮坎顶、系船柱、浮标顶与船桅上的 ---- */
  const perchSites = [];
  (ctx.bollardSites || []).forEach(b => perchSites.push({ x: b.x, y: QT + 0.62, z: b.z }));
  // 护轮坎顶面（脚落在坎面上）：朝外海一侧张望
  [[-1.95, -2.16, -Math.PI / 2], [2.35, -2.16, -Math.PI / 2], [5.85, -2.16, -Math.PI / 2],
   [-2.16, 0.95, 0], [-2.16, 3.95, 0]].forEach(([bx, bz, ry]) => perchSites.push({ x: bx, y: QT + 0.34, z: bz, ry }));
  // 掠水之后落在水面浮标顶上
  [[3.20, 4.40, Math.PI], [0.60, 3.40, 2.2]].forEach(([bx, bz, ry]) => perchSites.push({ x: bx, y: WT + 0.42, z: bz, ry }));
  if (ctx.lighthouse) perchSites.push({ x: ctx.lighthouse.x, y: QT + 2.72, z: ctx.lighthouse.z });
  if (ctx.boatMasts) ctx.boatMasts.forEach(m => perchSites.push({ x: m.x, y: m.y, z: m.z }));

  const perched = [];
  for (let i = 0; i < Math.min(4, perchSites.length); i++) {
    const site = perchSites[i * 2 % perchSites.length];
    const bird = makeGull(0.82 + ctx.rnd() * 0.3);
    bird.grp.position.set(site.x, site.y, site.z);
    bird.grp.rotation.y = (site.ry === undefined ? Math.PI * 2 : site.ry) + (ctx.rnd() - 0.5) * 0.7;
    perched.push({
      ...bird, site,
      mode: 'perch',
      restT: 6 + ctx.rnd() * 16,
      flyT: -1,
      flyFrom: new THREE.Vector3(),
      flyTo: new THREE.Vector3(),
      flapSpeed: 5.2,
    });
  }

  /* ---- 掠水的：从高处俯冲贴近水面拉起 ---- */
  const skimmers = [];
  for (let i = 0; i < 2; i++) {
    const bird = makeGull(0.95 + ctx.rnd() * 0.3);
    skimmers.push({
      ...bird,
      mode: 'idle',
      r: 4.2 + ctx.rnd() * 2.0,
      cx: 2.0, cz: 1.6,
      y: 5.2,
      speed: 0.34,
      phase: ctx.rnd() * Math.PI * 2,
      bank: 0.3,
      nextSkim: 8 + ctx.rnd() * 22,
      skimT: -1,
      flapSpeed: 3.8,
    });
  }

  const allBirds = flock.concat(perched, skimmers);

  /* 掠水海鸥在水面画布上的白色剪影点 */
  const gullShadow = [];
  ctx.gullReflections = gullShadow;

  function poseBird(b, pos, heading, bank, flap, t) {
    b.grp.position.copy(pos);
    b.grp.rotation.set(0, 0, 0);
    b.grp.rotation.y = heading;
    b.grp.rotation.z = bank;
    b.grp.rotation.x = -Math.abs(bank) * 0.35;
    for (const w of b.wings) {
      const beat = Math.sin(t * b.flapSpeed * flap + (w.side > 0 ? 0 : Math.PI * 0.12));
      w.mesh.rotation.z = w.side * (0.18 + beat * 0.62 * flap);
      w.mesh.rotation.x = w.side * beat * 0.10;
    }
    for (let i = 0; i < b.legs.length; i++) {
      const leg = b.legs[i];
      leg.rotation.x = b.mode === 'perch' ? 0.9 : 0.05;
      leg.scale.y = b.mode === 'perch' ? 0.62 : 1.0;
    }
  }

  const tmp = new THREE.Vector3();
  ctx.addMotion(null, (o, t, dt) => {
    gullShadow.length = 0;    /* 盘旋群 */
    for (const b of flock) {
      if (b.skimT >= 0) {
        /* 个别海鸥脱离队形掠过水面 */
        b.skimT += dt;
        const k = b.skimT / 4.2;
        if (k >= 1) { b.skimT = -1; b.nextSkim = t + 26 + ctx.rnd() * 45; continue; }
        const ang = b.phase + t * b.speed * 2.4;
        const rr = b.r * (1 - Math.sin(k * Math.PI) * 0.35);
        const yy = b.y - Math.sin(k * Math.PI) * (b.y - (WT + 0.22));
        tmp.set(b.cx + Math.cos(ang) * rr, yy, b.cz + Math.sin(ang) * rr);
        poseBird(b, tmp, -ang + Math.PI / 2, Math.sin(k * Math.PI) * 0.35, 1 - Math.sin(k * Math.PI) * 0.5, t);
        if (Math.abs(yy - (WT + 0.30)) < 0.30 && ctx.rnd() < 0.10) ctx.spawnRipple(tmp.x, WT, tmp.z, 0.16, 1.8);
        gullShadow.length && 0;
        if (yy < WT + 1.6) { gullShadow.length < 8 && gullShadow.push({ x: tmp.x, z: tmp.z }); }
        continue;
      }
      if (t > b.nextSkim && b.mode === 'circle') { b.skimT = 0; }
      const ang = b.phase + t * b.speed;
      tmp.set(
        b.cx + Math.cos(ang) * b.r,
        b.y + Math.sin(t * 0.6 + b.phase) * 0.32,
        b.cz + Math.sin(ang) * b.r
      );
      poseBird(b, tmp, -ang + Math.PI / 2, -b.bank + Math.sin(t * 0.35 + b.phase) * 0.08, 0.35 + 0.35 * Math.sin(t * 0.5 + b.phase), t);
    }

    /* 掠水组 */
    for (const b of skimmers) {
      if (b.skimT >= 0) {
        b.skimT += dt;
        const k = b.skimT / 5.0;
        if (k >= 1) { b.skimT = -1; b.nextSkim = t + 18 + ctx.rnd() * 30; continue; }
        const ang = b.phase + t * b.speed * 2.0;
        const dip = Math.sin(k * Math.PI);
        tmp.set(
          b.cx + Math.cos(ang) * (b.r * (1 - dip * 0.4)),
          b.y - dip * (b.y - (WT + 0.14)),
          b.cz + Math.sin(ang) * (b.r * (1 - dip * 0.4))
        );
        poseBird(b, tmp, -ang + Math.PI / 2, dip * 0.42, 1.0, t);
        if (dip > 0.86 && ctx.rnd() < 0.30) ctx.spawnRipple(tmp.x, WT, tmp.z, 0.20, 2.0);
      } else {
        const ang = b.phase + t * b.speed;
        tmp.set(b.cx + Math.cos(ang) * b.r, b.y + Math.sin(t * 0.5 + b.phase) * 0.4, b.cz + Math.sin(ang) * b.r);
        poseBird(b, tmp, -ang + Math.PI / 2, -b.bank, 0.30, t);
      }
    }

    /* 停栖组：偶尔收起翅膀飞起，绕一圈再落下 */
    for (const b of perched) {
      if (b.flyT >= 0) {
        b.flyT += dt;
        const dur = 7.5;
        const k = b.flyT / dur;
        if (k >= 1) {
          b.flyT = -1; b.restT = 10 + ctx.rnd() * 22;
          b.grp.position.copy(b.site);
          poseBird(b, b.site, b.grp.rotation.y, 0, 0.2, t);
          continue;
        }
        const ang = k * Math.PI * 1.7 + b.grp.rotation.y;
        tmp.set(
          b.site.x + Math.cos(ang) * (1.1 + k * 2.2),
          b.site.y + Math.sin(k * Math.PI) * 2.4 + 0.35,
          b.site.z + Math.sin(ang) * (1.1 + k * 2.2)
        );
        poseBird(b, tmp, -ang + Math.PI / 2, Math.sin(k * Math.PI) * 0.30, 1.0, t);
      } else {
        b.restT -= dt;
        if (b.restT <= 0) { b.flyT = 0; continue; }
        tmp.copy(b.site);
        tmp.y += Math.sin(t * 1.6) * 0.006;
        poseBird(b, tmp, b.grp.rotation.y + Math.sin(t * 0.22) * 0.10, 0, 0.05, t);
        /* 偶尔抖落水珠 */
        if (ctx.rnd() < dt * 0.10) ctx.spawnDrop(b.grp.position.x, b.grp.position.y - 0.05, b.grp.position.z, -2.0, 0.8);
      }
    }
  });

  /* ---------------- 极偶发：雨势转弱时海面浮现极淡的彩虹 ---------------- */
  const rainbowMat = ctx.registerMaterial('rainbow', {
    kind: 'rigid', color: 0xffffff, emissive: 0xbfd8d8, emissiveIntensity: 0.9,
    transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide,
    edgeWidth: 0.0, map: (() => ctx.canvasTexture(256, 32, (c, w, h) => {
      const grd = c.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0.00, 'rgba(214,90,80,0.00)');
      grd.addColorStop(0.18, 'rgba(220,110,92,0.55)');
      grd.addColorStop(0.34, 'rgba(238,196,120,0.60)');
      grd.addColorStop(0.50, 'rgba(226,232,170,0.58)');
      grd.addColorStop(0.66, 'rgba(150,206,180,0.55)');
      grd.addColorStop(0.82, 'rgba(126,178,214,0.50)');
      grd.addColorStop(1.00, 'rgba(150,150,210,0.00)');
      c.fillStyle = grd; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 300; i++) {
        c.fillStyle = `rgba(255,255,255,${Math.random() * 0.16})`;
        c.fillRect(Math.random() * w, Math.random() * h, 3, 1);
      }
    }))(),
  });
  const arcGeo = new THREE.TorusGeometry(6.4, 0.62, 8, 60, Math.PI);
  const rainbow = new THREE.Mesh(arcGeo, rainbowMat);
  rainbow.position.set(3.0, WT - 0.6, 8.6);
  rainbow.rotation.y = -0.22;
  rainbow.renderOrder = 10;
  rainbow.visible = false;
  g.add(rainbow);
  ctx.addVolume(rainbow);

  let rainbowNext = 34 + ctx.rnd() * 40;
  let rainbowT = -1;
  ctx.addBreaker((t, dt) => {
    const weakRain = ctx.rainIntensity !== undefined ? ctx.rainIntensity : 1;
    if (rainbowT < 0) {
      if (t > rainbowNext && weakRain < 0.62) { rainbowT = 0; rainbow.visible = true; }
    } else {
      rainbowT += dt;
      const k = rainbowT < 1.6 ? rainbowT / 1.6
        : rainbowT < 5.0 ? 1
        : Math.max(0, 1 - (rainbowT - 5.0) / 2.6);
      rainbowMat.opacity = 0.15 * k;
      if (rainbowMat.uniforms) rainbowMat.uniforms.uOpacity.value = 0.15 * k;
      rainbow.rotation.z = Math.sin(rainbowT * 0.22) * 0.03;
      if (rainbowT > 7.8) {
        rainbowT = -1; rainbow.visible = false; rainbowMat.opacity = 0;
        if (rainbowMat.uniforms) rainbowMat.uniforms.uOpacity.value = 0;
        rainbowNext = t + 70 + ctx.rnd() * 90;
      }
    }
  });

  /* ---------------- 远处海雾（极淡、缓慢流动）已由 buildings 提供 ---------------- */
}
