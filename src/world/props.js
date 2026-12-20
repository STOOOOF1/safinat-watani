import * as THREE from 'three';
import { Builder, MAT, glowMat, glowTexture, addWind, kiswahTexture } from '../core/builder.js';
import { makeLabel, makeBeam } from '../engine/fx.js';
import { mulberry32 } from '../core/utils.js';
import { PORT, ISLANDS, WASAT, POI } from './layout.js';
import { GEO } from './geo-data.js';
import { countryAt } from './terrain.js';
import { PACK } from '../pack/config.js';
import { buildAqsa, buildHaram, buildNabawi, buildUmayyad, buildZayed, buildMuhammadAli, buildAdhamiya, mosqueStyled } from './mosques.js';

const P = PACK.palette;

/** لافتة نصية ثابتة فوق نقطة. far: أبعد مسافة تظهر عندها. */
export function sign(world, text, x, y, z, o = {}) {
  const { far, ...rest } = o;
  const l = makeLabel(text, { scale: rest.scale || 2.2, size: 46, bg: 'rgba(253,246,227,.92)', border: '#7a5230', color: '#3b2a14', ...rest });
  l.position.set(x, y, z);
  l.userData.far = far || 260;
  world.scene.add(l);
  world.labels.push(l);
  return l;
}

// ───────────────────────── الأشجار (instanced) ─────────────────────────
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
function coneTreeGeometry() { // أرز لبنان وأشجار الجبال
  const b = new Builder();
  b.cyl(0.25, 0.32, 1.6, 0x6b4a2a, 0, 0.8, 0, 7);
  for (let i = 0; i < 3; i++) b.cone(2.2 - i * 0.55, 2.2, i % 2 ? 0x2f6b3a : 0x285e33, 0, 2.2 + i * 1.3, 0, 8);
  return b.geometry();
}
/** هل النقطة داخل حرم معلم كبير (لا أشجار ولا مبانٍ عامة فيه)؟ */
const kept = (world, x, z) => world.keepout.some((k) => Math.hypot(k.x - x, k.z - z) < k.r);
export function plantPalms(world, spots, kind = 'palm') {
  spots = spots.filter((sp) => !kept(world, sp.x, sp.z));
  if (!spots.length) return;
  const mat = addWind(MAT.flat.clone(), 3, 0.03);
  const mesh = new THREE.InstancedMesh(kind === 'palm' ? palmGeometry() : coneTreeGeometry(), mat, spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
  spots.forEach((sp, i) => {
    e.set(0, sp.r || 0, (sp.lean || 0)); q.setFromEuler(e);
    m.compose(p.set(sp.x, world.groundAt(sp.x, sp.z) - 0.1, sp.z), q, s.setScalar(sp.s || 1));
    mesh.setMatrixAt(i, m);
  });
  mesh.castShadow = true; mesh.receiveShadow = true;
  world.scene.add(mesh);
}

/** نقاط عشوائية داخل دائرة على اليابسة. */
function scatter(world, cx, cz, r, n, seed, minH = 1, maxH = 40, gap = 3.2) {
  const rnd = mulberry32(seed), out = [];
  for (let t = 0; t < n * 12 && out.length < n; t++) {
    const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * r;
    const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, h = world.heightAt(x, z);
    if (h < minH || h > maxH) continue;
    if (out.some((o) => Math.hypot(o.x - x, o.z - z) < gap)) continue;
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
  const lbl = sign(world, `منارة ${I.short}${I.open ? '' : '\nقريبًا'}`, I.light.x, y0 + top + 7.5, I.light.z, { scale: 1.9, color: I.open ? '#0b5a31' : '#5a4a32', far: 200 });
  world.colliders.push({ x: I.light.x, z: I.light.z, r: 4 });
  let lit = false;
  return {
    group: g, label: lbl, top: y0 + top,
    setLit(on) {
      lit = on; lamp.material = on ? onMat : offMat; halo.visible = on; beamPivot.visible = on; light.intensity = on ? 160 : 0;
    },
    get lit() { return lit; },
    update(dt, t) { if (lit) { beamPivot.rotation.y = t * 0.8; halo.material.opacity = 0.75 + Math.sin(t * 3) * 0.15; } },
  };
}

// ───────────────────────── ميناء جدة ─────────────────────────
// يُبنى في إحداثيات محلية (الرصيف نحو z السالبة)، ثم يُدار ليتجه غربًا إلى البحر الأحمر.
export function buildPort(world) {
  const G = new THREE.Group();
  G.position.set(PORT.x, 0, PORT.z); G.rotation.y = PORT.rot;
  world.scene.add(G);
  const cs = Math.cos(PORT.rot), sn = Math.sin(PORT.rot);
  const W = (lx, lz) => ({ x: PORT.x + lx * cs + lz * sn, z: PORT.z - lx * sn + lz * cs });
  const col = (lx, lz, o) => { const p = W(lx, lz); world.colliders.push({ ...o, x: p.x, z: p.z, rot: (o.rot || 0) + PORT.rot }); };
  const gy = (lx, lz) => { const p = W(lx, lz); return world.groundAt(p.x, p.z); };
  const b = new Builder();
  const y = PORT.h;
  // الرصيف الخشبي غربًا حتى مرسى السفينة
  const z0 = -(PORT.yardR - 4), z1 = -(PORT.yardR + PORT.pierLen);
  const len = z0 - z1, cz = (z0 + z1) / 2;
  b.box(7, 0.45, len, P.wood, 0, y + 0.2, cz);
  col(0, cz, { hw: 3.8, hd: len / 2 + 0.5 });
  for (let z = z1; z <= z0; z += 1.4) b.box(7.2, 0.1, 0.12, P.woodDark, 0, y + 0.47, z);
  for (let z = z1; z <= z0; z += 6) for (const sx of [-3.4, 3.4]) b.cyl(0.32, 0.32, y + 5, P.woodDark, sx, (y - 5) / 2 + 0.6, z, 8);
  for (const sx of [-3.4, 3.4]) b.cyl(0.36, 0.42, 1.2, 0x3b2a14, sx, y + 1.0, z1 + 1, 8);
  // ساحة الميناء: أرضية حجرية
  b.cyl(20, 21, 0.6, P.stone, 0, y + 0.05, 0, 28);
  // مبانٍ بطابع جدة التاريخية (جدران بيضاء ورواشين خشبية)
  for (const [x, z, w, d, ry] of [[-14, 8, 10, 8, 0.15], [14, 10, 10, 8, -0.2], [-9, 26, 9, 8, 0.1], [12, 27, 8, 8, -0.1]]) {
    const yy = Math.max(y, gy(x, z));
    b.box(w, 7, d, 0xe9dfc9, x, yy + 3.5, z, ry);
    b.box(w + 0.4, 0.5, d + 0.4, 0xb9a98a, x, yy + 7.2, z, ry);
    const fx = Math.sin(ry) * (d / 2 + 0.3), fz = Math.cos(ry) * (d / 2 + 0.3);
    for (const k of [-1, 1]) b.box(w * 0.3, 2.4, 0.6, 0x7a4f2a, x - fx + Math.cos(ry) * k * w * 0.25, yy + 4.6, z - fz - Math.sin(ry) * k * w * 0.25, ry);
    b.box(2, 3.4, 0.3, P.woodDark, x - fx, yy + 1.7, z - fz, ry);
    col(x, z, { hw: w / 2 + 0.5, hd: d / 2 + 0.5, rot: ry });
  }
  // صناديق وبراميل ورافعات
  const rnd = mulberry32(9);
  for (let i = 0; i < 14; i++) {
    const x = -15 + rnd() * 30, z = -16 + rnd() * 6;
    if (Math.abs(x) < 6) continue;
    if (rnd() < 0.5) b.box(1.4, 1.4, 1.4, 0x9a6b3a, x, y + 0.7, z, rnd() * 3); else b.cyl(0.6, 0.6, 1.3, P.flag, x, y + 0.65, z, 10);
  }
  for (const sx of [-12, 12]) { b.box(1, 15, 1, P.coral, sx, y + 7.5, -17); b.box(1, 1, 12, P.coral, sx, y + 15, -21); }
  // سارية علم خضراء
  b.cyl(0.18, 0.22, 16, 0xdedede, 0, y + 8, 12);
  b.sphere(0.35, P.gold, 0, y + 16.2, 12);
  // طاولة الخريطة تحت مظلة
  const tz = -4;
  b.box(12, 1.0, 12, P.woodDark, 0, y + 1.6, tz);
  for (const [sx, sz] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) {
    b.box(0.8, 1.4, 0.8, P.wood, sx, y + 0.9, tz + sz);
    b.cyl(0.35, 0.35, 8, P.wood, sx * 1.5, y + 4, tz + sz * 1.5, 8);
  }
  b.box(18, 0.3, 18, P.sail, 0, y + 8.2, tz);
  b.box(18.4, 0.6, 0.4, P.coral, 0, y + 8.0, tz - 9); b.box(18.4, 0.6, 0.4, P.coral, 0, y + 8.0, tz + 9);
  G.add(b.mesh(MAT.flat));
  col(0, tz, { hw: 6.5, hd: 6.5 });

  // العلم: قماش أخضر يرفرف (بلا كتابة)
  const flagGeo = new THREE.PlaneGeometry(5, 3.2, 10, 4); flagGeo.translate(2.5, 0, 0);
  const flag = new THREE.Mesh(flagGeo, new THREE.MeshStandardMaterial({ color: P.flag, side: THREE.DoubleSide, roughness: 0.8 }));
  flag.position.set(0.2, y + 14.4, 12);
  G.add(flag);
  const fp = flagGeo.attributes.position, base = Float32Array.from(fp.array);
  world.updaters.push((dt, t) => {
    for (let i = 0; i < fp.count; i++) { const x = base[i * 3]; fp.setZ(i, Math.sin(x * 1.3 - t * 4) * 0.25 * (x / 5)); }
    fp.needsUpdate = true; flagGeo.computeVertexNormals();
  });

  // سطح الطاولة: خريطة الدول، والشمال إلى الشمال الحقيقي
  const tex = new THREE.CanvasTexture(world.mapCanvas); tex.colorSpace = THREE.SRGBColorSpace;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 10.6), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }));
  top.rotation.x = -Math.PI / 2; top.rotation.z = -PORT.rot; top.position.set(0, y + 2.12, tz);
  G.add(top);
  const tw = W(0, tz);
  world.mapTable = { x: tw.x, z: tw.z, y: y + 2.12 };
  const lf = W(0, 12);
  sign(world, 'طاولة خريطة الدول', tw.x, y + 10.6, tw.z, { scale: 2 });
  sign(world, 'ميناء جدة الإسلامي', lf.x, y + 18.6, lf.z, { scale: 2.6, color: '#7a3a1c', far: 320 });

  // نافورة الملك فهد: عمود ماء عالٍ في البحر جنوب الميناء
  const fx = PORT.dock.x + 4, fz = PORT.dock.z + 30;
  if (world.heightAt(fx, fz) < -2) {
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.1, 26, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xeef8ff, transparent: true, opacity: 0.55, depthWrite: false }));
    jet.position.set(fx, 13, fz); world.scene.add(jet);
    world.updaters.push((dt, t) => { jet.scale.x = jet.scale.z = 1 + Math.sin(t * 9) * 0.06; });
    world.colliders.push({ x: fx, z: fz, r: 2 });
    sign(world, 'نافورة الملك فهد', fx, 30, fz, { scale: 1.6, far: 220 });
  }
  // الناس في الميناء
  for (let k = 0; k < 14; k++) {
    const lx = -14 + (k % 7) * 4.5, lz = k < 7 ? -11 : 17;
    const p = W(lx, lz);
    world.people.add({ x: p.x, z: p.z, kind: k % 3 ? 'man' : 'woman', r: 1.5 + (k % 4) * 0.7, w: k % 2 ? 0.4 : -0.35 });
  }
  plantPalms(world, scatter(world, PORT.x + 20, PORT.z, 30, 16, 31, 1.2, 14).filter((p) => Math.hypot(p.x - PORT.x, p.z - PORT.z) > 22));
}

