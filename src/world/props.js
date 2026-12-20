import * as THREE from 'three';
import { Builder, MAT, glowMat, glowTexture, addWind } from '../core/builder.js';
import { makeLabel, makeBeam } from '../engine/fx.js';
import { mulberry32 } from '../core/utils.js';
import { PORT, ISLANDS, ISLAND, WASAT } from './layout.js';
import { PACK } from '../pack/config.js';

const P = PACK.palette;

/** لافتة نصية ثابتة فوق نقطة. */
function sign(world, text, x, y, z, o = {}) {
  const l = makeLabel(text, { scale: o.scale || 2.2, size: 46, bg: 'rgba(253,246,227,.92)', border: '#7a5230', color: '#3b2a14', ...o });
  l.position.set(x, y, z);
  world.scene.add(l);
  world.labels.push(l);
  return l;
}

// ───────────────────────── النخيل (instanced) ─────────────────────────
function palmGeometry() {
  const b = new Builder();
  for (let i = 0; i < 6; i++) b.cyl(0.32 - i * 0.025, 0.36 - i * 0.025, 1.1, 0x8a6236, Math.sin(i * 0.5) * 0.08 * i, 0.55 + i * 1.05, 0, 7);
  const top = 6.6;
  for (let k = 0; k < 9; k++) {
    const a = (k / 9) * Math.PI * 2;
    const g = new THREE.BoxGeometry(0.5, 0.06, 3.2);
    g.translate(0, 0, 1.6);
    b.add(g, k % 2 ? 0x3f8a3a : 0x2e7333, 0, top, 0, 0.45 + (k % 3) * 0.12, a, 0);
  }
  b.sphere(0.32, 0x8a4b1c, 0.2, top - 0.35, 0.1); b.sphere(0.3, 0x9a5a22, -0.2, top - 0.4, -0.05);
  return b.geometry();
}
export function plantPalms(world, spots) {
  if (!spots.length) return;
  const mat = addWind(MAT.flat.clone(), 3, 0.03);
  const mesh = new THREE.InstancedMesh(palmGeometry(), mat, spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
  spots.forEach((sp, i) => {
    e.set(0, sp.r || 0, (sp.lean || 0)); q.setFromEuler(e);
    m.compose(p.set(sp.x, world.groundAt(sp.x, sp.z) - 0.1, sp.z), q, s.setScalar(sp.s || 1));
    mesh.setMatrixAt(i, m);
  });
  mesh.castShadow = true; mesh.receiveShadow = true;
  world.scene.add(mesh);
}

/** نقاط نخيل عشوائية داخل دائرة على اليابسة. */
function scatter(world, cx, cz, r, n, seed, minH = 1, maxH = 30) {
  const rnd = mulberry32(seed), out = [];
  for (let t = 0; t < n * 12 && out.length < n; t++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r;
    const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, h = world.heightAt(x, z);
    if (h < minH || h > maxH) continue;
    if (out.some((o) => Math.hypot(o.x - x, o.z - z) < 3.2)) continue;
    out.push({ x, z, r: rnd() * 6.3, s: 0.8 + rnd() * 0.45, lean: (rnd() - 0.5) * 0.14 });
  }
  return out;
}

// ───────────────────────── المنارة ─────────────────────────
export function buildLighthouse(world, I) {
  const g = new THREE.Group();
  const y0 = world.groundAt(I.light.x, I.light.z);
  g.position.set(I.light.x, y0, I.light.z);
  const b = new Builder();
  b.cyl(3.4, 3.8, 1.2, P.stone, 0, 0.6, 0, 12);
  for (let i = 0; i < 6; i++) b.cyl(2.2 - i * 0.16, 2.36 - i * 0.16, 2.4, i % 2 ? P.coral : 0xf6efe0, 0, 1.2 + 1.2 + i * 2.4, 0, 14);
  const top = 1.2 + 6 * 2.4;
  b.cyl(1.9, 1.9, 0.35, 0x3b2a14, 0, top + 0.17, 0, 14);
  b.torus(1.85, 0.07, 0x3b2a14, 0, top + 1.2, 0);
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; b.box(0.12, 2.2, 0.12, 0x3b2a14, Math.cos(a) * 1.25, top + 1.45, Math.sin(a) * 1.25); }
  b.cone(1.6, 1.4, P.flag, 0, top + 3.25, 0, 14);
  b.sphere(0.25, P.gold, 0, top + 4.05, 0);
  g.add(b.mesh(MAT.flat));
  const lampB = new Builder(); lampB.cyl(1.05, 1.05, 1.9, 0xffffff, 0, top + 1.45, 0, 12);
  const offMat = new THREE.MeshStandardMaterial({ color: 0x5c6a72, roughness: 0.3, metalness: 0.4, transparent: true, opacity: 0.85 });
  const onMat = glowMat(2.6); onMat.color.set(0xffe3a0).multiplyScalar(2.6);
  const lamp = lampB.mesh(offMat, false);
  g.add(lamp);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffd37a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  halo.position.y = top + 1.45; halo.scale.setScalar(14); halo.visible = false;
  g.add(halo);
  const beamPivot = new THREE.Group(); beamPivot.position.y = top + 1.45;
  const beam = makeBeam(0xffe0a0, 46, 2.2); beam.rotation.z = Math.PI / 2;
  const beam2 = makeBeam(0xffe0a0, 46, 2.2); beam2.rotation.z = -Math.PI / 2;
  beamPivot.add(beam, beam2); beamPivot.visible = false;
  g.add(beamPivot);
  const light = new THREE.PointLight(0xffd59a, 0, 70, 1.4); light.position.y = top + 1.5; g.add(light);
  world.scene.add(g);
  const lbl = sign(world, `${I.name}\n${I.regions.join(' • ')}${I.open ? '' : '\nقريبًا'}`, I.light.x, y0 + top + 8.5, I.light.z, { scale: 2.6, color: I.open ? '#0b5a31' : '#5a4a32' });
  world.colliders.push({ x: I.light.x, z: I.light.z, r: 4 });
  let lit = false;
  const api = {
    group: g, label: lbl, top: y0 + top,
    setLit(on) {
      lit = on; lamp.material = on ? onMat : offMat; halo.visible = on; beamPivot.visible = on; light.intensity = on ? 160 : 0;
    },
    get lit() { return lit; },
    update(dt, t) { if (lit) { beamPivot.rotation.y = t * 0.8; halo.material.opacity = 0.75 + Math.sin(t * 3) * 0.15; } },
  };
  return api;
}

