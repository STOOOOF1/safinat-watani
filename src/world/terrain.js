import * as THREE from 'three';
import { fbm, smoothstep, lerp, clamp } from '../core/utils.js';
import { PORT, ISLANDS, WASAT, STAGE_SITES } from './layout.js';
import { grainTexture } from '../core/builder.js';
import { PACK } from '../pack/config.js';

// ارتفاعات البحر والجزر الخمس والميناء من دوال إجرائية.
export const T = { size: 1160, cx: -10, cz: -55, seg: 290 };
const N = T.seg + 1;
const CELL = T.size / T.seg;
const X0 = T.cx - T.size / 2;
const Z0 = T.cz - T.size / 2;
let H = null;

// مناطق مسطحة: منارات الجزر ومدينة الرياض
const ZONES = [
  ...ISLANDS.map((i) => ({ x: i.light.x, z: i.light.z, r: 7, h: i.biome === 'asir' ? 10 : i.biome === 'north' ? 7 : 5, blend: 12 })),
  { x: WASAT.riyadh.x, z: WASAT.riyadh.z, r: 15, h: 5, blend: 14 },
];

function islandLand(I, x, z) {
  const lx = x - I.x, lz = z - I.z;
  const n = fbm(x * 0.03, z * 0.03, 3, 5);
  switch (I.biome) {
    case 'najd': {
      // هضبة نجد، وحافة جبال طويق غربًا، ووادي حنيفة، والكثبان شرقًا
      let h = 4.2 + n * 0.8;
      const edge = -34 + Math.sin(z * 0.05) * 6;
      const w = edge - lx;
      h += 10 * smoothstep(-1, 7, w) * (1 - smoothstep(14, 44, w)) * (0.85 + 0.3 * fbm(x * 0.06, z * 0.06, 2, 3));
      const wadiX = -18 + Math.sin(z * 0.07) * 5;
      if (z > -182 && z < -98) h -= 2.4 * (1 - smoothstep(0, 6, Math.abs(x - wadiX)));
      if (lx > 28) h += smoothstep(28, 46, lx) * (1.4 + 1.6 * Math.abs(Math.sin(x * 0.18 + z * 0.06)));
      return h;
    }
    case 'hijaz': {
      // سهل ساحلي غربًا وجبال الحجاز شرقًا
      let h = 1.6 + n * 0.6;
      const k = smoothstep(-0.25, 0.35, lx / I.r);
      h += k * (16 + 18 * Math.max(0, fbm(x * 0.022, z * 0.022, 4, 11) + 0.35));
      return h;
    }
    case 'gulf':
      return 1.6 + n * 0.5 + 1.4 * Math.abs(Math.sin(x * 0.12 - z * 0.05)) * smoothstep(-10, 30, -lx);
    case 'north': {
      let h = 6 + n * 1.2;
      for (const [px, pz, ph] of [[-62, -470, 15], [-30, -458, 11]]) {
        const d = Math.hypot(x - px, z - pz) / 22;
        if (d < 1) h += ph * (1 - d * d) * (0.8 + 0.4 * fbm(x * 0.08, z * 0.08, 2, 4));
      }
      return h;
    }
    case 'asir': {
      let h = 16 + 26 * Math.max(0, fbm(x * 0.02, z * 0.02, 4, 21) + 0.45);
      const step = Math.floor(h / 2.6) * 2.6;
      return lerp(h, step + 0.6, 0.7);
    }
    default:
      return 3;
  }
}

function rawHeight(x, z) {
  let h = -9 - smoothstep(60, 260, Math.min(...ISLANDS.map((I) => Math.hypot(x - I.x, z - I.z) - I.r), Math.hypot(x - PORT.x, z - PORT.z) - PORT.r)) * 3;
  const wob = 1 + fbm(x * 0.014, z * 0.014, 2, 21) * 0.1;
  for (const I of ISLANDS) {
    const d = (Math.hypot(x - I.x, z - I.z) / I.r) * wob;
    if (d > 1.05) continue;
    const m = smoothstep(0, 1, 1 - smoothstep(0.72, 1.0, d));
    h = Math.max(h, -9 + (islandLand(I, x, z) + 9) * m);
  }
  const dp = Math.hypot(x - PORT.x, z - PORT.z) / PORT.r;
  if (dp < 1.05) h = Math.max(h, -9 + (PORT.h + 9) * smoothstep(0, 1, 1 - smoothstep(0.8, 1.0, dp)));
  for (const zn of ZONES) {
    const d = Math.hypot(x - zn.x, z - zn.z);
    const w = 1 - smoothstep(zn.r, zn.r + zn.blend, d);
    if (w > 0 && h > 0) h = lerp(h, zn.h, w);
  }
  return h;
}

