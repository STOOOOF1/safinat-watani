// حزمة مادة الدراسات الاجتماعية والمواطنة — «سفينة وطني»
// مبنية من قالب جزيرة المعرفة؛ راجع docs/TEMPLATE.md.
// هوية المادة كلها هنا: الأسماء والألوان ونصوص الشهادة.
export const PACK = {
  id: 'watani',
  title: 'سفينة وطني',
  subtitle: 'رحلة بحرية بين جزر المملكة',
  menuTop: 'هيا نُبحر!',
  menuSubtitle: 'لعبة ثلاثية الأبعاد في الدراسات الاجتماعية والمواطنة: أبحر بسفينتك بين جزر الوطن وتعلّم جهاته ومناطقه',
  islandName: 'جزر الوطن',
  plazaName: 'ميناء الوطن',
  companionName: 'بوصلة',
  companionHelp: 'رفيقتك «بوصلة» تدلّك على الطريق: اتبع السهم الذهبي إلى الشعاع المضيء على الماء، ثم اضغط زر البدء لتبدأ المهمة.',
  heroName: 'ربّان الوطن',
  saveKey: 'safinat-watani-v1',
  exportPrefix: 'WATANI1.',
  appId: 'safinat-watani',
  progressUnit: 'مهام',
  // مجموعة التقدّم: الجزر الخمس ومهام كل جزيرة
  progressGroups: [
    { kind: 'wasat', label: 'الوسط', heading: 'جزيرة الوسط — الرياض والقصيم' },
  ],
  islandsSoon: 'جزيرة الغرب • جزيرة الشرق • جزيرة الشمال • جزيرة الجنوب — تُفتح قريبًا بإذن الله',
  certificate: {
    title: 'شهادة ربّان جزيرة الوسط',
    closing: ['{أحسنتَ يا ربّان الوطن|أحسنتِ يا ربّانة الوطن}! {واصل|واصلي} الإبحار في جزر وطنك وتعلّم المزيد.'],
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
