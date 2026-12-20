// يولّد src/world/geo-data.js من بيانات Natural Earth (ملكية عامة):
//   - أشكال الدول: world-atlas (countries-50m)
//   - مناطق المملكة الإدارية الثلاث عشرة: tools/data/sau_adm1.json (من ne_10m_admin_1)
// كل دولة تصبح جزيرة: تبقى في موقعها النسبي الحقيقي، وتُصغَّر حول مركزها لتنفتح
// قنوات بحرية بين الجيران، وتُكبَّر الدول الصغيرة ليسهل الإبحار إليها.
// التشغيل: node tools/build-geo.mjs   (اختياري: --preview لحفظ معاينة JSON)
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { feature, merge } from 'topojson-client';

const require = createRequire(import.meta.url);
const topo = require('world-atlas/countries-50m.json');
const sauAdm = JSON.parse(fs.readFileSync(new URL('./data/sau_adm1.json', import.meta.url)));

// إسقاط متساوي المسافات حول وسط المملكة: x شرقًا، z جنوبًا (الشمال = z سالب)
const LON0 = 45, LAT0 = 25, K = 52, COS = Math.cos((LAT0 * Math.PI) / 180);
const proj = ([lon, lat]) => [(lon - LON0) * COS * K, -(lat - LAT0) * K];

// id: رمز ISO الرقمي في world-atlas. s: معامل الحجم حول المركز. off: إزاحة يدوية [x,z].
const COUNTRIES = [
  { key: 'sa', ids: ['682'], name: 'المملكة العربية السعودية', s: 0.9, off: [0, 0] },
  { key: 'ye', ids: ['887'], name: 'اليمن', s: 0.86, off: [2, 22] },
  { key: 'om', ids: ['512'], name: 'عُمان', s: 0.86, off: [30, 18] },
  { key: 'ae', ids: ['784'], name: 'الإمارات العربية المتحدة', s: 1.0, off: [30, -4] },
  { key: 'qa', ids: ['634'], name: 'قطر', s: 1.25, off: [16, -8] },
  { key: 'bh', ids: ['048'], name: 'البحرين', s: 2.6, off: [4, -12] },
  { key: 'kw', ids: ['414'], name: 'الكويت', s: 1.15, off: [22, -26] },
  { key: 'iq', ids: ['368'], name: 'العراق', s: 0.86, off: [18, -40] },
  { key: 'sy', ids: ['760'], name: 'سوريا', s: 0.86, off: [-8, -58] },
  { key: 'lb', ids: ['422'], name: 'لبنان', s: 1.35, off: [-52, -60] },
  { key: 'jo', ids: ['400'], name: 'الأردن', s: 0.88, off: [-6, -30] },
  { key: 'ps', ids: ['376', '275'], name: 'فلسطين', s: 1.15, off: [-50, -10] },
  { key: 'eg', ids: ['818'], name: 'مصر', s: 0.86, off: [-62, -6] },
];

// العواصم ومدن المملكة الرئيسية (خط الطول، خط العرض)
const CAPITALS = {
  sa: ['الرياض', 46.72, 24.69], ye: ['صنعاء', 44.21, 15.35], om: ['مسقط', 58.41, 23.59],
  ae: ['أبوظبي', 54.37, 24.47], qa: ['الدوحة', 51.53, 25.29], bh: ['المنامة', 50.58, 26.23],
  kw: ['مدينة الكويت', 47.98, 29.37], iq: ['بغداد', 44.36, 33.31], sy: ['دمشق', 36.29, 33.51],
  lb: ['بيروت', 35.5, 33.89], jo: ['عمّان', 35.93, 31.95], ps: ['القدس', 35.23, 31.78], eg: ['القاهرة', 31.24, 30.04],
};
const SA_CITIES = [
  // مكة والطائف مزاحتان شرقًا قليلًا (≈0.2°) حتى لا يتداخل الحرم مع ميناء جدة في المقياس المصغر
  ['الرياض', 46.72, 24.69, 'capital'], ['مكة المكرمة', 40.05, 21.42, 'holy'], ['المدينة المنورة', 39.61, 24.47, 'holy'],
  ['جدة', 39.17, 21.54, 'major'], ['الدمام', 50.1, 26.43, 'major'], ['الطائف', 40.64, 21.2, 'city'],
  ['تبوك', 36.57, 28.38, 'city'], ['أبها', 42.5, 18.22, 'city'], ['حائل', 41.69, 27.52, 'city'],
  ['بريدة', 43.97, 26.33, 'city'], ['جازان', 42.55, 16.89, 'city'], ['نجران', 44.13, 17.49, 'city'],
  ['الباحة', 41.47, 20.01, 'city'], ['سكاكا', 40.21, 29.97, 'city'], ['عرعر', 41.04, 30.98, 'city'],
  ['الأحساء', 49.59, 25.38, 'city'], ['ينبع', 38.06, 24.09, 'city'], ['العُلا', 37.92, 26.61, 'city'], ['الجبيل', 49.66, 27.01, 'city'],
];
const REGION_AR = {
  'Ar Riyad': ['منطقة الرياض', 'الرياض'], Makkah: ['منطقة مكة المكرمة', 'مكة المكرمة'], 'Al Madinah': ['منطقة المدينة المنورة', 'المدينة المنورة'],
  'Al Quassim': ['منطقة القصيم', 'بريدة'], 'Ash Sharqiyah': ['المنطقة الشرقية', 'الدمام'], '`Asir': ['منطقة عسير', 'أبها'],
  Tabuk: ['منطقة تبوك', 'تبوك'], "Ha'il": ['منطقة حائل', 'حائل'], 'Al Hudud ash Shamaliyah': ['منطقة الحدود الشمالية', 'عرعر'],
  Jizan: ['منطقة جازان', 'جازان'], Najran: ['منطقة نجران', 'نجران'], 'Al Bahah': ['منطقة الباحة', 'الباحة'], 'Al Jawf': ['منطقة الجوف', 'سكاكا'],
};