// ───────────────────────── الميناء ─────────────────────────
export function buildPort(world) {
  const b = new Builder();
  const y = PORT.h;
  // الرصيف الخشبي شمالًا حتى مرسى السفينة
  const z0 = PORT.z - PORT.r + 6, z1 = PORT.dock.z + 6;
  const len = z0 - z1, cz = (z0 + z1) / 2;
  b.box(7, 0.45, len, P.wood, 0, y + 0.2, cz);
  world.colliders.push({ x: 0, z: cz, hw: 3.8, hd: len / 2 + 0.5 });
  for (let z = z1; z <= z0; z += 1.4) b.box(7.2, 0.1, 0.12, P.woodDark, 0, y + 0.47, z);
  for (let z = z1; z <= z0; z += 6) for (const sx of [-3.4, 3.4]) b.cyl(0.32, 0.32, y + 5, P.woodDark, sx, (y - 5) / 2 + 0.6, z, 8);
  for (const sx of [-3.4, 3.4]) b.cyl(0.36, 0.42, 1.2, 0x3b2a14, sx, y + 1.0, z1 + 1, 8);
  // ساحة الميناء: أرضية حجرية
  b.cyl(22, 23, 0.6, P.stone, 0, y + 0.05, PORT.z - 6, 28);
  // مخازن طينية بطابع نجدي
  for (const [x, z, w, d, ry] of [[-26, 118, 12, 9, 0.2], [24, 124, 11, 9, -0.25], [-14, 146, 10, 8, 0.1], [16, 148, 9, 8, -0.1]]) {
    b.box(w, 6, d, P.mud, x, y + 3, z, ry);
    b.box(w + 0.4, 0.5, d + 0.4, 0xb08a5c, x, y + 6.2, z, ry);
    for (let k = -2; k <= 2; k++) b.box(0.5, 0.9, 0.5, 0xb08a5c, x + Math.cos(ry) * k * (w / 5), y + 6.8, z - Math.sin(ry) * k * (w / 5), ry);
    b.box(2, 3.4, 0.3, P.woodDark, x + Math.sin(ry) * (d / 2 + 0.05), y + 1.7, z + Math.cos(ry) * (d / 2 + 0.05), ry);
    world.colliders.push({ x, z, hw: w / 2 + 0.5, hd: d / 2 + 0.5, rot: ry });
  }
  // صناديق وبراميل
  const rnd = mulberry32(9);
  for (let i = 0; i < 14; i++) {
    const x = -16 + rnd() * 32, z = 100 + rnd() * 14;
    if (Math.abs(x) < 6) continue;
    if (rnd() < 0.5) b.box(1.4, 1.4, 1.4, 0x9a6b3a, x, y + 0.7, z, rnd() * 3); else b.cyl(0.6, 0.6, 1.3, P.flag, x, y + 0.65, z, 10);
  }
  // سارية علم خضراء
  b.cyl(0.18, 0.22, 16, 0xdedede, 0, y + 8, PORT.z + 10, 8);
  b.sphere(0.35, P.gold, 0, y + 16.2, PORT.z + 10);
  // طاولة الخريطة تحت مظلة
  const tz = PORT.z - 6;
  b.box(16, 1.0, 11, P.woodDark, 0, y + 1.6, tz);
  for (const [sx, sz] of [[-7, -4.5], [7, -4.5], [-7, 4.5], [7, 4.5]]) {
    b.box(0.8, 1.4, 0.8, P.wood, sx, y + 0.9, tz + sz);
    b.cyl(0.35, 0.35, 8, P.wood, sx * 1.35, y + 4, tz + sz * 1.45, 8);
  }
  b.box(22, 0.3, 17, P.sail, 0, y + 8.2, tz);
  b.box(22.4, 0.6, 0.4, P.coral, 0, y + 8.0, tz - 8.5); b.box(22.4, 0.6, 0.4, P.coral, 0, y + 8.0, tz + 8.5);
  world.scene.add(b.mesh(MAT.flat));
  world.colliders.push({ x: 0, z: tz, hw: 8.5, hd: 6 });

  // العلم: قماش أخضر يرفرف (بلا كتابة)
  const flagGeo = new THREE.PlaneGeometry(5, 3.2, 10, 4); flagGeo.translate(2.5, 0, 0);
  const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ color: P.flag, side: THREE.DoubleSide, roughness: 0.8 }));
  flag.position.set(0.2, y + 14.4, PORT.z + 10);
  world.scene.add(flag);
  const fp = flagGeo.attributes.position, base = Float32Array.from(fp.array);
  world.updaters.push((dt, t) => {
    for (let i = 0; i < fp.count; i++) { const x = base[i * 3]; fp.setZ(i, Math.sin(x * 1.3 - t * 4) * 0.25 * (x / 5)); }
    fp.needsUpdate = true; flagGeo.computeVertexNormals();
  });

  // سطح الخريطة: خريطة الجزر نفسها بأسمائها
  const tex = new THREE.CanvasTexture(world.mapCanvas); tex.colorSpace = THREE.SRGBColorSpace;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(15, 10.2), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  top.rotation.x = -Math.PI / 2; top.position.set(0, y + 2.12, tz);
  // الخريطة مربعة، فنقتطع وسطها ليطابق الطاولة
  tex.repeat.set(1, 0.68); tex.offset.set(0, 0.16);
  world.scene.add(top);
  world.mapTable = { x: 0, z: tz, y: y + 2.12 };
  sign(world, 'طاولة خريطة المملكة', 0, y + 10.6, tz, { scale: 2 });
  sign(world, 'ميناء الوطن', 0, y + 18.6, PORT.z + 10, { scale: 2.6, color: '#7a3a1c' });
  plantPalms(world, scatter(world, PORT.x, PORT.z + 10, 40, 22, 31, 1.2, 6).filter((p) => Math.abs(p.x) > 12 || p.z > PORT.z + 14));
}