// ───────────────────────── مبانٍ عامة ─────────────────────────
/** مدينة: مبانٍ متفرقة على اليابسة. style: 'najd' طيني، 'white' أبيض، 'modern' أبراج. */
function cityBlocks(world, b, cx, cz, R, n, seed, style = 'white', avoid = []) {
  const rnd = mulberry32(seed);
  const cols = { najd: [0xc8a06e, 0xd2ae7c, 0xb98f5e], white: [0xf2ede2, 0xe7dfcf, 0xd9d0bd], modern: [0xcfdde4, 0xb9cdd8, 0xe6e1d4] }[style];
  for (let k = 0, t = 0; k < n && t < n * 8; t++) {
    const a = rnd() * 6.28, d = 3 + Math.sqrt(rnd()) * R, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    if (avoid.some((p) => Math.hypot(p.x - x, p.z - z) < p.r) || kept(world, x, z)) continue;
    const tall = style === 'modern' && rnd() < 0.35;
    const w = tall ? 2.6 + rnd() * 1.8 : 2.4 + rnd() * 2.6, h = tall ? 9 + rnd() * 14 : 2.4 + rnd() * 3.2;
    // المبنى على أرض شبه مستوية فقط، وقاعدته عند أخفض زواياه
    const hs = [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sz]) => world.heightAt(x + sx * w * 0.55, z + sz * w * 0.55));
    const lo = Math.min(...hs), hi = Math.max(...hs);
    if (lo < 0.6 || hi - lo > 1.6) continue;
    const h0 = hi;
    const c = cols[Math.floor(rnd() * cols.length)];
    b.box(w, h + (hi - lo) + 0.4, w * (0.8 + rnd() * 0.4), c, x, (lo - 0.4 + h0 + h) / 2, z, rnd() * 0.4);
    b.box(w + 0.2, 0.3, w + 0.2, 0xa88c5c, x, h0 + h - 0.2 + 0.15, z, 0);
    if (tall) b.box(w * 0.8, h * 0.06, w * 0.8, 0x6f8fa0, x, h0 + h * 0.7, z, 0);
    world.colliders.push({ x, z, r: w * 0.6 });
    k++;
  }
}
function fort(b, x, y, z, s = 1, c = P.mud) {
  b.box(10 * s, 6 * s, 10 * s, c, x, y + 3 * s, z);
  for (const [sx, sz] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) { b.cyl(1.6 * s, 1.9 * s, 8.5 * s, 0xc59a68, x + sx * s, y + 4.25 * s, z + sz * s, 12); b.cyl(1.7 * s, 1.7 * s, 0.5 * s, 0xa77c4c, x + sx * s, y + 8.6 * s, z + sz * s, 12); }
  for (let k = -3; k <= 3; k++) { b.box(0.7 * s, 0.9 * s, 0.3 * s, 0xa77c4c, x + k * 1.3 * s, y + 6.4 * s, z - 5 * s); b.box(0.7 * s, 0.9 * s, 0.3 * s, 0xa77c4c, x + k * 1.3 * s, y + 6.4 * s, z + 5 * s); }
  b.box(2.2 * s, 3.6 * s, 0.4 * s, P.woodDark, x, y + 1.8 * s, z + 5.1 * s);
}

