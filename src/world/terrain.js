import * as THREE from 'three';
import { fbm, smoothstep, clamp } from '../core/utils.js';
import { GEO } from './geo-data.js';
import { PORT, PADS } from './layout.js';
import { grainTexture } from '../core/builder.js';
import { PACK } from '../pack/config.js';

// عالم «سفينة الدول»: كل دولة جزيرة بشكلها الحقيقي (من Natural Earth).
// تُرسم الدول على شبكة، ثم يُحسب بُعد كل خلية عن الساحل، فتنتج منه
// الشواطئ وقاع البحر، وتضاف الجبال والكثبان والواحات في مواضعها الحقيقية.
const B = GEO.bounds, MARGIN = 80;
const SIZE = Math.ceil(Math.max(B.maxX - B.minX, B.maxZ - B.minZ) + MARGIN * 2);
export const T = { size: SIZE, cx: (B.minX + B.maxX) / 2, cz: (B.minZ + B.maxZ) / 2, seg: Math.round(SIZE / 4) };
const N = T.seg + 1;
const CELL = T.size / T.seg;
const X0 = T.cx - T.size / 2;
const Z0 = T.cz - T.size / 2;
export const COUNTRY_KEYS = GEO.countries.map((c) => c.key);
let H = null, LAB = null, DIST = null;

/** تعبئة مضلعات الدول على الشبكة بطريقة خط المسح. */
function rasterize() {
  const lab = new Int8Array(N * N).fill(-1);
  const xs = [];
  GEO.countries.forEach((C, ci) => {
    for (const r of C.rings) {
      const n = r.length / 2;
      let zmin = Infinity, zmax = -Infinity;
      for (let i = 1; i < r.length; i += 2) { zmin = Math.min(zmin, r[i]); zmax = Math.max(zmax, r[i]); }
      const j0 = Math.max(0, Math.ceil((zmin - Z0) / CELL)), j1 = Math.min(N - 1, Math.floor((zmax - Z0) / CELL));
      for (let j = j0; j <= j1; j++) {
        const z = Z0 + j * CELL;
        xs.length = 0;
        for (let a = 0, b = n - 1; a < n; b = a++) {
          const za = r[a * 2 + 1], zb = r[b * 2 + 1];
          if ((za > z) !== (zb > z)) xs.push(r[a * 2] + ((z - za) / (zb - za)) * (r[b * 2] - r[a * 2]));
        }
        xs.sort((p, q) => p - q);
        for (let k = 0; k + 1 < xs.length; k += 2) {
          const i0 = Math.max(0, Math.ceil((xs[k] - X0) / CELL)), i1 = Math.min(N - 1, Math.floor((xs[k + 1] - X0) / CELL));
          for (let i = i0; i <= i1; i++) lab[j * N + i] = ci;
        }
      }
    }
  });
  // ساحة الميناء: يابسة مضمونة حول مركزه
  const sa = COUNTRY_KEYS.indexOf('sa');
  const pr = Math.ceil(PORT.yardR / CELL);
  const pi = Math.round((PORT.x - X0) / CELL), pj = Math.round((PORT.z - Z0) / CELL);
  for (let j = -pr; j <= pr; j++) for (let i = -pr; i <= pr; i++) if (i * i + j * j <= pr * pr) lab[(pj + j) * N + pi + i] = sa;
  // أرضيات المعالم: يابسة مضمونة
  for (const P of PADS) {
    const ci = COUNTRY_KEYS.indexOf(P.key), rr = Math.ceil((P.r + 5) / CELL);
    const qi = Math.round((P.x - X0) / CELL), qj = Math.round((P.z - Z0) / CELL);
    for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) if (i * i + j * j <= rr * rr) lab[(qj + j) * N + qi + i] = ci;
  }
  return lab;
}