const area = (r) => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += (r[j][0] + r[i][0]) * (r[j][1] - r[i][1]); return a / 2; };
const centroid = (r) => {
  let a = 0, cx = 0, cz = 0;
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; a += f; cx += (r[j][0] + r[i][0]) * f; cz += (r[j][1] + r[i][1]) * f; }
  return [cx / (3 * a), cz / (3 * a)];
};
function simplify(ring, tol) { // Douglas–Peucker لحلقة مغلقة: تُقسم نصفين
  const r = ring.slice(0, ring.length - 1), h = r.length >> 1;
  return [...dp(r.slice(0, h + 1), tol).slice(0, -1), ...dp([...r.slice(h), r[0]], tol).slice(0, -1)];
}
function dp(pts, tol) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(); let md = 0, mi = -1;
    const [ax, az] = pts[a], [bx, bz] = pts[b], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz) || 1e-9;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((pts[i][0] - ax) * dz - (pts[i][1] - az) * dx) / L; if (d > md) { md = d; mi = i; } }
    if (md > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const flat = (r) => r.flatMap(([x, z]) => [Math.round(x * 10) / 10, Math.round(z * 10) / 10]);

const geoms = topo.objects.countries.geometries;
const out = { countries: [], regions: [], cities: [] };
const XF = {};
for (const C of COUNTRIES) {
  const gs = geoms.filter((g) => C.ids.includes(String(g.id)));
  if (gs.length !== C.ids.length) throw new Error('missing ' + C.key);
  const geo = gs.length > 1 ? merge(topo, gs) : feature(topo, gs[0]).geometry;
  const polys = geo.type === 'Polygon' ? [geo.coordinates] : geo.coordinates;
  let rings = polys.map((p) => p[0].map(proj));
  rings.sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
  const big = Math.abs(area(rings[0]));
  rings = rings.filter((r) => Math.abs(area(r)) > big * 0.04);
  const c = centroid(rings[0]);
  const xf = (p) => [c[0] + C.off[0] + (p[0] - c[0]) * C.s, c[1] + C.off[1] + (p[1] - c[1]) * C.s];
  XF[C.key] = xf;
  const tr = rings.map((r) => simplify(r.map(xf), 0.9));
  const [cn, clon, clat] = CAPITALS[C.key];
  const cap = xf(proj([clon, clat]));
  out.countries.push({ key: C.key, name: C.name, rings: tr.map(flat), capital: { name: cn, x: +cap[0].toFixed(1), z: +cap[1].toFixed(1) } });
}
for (const f of sauAdm.features) {
  const [name, seat] = REGION_AR[f.properties.name];
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  let rings = polys.map((p) => p[0].map(proj));
  rings.sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
  const main = rings[0];
  const c = XF.sa(centroid(main));
  out.regions.push({ name, seat, x: +c[0].toFixed(1), z: +c[1].toFixed(1), rings: [flat(simplify(main.map(XF.sa), 0.8))] });
}
for (const [name, lon, lat, kind] of SA_CITIES) {
  const p = XF.sa(proj([lon, lat]));
  out.cities.push({ name, kind, x: +p[0].toFixed(1), z: +p[1].toFixed(1) });
}
// ملامح التضاريس الحقيقية: سلاسل جبال وكثبان وواحات وأنهار (خط الطول، خط العرض)
const FEATURES = [
  ['sa', 'ridge', [[35.6, 28.6], [36.6, 27.4], [37.8, 25.6], [39.2, 23.6], [40.3, 21.6], [41.2, 20.0], [42.3, 18.6], [43.2, 17.3]], 22, 17], // السروات والحجاز
  ['sa', 'ridge', [[45.9, 26.6], [46.3, 25.2], [46.4, 24.2], [45.9, 22.6], [45.3, 21.0]], 6, 6], // جبال طويق
  ['sa', 'dunes', [[50.5, 20.0]], 0, 150], // الربع الخالي
  ['sa', 'dunes', [[41.0, 28.4]], 0, 60], // النفود الكبير
  ['sa', 'band', [[44.8, 28.2], [46.4, 26.2], [47.5, 24.2], [47.9, 22.2]], 0, 10], // الدهناء
  ['sa', 'green', [[43.9, 26.3]], 0, 13], ['sa', 'green', [[49.6, 25.4]], 0, 10], ['sa', 'green', [[39.6, 24.5]], 0, 7],
  ['sa', 'green', [[37.9, 26.6]], 0, 5], ['sa', 'green', [[36.6, 28.4]], 0, 6], ['sa', 'green', [[41.7, 27.5]], 0, 6],
  ['sa', 'green', [[42.5, 18.3]], 0, 12], ['sa', 'green', [[46.6, 24.7]], 0, 5],
  ['ye', 'ridge', [[43.4, 13.2], [44.0, 14.5], [44.2, 15.5], [43.8, 16.8]], 20, 14],
  ['om', 'ridge', [[56.3, 25.4], [56.4, 24.5], [57.3, 23.4], [58.5, 23.0], [59.3, 22.6]], 16, 8],
  ['ae', 'ridge', [[56.1, 25.6], [56.2, 24.7]], 9, 4],
  ['lb', 'ridge', [[35.6, 33.4], [36.0, 34.1], [36.3, 34.6]], 13, 4], ['lb', 'green', [[35.7, 33.8]], 0, 14],
  ['sy', 'ridge', [[35.9, 33.4], [36.4, 34.0]], 9, 5], ['sy', 'ridge', [[36.0, 35.0], [36.2, 35.9]], 8, 4], ['sy', 'green', [[36.0, 35.2]], 0, 10],
  ['ps', 'ridge', [[35.0, 31.3], [35.2, 32.0], [35.3, 32.6]], 6, 4], ['ps', 'green', [[35.1, 32.3]], 0, 12],
  ['jo', 'ridge', [[35.5, 29.7], [35.7, 31.0], [35.8, 32.3]], 10, 5],
  ['eg', 'ridge', [[32.6, 29.4], [33.5, 27.5], [34.6, 24.5], [35.5, 23.0]], 11, 7], ['eg', 'ridge', [[33.8, 28.4], [34.1, 28.9]], 13, 5],
  ['eg', 'river', [[31.4, 31.4], [31.2, 30.1], [31.0, 29.0], [30.8, 27.6], [31.6, 26.3], [32.6, 25.7], [32.9, 24.1], [31.4, 22.0]], 0, 5],
  ['eg', 'green', [[31.0, 30.8]], 0, 32],
  ['iq', 'ridge', [[42.8, 37.1], [44.5, 36.9], [45.8, 35.6], [46.0, 35.0]], 13, 10],
  ['iq', 'river', [[42.6, 37.0], [43.1, 36.3], [43.7, 34.6], [44.4, 33.3], [45.8, 32.4], [47.4, 31.0], [48.0, 30.4]], 0, 4],
  ['iq', 'river', [[41.0, 34.4], [42.4, 33.7], [43.8, 32.6], [45.2, 31.6], [46.3, 31.0], [47.3, 31.0]], 0, 4],
  ['sy', 'river', [[38.3, 36.3], [39.0, 36.0], [40.1, 35.3], [40.9, 34.5]], 0, 4],
];
out.features = FEATURES.map(([k, type, pts, h, w]) => ({ c: k, type, h, w, pts: flat(pts.map((p) => XF[k](proj(p)))) }));
// نقاط مرجعية لمهام المملكة
const P = (lon, lat) => { const [x, z] = XF.sa(proj([lon, lat])); return { x: +x.toFixed(1), z: +z.toFixed(1) }; };
out.poi = {
  riyadh: P(46.72, 24.69), diriyah: P(46.45, 24.80), qassim: P(43.97, 26.33), tuwaiq: P(46.2, 24.4), dahna: P(47.6, 24.6),
  makkah: P(40.05, 21.42), madinah: P(39.61, 24.47), jeddah: P(39.17, 21.54), dammam: P(50.1, 26.43), nafud: P(41.0, 28.4), rub: P(50.5, 20.0), abha: P(42.5, 18.22),
};

// حدود العالم
let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
for (const C of out.countries) for (const r of C.rings) for (let i = 0; i < r.length; i += 2) { minX = Math.min(minX, r[i]); maxX = Math.max(maxX, r[i]); minZ = Math.min(minZ, r[i + 1]); maxZ = Math.max(maxZ, r[i + 1]); }
out.bounds = { minX, maxX, minZ, maxZ };

const js = `// مولَّد آليًا بواسطة tools/build-geo.mjs — لا تعدّله يدويًا.
// المصدر: Natural Earth (ملكية عامة). الإحداثيات بالأمتار في عالم اللعبة: x شرقًا، z جنوبًا.
export const GEO = ${JSON.stringify(out)};
`;
fs.writeFileSync(new URL('../src/world/geo-data.js', import.meta.url), js);
if (process.argv.includes('--preview')) fs.writeFileSync(process.argv[process.argv.indexOf('--preview') + 1], JSON.stringify(out));
console.log('countries', out.countries.length, 'regions', out.regions.length, 'bounds', out.bounds, 'bytes', js.length);