/** مسجد مدينة على أرض شبه مستوية فقط؛ يعيد منطقة التجنب أو null. */
function cityMosque(world, x, z, s, style) {
  const R = 7 * s;
  if (kept(world, x, z)) return null;
  let lo = Infinity, hi = -Infinity;
  for (let a = 0; a < 6.28; a += 0.5) for (const r of [0, R * 0.5, R]) { const h = world.heightAt(x + Math.cos(a) * r, z + Math.sin(a) * r); lo = Math.min(lo, h); hi = Math.max(hi, h); }
  if (lo < 0.6 || hi - lo > 2.2) return null;
  const pb = new Builder();
  pb.box(R * 2, hi - lo + 0.6, R * 2, 0xd8ccb0, x, (lo - 0.6 + hi) / 2, z);
  world.scene.add(pb.mesh(MAT.flat));
  const r = mosqueStyled(world, x, z, hi, s, style).r;
  return { x, z, r };
}

// ───────────────────────── المملكة العربية السعودية ─────────────────────────
export function buildSaudi(world) {
  const b = new Builder();
  const gy = (x, z) => world.groundAt(x, z);
  const { riyadh, masmak, diriyah, qassim } = WASAT;

  // ── الرياض: برج المملكة وأبراج، وقصر المصمك، والدرعية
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
    sign(world, 'برج المملكة', x, y + H + 4, z, { scale: 1.6 });
    const imt = cityMosque(world, masmak.x + 10, masmak.z + 2, 0.85, 'najd');
    if (imt) sign(world, 'جامع الإمام تركي بن عبدالله', imt.x, gy(imt.x, imt.z) + 14, imt.z, { scale: 1.2, far: 160 });
    cityBlocks(world, b, riyadh.x + 4, riyadh.z + 4, 22, 34, 101, 'modern', [{ x, z, r: 6 }, { x: masmak.x, z: masmak.z, r: 9 }, { x: diriyah.x, z: diriyah.z, r: 9 }, ...(imt ? [imt] : [])]);
    const my = gy(masmak.x, masmak.z);
    fort(b, masmak.x, my, masmak.z, 0.8);
    world.colliders.push({ x: masmak.x, z: masmak.z, hw: 5.5, hd: 5.5 });
    sign(world, 'قصر المصمك', masmak.x, my + 10, masmak.z, { scale: 1.4 });
    const rnd = mulberry32(44);
    for (let i = 0; i < 9; i++) {
      const hx = diriyah.x - 6 + rnd() * 12, hz = diriyah.z - 7 + rnd() * 14, hy = gy(hx, hz), w = 3 + rnd() * 2.5, h = 3 + rnd() * 3.5;
      b.box(w, h, w * (0.8 + rnd() * 0.4), 0xc8a06e, hx, hy + h / 2, hz, rnd() * 0.3);
      b.box(w + 0.2, 0.35, w + 0.2, 0xa77c4c, hx, hy + h + 0.1, hz, 0);
    }
    sign(world, 'الدرعية — حي الطريف', diriyah.x, gy(diriyah.x, diriyah.z) + 10, diriyah.z, { scale: 1.4 });
    world.people.crowd(riyadh.x, riyadh.z + 6, 20, 30, 5);
  }

  // ── مكة المكرمة: المسجد الحرام والكعبة المشرفة وبرج الساعة
  {
    const { x, z } = POI.makkah, y = gy(x, z);
    const haram = buildHaram(world, x, z, y);
    // برج الساعة جنوب المسجد
    const tx = x, tz = z + 31, ty = gy(tx, tz);
    b.box(9, 14, 9, 0xd8cfbf, tx, ty + 7, tz);
    b.box(5, 30, 5, 0xe2d9c8, tx, ty + 15, tz);
    b.box(5.6, 5.6, 5.6, 0xcfc4ae, tx, ty + 30, tz);
    for (const [ox, oz, ry] of [[0, -2.82, Math.PI], [0, 2.82, 0], [2.82, 0, Math.PI / 2], [-2.82, 0, -Math.PI / 2]]) {
      b.add(new THREE.CircleGeometry(2.3, 24), 0xf6f2e6, tx + ox, ty + 30, tz + oz, 0, ry, 0);
      b.add(new THREE.RingGeometry(2.0, 2.3, 24), 0x2f7d4a, tx + ox * 1.005, ty + 30, tz + oz * 1.005, 0, ry, 0);
    }
    b.cyl(1.4, 2.4, 4, 0xd9b55a, tx, ty + 34.8, tz, 10);
    b.cyl(0.25, 0.4, 6, 0xd9b55a, tx, ty + 39.8, tz, 8);
    b.torus(0.9, 0.18, 0xe8c35a, tx, ty + 43.6, tz, 0, 20, Math.PI * 1.4, 0, Math.PI * 0.3);
    world.colliders.push({ x: tx, z: tz, hw: 5, hd: 5 });
    sign(world, 'برج الساعة', tx, ty + 47, tz, { scale: 1.4 });
    cityBlocks(world, b, x, z, 30, 28, 103, 'white', [{ x, z, r: haram.r + 2 }, { x: tx, z: tz, r: 8 }, { x: PORT.x, z: PORT.z, r: 26 }]);
    // الكعبة المشرفة
    const kt = kiswahTexture(true); kt.colorSpace = THREE.SRGBColorSpace;
    const km = new THREE.MeshStandardMaterial({ map: kt, roughness: 0.85 }), blk = new THREE.MeshStandardMaterial({ color: 0x0b0b0e, roughness: 0.9 });
    const kb = new THREE.Mesh(new THREE.BoxGeometry(3.6, 4.2, 3.2), [km, km, blk, blk, km, km]);
    kb.position.set(x, y + 2.45, z); kb.castShadow = true; world.scene.add(kb);
    world.colliders.push({ x, z, hw: 2.2, hd: 2 });
    sign(world, 'المسجد الحرام — الكعبة المشرفة', x, y + 30, z, { scale: 1.8, color: '#0b5a31', far: 320 });
    // الطائفون حول الكعبة (عكس عقارب الساعة)
    for (let k = 0; k < 70; k++) {
      const r = 3.6 + (k % 7) * 1.25;
      world.people.add({ x, z, y: y + 0.35, kind: 'pilgrim', r, w: 0.38 / (1 + r * 0.06), a0: (k / 70) * 6.28 * 3.1 });
    }
  }

  // ── المدينة المنورة: المسجد النبوي والقبة الخضراء
  {
    const { x, z } = POI.madinah, y = gy(x, z);
    const nab = buildNabawi(world, x, z, y);
    sign(world, 'المسجد النبوي — المدينة المنورة', x, y + 28, z, { scale: 1.8, color: '#0b5a31', far: 320 });
    cityBlocks(world, b, x, z, 30, 30, 104, 'white', [{ x, z, r: nab.r + 1 }]);
    world.people.crowd(x, z + 19, 12, 30, 6);
    world.people.crowd(x, z - 19, 10, 20, 16);
    plantPalms(world, scatter(world, x - 14, z + 30, 12, 18, 71, 1, 40));
  }

  // ── مدن المملكة الأخرى: مبانٍ ولافتة وناس
  const styled = { 'الدمام': 'modern', 'الجبيل': 'modern', 'جدة': 'modern', 'الأحساء': 'najd', 'بريدة': 'najd', 'حائل': 'najd', 'سكاكا': 'najd', 'عرعر': 'najd', 'نجران': 'najd' };
  for (const c of GEO.cities) {
    if (['الرياض', 'مكة المكرمة', 'المدينة المنورة'].includes(c.name)) continue;
    const jed = c.name === 'جدة';
    const cx = jed ? c.x + 12 : c.x, cz = jed ? c.z + 22 : c.z;
    const av = [{ x: PORT.x, z: PORT.z, r: 24 }, { x: POI.makkah.x, z: POI.makkah.z, r: 27 }];
    if (jed) { // جدة: مدينتها هي الميناء وما حوله
      sign(world, c.name, PORT.x + 6, PORT.h + 15, PORT.z + 14, { scale: 1.6, color: '#4a2a14', far: 240 });
      continue;
    }
    const ms = cityMosque(world, cx + 3, cz - 3, 0.6, styled[c.name] === 'najd' ? 'najd' : 'gulf');
    if (ms) av.push(ms);
    cityBlocks(world, b, cx, cz, c.kind === 'major' ? 14 : 9, c.kind === 'major' ? 18 : 9, 200 + Math.round(c.x), styled[c.name] || 'white', av);
    sign(world, c.name, cx, gy(cx, cz) + 12, cz, { scale: 1.6, color: '#4a2a14', far: 240 });
    world.people.crowd(cx, cz, 10, c.kind === 'major' ? 12 : 6, Math.round(c.z));
  }
  // أبها: بيوت حجرية بأشرطة بيضاء
  for (let k = 0; k < 6; k++) { const x = POI.abha.x - 8 + k * 3, z = POI.abha.z + 6, y = gy(x, z); b.box(2.4, 6, 2.4, 0x9a7a5a, x, y + 3, z); for (let s = 0; s < 4; s++) b.box(2.5, 0.25, 2.5, 0xf2ede2, x, y + 1.2 + s * 1.4, z); }
  world.scene.add(b.mesh(MAT.flat));

  // ── النخيل والواحات وأشجار الجنوب
  const ahsa = GEO.cities.find((c) => c.name === 'الأحساء');
  plantPalms(world, [...scatter(world, qassim.x, qassim.z, 14, 40, 7, 1.2, 30), ...scatter(world, ahsa.x, ahsa.z, 12, 30, 8, 1, 30), ...scatter(world, riyadh.x - 20, riyadh.z, 8, 10, 9, 1, 30)]);
  plantPalms(world, scatter(world, POI.abha.x, POI.abha.z, 18, 26, 33, 8, 40), 'cone');

  // ── أسماء المناطق الإدارية الثلاث عشرة وحدودها
  for (const R of GEO.regions) sign(world, R.name, R.x, gy(R.x, R.z) + 26, R.z, { scale: 2.1, color: '#8a3a22', bg: 'rgba(253,246,227,.82)', far: 380 });
  buildRegionBorders(world);
  const lbl = (t, x, z, dy = 9) => sign(world, t, x, gy(x, z) + dy, z, { scale: 1.5, far: 220 });
  lbl('جبال طويق', WASAT.tuwaiq.x, WASAT.tuwaiq.z, 10);
  lbl('القصيم — نخيل وتمور', qassim.x, qassim.z, 13);
  lbl('صحراء الدهناء', WASAT.dahna.x, WASAT.dahna.z, 8);
  lbl('الربع الخالي', POI.rub.x, POI.rub.z, 10);
  lbl('صحراء النفود', POI.nafud.x, POI.nafud.z, 10);
  lbl('جبال السروات', POI.abha.x - 30, POI.abha.z - 60, 30);
}