export function buildHeights() {
  H = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = rawHeight(X0 + i * CELL, Z0 + j * CELL);
}

export function heightAt(x, z) {
  const fx = (x - X0) / CELL, fz = (z - Z0) / CELL;
  if (fx < 0 || fz < 0 || fx >= N - 1 || fz >= N - 1) return -12;
  const i = Math.floor(fx), j = Math.floor(fz);
  const u = fx - i, v = fz - j;
  const a = H[j * N + i], b = H[j * N + i + 1], c = H[(j + 1) * N + i], d = H[(j + 1) * N + i + 1];
  return lerp(lerp(a, b, u), lerp(c, d, u), v);
}

export function slopeAt(x, z) {
  const e = 2;
  return Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
}

/** أقرب جزيرة (أو الميناء) لنقطة. */
export function islandAt(x, z) {
  let best = null, bd = Infinity;
  for (const I of ISLANDS) { const d = Math.hypot(x - I.x, z - I.z) / I.r; if (d < bd) { bd = d; best = I; } }
  if (Math.hypot(x - PORT.x, z - PORT.z) / PORT.r < bd) return null;
  return best;
}

const COL = Object.fromEntries(Object.entries(PACK.palette.terrain).map(([k, v]) => [k, new THREE.Color(v)]));
const _g = new THREE.Color();
const FARMS = [[-70, -500], [-20, -505], [-8, -440], [-90, -440], [-52, -420]];

export function terrainColor(x, z, h, slope, out) {
  const I = islandAt(x, z);
  const n = clamp(fbm(x * 0.02, z * 0.02, 2, 7) * 0.9 + 0.5, 0, 1);
  const biome = I ? I.biome : 'port';
  switch (biome) {
    case 'najd': {
      out.copy(COL.plateau).lerp(COL.desert, n * 0.6);
      out.lerp(COL.dune, smoothstep(26, 44, x - I.x));
      const wadiX = -18 + Math.sin(z * 0.07) * 5;
      const wet = (z > -182 && z < -98 ? 1 - smoothstep(2, 9, Math.abs(x - wadiX)) : 0);
      const q = 1 - smoothstep(10, 26, Math.hypot(x - WASAT.qassim.x, z - WASAT.qassim.z));
      _g.copy(COL.grassA).lerp(COL.grassB, n);
      out.lerp(_g, Math.max(wet * 0.8, q * 0.85));
      break;
    }
    case 'hijaz': out.copy(COL.sand).lerp(COL.rock, smoothstep(5, 18, h)); break;
    case 'gulf': out.copy(COL.sand).lerp(COL.dune, n * 0.7); break;
    case 'north': {
      out.copy(COL.plateau).lerp(COL.desert, n * 0.5);
      for (const [fx, fz] of FARMS) {
        const d = Math.hypot(x - fx, z - fz);
        if (d < 11) out.lerp(_g.copy(COL.grassA).lerp(COL.grassB, 0.3), 1 - smoothstep(9, 11, d));
      }
      break;
    }
    case 'asir': _g.copy(COL.grassA).lerp(COL.grassB, n); out.copy(_g).lerp(COL.rockHigh, smoothstep(38, 50, h) * 0.6); break;
    default: out.copy(COL.path);
  }
  out.lerp(COL.sand, 1 - smoothstep(0.9, 2.2, h));
  if (h < 0.5) out.lerp(COL.sandWet, 1 - smoothstep(-0.8, 0.5, h));
  out.lerp(COL.rock, smoothstep(0.55, 0.95, slope) * 0.85);
  out.multiplyScalar(0.94 + 0.28 * fbm(x * 0.12, z * 0.12, 2, 3));
  return out;
}

