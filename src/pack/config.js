// حزمة مادة الدراسات الاجتماعية والمواطنة — «سفينة الدول»
// مبنية من قالب جزيرة المعرفة؛ راجع docs/TEMPLATE.md.
// هوية المادة كلها هنا: الأسماء والألوان ونصوص الشهادة.
export const PACK = {
  id: 'watani',
  title: 'سفينة الدول',
  subtitle: 'رحلة بحرية بين المملكة والدول العربية',
  menuTop: 'هيا نُبحر!',
  menuSubtitle: 'لعبة ثلاثية الأبعاد في الدراسات الاجتماعية والمواطنة: أبحر بسفينتك بين الدول بأشكالها الحقيقية، وتعرّف على المملكة ومناطقها ومدنها وعواصم جيرانها',
  islandName: 'جزر الدول',
  plazaName: 'ميناء جدة الإسلامي',
  companionName: 'بوصلة',
  companionHelp: 'رفيقتك «بوصلة» تدلّك على الطريق: اتبع السهم الذهبي إلى الشعاع المضيء على الماء، ثم اضغط زر البدء لتبدأ المهمة.',
  heroName: 'ربّان الدول',
  saveKey: 'safinat-watani-v1',
  exportPrefix: 'WATANI1.',
  appId: 'safinat-watani',
  progressUnit: 'مهام',
  // مجموعة التقدّم: مهام كل دولة (المملكة أولًا)
  progressGroups: [
    { kind: 'wasat', label: 'المملكة', heading: 'المملكة العربية السعودية — الاتجاهات والرياض ونجد' },
  ],
  islandsSoon: 'مهام مصر وفلسطين والأردن وسوريا ولبنان والعراق والكويت والبحرين وقطر والإمارات وعُمان واليمن — تُفتح قريبًا بإذن الله',
  certificate: {
    title: 'شهادة ربّان سفينة الدول',
    closing: ['{أحسنتَ يا ربّان الدول|أحسنتِ يا ربّانة الدول}! {واصل|واصلي} الإبحار بين الدول وتعلّم المزيد.'],
  },
  palette: {
    // ألوان الخريطة البحرية القديمة
    flag: 0x0b6b3a, sand: 0xe6cf9a, sea: 0x1d5f8a, gold: 0xc9a13b, coral: 0xe9735b,
    wood: 0x7a5230, woodDark: 0x553a22, sail: 0xf4ead2, rope: 0xb99a63, stone: 0xcdb88e, mud: 0xc9a173,
    terrain: {
      sandWet: 0xb9a57e, sand: 0xead7a4, dune: 0xe2bf7c, desert: 0xd9b276, plateau: 0xc89c68,
      rock: 0x9a7a5c, rockHigh: 0xb7a48a, grassA: 0x8fb35a, grassB: 0x4f8a3c, path: 0xd8c491,
    },
  },
  ui: {
    vars: {
      '--gold': '#d9b04a', '--gold2': '#fbeec8', '--navy': '#10324a',
      '--navy2': '#174a63', '--teal': '#0b6b3a', '--txt': '#fdf6e3',
      '--flag': '#0b6b3a', '--sand': '#e6cf9a', '--sea': '#1d5f8a', '--coral': '#e9735b', '--ink': '#3b2a14',
    },
  },
};