/** حدود المناطق الإدارية: شرائط رفيعة متقطعة ممددة على يابسة المملكة فقط. */
function buildRegionBorders(world) {
  const segs = [], seen = new Set();
  for (const R of GEO.regions) for (const r of R.rings) {
    for (let i = 0; i < r.length; i += 2) {
      const j = (i + 2) % r.length, ax = r[i], az = r[i + 1], bx = r[j], bz = r[j + 1];
      const key = [`${Math.round(ax)},${Math.round(az)}`, `${Math.round(bx)},${Math.round(bz)}`].sort().join('|');
      if (seen.has(key)) continue; seen.add(key);
      const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 2.5));
      for (let k = 0; k < n; k++) {
        if (k % 3 === 2) continue; // خط متقطع
        const x0 = ax + ((bx - ax) * k) / n, z0 = az + ((bz - az) * k) / n, x1 = ax + ((bx - ax) * (k + 1)) / n, z1 = az + ((bz - az) * (k + 1)) / n;
        const c0 = countryAt(x0, z0), c1 = countryAt(x1, z1);
        if (!c0 || !c1 || !c0.land || !c1.land || c0.key !== 'sa' || c1.key !== 'sa' || c0.coast < 2 || c1.coast < 2) continue;
        segs.push([x0, z0, x1, z1]);
      }
    }
  }
  const pos = new Float32Array(segs.length * 18), w = 0.45;
  segs.forEach(([x0, z0, x1, z1], i) => {
    const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz) || 1, nx = (-dz / L) * w, nz = (dx / L) * w;
    const y0 = world.heightAt(x0, z0) + 0.35, y1 = world.heightAt(x1, z1) + 0.35;
    pos.set([x0 - nx, y0, z0 - nz, x1 - nx, y1, z1 - nz, x1 + nx, y1, z1 + nz, x0 - nx, y0, z0 - nz, x1 + nx, y1, z1 + nz, x0 + nx, y0, z0 + nz], i * 18);
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  world.scene.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xb0452a, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })));
}