export function buildTerrainMesh() {
  const geo = new THREE.PlaneGeometry(T.size, T.size, T.seg, T.seg);
  geo.rotateX(-Math.PI / 2);
  geo.translate(T.cx, 0, T.cz);
  const pos = geo.attributes.position;
  for (let k = 0; k < pos.count; k++) {
    const i = Math.round((pos.getX(k) - X0) / CELL), j = Math.round((pos.getZ(k) - Z0) / CELL);
    pos.setY(k, H[j * N + i]);
  }
  geo.computeVertexNormals();
  const nor = geo.attributes.normal;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let k = 0; k < pos.count; k++) {
    const ny = Math.max(nor.getY(k), 0.05);
    const slope = Math.sqrt(Math.max(0, 1 - ny * ny)) / ny;
    terrainColor(pos.getX(k), pos.getZ(k), pos.getY(k), slope, c);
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
  const geo = new THREE.PlaneGeometry(6000, 6000, 1, 1);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(T.cx, 0, T.cz);
  mesh.renderOrder = 2;
  mesh.name = 'water';
  return mesh;
}

/** world (x,z) → map canvas fraction (0..1) — الشمال إلى الأعلى. */
export function worldToMap(x, z) { return [(x - X0) / T.size, (z - Z0) / T.size]; }

/**
 * خريطة بحرية قديمة مرسومة من الأعلى: بحر أزرق باهت، ويابسة رملية،
 * وخطوط شبكة، ووردة بوصلة، وأسماء الجزر. تُستعمل للخريطة الصغيرة وطاولة الميناء.
 */
export function buildMapCanvas(px = 512, { labels = true, rose = true } = {}) {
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
        if (h > -1.6) c.lerp(new THREE.Color(0x3b5d6b), 0.55); // خط الساحل
      } else {
        terrainColor(x, z, h, slopeAt(x, z), land);
        c.copy(land).lerp(new THREE.Color(0xe9d7aa), 0.35);
        c.multiplyScalar(clamp(1 + (heightAt(x - 3, z - 3) - heightAt(x + 3, z + 3)) * 0.05, 0.75, 1.25));
      }
      c.convertLinearToSRGB();
      const k = (j * px + i) * 4;
      img.data[k] = clamp(c.r, 0, 1) * 255; img.data[k + 1] = clamp(c.g, 0, 1) * 255; img.data[k + 2] = clamp(c.b, 0, 1) * 255; img.data[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // شبكة خطوط الطول والعرض
  g.strokeStyle = 'rgba(59,42,20,.18)'; g.lineWidth = Math.max(1, px / 512);
  for (let k = 1; k < 8; k++) { const p = (k / 8) * px; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, px); g.moveTo(0, p); g.lineTo(px, p); g.stroke(); }
  if (rose) drawRose(g, px * 0.86, px * 0.86, px * 0.09);
  if (labels) {
    g.font = `900 ${Math.round(px * 0.034)}px Cairo, sans-serif`; g.textAlign = 'center'; g.direction = 'rtl';
    for (const I of ISLANDS) {
      const [u, v] = worldToMap(I.x, I.z + I.r + 20);
      g.lineWidth = px / 120; g.strokeStyle = 'rgba(253,246,227,.9)'; g.strokeText(I.name, u * px, v * px);
      g.fillStyle = I.open ? '#0b6b3a' : '#5a4a32'; g.fillText(I.name, u * px, v * px);
    }
    const [u, v] = worldToMap(PORT.x, PORT.z + PORT.r + 20);
    g.lineWidth = px / 120; g.strokeStyle = 'rgba(253,246,227,.9)'; g.strokeText('ميناء الوطن', u * px, v * px);
    g.fillStyle = '#7a3a1c'; g.fillText('ميناء الوطن', u * px, v * px);
  }
  // إطار
  g.strokeStyle = '#3b2a14'; g.lineWidth = px / 90; g.strokeRect(0, 0, px, px);
  return cv;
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

export { STAGE_SITES };