// ───────────────────────── جزيرة الوسط ─────────────────────────
export function buildWasat(world) {
  const b = new Builder();
  const gy = (x, z) => world.groundAt(x, z);
  const { riyadh, masmak, diriyah, qassim } = WASAT;
  // مدينة الرياض: برج المملكة (شكل مبسّط بفتحة علوية) وأبراج أخرى
  {
    const x = riyadh.x + 6, z = riyadh.z - 2, y = gy(x, z);
    const H = 34;
    for (const s of [-1, 1]) {
      const geo = new THREE.BoxGeometry(2.2, H, 5);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) { const py = pos.getY(i) + H / 2; const k = py / H; pos.setX(i, pos.getX(i) * (1 - k * 0.35) + s * (2.4 - 1.5 * k * k)); }
      b.add(geo, 0xbfd3dd, x, y + H / 2, z);
    }
    b.box(1.3, 0.8, 5, 0x9fb7c4, x, y + H - 7, z);
    b.box(8, 1.2, 7, 0x8aa2ae, x, y + 0.6, z);
    world.colliders.push({ x, z, r: 5 });
    sign(world, 'برج المملكة — الرياض', x, y + H + 4, z, { scale: 1.8 });
    for (const [dx, dz, h, w] of [[-8, 10, 14, 4], [10, 8, 18, 4.5], [14, -8, 11, 4], [-2, 14, 9, 5], [16, 2, 22, 3.5]]) {
      const bx = riyadh.x + dx, bz = riyadh.z + dz, by = gy(bx, bz);
      b.box(w, h, w, 0xd8c7a0, bx, by + h / 2, bz); b.box(w + 0.3, 0.4, w + 0.3, 0xa88c5c, bx, by + h, bz);
      world.colliders.push({ x: bx, z: bz, r: w * 0.7 });
    }
  }
  // قصر المصمك: حصن طيني مربع بأبراج دائرية
  {
    const { x, z } = masmak, y = gy(x, z);
    b.box(10, 6, 10, P.mud, x, y + 3, z);
    for (const [sx, sz] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) { b.cyl(1.6, 1.9, 8.5, 0xc59a68, x + sx, y + 4.25, z + sz, 12); b.cyl(1.7, 1.7, 0.5, 0xa77c4c, x + sx, y + 8.6, z + sz, 12); }
    for (let k = -3; k <= 3; k++) { b.box(0.7, 0.9, 0.3, 0xa77c4c, x + k * 1.3, y + 6.4, z - 5); b.box(0.7, 0.9, 0.3, 0xa77c4c, x + k * 1.3, y + 6.4, z + 5); }
    b.box(2.2, 3.6, 0.4, P.woodDark, x, y + 1.8, z + 5.1);
    world.colliders.push({ x, z, hw: 6.5, hd: 6.5 });
    sign(world, 'قصر المصمك', x, y + 12, z, { scale: 1.6 });
  }
  // الدرعية — حي الطريف: بيوت طينية متدرجة
  {
    const rnd = mulberry32(44);
    for (let i = 0; i < 9; i++) {
      const x = diriyah.x - 6 + rnd() * 12, z = diriyah.z - 7 + rnd() * 14, y = gy(x, z), w = 3 + rnd() * 2.5, h = 3 + rnd() * 3.5;
      b.box(w, h, w * (0.8 + rnd() * 0.4), 0xc8a06e, x, y + h / 2, z, rnd() * 0.3);
      b.box(w + 0.2, 0.35, w + 0.2, 0xa77c4c, x, y + h + 0.1, z, 0);
    }
    const y = gy(diriyah.x, diriyah.z);
    sign(world, 'الدرعية — حي الطريف', diriyah.x, y + 11, diriyah.z, { scale: 1.6 });
  }
  world.scene.add(b.mesh(MAT.flat));
  // لافتات التضاريس
  const lbl = (t, x, z, dy = 9) => sign(world, t, x, gy(x, z) + dy, z, { scale: 1.6 });
  lbl('جبال طويق', WASAT.tuwaiq.x, WASAT.tuwaiq.z, 8);
  lbl('وادي حنيفة', -18, -150, 6);
  lbl('القصيم — نخيل وتمور', qassim.x, qassim.z, 11);
  lbl('كثبان رملية', WASAT.dahna.x, WASAT.dahna.z, 7);
  lbl('هضبة نجد', 26, -96, 6);
  // نخيل وادي حنيفة والقصيم
  const palms = [...scatter(world, qassim.x, qassim.z, 18, 40, 7, 1.2, 12)];
  for (let z = -178; z < -102; z += 5) {
    const wx = -18 + Math.sin(z * 0.07) * 5;
    for (const s of [-1, 1]) palms.push({ x: wx + s * (4 + Math.sin(z) * 1.2), z: z + s, r: z, s: 0.85 });
  }
  plantPalms(world, palms.filter((p) => world.heightAt(p.x, p.z) > 0.8));
}

