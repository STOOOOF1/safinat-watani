// المساجد والمعالم الإسلامية بتفاصيل أقرب إلى الواقع:
// المسجد الأقصى وقبة الصخرة، والمسجد الحرام، والمسجد النبوي، والجامع الأموي،
// وجامع الشيخ زايد، وجامع محمد علي، وجامع الإمام الأعظم، ومسجد عام للمدن.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Builder, MAT, canvasTexture } from '../core/builder.js';
import { mulberry32 } from '../core/utils.js';

// ───────────────────────── المواد ─────────────────────────
const metal = (color, emissive, metalness = 0.55, roughness = 0.3) => new THREE.MeshStandardMaterial({ vertexColors: true, color, metalness, roughness, emissive, emissiveIntensity: 0.55 });
let _mats = null;
function mats() {
  if (_mats) return _mats;
  _mats = {
    gold: metal(0xffffff, 0x4a3200, 0.6, 0.28), // قباب ذهبية وأهلّة
    lead: metal(0xffffff, 0x101418, 0.35, 0.45), // قباب رصاصية
    glaze: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.1 }), // قباب مزججة لامعة
    rock: faceMat(rockFace(), 8), rockDrum: faceMat(rockDrum(), 1),
    stone: wallMat(stoneWall('#e4d3ad', '#cdb88e'), 6, 3),
    haram: wallMat(archWall('#f1ece0', '#d9cfb9', '#9a8a6a', 3), 10, 4),
    nabawi: wallMat(archWall('#efe3c8', '#d8c7a4', '#7c6a4c', 2), 10, 4),
    zayed: wallMat(archWall('#fbfbf8', '#e9e9e4', '#c9b47a', 2), 8, 3.2),
    umayyad: wallMat(mosaicWall(), 8, 4),
    qibli: wallMat(archWall('#d9ccb0', '#c4b48f', '#5c5040', 1), 6, 4),
  };
  return _mats;
}
function faceMat(tex, rep) { tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(rep, 1); return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }); }
// جدران بنقش مكرر: الوحدة (uw × uh) متر لكل تكرار
function wallMat(tex, uw, uh) { tex.wrapS = tex.wrapT = THREE.RepeatWrapping; const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }); m.userData.unit = [uw, uh]; return m; }

