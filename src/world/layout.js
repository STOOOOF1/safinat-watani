// تخطيط العالم البحري: x = الشرق، z = الجنوب، y = الأعلى (بالأمتار).
// الشمال هو اتجاه z السالب، فالخريطة تُرسم والشمال إلى الأعلى.

/** الميناء: جزيرة صغيرة في وسط البحر، ورصيفها يمتد شمالًا. */
export const PORT = { x: 0, z: 120, r: 44, h: 2.2, dock: { x: 0, z: 52 } };

/**
 * الجزر الخمس. biome يحدد شكل التضاريس وألوانها.
 * open: الجزيرة المبنية القابلة للعب الآن، وبقيتها «قريبًا».
 */
export const ISLANDS = [
  {
    id: 'wasat', name: 'جزيرة الوسط', short: 'الوسط', regions: ['الرياض', 'القصيم'],
    x: 0, z: -140, r: 80, biome: 'najd', open: true,
    light: { x: 4, z: -200 }, icon: '🏙️',
  },
  {
    id: 'gharb', name: 'جزيرة الغرب', short: 'الغرب', regions: ['مكة المكرمة', 'المدينة المنورة'],
    x: -390, z: -70, r: 82, biome: 'hijaz', open: false,
    light: { x: -450, z: -66 }, icon: '⚓',
  },
  {
    id: 'sharq', name: 'جزيرة الشرق', short: 'الشرق', regions: ['المنطقة الشرقية'],
    x: 370, z: -110, r: 80, biome: 'gulf', open: false,
    light: { x: 430, z: -112 }, icon: '🛢️',
  },
  {
    id: 'shamal', name: 'جزيرة الشمال', short: 'الشمال', regions: ['تبوك', 'الجوف', 'الحدود الشمالية', 'حائل'],
    x: -40, z: -480, r: 84, biome: 'north', open: false,
    light: { x: -38, z: -544 }, icon: '❄️',
  },
  {
    id: 'janub', name: 'جزيرة الجنوب', short: 'الجنوب', regions: ['عسير', 'الباحة', 'جازان', 'نجران'],
    x: -210, z: 370, r: 86, biome: 'asir', open: false,
    light: { x: -212, z: 434 }, icon: '⛰️',
  },
];
export const ISLAND = Object.fromEntries(ISLANDS.map((i) => [i.id, i]));

/** معالم جزيرة الوسط (مواضع على اليابسة). */
export const WASAT = {
  riyadh: { x: 14, z: -128 },      // مدينة الرياض: برج وقصر المصمك
  masmak: { x: -6, z: -118 },
  diriyah: { x: -24, z: -132 },    // الدرعية (حي الطريف) على وادي حنيفة
  tuwaiq: { x: -50, z: -150 },     // حافة جبال طويق غرب الجزيرة
  qassim: { x: -18, z: -188 },     // القصيم في الشمال الغربي: نخيل وتمور
  dahna: { x: 50, z: -150 },       // كثبان رملية شرق الجزيرة
};

/** نقاط بدء المهام على الماء (يقترب منها الطالب بالسفينة). */
export const STAGE_SITES = {
  wasat_compass: { x: -96, z: -40 },
  wasat_capital: { x: 96, z: -112 },
  wasat_najd: { x: -98, z: -176 },
  wasat_test: { x: 14, z: -246 },
};

/** شبكة مرحلة البوصلة: في مياه مفتوحة جنوب غرب جزيرة الوسط. */
export const GRID = { x: -150, z: -6, cell: 12, n: 7 };

export const SPAWN = { x: 0, z: 40, yaw: Math.PI };