// ───────────────────────── عواصم الدول ─────────────────────────
export function buildCapitals(world) {
  const b = new Builder();
  const gy = (x, z) => world.groundAt(x, z);
  for (const c of GEO.countries) {
    if (c.key === 'sa') continue;
    const { x, z, name } = c.capital, y = Math.max(0.6, gy(x, z));
    const style = { ye: 'najd', ae: 'modern', qa: 'modern', bh: 'modern', kw: 'modern' }[c.key] || 'white';
    const small = ['bh', 'qa', 'lb', 'kw'].includes(c.key);
    const avoid = [];
    // معلم مميز لكل عاصمة
    switch (c.key) {
      case 'eg': { // أهرامات الجيزة غرب القاهرة، وجامع محمد علي بالقلعة
        for (const [ox, oz, s] of [[-17, 6, 1], [-23, 11, 0.85], [-28, 15, 0.55]]) {
          const px = x + ox, pz = z + oz, py = gy(px, pz);
          b.add(new THREE.ConeGeometry(7 * s, 9 * s, 4), 0xd9b77a, px, py + 4.5 * s, pz, 0, Math.PI / 4, 0);
          world.colliders.push({ x: px, z: pz, r: 5 * s });
        }
        sign(world, 'أهرامات الجيزة', x - 22, gy(x - 22, z + 10) + 14, z + 10, { scale: 1.5, far: 260 });
        const ma = buildMuhammadAli(world, x + 2, z - 1, y);
        sign(world, 'جامع محمد علي — قلعة صلاح الدين', x + 2, y + 25, z - 1, { scale: 1.3, color: '#0b5a31', far: 240 });
        avoid.push({ x: x - 22, z: z + 10, r: 14 }, { x: x + 2, z: z - 1, r: ma.r });
        break;
      }
      case 'ps': { // المسجد الأقصى المبارك
        const aq = buildAqsa(world, x, z, y);
        sign(world, 'المسجد الأقصى المبارك', x, y + 21, z + 2, { scale: 1.7, color: '#0b5a31', far: 300 });
        sign(world, 'قبة الصخرة', aq.dome.x, aq.dome.y + 4, aq.dome.z, { scale: 1.2, far: 150 });
        sign(world, 'المصلى القبلي', aq.qibli.x, y + 10, aq.qibli.z, { scale: 1.1, far: 120 });
        avoid.push({ x, z, r: aq.r });
        break;
      }
      case 'kw': { // أبراج الكويت والمسجد الكبير
        for (const [ox, h, r] of [[0, 18, 2.2], [3.2, 13, 1.6], [-2.6, 9, 0]]) {
          b.cyl(0.25, 0.7, h, 0xe6e6e6, x + ox, y + h / 2, z + 6, 10);
          if (r) b.sphere(r, 0x2b7fa6, x + ox, y + h * 0.62, z + 6, 1, 1, 1, 16, 12);
        }
        world.colliders.push({ x, z: z + 6, r: 4 });
        sign(world, 'أبراج الكويت', x, y + 22, z + 6, { scale: 1.4, far: 220 });
        const gm = mosqueStyled(world, x - 3, z - 4, y, 0.7, 'gulf');
        avoid.push({ x, z: z + 6, r: 5 }, { x: x - 3, z: z - 4, r: gm.r });
        break;
      }
      case 'ae': { // جامع الشيخ زايد الكبير
        const zy = buildZayed(world, x, z, y);
        sign(world, 'جامع الشيخ زايد الكبير', x, y + 26, z, { scale: 1.5, color: '#0b5a31', far: 260 });
        avoid.push({ x, z, r: zy.r });
        break;
      }
      case 'om': { const fy = gy(x + 7, z); fort(b, x + 7, fy, z, 0.7); world.colliders.push({ x: x + 7, z, hw: 4.5, hd: 4.5 });
        const sq = mosqueStyled(world, x - 3, z + 2, y, 0.75, 'gold');
        sign(world, 'جامع السلطان قابوس', x - 3, y + 16, z + 2, { scale: 1.2, far: 200 });
        avoid.push({ x: x + 7, z, r: 8 }, { x: x - 3, z: z + 2, r: sq.r }); break; }
      case 'ye': { for (let k = 0; k < 7; k++) { // بيوت صنعاء البرجية
        const hx = x - 9 + (k % 4) * 4, hz = z + 4 + Math.floor(k / 4) * 5, hy = gy(hx, hz), h = 6 + (k % 3) * 2;
        b.box(3, h, 3, 0x8a5a3a, hx, hy + h / 2, hz);
        for (let s = 1; s < h / 1.6; s++) b.box(3.1, 0.18, 3.1, 0xf4efe3, hx, hy + s * 1.6, hz);
        world.colliders.push({ x: hx, z: hz, r: 2.2 });
      }
        const gm = mosqueStyled(world, x + 3, z - 4, y, 0.7, 'najd');
        sign(world, 'الجامع الكبير بصنعاء', x + 3, y + 14, z - 4, { scale: 1.1, far: 180 });
        avoid.push({ x, z: z + 6, r: 9 }, { x: x + 3, z: z - 4, r: gm.r }); break; }
      case 'sy': { // الجامع الأموي
        const um = buildUmayyad(world, x, z, y);
        sign(world, 'الجامع الأموي', x, y + 20, z, { scale: 1.4, color: '#0b5a31', far: 240 });
        avoid.push({ x, z, r: um.r });
        break;
      }
      case 'jo': { for (let k = 0; k < 6; k++) b.cyl(0.45, 0.5, 6, 0xd7c49f, x - 5 + k * 1.8, gy(x - 5 + k * 1.8, z + 7) + 3, z + 7, 10); // أعمدة جبل القلعة
        sign(world, 'جبل القلعة', x, y + 10, z + 7, { scale: 1.2, far: 180 });
        const ka = mosqueStyled(world, x + 1, z - 4, y, 0.7, 'blue');
        sign(world, 'مسجد الملك عبدالله الأول', x + 1, y + 15, z - 4, { scale: 1.1, far: 180 });
        avoid.push({ x, z: z + 7, r: 7 }, { x: x + 1, z: z - 4, r: ka.r }); break; }
      case 'iq': { const ad = buildAdhamiya(world, x, z, y);
        sign(world, 'جامع الإمام الأعظم', x, y + 17, z, { scale: 1.2, far: 200 });
        avoid.push({ x, z, r: ad.r }); break; }
      case 'lb': { const am = mosqueStyled(world, x, z, y, 0.65, 'ottoman');
        sign(world, 'جامع محمد الأمين', x, y + 15, z, { scale: 1.1, far: 180 });
        avoid.push({ x, z, r: am.r }); break; }
      case 'bh': { const fa = mosqueStyled(world, x, z, y, 0.65, 'gulf');
        sign(world, 'جامع الفاتح', x, y + 15, z, { scale: 1.1, far: 180 });
        avoid.push({ x, z, r: fa.r }); break; }
      case 'qa': { const qm = mosqueStyled(world, x, z, y, 0.65, 'najd');
        sign(world, 'جامع الإمام محمد بن عبدالوهاب', x, y + 15, z, { scale: 1.1, far: 180 });
        avoid.push({ x, z, r: qm.r }); break; }
      default: { const dm = mosqueStyled(world, x, z, y, small ? 0.6 : 0.8, 'gulf'); avoid.push({ x, z, r: dm.r }); }
    }
    cityBlocks(world, b, x, z, small ? 10 : 16, small ? 12 : 20, 500 + Math.round(x), style, avoid);
    sign(world, `${name}\nعاصمة ${c.name}`, x, y + 24, z, { scale: 2.1, color: '#7a3a1c', far: 330 });
    world.people.crowd(x, z, small ? 9 : 14, small ? 12 : 20, Math.round(z));
    plantPalms(world, scatter(world, x, z, small ? 10 : 16, small ? 6 : 10, Math.round(x * 3), 0.8, 20, 4).filter((p) => !avoid.some((a) => Math.hypot(a.x - p.x, a.z - p.z) < a.r)));
  }
  world.scene.add(b.mesh(MAT.flat));
  // نخيل على ضفاف دجلة والفرات والنيل، وأرز لبنان
  const river = [];
  for (const f of GEO.features) {
    if (f.type !== 'river') continue;
    const p = f.pts;
    for (let i = 0; i + 3 < p.length; i += 2) for (let t = 0; t < 1; t += 0.12) {
      const x = p[i] + (p[i + 2] - p[i]) * t, z = p[i + 1] + (p[i + 3] - p[i + 1]) * t;
      for (const s of [-1, 1]) { const px = x + s * 3.5, pz = z + s * 2; if (world.heightAt(px, pz) > 0.5) river.push({ x: px, z: pz, r: x, s: 0.8 }); }
    }
  }
  plantPalms(world, river);
  const lb = GEO.countries.find((c) => c.key === 'lb').capital;
  plantPalms(world, scatter(world, lb.x + 10, lb.z, 16, 22, 61, 3, 40, 3), 'cone');
}

/** أسماء الدول فوق كل جزيرة (تظهر من بعيد). */
export function buildCountryNames(world) {
  for (const I of ISLANDS) {
    const y = world.groundAt(I.x, I.z);
    sign(world, `${I.icon} ${I.name}${I.open ? '' : ' — قريبًا'}`, I.x, Math.max(y, 2) + (I.id === 'sa' ? 70 : 42), I.z, { scale: I.id === 'sa' ? 4.2 : 3.2, color: I.open ? '#0b5a31' : '#3b2a14', far: 900 });
  }
}