// ───────────────────────── القوام (Canvas) ─────────────────────────
function tilePattern(g, x0, y0, w, h, base, a, b, s = 16) {
  g.fillStyle = base; g.fillRect(x0, y0, w, h);
  for (let y = y0; y < y0 + h; y += s) for (let x = x0; x < x0 + w; x += s) {
    g.fillStyle = a; g.beginPath(); g.moveTo(x + s / 2, y + 2); g.lineTo(x + s - 2, y + s / 2); g.lineTo(x + s / 2, y + s - 2); g.lineTo(x + 2, y + s / 2); g.fill();
    g.fillStyle = b; g.fillRect(x + s / 2 - 1.5, y + s / 2 - 1.5, 3, 3);
  }
}
function archWindow(g, cx, top, w, h, fill, frame) {
  g.fillStyle = frame; g.beginPath(); g.moveTo(cx - w / 2 - 3, top + h); g.lineTo(cx - w / 2 - 3, top + w / 2); g.arc(cx, top + w / 2, w / 2 + 3, Math.PI, 0); g.lineTo(cx + w / 2 + 3, top + h); g.fill();
  g.fillStyle = fill; g.beginPath(); g.moveTo(cx - w / 2, top + h); g.lineTo(cx - w / 2, top + w / 2); g.arc(cx, top + w / 2, w / 2, Math.PI, 0); g.lineTo(cx + w / 2, top + h); g.fill();
}
/** وجه من أوجه قبة الصخرة الثمانية: رخام في الأسفل، وقيشاني أزرق بنوافذ مقوسة، وشريط كتابة. */
function rockFace() {
  return canvasTexture(512, 256, (g, w, h) => {
    // الرخام
    g.fillStyle = '#ece8e0'; g.fillRect(0, 0, w, h);
    const r = mulberry32(5);
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(150,150,160,${0.15 + r() * 0.2})`; g.lineWidth = 1; g.beginPath(); const y = 150 + r() * 100; g.moveTo(r() * w, y); g.bezierCurveTo(r() * w, y + 20, r() * w, y - 20, r() * w, y + r() * 20); g.stroke(); }
    for (let i = 0; i < 7; i++) { g.strokeStyle = '#c9c3b6'; g.lineWidth = 2; g.strokeRect(10 + i * 72, 150, 62, 98); }
    // القيشاني الأزرق
    tilePattern(g, 0, 18, w, 128, '#1f5ea8', '#2f7fc8', '#f2d67a', 16);
    for (let i = 0; i < 7; i++) archWindow(g, 37 + i * 73, 48, 38, 92, '#0e2d5c', '#f1e6c4');
    for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.5; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(37 + i * 73 - 19, 70 + k * 18); g.lineTo(37 + i * 73 + 19, 70 + k * 18); g.stroke(); } }
    // شريط الكتابة والإفريز
    g.fillStyle = '#132e66'; g.fillRect(0, 0, w, 20);
    g.strokeStyle = '#f2e6c2'; g.lineWidth = 2;
    g.beginPath(); for (let x = 0; x < w; x += 4) g.lineTo(x, 10 + Math.sin(x * 0.35) * 4 * Math.sin(x * 0.05)); g.stroke();
    g.fillStyle = '#d8d1c0'; g.fillRect(0, 144, w, 6);
    g.fillStyle = '#0f2552'; g.fillRect(0, 0, 4, h); g.fillRect(w - 4, 0, 4, h);
  });
}
/** رقبة القبة: قيشاني بنوافذ ست عشرة. */
function rockDrum() {
  return canvasTexture(1024, 128, (g, w, h) => {
    tilePattern(g, 0, 0, w, h, '#1d58a0', '#3384cc', '#f4dc8a', 14);
    for (let i = 0; i < 16; i++) archWindow(g, 32 + i * 64, 26, 26, 80, '#0b2550', '#efe2bd');
    g.fillStyle = '#132e66'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 10, w, 10);
  });
}
function stoneWall(c1, c2) {
  return canvasTexture(256, 128, (g, w, h) => {
    const r = mulberry32(9);
    g.fillStyle = c2; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < w; x += 32) {
      const k = r() * 18 - 9; g.fillStyle = shade(c1, k); g.fillRect(x + 1, y + 1, 30, 14);
    }
  });
}
function archWall(base, band, win, rows) {
  return canvasTexture(256, 128, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    g.fillStyle = band; g.fillRect(0, 0, w, 8); g.fillRect(0, h - 6, w, 6);
    const rh = (h - 14) / rows;
    for (let row = 0; row < rows; row++) for (let i = 0; i < 4; i++) {
      archWindow(g, 32 + i * 64, 10 + row * rh + 4, 34, rh - 8, win, band);
    }
  });
}
function mosaicWall() { // واجهة الجامع الأموي: فسيفساء ذهبية وخضراء فوق أروقة
  return canvasTexture(256, 128, (g, w, h) => {
    g.fillStyle = '#c9a54a'; g.fillRect(0, 0, w, 70);
    const r = mulberry32(3);
    for (let i = 0; i < 9; i++) { const x = r() * w, y = 12 + r() * 40; g.fillStyle = '#3f7a4a'; g.beginPath(); g.ellipse(x, y, 10 + r() * 10, 14, 0, 0, 6.28); g.fill(); g.fillStyle = '#6b4a2a'; g.fillRect(x - 1.5, y + 8, 3, 18); }
    g.fillStyle = '#e8dcc0'; g.fillRect(0, 70, w, h - 70);
    for (let i = 0; i < 4; i++) archWindow(g, 32 + i * 64, 76, 40, 50, '#5a4a36', '#b39a6a');
    g.fillStyle = '#8a6a3a'; g.fillRect(0, 66, w, 4);
  });
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), c = (v) => Math.max(0, Math.min(255, v + k));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

// ───────────────────────── تجميع المجسمات المكسوة ─────────────────────────
/** يجمع أشكالًا بقوام مشترك في شبكة واحدة لكل مادة. */
export class TexBatch {
  constructor() { this.parts = new Map(); }
  /** صندوق تتكرر نقشته بحسب أبعاد كل وجه. */
  box(mat, w, h, d, x, y, z, ry = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    const [uw, uh] = mat.userData.unit || [w, h];
    const uv = g.attributes.uv;
    for (let f = 0; f < 6; f++) {
      const fw = f < 2 ? d : f < 4 ? w : w, fh = f < 2 ? h : f < 4 ? d : h;
      for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * fw / uw, uv.getY(i) * fh / uh); }
    }
    return this.add(mat, g, x, y, z, ry);
  }
  add(mat, g, x, y, z, ry = 0, rx = 0) {
    g.rotateX(rx); g.rotateY(ry); g.translate(x, y, z);
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g.index ? g.toNonIndexed() : g);
    return this;
  }
  flush(scene) {
    for (const [mat, list] of this.parts) {
      const m = new THREE.Mesh(mergeGeometries(list, false), mat);
      m.castShadow = m.receiveShadow = true;
      scene.add(m);
    }
    this.parts.clear();
  }
}

// ───────────────────────── عناصر معمارية ─────────────────────────
/** هلال على عمود صغير. */
export function crescent(g, x, y, z, s = 1, ry = 0) {
  g.cyl(0.05 * s, 0.07 * s, 0.9 * s, 0xe8c35a, x, y + 0.45 * s, z, 6);
  g.sphere(0.13 * s, 0xe8c35a, x, y + 0.55 * s, z, 1, 1, 1, 8, 6);
  g.sphere(0.1 * s, 0xe8c35a, x, y + 0.82 * s, z, 1, 1, 1, 8, 6);
  g.torus(0.26 * s, 0.05 * s, 0xe8c35a, x, y + 1.18 * s, z, 0, 14, Math.PI * 1.35, ry, Math.PI * 0.32);
}
/** مئذنة عثمانية رفيعة «قلم الرصاص»: شرفتان ورأس مخروطي حاد. */
export function pencilMinaret(b, m, x, y, z, h = 16, r = 0.45, c = 0xf1ece0, cap = 0x8f969c) {
  b.cyl(r * 1.35, r * 1.5, h * 0.12, c, x, y + h * 0.06, z, 12);
  b.cyl(r, r * 1.05, h * 0.88, c, x, y + h * 0.12 + h * 0.44, z, 12);
  for (const k of [0.55, 0.8]) {
    b.cyl(r * 1.9, r * 1.2, 0.45, c, x, y + h * k, z, 14);
    b.torus(r * 1.85, 0.06, 0xd8cfb8, x, y + h * k + 0.45, z, Math.PI / 2, 18);
  }
  m.lead.add(new THREE.ConeGeometry(r * 1.1, h * 0.26, 12), cap, x, y + h + h * 0.13, z);
  crescent(m.gold, x, y + h + h * 0.26, z, 0.7 * (h / 16));
}
/** مئذنة مملوكية/حجازية: قاعدة مربعة، فساق مثمنة، شرفات، وقمة بصلية بهلال ذهبي. */
export function mamlukMinaret(b, m, x, y, z, h = 18, s = 1, c = 0xf1ece0, top = 0xd9cfb9) {
  const k = s;
  b.box(1.9 * k, h * 0.3, 1.9 * k, c, x, y + h * 0.15, z);
  b.box(2.2 * k, 0.35 * k, 2.2 * k, top, x, y + h * 0.3, z);
  b.cyl(0.85 * k, 0.9 * k, h * 0.32, c, x, y + h * 0.3 + h * 0.16, z, 8);
  b.cyl(1.35 * k, 0.9 * k, 0.4 * k, top, x, y + h * 0.62, z, 8);
  b.torus(1.3 * k, 0.07 * k, top, x, y + h * 0.62 + 0.3 * k, z, Math.PI / 2, 16);
  b.cyl(0.68 * k, 0.72 * k, h * 0.2, c, x, y + h * 0.62 + h * 0.1, z, 12);
  b.cyl(1.1 * k, 0.72 * k, 0.35 * k, top, x, y + h * 0.82, z, 12);
  b.torus(1.05 * k, 0.06 * k, top, x, y + h * 0.82 + 0.25 * k, z, Math.PI / 2, 16);
  // جوسق بأعمدة ثمانية
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.cyl(0.07 * k, 0.07 * k, h * 0.08, c, x + Math.cos(a) * 0.5 * k, y + h * 0.86, z + Math.sin(a) * 0.5 * k, 5); }
  b.cyl(0.62 * k, 0.62 * k, 0.2 * k, top, x, y + h * 0.9 + 0.1 * k, z, 12);
  m.gold.sphere(0.58 * k, 0xe8c35a, x, y + h * 0.9 + 0.4 * k, z, 1, 1.35, 1, 14, 10);
  crescent(m.gold, x, y + h * 0.9 + 1.1 * k, z, 1.0 * k);
}
/** مئذنة شامية مربعة (الأقصى والأموي). */
export function squareMinaret(b, m, x, y, z, h = 13, s = 1, c = 0xd9c9a3, cap = 0x8f969c, oct = false) {
  const k = s;
  b.box(1.8 * k, h * 0.72, 1.8 * k, c, x, y + h * 0.36, z);
  for (const f of [0.3, 0.55]) for (const [ox, oz, ry] of [[0, 0.91, 0], [0, -0.91, 0], [0.91, 0, Math.PI / 2], [-0.91, 0, Math.PI / 2]]) {
    b.arch(0.45 * k, 0.8 * k, 0x5b4c38, x + ox * k, y + h * f, z + oz * k, ry, 0.06);
  }
  b.box(2.4 * k, 0.35 * k, 2.4 * k, c, x, y + h * 0.72 + 0.17 * k, z);
  for (let i = -2; i <= 2; i++) for (const [ox, oz] of [[i * 0.5, 1.15], [i * 0.5, -1.15], [1.15, i * 0.5], [-1.15, i * 0.5]]) b.box(0.22 * k, 0.4 * k, 0.22 * k, c, x + ox * k, y + h * 0.72 + 0.55 * k, z + oz * k);
  if (oct) b.cyl(0.75 * k, 0.8 * k, h * 0.16, c, x, y + h * 0.72 + h * 0.08 + 0.35 * k, z, 8);
  else b.box(1.2 * k, h * 0.16, 1.2 * k, c, x, y + h * 0.72 + h * 0.08 + 0.35 * k, z);
  const ty = y + h * 0.88 + 0.35 * k;
  m.lead.dome(0.75 * k, cap, x, ty, z, 1.25, 12);
  crescent(m.gold, x, ty + 0.85 * k, z, 0.8 * k);
}
/** قبة على رقبة بنوافذ، مع هلال. */
export function domeOnDrum(b, m, x, y, z, r, drumH, dome = 0xd9b55a, drum = 0xf1ece0, sy = 1.1, matKey = 'gold') {
  b.cyl(r * 1.02, r * 1.05, drumH, drum, x, y + drumH / 2, z, 20);
  const n = Math.max(8, Math.round(r * 5));
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; b.arch(r * 0.22, drumH * 0.45, 0x4a4036, x + Math.sin(a) * r * 1.04, y + drumH * 0.2, z + Math.cos(a) * r * 1.04, a, 0.05); }
  m[matKey].dome(r, dome, x, y + drumH, z, sy, 22);
  crescent(m.gold, x, y + drumH + r * sy - 0.05, z, Math.max(0.6, r * 0.35));
}
/** رواق من عقود على خط مستقيم (من a إلى b)، وسقف مسطح. */
export function arcade(b, x0, z0, x1, z1, y, h, n, c = 0xf1ece0, depth = 1.6) {
  const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2;
  const ux = (x1 - x0) / L, uz = (z1 - z0) / L, step = L / n, pw = Math.min(0.5, step * 0.22);
  for (let i = 0; i <= n; i++) { const px = x0 + ux * step * i, pz = z0 + uz * step * i; b.box(pw, h * 0.62, pw, c, px, y + h * 0.31, pz, ry); }
  for (let i = 0; i < n; i++) { const px = x0 + ux * step * (i + 0.5), pz = z0 + uz * step * (i + 0.5); b.archTop(step - pw, 0.25, c, px, y + h * 0.62, pz, ry); }
  b.add(new THREE.BoxGeometry(L, h * 0.38 - step * 0.25, 0.3), c, (x0 + x1) / 2, y + h * 0.62 + step * 0.25 + (h * 0.38 - step * 0.25) / 2, (z0 + z1) / 2, 0, ry, 0);
  b.add(new THREE.BoxGeometry(L + 0.2, 0.25, depth), c, (x0 + x1) / 2, y + h + 0.1, (z0 + z1) / 2, 0, ry, 0);
}

/** زيتونة: جذع ملتوٍ وتاج رمادي مخضر. */
function olive(b, x, y, z, s, rnd) {
  b.cyl(0.14 * s, 0.22 * s, 1.4 * s, 0x6b5638, x, y + 0.7 * s, z, 6);
  for (let i = 0; i < 3; i++) b.sphere(0.9 * s, i ? 0x7f9468 : 0x6d845a, x + (rnd() - 0.5) * s, y + 1.8 * s + rnd() * 0.4 * s, z + (rnd() - 0.5) * s, 1.1, 0.75, 1.1, 8, 6);
}

// ───────────────────────── المسجد الأقصى المبارك ─────────────────────────
/**
 * ساحة الحرم القدسي: أسوار، وقبة الصخرة المثمنة على مصطبتها المرتفعة بالقناطر،
 * والمصلى القبلي بقبته الرصاصية في الجنوب، وقبة السلسلة، والمآذن الأربع، وأشجار الزيتون.
 */
export function buildAqsa(world, x, z, y) {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() }, M = mats(), tb = new TexBatch();
  const W = 22, L = 30; // العرض (شرق-غرب) والطول (شمال-جنوب)
  // أرضية الساحة والأسوار
  b.box(W, 0.4, L, 0xe8dcc0, x, y + 0.2, z);
  for (let i = -4; i <= 4; i++) b.box(0.08, 0.02, L - 1, 0xd2c4a2, x + i * 2.4, y + 0.41, z);
  const wallH = 2.6;
  tb.box(M.stone, W + 1, wallH + 3, 0.8, x, y - 3 + (wallH + 3) / 2, z - L / 2);
  tb.box(M.stone, W + 1, wallH + 3, 0.8, x, y - 3 + (wallH + 3) / 2, z + L / 2);
  tb.box(M.stone, 0.8, wallH + 3, L, x - W / 2, y - 3 + (wallH + 3) / 2, z);
  tb.box(M.stone, 0.8, wallH + 3, L, x + W / 2, y - 3 + (wallH + 3) / 2, z);
  for (let i = 0; i < 22; i++) for (const [ox, oz, along] of [[-W / 2, -L / 2, 'x'], [-W / 2, L / 2, 'x'], [-W / 2, -L / 2, 'z'], [W / 2, -L / 2, 'z']]) {
    const t = (i + 0.5) / 22;
    if (along === 'x') b.box(0.35, 0.45, 0.85, 0xd9c9a3, x + ox + t * W, y + wallH + 0.2, z + oz);
    else b.box(0.85, 0.45, 0.35, 0xd9c9a3, x + ox, y + wallH + 0.2, z + oz + t * L);
  }
  // باب الرحمة (الباب الذهبي) في السور الشرقي
  b.box(1.2, 3.2, 3.6, 0xd2c09a, x + W / 2 + 0.4, y + 1.6, z - 3);
  m.lead.dome(0.7, 0x8f969c, x + W / 2 + 0.4, y + 3.2, z - 3.8, 1, 12); m.lead.dome(0.7, 0x8f969c, x + W / 2 + 0.4, y + 3.2, z - 2.2, 1, 12);

  // مصطبة قبة الصخرة المرتفعة مع الدرج والقناطر
  const cx = x - 0.6, cz = z - 3.5, py = y + 1.2;
  b.box(12.5, 1.0, 12.5, 0xe2d6bc, cx, y + 0.9, cz);
  for (const [ox, oz, ry] of [[0, 6.6, 0], [0, -6.6, 0], [6.6, 0, Math.PI / 2], [-6.6, 0, Math.PI / 2]]) {
    for (let s = 0; s < 4; s++) b.add(new THREE.BoxGeometry(3.2, 0.25, 0.35), 0xd9ccaf, cx + ox + (ry ? Math.sign(ox) * s * 0.3 : 0), y + 0.35 + s * 0.25, cz + oz + (ry ? 0 : Math.sign(oz) * s * 0.3), 0, ry, 0);
    // قنطرة: أعمدة رفيعة وعقود
    const ax = cx + ox * 0.92, az = cz + oz * 0.92;
    for (let k = -2; k <= 2; k++) {
      const px = ax + (ry ? 0 : k * 0.75), pz = az + (ry ? k * 0.75 : 0);
      b.cyl(0.09, 0.1, 1.8, 0xeee6d2, px, py + 0.9, pz, 6);
    }
    for (let k = -2; k < 2; k++) b.archTop(0.7, 0.15, 0xeee6d2, ax + (ry ? 0 : (k + 0.5) * 0.75), py + 1.8, az + (ry ? (k + 0.5) * 0.75 : 0), ry ? Math.PI / 2 : 0);
    b.add(new THREE.BoxGeometry(3.3, 0.3, 0.25), 0xeee6d2, ax, py + 2.35, az, 0, ry, 0);
  }

  // قبة الصخرة: مبنى مثمن (قيشاني أزرق ورخام)، ورقبة، وقبة ذهبية
  const R = 3.9, H = 3.4;
  {
    const g = new THREE.CylinderGeometry(R, R, H, 8, 1, true, Math.PI / 8);
    tb.add(M.rock, g, cx, py + H / 2, cz);
    b.cyl(R * 1.01, R * 1.01, 0.3, 0x132e66, cx, py + H + 0.15, cz, 8); // الإفريز
    b.cyl(R * 0.98, R * 0.98, 0.1, 0xf0e8d8, cx, py + 0.05, cz, 8);
    // سطح منحدر من الحافة إلى الرقبة
    b.add(new THREE.CylinderGeometry(2.25, R * 0.98, 0.7, 8, 1, false, Math.PI / 8), 0x9aa3ab, cx, py + H + 0.65, cz);
    // أبواب الوجوه الأربعة (بحسب الجهات)
    for (const [ox, oz, ry] of [[0, 1, 0], [0, -1, 0], [1, 0, Math.PI / 2], [-1, 0, Math.PI / 2]]) {
      const dx = cx + ox * R * 0.93, dz = cz + oz * R * 0.93;
      b.add(new THREE.BoxGeometry(1.7, 1.9, 0.6), 0xe9e2d2, dx + ox * 0.25, py + 0.95, dz + oz * 0.25, 0, ry, 0);
      b.arch(0.9, 1.1, 0x5a3e22, dx + ox * 0.56, py, dz + oz * 0.56, ry, 0.05);
      b.add(new THREE.BoxGeometry(1.8, 0.18, 0.9), 0x9aa3ab, dx + ox * 0.35, py + 1.95, dz + oz * 0.35, 0, ry, 0);
    }
    const dg = new THREE.CylinderGeometry(2.2, 2.2, 1.7, 32, 1, true);
    tb.add(M.rockDrum, dg, cx, py + H + 1.0 + 0.85, cz);
    b.cyl(2.28, 2.28, 0.2, 0x132e66, cx, py + H + 2.75, cz, 32);
    m.gold.dome(2.3, 0xf2c23a, cx, py + H + 2.8, cz, 1.12, 32);
    m.gold.cyl(0.12, 0.25, 0.5, 0xf2c23a, cx, py + H + 2.8 + 2.55, cz, 10);
    crescent(m.gold, cx, py + H + 2.8 + 2.75, cz, 1.0);
  }
  // قبة السلسلة شرق قبة الصخرة
  {
    const sx = cx + 5.3, sz = cz + 0.4;
    for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.28; b.cyl(0.07, 0.07, 1.6, 0xeee6d2, sx + Math.cos(a) * 1.1, py + 0.8, sz + Math.sin(a) * 1.1, 5); }
    b.cyl(1.25, 1.25, 0.3, 0x2f5f9a, sx, py + 1.75, sz, 11);
    b.cyl(0.6, 0.65, 0.6, 0x2f5f9a, sx, py + 2.2, sz, 6);
    m.lead.dome(0.62, 0x8f969c, sx, py + 2.5, sz, 1.1, 14);
    crescent(m.gold, sx, py + 3.15, sz, 0.45);
  }

  // المصلى القبلي في الجنوب: قاعة حجرية بسقف جملوني، وقبة رصاصية، ورواق بسبعة عقود
  const qx = x - 1.2, qz = z + L / 2 - 5.2, qW = 8, qL = 9, qH = 3.6;
  tb.box(M.qibli, qW, qH, qL, qx, y + qH / 2 + 0.4, qz);
  b.add(new THREE.CylinderGeometry(0.01, qW * 0.62, 1.4, 4, 1, false, Math.PI / 4), 0x8f969c, qx, y + qH + 0.4 + 0.7, qz, 0, 0, 0, 1, 1, qL / qW * 1.0);
  for (const s of [-1, 1]) b.box(qW * 0.35, qH * 0.8, qL * 0.9, 0xd2c4a2, qx + s * (qW * 0.5 + qW * 0.17), y + qH * 0.4 + 0.4, qz);
  b.cyl(1.55, 1.6, 1.3, 0xd9ccb0, qx, y + qH + 1.0 + 0.65, qz + qL / 2 - 2, 16);
  m.lead.dome(1.6, 0x8a9198, qx, y + qH + 2.3, qz + qL / 2 - 2, 1.25, 22);
  crescent(m.gold, qx, y + qH + 2.3 + 2.0, qz + qL / 2 - 2, 0.75);
  // الرواق الشمالي
  const fz = qz - qL / 2 - 0.9;
  b.box(qW, 2.6, 1.6, 0xe0d4b8, qx, y + 1.7, fz);
  for (let i = 0; i < 7; i++) b.arch(0.75, 1.4, 0x4a3e2e, qx - qW / 2 + 0.57 + i * (qW - 1.14) / 6, y + 0.4, fz - 0.82, 0, 0.05);
  b.box(qW + 0.2, 0.25, 1.8, 0xcbbd9b, qx, y + 3.1, fz);

  // المآذن الأربع: باب الأسباط، والغوانمة، وباب السلسلة، والفخرية
  squareMinaret(b, m, x + W / 2 - 1.2, y, z - L / 2 + 4, 11, 0.95, 0xd9c9a3, 0x8f969c, true);
  squareMinaret(b, m, x - W / 2 + 1.2, y, z - L / 2 + 1.2, 12, 1, 0xd9c9a3, 0x8f969c, false);
  squareMinaret(b, m, x - W / 2 + 1.0, y, z + 1, 11, 0.9, 0xd9c9a3, 0x8f969c, false);
  squareMinaret(b, m, x - W / 2 + 1.4, y, z + L / 2 - 1.4, 10, 0.85, 0xd9c9a3, 0x8f969c, true);

  // زيتون وسبل ماء
  const rnd = mulberry32(17);
  for (let i = 0; i < 26; i++) {
    const ox = (rnd() - 0.5) * (W - 3), oz = (rnd() - 0.5) * (L - 3);
    if (Math.abs(ox + 0.6) < 7.6 && Math.abs(oz + 3.5) < 7.6) continue;
    if (Math.abs(ox + 1.2) < 5.5 && oz > L / 2 - 12) continue;
    olive(b, x + ox, y + 0.4, z + oz, 0.75 + rnd() * 0.35, rnd);
  }
  b.cyl(0.7, 0.8, 0.6, 0xe8dcc0, x + 4, y + 0.7, z + 5, 12); m.lead.dome(0.55, 0x8f969c, x + 4, y + 1.0, z + 5, 1, 10); // سبيل قايتباي (مبسّط)

  world.scene.add(b.mesh(MAT.flat), m.gold.mesh(M.gold), m.lead.mesh(M.lead));
  tb.flush(world.scene);
  world.platforms.push({ x, z, r: Math.min(W, L) / 2, y: y + 0.4 });
  world.colliders.push({ x: cx, z: cz, r: R + 0.6 }, { x: qx, z: qz - 0.5, hw: qW / 2, hd: qL / 2 + 1.3 });
  return { r: Math.hypot(W, L) / 2, dome: { x: cx, z: cz, y: py + H + 6 }, qibli: { x: qx, z: qz } };
}

// ───────────────────────── المسجد الحرام ─────────────────────────
/** الأروقة العثمانية بقبابها الصغيرة، والتوسعات بطوابقها، والمآذن، والحِجر، ومقام إبراهيم. */
export function buildHaram(world, x, z, y) {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() }, M = mats(), tb = new TexBatch();
  // صحن المطاف الرخامي
  b.cyl(12.4, 12.7, 0.4, 0xf7f5ef, x, y + 0.2, z, 48);
  // الأروقة العثمانية حول المطاف: عقود متتابعة وقباب صغيرة
  const R1 = 13.6, n = 34;
  for (let k = 0; k < n; k++) {
    const a0 = (k / n) * Math.PI * 2, a1 = ((k + 1) / n) * Math.PI * 2;
    const x0 = x + Math.cos(a0) * R1, z0 = z + Math.sin(a0) * R1, x1 = x + Math.cos(a1) * R1, z1 = z + Math.sin(a1) * R1;
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, ry = Math.atan2(x1 - x0, z1 - z0) + Math.PI / 2;
    b.box(0.45, 2.4, 0.45, 0xe9e2d0, x0, y + 1.2, z0, ry);
    b.archTop(Math.hypot(x1 - x0, z1 - z0) - 0.45, 0.3, 0xe9e2d0, mx, y + 2.4, mz, ry);
    b.add(new THREE.BoxGeometry(Math.hypot(x1 - x0, z1 - z0) + 0.1, 0.9, 0.3), 0xe9e2d0, mx, y + 3.45, mz, 0, ry, 0);
    m.lead.dome(0.95, 0xb9bfc4, x + Math.cos((a0 + a1) / 2) * (R1 + 1.3), y + 3.9, z + Math.sin((a0 + a1) / 2) * (R1 + 1.3), 0.9, 12);
  }
  b.torus(R1 + 1.2, 1.25, 0xe2dbc8, x, y + 3.85, z, Math.PI / 2, 48); // سقف الأروقة
  b.cyl(R1 + 2.6, R1 + 2.6, 0.2, 0xd7cfbc, x, y + 0.1, z, 48);
  // مبنى التوسعات: حلقة مربعة من طوابق بعقود
  const A = 19, T = 3.4, H = 7;
  for (const [ox, oz, w, d] of [[0, -A, 2 * A + T, T], [0, A, 2 * A + T, T], [-A, 0, T, 2 * A - T], [A, 0, T, 2 * A - T]]) {
    tb.box(M.haram, w, H, d, x + ox, y + H / 2, z + oz);
    b.box(w + 0.3, 0.35, d + 0.3, 0xd9cfb9, x + ox, y + H + 0.15, z + oz);
  }
  // المآذن: عند الأبواب والأركان، بطراز حجازي مملوكي ورؤوس ذهبية
  for (const [ox, oz] of [[-8, -A - T / 2 - 1.2], [8, -A - T / 2 - 1.2], [-A - T / 2 - 1.2, -6], [-A - T / 2 - 1.2, 6], [A + T / 2 + 1.2, -6], [A + T / 2 + 1.2, 6], [-5, A + T / 2 + 1.2], [5, A + T / 2 + 1.2], [A, -A], [-A, A], [A, A]]) { // الركن الشمالي الغربي يطل على الميناء
    mamlukMinaret(b, m, x + ox, y, z + oz, 22, 1.0);
  }
  // حِجر إسماعيل: جدار نصف دائري شمال غرب الكعبة
  b.torus(2.3, 0.28, 0xf4f1ea, x - 1.0, y + 0.75, z - 1.6, Math.PI / 2, 20, Math.PI, 0, -Math.PI / 4 * 3);
  b.torus(2.3, 0.3, 0xe8e2d2, x - 1.0, y + 0.95, z - 1.6, Math.PI / 2, 20, Math.PI, 0, -Math.PI / 4 * 3);
  // مقام إبراهيم: قفص ذهبي صغير مقابل باب الكعبة
  m.gold.cyl(0.35, 0.45, 0.9, 0xe8c35a, x + 2.9, y + 0.85, z - 1.2, 8);
  m.gold.dome(0.4, 0xe8c35a, x + 2.9, y + 1.3, z - 1.2, 1.4, 10);
  b.cyl(0.55, 0.6, 0.3, 0xf4f1ea, x + 2.9, y + 0.5, z - 1.2, 10);
  world.scene.add(b.mesh(MAT.flat), m.gold.mesh(M.gold), m.lead.mesh(M.lead));
  tb.flush(world.scene);
  world.platforms.push({ x, z, r: 12.5, y: y + 0.4 });
  for (const [ox, oz, w, d] of [[0, -A, 2 * A + T, T], [0, A, 2 * A + T, T], [-A, 0, T, 2 * A - T], [A, 0, T, 2 * A - T]]) world.colliders.push({ x: x + ox, z: z + oz, hw: w / 2, hd: d / 2 });
  return { r: A + T };
}

// ───────────────────────── المسجد النبوي ─────────────────────────
/** قاعة بشبكة قباب متحركة، والقبة الخضراء، ومآذن عشر، ومظلات الساحات. */
export function buildNabawi(world, x, z, y) {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() }, M = mats(), tb = new TexBatch();
  const W = 22, L = 26, H = 4.4;
  b.box(W + 16, 0.35, L + 14, 0xf6f3ec, x, y + 0.17, z); // الساحات الرخامية
  for (let i = -8; i <= 8; i++) b.box(0.06, 0.02, L + 13, 0xd9d2c4, x + i * 2.2, y + 0.36, z);
  tb.box(M.nabawi, W, H, L, x, y + H / 2 + 0.35, z);
  b.box(W + 0.4, 0.4, L + 0.4, 0xd8c7a4, x, y + H + 0.55, z);
  // صحنان داخليان مكشوفان (بلون أفتح على السطح)
  b.box(6, 0.06, 7, 0xf4efe3, x - 4, y + H + 0.78, z + 5);
  b.box(6, 0.06, 7, 0xf4efe3, x + 4, y + H + 0.78, z + 5);
  // القباب المتحركة: شبكة على السطح
  for (let i = -3; i <= 3; i++) for (let j = -4; j <= 4; j++) {
    const px = x + i * 2.8, pz = z + j * 2.8;
    if (Math.abs(px - (x - 4)) < 3.4 && Math.abs(pz - (z + 5)) < 3.8) continue;
    if (Math.abs(px - (x + 4)) < 3.4 && Math.abs(pz - (z + 5)) < 3.8) continue;
    if (Math.hypot(px - (x - 6), pz - (z - 9)) < 3) continue;
    b.box(2.3, 0.35, 2.3, 0xd8c7a4, px, y + H + 0.9, pz);
    m.glaze.dome(1.05, 0xc9bda2, px, y + H + 1.05, pz, 0.6, 12);
  }
  // القبة الخضراء فوق الحجرة النبوية (الركن الجنوبي الشرقي من المسجد الأول)
  const gx = x - 6, gz = z - 9;
  b.cyl(1.75, 1.85, 1.2, 0x2f8f4e, gx, y + H + 1.2, gz, 8);
  m.glaze.cyl(1.45, 1.5, 1.4, 0x2e9a52, gx, y + H + 2.4, gz, 24);
  m.glaze.dome(1.6, 0x2fa458, gx, y + H + 3.1, gz, 1.45, 26);
  m.gold.cyl(0.08, 0.14, 0.6, 0xe8c35a, gx, y + H + 3.1 + 2.5, gz, 8);
  crescent(m.gold, gx, y + H + 3.1 + 2.6, gz, 0.9);
  // المآذن العشر
  for (const [ox, oz] of [[-W / 2, -L / 2], [W / 2, -L / 2], [-W / 2, L / 2], [W / 2, L / 2], [-W / 2, 0], [W / 2, 0], [-3, L / 2], [3, L / 2], [-5, -L / 2], [2, -L / 2]]) {
    mamlukMinaret(b, m, x + ox, y + 0.35, z + oz, 20, 0.95);
  }
  // مظلات الساحات: أعمدة بقمم مقلوبة الهرم
  for (let i = -3; i <= 3; i++) for (const sz of [-L / 2 - 4.5, L / 2 + 4.5]) {
    const ux = x + i * 4.6, uz = z + sz;
    b.cyl(0.1, 0.14, 3.2, 0xece6da, ux, y + 1.95, uz, 8);
    b.add(new THREE.ConeGeometry(2.1, 0.8, 8, 1, true), 0xfbfaf6, ux, y + 3.5, uz, Math.PI, Math.PI / 8, 0);
  }
  for (let j = -2; j <= 2; j++) for (const sx of [-W / 2 - 4.5, W / 2 + 4.5]) {
    const ux = x + sx, uz = z + j * 5.2;
    b.cyl(0.1, 0.14, 3.2, 0xece6da, ux, y + 1.95, uz, 8);
    b.add(new THREE.ConeGeometry(2.1, 0.8, 8, 1, true), 0xfbfaf6, ux, y + 3.5, uz, Math.PI, Math.PI / 8, 0);
  }
  world.scene.add(b.mesh(MAT.double), m.gold.mesh(M.gold), m.glaze.mesh(M.glaze));
  tb.flush(world.scene);
  world.colliders.push({ x, z, hw: W / 2 + 0.5, hd: L / 2 + 0.5 });
  return { r: Math.hypot(W + 16, L + 14) / 2 };
}

// ───────────────────────── الجامع الأموي بدمشق ─────────────────────────
export function buildUmayyad(world, x, z, y) {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() }, M = mats(), tb = new TexBatch();
  const W = 18, L = 12; // الصحن شمالًا، وبيت الصلاة جنوبًا
  b.box(W, 0.35, L, 0xe6dcc6, x, y + 0.17, z);
  // بيت الصلاة: ثلاثة أسقف جملونية ومجاز أوسط بواجهة فسيفساء وقبة النسر
  const hz = z + L / 2 - 2.6, hH = 3.8;
  tb.box(M.umayyad, W, hH, 5.2, x, y + hH / 2 + 0.35, hz);
  b.add(new THREE.CylinderGeometry(0.01, 3.25, 1.2, 4, 1, false, Math.PI / 4), 0x7a8288, x, y + hH + 0.95, hz, 0, 0, 0, W / 2 / 2.3, 1, 2.6 / 2.3);
  tb.box(M.umayyad, 3.4, hH + 1.6, 5.4, x, y + (hH + 1.6) / 2 + 0.35, hz);
  b.add(new THREE.CylinderGeometry(0.01, 2.7, 1.3, 4, 1, false, Math.PI / 4), 0x7a8288, x, y + hH + 2.6, hz, 0, 0, 0, 0.9, 1, 1.4);
  domeOnDrum(b, m, x, y + hH + 1.95, hz, 1.6, 1.1, 0x7f878d, 0xd8ccb0, 1.15, 'lead');
  // الأروقة حول الصحن
  arcade(b, x - W / 2, z - L / 2, x + W / 2, z - L / 2, y + 0.35, 2.6, 12, 0xe2d6bd);
  arcade(b, x - W / 2, z - L / 2, x - W / 2, hz - 2.6, y + 0.35, 2.6, 6, 0xe2d6bd);
  arcade(b, x + W / 2, z - L / 2, x + W / 2, hz - 2.6, y + 0.35, 2.6, 6, 0xe2d6bd);
  // قبة الخزنة في الصحن: ثمانية على أعمدة
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.cyl(0.09, 0.1, 1.5, 0xece2cc, x - 4 + Math.cos(a) * 0.7, y + 1.1, z - 1 + Math.sin(a) * 0.7, 6); }
  b.cyl(0.95, 0.95, 1.0, 0x5f8a62, x - 4, y + 2.3, z - 1, 8);
  m.lead.dome(0.65, 0x7f878d, x - 4, y + 2.8, z - 1, 1, 10);
  // المآذن الثلاث: العروس (شمال)، وعيسى (جنوب شرق)، وقايتباي (جنوب غرب)
  squareMinaret(b, m, x, y, z - L / 2 - 0.6, 12, 1.0, 0xe2d6bd, 0x7f878d, true);
  squareMinaret(b, m, x + W / 2 - 0.4, y, hz + 2, 15, 1.0, 0xe2d6bd, 0x7f878d, false);
  m.lead.add(new THREE.ConeGeometry(0.8, 3.2, 8), 0x7f878d, x + W / 2 - 0.4, y + 15 * 0.88 + 0.35 + 1.4, hz + 2);
  squareMinaret(b, m, x - W / 2 + 0.4, y, hz + 2, 14, 0.9, 0xd9c9a3, 0x7f878d, true);
  world.scene.add(b.mesh(MAT.flat), m.gold.mesh(M.gold), m.lead.mesh(M.lead));
  tb.flush(world.scene);
  world.colliders.push({ x, z, hw: W / 2 + 0.3, hd: L / 2 + 0.3 });
  return { r: Math.hypot(W, L) / 2 + 1 };
}

// ───────────────────────── جامع الشيخ زايد الكبير ─────────────────────────
export function buildZayed(world, x, z, y) {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() }, M = mats(), tb = new TexBatch();
  const W = 20, L = 22;
  b.box(W + 6, 0.5, L + 6, 0xf4f2ec, x, y + 0.25, z);
  // البرك العاكسة حول المسجد
  for (const [ox, oz, w, d] of [[-(W / 2 + 1.8), 0, 2.2, L + 2], [W / 2 + 1.8, 0, 2.2, L + 2]]) b.box(w, 0.06, d, 0x2f7fa8, x + ox, y + 0.52, z + oz);
  // الصحن بأرضية زهرية
  b.box(W - 4, 0.05, L * 0.45, 0xfbfbf7, x, y + 0.53, z - L * 0.16);
  const rnd = mulberry32(21);
  for (let i = 0; i < 30; i++) b.cyl(0.35 + rnd() * 0.3, 0.35, 0.02, [0xd9a441, 0x6a9a5a, 0xc0584a][i % 3], x + (rnd() - 0.5) * (W - 6), y + 0.57, z - L * 0.16 + (rnd() - 0.5) * L * 0.4, 8);
  // بيت الصلاة جنوبًا والأروقة حول الصحن
  const hz = z + L / 2 - 4.5;
  tb.box(M.zayed, W, 4.2, 9, x, y + 2.6, hz);
  domeOnDrum(b, m, x, y + 4.7, hz, 3.1, 1.2, 0xffffff, 0xffffff, 1.18, 'glaze');
  for (const ox of [-5.2, 5.2]) domeOnDrum(b, m, x + ox, y + 4.7, hz, 1.7, 0.7, 0xffffff, 0xffffff, 1.15, 'glaze');
  for (const ox of [-8.2, 8.2]) for (const oz of [-2.6, 2.6]) { m.glaze.dome(0.9, 0xffffff, x + ox, y + 4.7, hz + oz, 1.1, 14); crescent(m.gold, x + ox, y + 5.65, hz + oz, 0.4); }
  for (const s of [-1, 1]) {
    arcade(b, x + s * W / 2, z - L / 2, x + s * W / 2, hz - 4.5, y + 0.5, 3, 7, 0xffffff, 1.8, 0xe9e4d8);
    for (let k = 0; k < 6; k++) { m.glaze.dome(0.75, 0xffffff, x + s * (W / 2 - 0.9), y + 3.7, z - L / 2 + 1.2 + k * 2.1, 1.1, 12); crescent(m.gold, x + s * (W / 2 - 0.9), y + 4.5, z - L / 2 + 1.2 + k * 2.1, 0.32); }
  }
  arcade(b, x - W / 2, z - L / 2, x + W / 2, z - L / 2, y + 0.5, 3, 10, 0xffffff, 1.8, 0xe9e4d8);
  // أعمدة النخيل الذهبية في الأروقة
  for (let k = 0; k < 10; k++) m.gold.cone(0.35, 0.5, 0xe8c35a, x - W / 2 + 1 + k * 2, y + 2.4, z - L / 2, 6);
  // المآذن الأربع في الأركان
  for (const [ox, oz] of [[-W / 2 - 0.6, -L / 2 - 0.6], [W / 2 + 0.6, -L / 2 - 0.6], [-W / 2 - 0.6, L / 2 + 0.6], [W / 2 + 0.6, L / 2 + 0.6]]) mamlukMinaret(b, m, x + ox, y + 0.5, z + oz, 21, 0.95, 0xffffff, 0xf0ede4);
  world.scene.add(b.mesh(MAT.flat), m.gold.mesh(M.gold), m.glaze.mesh(M.glaze));
  tb.flush(world.scene);
  world.colliders.push({ x, z: hz, hw: W / 2, hd: 4.5 });
  return { r: Math.hypot(W + 6, L + 6) / 2 };
}

// ───────────────────────── جامع محمد علي بقلعة القاهرة ─────────────────────────
export function buildMuhammadAli(world, x, z, y) {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() };
  const c = 0xe6dcc6, cap = 0x8a9198;
  b.box(18, 1.6, 20, 0xc9b48c, x, y + 0.8, z); // مصطبة القلعة
  const top = y + 1.6;
  // بيت الصلاة: مكعب تعلوه قبة كبرى وأنصاف قباب وقباب أركان
  b.box(9, 4.2, 9, c, x, top + 2.1, z + 4);
  m.lead.dome(2.4, cap, x, top + 6.4, z + 4, 1.05, 24);
  b.cyl(2.5, 2.6, 2.1, c, x, top + 5.3, z + 4, 24);
  crescent(m.gold, x, top + 6.4 + 2.5, z + 4, 0.9);
  for (const [ox, oz, ry] of [[3, 0, Math.PI / 2], [-3, 0, -Math.PI / 2], [0, 3, 0], [0, -3, Math.PI]]) {
    m.lead.add(new THREE.SphereGeometry(1.7, 16, 8, 0, Math.PI, 0, Math.PI / 2), cap, x + ox, top + 4.2, z + 4 + oz, 0, ry, 0);
  }
  for (const [ox, oz] of [[-3.6, -3.6], [3.6, -3.6], [-3.6, 3.6], [3.6, 3.6]]) { b.cyl(0.9, 0.9, 0.6, c, x + ox, top + 4.5, z + 4 + oz, 12); m.lead.dome(0.9, cap, x + ox, top + 4.8, z + 4 + oz, 1.05, 12); }
  // الصحن الشمالي بأروقة وقباب صغيرة، وبرج الساعة
  for (let k = -3; k <= 3; k++) for (const oz of [-4.2, -9.6]) { m.lead.dome(0.62, cap, x + k * 1.35, top + 2.5, z + oz, 1, 10); }
  arcade(b, x - 4.5, z - 0.6, x - 4.5, z - 9.8, top, 2.4, 6, c);
  arcade(b, x + 4.5, z - 0.6, x + 4.5, z - 9.8, top, 2.4, 6, c);
  arcade(b, x - 4.5, z - 9.8, x + 4.5, z - 9.8, top, 2.4, 6, c);
  b.box(1.2, 4, 1.2, 0xc9b48c, x, top + 2, z - 10.6); m.lead.dome(0.6, cap, x, top + 4, z - 10.6, 1.3, 10);
  // المئذنتان الرفيعتان
  for (const ox of [-5.1, 5.1]) pencilMinaret(b, m, x + ox, top, z - 0.3, 19, 0.38, c, cap);
  world.scene.add(b.mesh(MAT.flat), m.gold.mesh(mats().gold), m.lead.mesh(mats().lead));
  world.colliders.push({ x, z, hw: 9, hd: 10 });
  return { r: 14 };
}

// ───────────────────────── جامع الإمام الأعظم ببغداد ─────────────────────────
export function buildAdhamiya(world, x, z, y) {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() };
  const brick = 0xcaa77a, tile = 0x2f86b4;
  b.box(14, 0.35, 12, 0xe6dcc6, x, y + 0.17, z);
  b.box(8, 3.8, 6, brick, x, y + 2.25, z + 2);
  for (let i = 0; i < 4; i++) b.arch(1.0, 1.8, 0x2a5f80, x - 2.7 + i * 1.8, y + 0.4, z - 1.02, 0, 0.06);
  b.cyl(2.2, 2.3, 1.4, tile, x, y + 4.85, z + 2, 20);
  m.glaze.dome(2.3, 0x37a0c8, x, y + 5.55, z + 2, 1.2, 22);
  crescent(m.gold, x, y + 5.55 + 2.75, z + 2, 0.8);
  // المئذنة والساعة
  b.cyl(0.6, 0.75, 13, brick, x + 5, y + 6.5, z + 3, 10);
  b.cyl(1.0, 0.7, 0.5, tile, x + 5, y + 11, z + 3, 12);
  m.glaze.dome(0.6, 0x37a0c8, x + 5, y + 13, z + 3, 1.3, 12);
  crescent(m.gold, x + 5, y + 13.8, z + 3, 0.5);
  b.box(1.8, 9, 1.8, brick, x - 5, y + 4.5, z - 3);
  for (const [ox, oz, ry] of [[0, -0.92, 0], [0, 0.92, Math.PI], [0.92, 0, Math.PI / 2], [-0.92, 0, -Math.PI / 2]]) b.add(new THREE.CircleGeometry(0.65, 20), 0xf6f2e6, x - 5 + ox, y + 7.8, z - 3 + oz, 0, ry, 0);
  m.glaze.cone(1.25, 1.8, 0x37a0c8, x - 5, y + 9.9, z - 3, 4);
  world.scene.add(b.mesh(MAT.flat), m.gold.mesh(mats().gold), m.glaze.mesh(mats().glaze));
  world.colliders.push({ x, z: z + 2, hw: 4, hd: 3 });
  return { r: 9 };
}

// ───────────────────────── مسجد عام بطرز مختلفة ─────────────────────────
/**
 * style: 'gulf' (أبيض بقبة وقبتين ومئذنتين)، 'ottoman' (قبة رصاصية ومآذن رفيعة)،
 * 'najd' (طيني بمئذنة مربعة)، 'blue' (قبة زرقاء مزججة)، 'gold' (قبة ذهبية).
 */
export function mosqueStyled(world, x, z, y, s = 1, style = 'gulf') {
  const b = new Builder(), m = { gold: new Builder(), lead: new Builder(), glaze: new Builder() };
  const c = style === 'najd' ? 0xc8a06e : style === 'ottoman' ? 0xe6dcc6 : 0xf5f1e8;
  const W = 8 * s, L = 7 * s, H = 3.4 * s;
  b.box(W + 4 * s, 0.3, L + 5 * s, 0xe8e0cc, x, y + 0.15, z);
  b.box(W, H, L, c, x, y + H / 2 + 0.3, z + s);
  for (let i = 0; i < 4; i++) b.arch(0.9 * s, 1.6 * s, 0x5a4a38, x - W / 2 + W * (i + 0.5) / 4, y + 0.5, z + s - L / 2 - 0.02, 0, 0.06);
  arcade(b, x - W / 2, z + s - L / 2 - 1.6 * s, x + W / 2, z + s - L / 2 - 1.6 * s, y + 0.3, 2.4 * s, 5, c, 1.6 * s);
  if (style === 'najd') {
    for (let i = -3; i <= 3; i++) b.box(0.5 * s, 0.5 * s, 0.3 * s, 0xa77c4c, x + i * W / 7, y + H + 0.55, z + s - L / 2);
    b.box(1.8 * s, 9 * s, 1.8 * s, c, x + W / 2 + 0.6 * s, y + 4.5 * s, z - L / 2 + s);
    b.add(new THREE.CylinderGeometry(0.2 * s, 1.1 * s, 2.4 * s, 4, 1, false, Math.PI / 4), c, x + W / 2 + 0.6 * s, y + 10.2 * s, z - L / 2 + s);
  } else {
    const key = style === 'ottoman' ? 'lead' : style === 'gold' ? 'gold' : 'glaze';
    const col = { gulf: 0xf8f8f4, ottoman: 0x8a9198, blue: 0x2f86b4, gold: 0xf2c23a }[style] || 0xf8f8f4;
    domeOnDrum(b, m, x, y + H + 0.3, z + s, 2.3 * s, 1.0 * s, col, c, style === 'ottoman' ? 1.0 : 1.15, key);
    if (style === 'ottoman') for (const ox of [-1, 1]) pencilMinaret(b, m, x + ox * (W / 2 + 0.5 * s), y + 0.3, z - L / 2 + s, 14 * s, 0.35 * s, c);
    else for (const ox of style === 'gulf' ? [-1, 1] : [1]) mamlukMinaret(b, m, x + ox * (W / 2 + 0.8 * s), y + 0.3, z - L / 2, 13 * s, 0.75 * s, c, 0xe0d8c4);
  }
  world.scene.add(b.mesh(MAT.flat));
  if (!m.gold.empty) world.scene.add(m.gold.mesh(mats().gold));
  if (!m.lead.empty) world.scene.add(m.lead.mesh(mats().lead));
  if (!m.glaze.empty) world.scene.add(m.glaze.mesh(mats().glaze));
  world.colliders.push({ x, z: z + s, hw: W / 2, hd: L / 2 });
  return { r: Math.max(W, L) * 0.75 + 2 * s };
}