// ───────────────────────── الجزر «قريبًا» ─────────────────────────
export function buildSoonIslands(world) {
  const b = new Builder();
  const gy = (x, z) => world.groundAt(x, z);
  // الغرب: رافعات ميناء على الساحل
  { const I = ISLAND.gharb; for (let k = 0; k < 3; k++) { const x = I.x - 60, z = I.z - 20 + k * 16, y = Math.max(gy(x, z), 1.5); b.box(1, 14, 1, 0xe9735b, x, y + 7, z); b.box(12, 1, 1, 0xe9735b, x - 3, y + 14, z); } }
  // الشرق: مضخات نفط وخزانات
  { const I = ISLAND.sharq; for (let k = 0; k < 4; k++) { const x = I.x - 30 + k * 18, z = I.z + 26, y = gy(x, z); b.cyl(4, 4, 5, 0xe8e2d4, x, y + 2.5, z, 14); }
    for (let k = 0; k < 3; k++) { const x = I.x + 10 + k * 12, z = I.z - 24, y = gy(x, z); b.box(1, 6, 1, 0x3b3b3b, x, y + 3, z); b.box(7, 0.8, 0.8, 0x3b3b3b, x, y + 6.2, z, 0.3); } }
  // الجنوب: جدران مدرجات زراعية
  { const I = ISLAND.janub; for (let k = 0; k < 18; k++) { const a = (k / 18) * Math.PI * 2, x = I.x + Math.cos(a) * 46, z = I.z + Math.sin(a) * 46; b.box(9, 1.2, 1, 0x8b7a62, x, gy(x, z) + 0.4, z, -a); } }
  world.scene.add(b.mesh(MAT.flat));
  plantPalms(world, [...scatter(world, ISLAND.sharq.x + 20, ISLAND.sharq.z - 10, 26, 34, 12, 1, 8), ...scatter(world, ISLAND.gharb.x - 50, ISLAND.gharb.z, 30, 14, 13, 1, 4)]);
}