/** مسافة شطفية (chamfer) ثنائية الاتجاه، مع تمرير وسم أقرب دولة إلى خلايا البحر. */
function distanceField(lab) {
  const INF = 1e9, din = new Float32Array(N * N), dout = new Float32Array(N * N), near = new Int8Array(lab);
  for (let k = 0; k < N * N; k++) { din[k] = lab[k] >= 0 ? INF : 0; dout[k] = lab[k] >= 0 ? 0 : INF; }
  const D = 1.4142;
  const pass = (d, lbl) => {
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = j * N + i; let v = d[k];
      if (v === 0) continue;
      const tryN = (kk, w) => { if (d[kk] + w < v) { v = d[kk] + w; if (lbl) near[k] = near[kk]; } };
      if (i > 0) tryN(k - 1, 1);
      if (j > 0) { tryN(k - N, 1); if (i > 0) tryN(k - N - 1, D); if (i < N - 1) tryN(k - N + 1, D); }
      d[k] = v;
    }
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) {
      const k = j * N + i; let v = d[k];
      if (v === 0) continue;
      const tryN = (kk, w) => { if (d[kk] + w < v) { v = d[kk] + w; if (lbl) near[k] = near[kk]; } };
      if (i < N - 1) tryN(k + 1, 1);
      if (j < N - 1) { tryN(k + N, 1); if (i < N - 1) tryN(k + N + 1, D); if (i > 0) tryN(k + N - 1, D); }
      d[k] = v;
    }
  };
  pass(din, false); pass(dout, true);
  const dist = new Float32Array(N * N);
  for (let k = 0; k < N * N; k++) dist[k] = lab[k] >= 0 ? din[k] * CELL : -dout[k] * CELL;
  return { dist, near };
}

// ───── ملامح التضاريس ─────
const FEAT = GEO.features.map((f) => {
  const p = f.pts; let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); }
  const pad = f.w * (f.type === 'ridge' ? 2.8 : 2.2);
  return { ...f, ci: COUNTRY_KEYS.indexOf(f.c), bb: [x0 - pad, x1 + pad, z0 - pad, z1 + pad] };
});
function distPoly(p, x, z) {
  if (p.length === 2) return Math.hypot(x - p[0], z - p[1]);
  let best = Infinity;
  for (let i = 0; i + 3 < p.length; i += 2) {
    const ax = p[i], az = p[i + 1], dx = p[i + 2] - ax, dz = p[i + 3] - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1);
    best = Math.min(best, Math.hypot(x - ax - t * dx, z - az - t * dz));
  }
  return best;
}
/** قيم الملامح عند نقطة: ارتفاع الجبال، وشدة الكثبان، والخضرة، والأنهار. */
function features(x, z, ci, out) {
  out.ridge = 0; out.dune = 0; out.green = 0; out.river = 0;
  for (const f of FEAT) {
    if (f.ci !== ci || x < f.bb[0] || x > f.bb[1] || z < f.bb[2] || z > f.bb[3]) continue;
    const d = distPoly(f.pts, x, z);
    switch (f.type) {
      case 'ridge': out.ridge += f.h * (1 - smoothstep(0, f.w * 2.6, d)) ** 1.6; break;
      case 'dunes': case 'band': out.dune = Math.max(out.dune, 1 - smoothstep(f.w * 0.55, f.w, d)); break;
      case 'green': out.green = Math.max(out.green, 1 - smoothstep(f.w * 0.5, f.w, d)); break;
      case 'river': out.river = Math.max(out.river, 1 - smoothstep(f.w * 0.3, f.w * 1.6, d)); break;
    }
  }
  return out;
}
const _f = {};
// هضبة داخلية لكل دولة (أعلى ارتفاع تبلغه بعيدًا عن الساحل)
const PLATEAU = { sa: 7, ye: 5, om: 3, ae: 1.5, qa: 1, bh: 0.6, kw: 1, iq: 2.5, sy: 5, lb: 5, jo: 6, ps: 4, eg: 3 };

function rawHeight(x, z, k) {
  const d = DIST[k];
  if (d <= 0) return -1.1 - smoothstep(0, 18, -d) * 9.5;
  const ci = LAB[k], key = COUNTRY_KEYS[ci];
  let h = 0.35 + 2.4 * smoothstep(0, 24, d);
  h += (PLATEAU[key] || 2) * smoothstep(10, 160, d);
  h += fbm(x * 0.02, z * 0.02, 3, 5) * 0.9 * smoothstep(4, 20, d);
  features(x, z, ci, _f);
  if (_f.ridge > 0) h += _f.ridge * (0.7 + 0.55 * Math.max(0, fbm(x * 0.035, z * 0.035, 4, 11) + 0.3)) * smoothstep(1, 9, d);
  if (_f.dune > 0) h += _f.dune * 2.2 * Math.abs(Math.sin(x * 0.16 + Math.sin(z * 0.045) * 2.2)) * smoothstep(3, 14, d);
  if (_f.river > 0) h = Math.max(0.3, h - _f.river * 1.6);
  // تسطيح ساحة الميناء
  const dp = Math.hypot(x - PORT.x, z - PORT.z), wp = 1 - smoothstep(PORT.yardR - 4, PORT.yardR + 10, dp);
  if (wp > 0) h = h + (PORT.h - h) * wp;
  for (const P of PADS) {
    const dd = Math.hypot(x - P.x, z - P.z);
    if (dd < P.r + 12) { const w = 1 - smoothstep(P.r * 0.8, P.r + 12, dd); h = h + (P.h - h) * w; }
  }
  return h;
}

