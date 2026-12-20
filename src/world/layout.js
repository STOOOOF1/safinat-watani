// تخطيط عالم «سفينة الدول»: x = الشرق، z = الجنوب، y = الأعلى (بالأمتار).
// الشمال هو اتجاه z السالب، فالخريطة تُرسم والشمال إلى الأعلى.
// أشكال الدول ومواضع المدن في geo-data.js (مولَّدة من Natural Earth).
import { GEO } from './geo-data.js';

/** ميناء جدة الإسلامي: محطة الانطلاق، ورصيفه يمتد غربًا في البحر الأحمر. */
const J = GEO.poi.jeddah;
export const PORT = { x: J.x + 2, z: J.z - 20, yardR: 22, h: 2.2, rot: Math.PI / 2, pierLen: 40 };
PORT.dock = { x: PORT.x - (PORT.yardR + PORT.pierLen + 6), z: PORT.z };

/**
 * أرضيات مستوية تحت المعالم الكبرى (تُسطَّح التضاريس عندها، وتصبح يابسة إن كانت على الشاطئ).
 * key: الدولة صاحبة الأرض، r: نصف القطر، h: الارتفاع.
 */
const CAP = Object.fromEntries(GEO.countries.map((c) => [c.key, c.capital]));
const PAD_SPEC = [
  ['sa', GEO.poi.makkah, 25, 9], ['sa', GEO.poi.madinah, 20, 5.6],
  ['ps', CAP.ps, 16, 5], ['sy', CAP.sy, 13, 3], ['ae', CAP.ae, 14, 1.6], ['eg', CAP.eg, 14, 2.4],
  ['iq', CAP.iq, 10, 2.4], ['qa', CAP.qa, 9, 1.6], ['bh', CAP.bh, 8, 1.5], ['kw', CAP.kw, 10, 1.6],
  ['lb', CAP.lb, 8, 1.8], ['om', CAP.om, 10, 1.8], ['jo', CAP.jo, 10, 5.5], ['ye', CAP.ye, 11, 21],
];
export const PADS = PAD_SPEC.map(([key, p, r, h]) => ({ key, x: p.x, z: p.z, r, h }));

/** أيقونات الدول ومعالمها المعروفة. */
const ICON = { sa: '🕋', ye: '🏔️', om: '🏰', ae: '🏙️', qa: '🏟️', bh: '🌊', kw: '🗼', iq: '🌴', sy: '🕌', lb: '🌲', jo: '🏛️', ps: '🕌', eg: '🔺' };

/**
 * الجزر = الدول. open: الدولة المبنية مهامها الآن (المملكة)، وبقيتها «قريبًا».
 * x,z: موضع اسم الدولة، r: نصف قطر تقريبي، light: منارتها (تُحسب بعد بناء التضاريس).
 */
export const ISLANDS = GEO.countries.map((C) => {
  const r0 = C.rings[0]; let a = 0, x = 0, z = 0;
  for (let i = 0, j = r0.length - 2; i < r0.length; j = i, i += 2) a += (r0[j] + r0[i]) * (r0[j + 1] - r0[i + 1]);
  for (let i = 0; i < r0.length; i += 2) { x += r0[i]; z += r0[i + 1]; }
  return {
    id: C.key, name: C.name, short: C.name.replace('المملكة العربية ', '').replace(' العربية المتحدة', ''),
    capital: C.capital, x: x / (r0.length / 2), z: z / (r0.length / 2), r: Math.sqrt(Math.abs(a / 2) / Math.PI),
    open: C.key === 'sa', icon: ICON[C.key] || '🏝️', light: null,
  };
});
export const ISLAND = Object.fromEntries(ISLANDS.map((i) => [i.id, i]));

/** معالم المملكة المستعملة في المهام (على اليابسة). */
const R = GEO.poi.riyadh;
export const WASAT = {
  riyadh: R,
  masmak: { x: R.x - 13, z: R.z + 9 },
  diriyah: { x: R.x - 24, z: R.z - 10 },
  tuwaiq: GEO.poi.tuwaiq,
  qassim: GEO.poi.qassim,
  dahna: GEO.poi.dahna,
};
export const POI = GEO.poi;

/**
 * نقاط بدء المهام على الماء، وشبكة البوصلة. تُملأ في placeSites() بعد بناء التضاريس،
 * بالبحث عن مياه مفتوحة قرب مراسٍ مقصودة.
 */
export const STAGE_SITES = {};
export const GRID = { x: 0, z: 0, cell: 12, n: 7 };
export const SPAWN = { x: PORT.dock.x - 6, z: PORT.dock.z, yaw: -Math.PI / 2 };

/** مراسي المهام: موضع مقصود + أقل بُعد عن اليابسة. */
const ANCHORS = {
  wasat_compass: { x: J.x - 120, z: J.z - 160, clear: 66 }, // البحر الأحمر شمال غرب جدة (شبكة 84م)
  wasat_capital: { x: GEO.poi.dammam.x + 40, z: GEO.poi.dammam.z - 20, clear: 14 }, // الخليج العربي قبالة الدمام
  wasat_najd: { x: GEO.poi.madinah.x - 70, z: GEO.poi.madinah.z + 10, clear: 16 }, // قبالة ينبع غرب المدينة
  wasat_test: { x: PORT.dock.x - 30, z: PORT.dock.z + 46, clear: 16 }, // قرب منارة المملكة في جدة
};

/** يحدد مواقع المهام والمنارات. seaPoint/coastPoint من terrain.js. */
export function placeSites({ seaPoint, coastPoint }) {
  for (const [id, a] of Object.entries(ANCHORS)) {
    const p = seaPoint(a.x, a.z, a.clear);
    STAGE_SITES[id] = { x: p.x, z: p.z };
  }
  const g = STAGE_SITES.wasat_compass;
  GRID.x = g.x; GRID.z = g.z;
  for (const I of ISLANDS) {
    const to = I.id === 'sa' ? { x: PORT.x + 10, z: PORT.z + 40 } : I.capital;
    I.light = coastPoint(I.id, to.x, to.z, 6, I.id === 'sa' ? 0 : Math.min(26, I.r * 0.7));
  }
}