export function buildHeights() {
  LAB = rasterize();
  const df = distanceField(LAB);
  DIST = df.dist; NEAR = df.near;
  H = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = rawHeight(X0 + i * CELL, Z0 + j * CELL, j * N + i);
}
let NEAR = null;

export function heightAt(x, z) {
  const fx = (x - X0) / CELL, fz = (z - Z0) / CELL;
  if (fx < 0 || fz < 0 || fx >= N - 1 || fz >= N - 1) return -12;
  const i = Math.floor(fx), j = Math.floor(fz);
  const u = fx - i, v = fz - j;
  const a = H[j * N + i], b = H[j * N + i + 1], c = H[(j + 1) * N + i], d = H[(j + 1) * N + i + 1];
  return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
}

export function slopeAt(x, z) {
  const e = 2;
  return Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
}

/** الدولة عند نقطة أو أقرب دولة إليها: { key, land, coast } (coast: المسافة عن الساحل بالأمتار، موجبة على اليابسة). */
export function countryAt(x, z) {
  const i = Math.round((x - X0) / CELL), j = Math.round((z - Z0) / CELL);
  if (i < 0 || j < 0 || i >= N || j >= N) return null;
  const k = j * N + i, ci = LAB[k] >= 0 ? LAB[k] : NEAR[k];
  if (ci < 0) return null;
  return { key: COUNTRY_KEYS[ci], land: LAB[k] >= 0, coast: DIST[k] };
}

const COL = Object.fromEntries(Object.entries(PACK.palette.terrain).map(([k, v]) => [k, new THREE.Color(v)]));
const _g = new THREE.Color();
const LEVANT = new Set(['lb', 'sy', 'ps']);

function terrainColorK(x, z, h, slope, k, out) {
  const ci = LAB[k];
  if (ci < 0) { out.copy(COL.sandWet); return out; }
  const key = COUNTRY_KEYS[ci];
  const n = clamp(fbm(x * 0.02, z * 0.02, 2, 7) * 0.9 + 0.5, 0, 1);
  features(x, z, ci, _f);
  out.copy(COL.desert).lerp(COL.plateau, n * 0.6);
  if (key === 'sa') out.lerp(COL.plateau, smoothstep(40, 160, DIST[k]) * 0.5);
  if (_f.dune > 0) out.lerp(COL.dune, _f.dune * 0.85);
  _g.copy(COL.grassA).lerp(COL.grassB, n);
  let green = Math.max(_f.green * 0.85, _f.river);
  if (LEVANT.has(key)) green = Math.max(green, 0.55 * smoothstep(1, 4, h) * (0.6 + 0.4 * n));
  if (key === 'ye' || key === 'sa') green = Math.max(green, 0.5 * smoothstep(14, 22, h) * (1 - smoothstep(28, 36, h)) * n);
  out.lerp(_g, green);
  out.lerp(COL.rock, smoothstep(12, 26, h) * 0.55);
  out.lerp(COL.sand, 1 - smoothstep(0.8, 2.4, h));
  if (h < 0.5) out.lerp(COL.sandWet, 1 - smoothstep(-0.8, 0.5, h));
  out.lerp(COL.rock, smoothstep(0.55, 0.95, slope) * 0.85);
  out.multiplyScalar(0.94 + 0.28 * fbm(x * 0.12, z * 0.12, 2, 3));
  return out;
}

export function buildTerrainMesh() {
  const geo = new THREE.PlaneGeometry(T.size, T.size, T.seg, T.seg);
  geo.rotateX(-Math.PI / 2);
  geo.translate(T.cx, 0, T.cz);
  const pos = geo.attributes.position, idx = new Int32Array(pos.count);
  for (let k = 0; k < pos.count; k++) {
    const i = Math.round((pos.getX(k) - X0) / CELL), j = Math.round((pos.getZ(k) - Z0) / CELL);
    idx[k] = j * N + i;
    pos.setY(k, H[idx[k]]);
  }
  geo.computeVertexNormals();
  const nor = geo.attributes.normal;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let k = 0; k < pos.count; k++) {
    const ny = Math.max(nor.getY(k), 0.05);
    const slope = Math.sqrt(Math.max(0, 1 - ny * ny)) / ny;
    terrainColorK(pos.getX(k), pos.getZ(k), pos.getY(k), slope, idx[k], c);
    col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, map: grainTexture() });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  return mesh;
}

export function buildWater(skyU) {
  const data = new Uint8Array(N * N);
  for (let k = 0; k < N * N; k++) data[k] = clamp((H[k] + 10) / 20, 0, 1) * 255;
  const tex = new THREE.DataTexture(data, N, N, THREE.RedFormat, THREE.UnsignedByteType);
  tex.minFilter = tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: skyU.uTime, uDepth: { value: tex }, uMap: { value: new THREE.Vector4(X0, Z0, CELL, N) },
      uSunDir: skyU.uLightDir, uSunColor: skyU.uSunColor, uZenith: skyU.uZenith, uHorizon: skyU.uHorizon,
      uFogColor: skyU.uFogColor, uFog: skyU.uFog, uDay: skyU.uDay,
    },
    vertexShader: /* glsl */`
      varying vec3 vWorld;
      void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWorld = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: /* glsl */`
      uniform float uTime; uniform sampler2D uDepth; uniform vec4 uMap;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uZenith; uniform vec3 uHorizon;
      uniform vec3 uFogColor; uniform vec2 uFog; uniform float uDay;
      varying vec3 vWorld;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i), hash(i+vec2(1.0,0.0)), f.x), mix(hash(i+vec2(0.0,1.0)), hash(i+vec2(1.0,1.0)), f.x), f.y); }
      float waveH(vec2 p){ float t = uTime;
        return vnoise(p*0.08 + vec2(t*0.20, t*0.13))*0.55 + vnoise(p*0.23 - vec2(t*0.26, -t*0.18))*0.30 + vnoise(p*0.7 + vec2(-t*0.5, t*0.4))*0.15; }
      void main(){
        vec2 p = vWorld.xz;
        vec2 uv = ((p - uMap.xy) / uMap.z + 0.5) / uMap.w;
        float th = texture2D(uDepth, uv).r * 20.0 - 10.0;
        if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) th = -10.0;
        float depth = max(-th, 0.0);
        float dcam = distance(cameraPosition, vWorld);
        float e = 0.7; float h0 = waveH(p);
        float hx = waveH(p + vec2(e, 0.0)) - h0; float hz = waveH(p + vec2(0.0, e)) - h0;
        float att = 1.0 - smoothstep(25.0, 220.0, dcam) * 0.86;
        vec3 N = normalize(vec3(-hx * 1.2 * att, 1.0, -hz * 1.2 * att));
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = 0.045 + 0.7 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 sky = mix(uHorizon, uZenith, pow(clamp(R.y, 0.0, 1.0), 0.55));
        vec3 shallow = vec3(0.08, 0.66, 0.64);
        vec3 deep = vec3(0.02, 0.16, 0.33);
        vec3 body = mix(shallow, deep, smoothstep(0.0, 9.0, depth + h0 - 0.5)) * uDay * uDay;
        vec3 col = mix(body, sky, fres);
        col += uSunColor * pow(max(dot(R, uSunDir), 0.0), 220.0) * 2.5;
        float fn = vnoise(p * 0.9 + uTime * 0.3);
        float surge = depth + (fn - 0.5) * 0.52 + sin(uTime * 1.75 + h0 * 5.0) * 0.19;
        float foam = 1.0 - smoothstep(0.1, 0.57, surge);
        float band = smoothstep(0.78, 1.0, sin(depth * 5.0 + uTime * 1.6 + h0 * 7.0 + fn)) * (1.0 - smoothstep(0.5, 2.6, depth));
        float f = clamp(foam * 0.85 + band * 0.4, 0.0, 1.0);
        col = mix(col, vec3(0.9, 1.0, 0.97) * uDay * uDay, f);
        float alpha = max(mix(0.62, 0.96, smoothstep(0.0, 2.4, depth)), f);
        col = mix(col, uFogColor, smoothstep(uFog.x, uFog.y, dcam));
        gl_FragColor = vec4(col, alpha);
      }`,
  });
  const geo = new THREE.PlaneGeometry(9000, 9000, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(T.cx, 0, T.cz);
  mesh.renderOrder = 2;
  mesh.name = 'water';
  return mesh;
}

/** world (x,z) → map canvas fraction (0..1) — الشمال إلى الأعلى. */
export function worldToMap(x, z) { return [(x - X0) / T.size, (z - Z0) / T.size]; }

const ring2d = (g, r, px) => {
  g.beginPath();
  for (let i = 0; i < r.length; i += 2) { const u = ((r[i] - X0) / T.size) * px, v = ((r[i + 1] - Z0) / T.size) * px; if (i) g.lineTo(u, v); else g.moveTo(u, v); }
  g.closePath();
};
const outlined = (g, text, u, v, px, size, color) => {
  g.font = `900 ${Math.round(size)}px Cairo, sans-serif`;
  g.lineWidth = Math.max(2, size / 4.5); g.strokeStyle = 'rgba(253,246,227,.92)'; g.strokeText(text, u, v);
  g.fillStyle = color; g.fillText(text, u, v);
};

/**
 * خريطة بحرية قديمة: البحر والدول بأشكالها، وحدود مناطق المملكة،
 * والعواصم والمدن، وخطوط شبكة، ووردة بوصلة. للخريطة الصغيرة وطاولة الميناء ولوحة الخريطة.
 */
export function buildMapCanvas(px = 512, { labels = true, rose = true, regions = true, cities = true } = {}) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = px;
  const g = cv.getContext('2d', { willReadFrequently: true });
  const img = g.createImageData(px, px);
  const sea = new THREE.Color(0x8fb9c4), seaDeep = new THREE.Color(0x4f86a0), land = new THREE.Color(), c = new THREE.Color();
  for (let j = 0; j < px; j++) {
    for (let i = 0; i < px; i++) {
      const x = X0 + ((i + 0.5) / px) * T.size, z = Z0 + ((j + 0.5) / px) * T.size;
      const h = heightAt(x, z);
      if (h < 0) {
        c.copy(sea).lerp(seaDeep, clamp(-h / 11, 0, 1));
        if (h > -1.6) c.lerp(new THREE.Color(0x3b5d6b), 0.55);
      } else {
        const gi = Math.round((x - X0) / CELL), gj = Math.round((z - Z0) / CELL);
        terrainColorK(x, z, h, slopeAt(x, z), gj * N + gi, land);
        c.copy(land).lerp(new THREE.Color(0xe9d7aa), 0.35);
        c.multiplyScalar(clamp(1 + (heightAt(x - 3, z - 3) - heightAt(x + 3, z + 3)) * 0.05, 0.75, 1.25));
      }
      c.convertLinearToSRGB();
      const k = (j * px + i) * 4;
      img.data[k] = clamp(c.r, 0, 1) * 255; img.data[k + 1] = clamp(c.g, 0, 1) * 255; img.data[k + 2] = clamp(c.b, 0, 1) * 255; img.data[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  g.strokeStyle = 'rgba(59,42,20,.16)'; g.lineWidth = Math.max(1, px / 512);
  for (let k = 1; k < 10; k++) { const p = (k / 10) * px; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, px); g.moveTo(0, p); g.lineTo(px, p); g.stroke(); }
  // حدود مناطق المملكة (مقصوصة على يابسة المملكة)
  if (regions) {
    g.save();
    const sa = GEO.countries.find((C) => C.key === 'sa');
    g.beginPath(); for (const r of sa.rings) { ring2d(g, r, px); } g.clip();
    g.strokeStyle = 'rgba(150,70,40,.75)'; g.lineWidth = Math.max(1, px / 700); g.setLineDash([px / 160, px / 260]);
    for (const R of GEO.regions) for (const r of R.rings) { ring2d(g, r, px); g.stroke(); }
    g.restore();
  }
  // سواحل الدول
  g.strokeStyle = 'rgba(59,42,20,.8)'; g.lineWidth = Math.max(1, px / 600);
  for (const C of GEO.countries) for (const r of C.rings) { ring2d(g, r, px); g.stroke(); }
  if (rose) drawRose(g, px * 0.9, px * 0.1, px * 0.06);
  if (labels) {
    g.textAlign = 'center'; g.direction = 'rtl'; g.textBaseline = 'middle';
    const big = px / 46;
    if (cities) {
      for (const ct of GEO.cities) {
        const [u, v] = worldToMap(ct.x, ct.z), r = ct.kind === 'city' ? px / 420 : px / 300;
        g.beginPath(); g.arc(u * px, v * px, r, 0, 7); g.fillStyle = ct.kind === 'holy' ? '#0b6b3a' : '#7a3a1c'; g.fill();
        if (px >= 900 || ct.kind !== 'city') outlined(g, ct.name, u * px, v * px - big * 0.8, px, big * (ct.kind === 'city' ? 0.6 : 0.78), ct.kind === 'holy' ? '#0b5a31' : '#4a2a14');
      }
      if (px >= 900) for (const R of GEO.regions) { const [u, v] = worldToMap(R.x, R.z); outlined(g, R.name.replace('منطقة ', ''), u * px, v * px + big * 0.7, px, big * 0.55, 'rgba(150,70,40,.9)'); }
    }
    for (const C of GEO.countries) {
      const [u, v] = worldToMap(C.capital.x, C.capital.z);
      if (C.key !== 'sa') {
        g.beginPath(); g.arc(u * px, v * px, px / 260, 0, 7); g.fillStyle = '#b54a36'; g.fill();
        outlined(g, C.capital.name, u * px, v * px - big * 0.75, px, big * 0.62, '#7a3a1c');
      }
      const lc = labelSpot(C);
      const [lu, lv] = worldToMap(lc.x, lc.z);
      outlined(g, C.name, lu * px, lv * px, px, C.key === 'sa' ? big * 1.25 : big * 0.85, C.key === 'sa' ? '#0b6b3a' : '#3b2a14');
    }
    const [u, v] = worldToMap(PORT.x, PORT.z);
    outlined(g, '⚓', u * px - big * 1.2, v * px, px, big, '#7a3a1c');
  }
  g.strokeStyle = '#3b2a14'; g.lineWidth = px / 90; g.strokeRect(0, 0, px, px);
  return cv;
}

/** موضع اسم الدولة على الخريطة: مركز الحلقة الكبرى، مع إزاحات للدول الصغيرة. */
export function labelSpot(C) {
  const r = C.rings[0]; let x = 0, z = 0;
  for (let i = 0; i < r.length; i += 2) { x += r[i]; z += r[i + 1]; }
  x /= r.length / 2; z /= r.length / 2;
  const off = { bh: [0, -22], qa: [10, 30], lb: [-30, -4], ps: [-34, 10], kw: [12, -18], ae: [0, 30], sa: [20, 60] }[C.key];
  return off ? { x: x + off[0], z: z + off[1] } : { x, z };
}

/** وردة بوصلة بالاتجاهات الأصلية الأربعة. */
export function drawRose(g, cx, cy, r) {
  g.save(); g.translate(cx, cy);
  g.fillStyle = 'rgba(253,246,227,.85)'; g.beginPath(); g.arc(0, 0, r * 1.05, 0, 7); g.fill();
  g.strokeStyle = '#3b2a14'; g.lineWidth = r * 0.04; g.stroke();
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2, L = k % 2 ? r * 0.55 : r * 0.95;
    g.save(); g.rotate(a);
    g.beginPath(); g.moveTo(0, -L); g.lineTo(r * 0.12, 0); g.lineTo(0, 0); g.closePath(); g.fillStyle = k === 0 ? '#e9735b' : '#0b6b3a'; g.fill();
    g.beginPath(); g.moveTo(0, -L); g.lineTo(-r * 0.12, 0); g.lineTo(0, 0); g.closePath(); g.fillStyle = k === 0 ? '#b54a36' : '#c9a13b'; g.fill();
    g.restore();
  }
  g.fillStyle = '#3b2a14'; g.font = `900 ${Math.round(r * 0.34)}px Cairo, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('ش', 0, -r * 1.3);
  g.restore();
}


/** أقرب نقطة بحرية تبعد عن كل يابسة clear مترًا على الأقل. */
export function seaPoint(x, z, clear) {
  let best = null, bd = Infinity;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i; if (DIST[k] > -clear) continue;
    const px = X0 + i * CELL, pz = Z0 + j * CELL, d = (px - x) ** 2 + (pz - z) ** 2;
    if (d < bd) { bd = d; best = { x: px, z: pz }; }
  }
  return best || { x, z };
}

/** نقطة على يابسة دولة، على بُعد inland مترًا تقريبًا من الساحل، وأقرب ما تكون إلى (x,z). */
export function coastPoint(key, x, z, inland = 6, minFrom = 0) {
  const ci = COUNTRY_KEYS.indexOf(key);
  let best = null, bd = Infinity;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i; if (LAB[k] !== ci || Math.abs(DIST[k] - inland) > CELL * 0.75) continue;
    const px = X0 + i * CELL, pz = Z0 + j * CELL, d = (px - x) ** 2 + (pz - z) ** 2;
    if (d < minFrom * minFrom) continue;
    if (d < bd) { bd = d; best = { x: px, z: pz }; }
  }
  return best || { x, z };
}
