// تخصيص المعلم/المنهج، سجلّات المهام، مستويات التقرير، وتصدير التقدم.
// منطق نقي بلا DOM ليُختبر في Node، وتستعمله الواجهة والمحرك.
import { PACK } from '../pack/config.js';

export const DEFAULT_SETUP = {
  curriculum: 'الدراسات الاجتماعية والمواطنة',
  grade: '',
  school: '',
  principal: '',
  teacher: '',
  teacherTitle: 'الأستاذ', // الأستاذ | الأستاذة
  studentKind: 'boy', // boy | girl — الافتراضي، ويبقى للطالب تغيير شخصيته
};

const clean = (v, max = 80) => String(v ?? '').trim().slice(0, max);

export function normalizeSetup(raw = {}) {
  const s = { ...DEFAULT_SETUP, ...(raw || {}) };
  return {
    curriculum: clean(s.curriculum) || DEFAULT_SETUP.curriculum,
    grade: clean(s.grade),
    school: clean(s.school),
    principal: clean(s.principal, 60),
    teacher: clean(s.teacher, 60),
    teacherTitle: s.teacherTitle === 'الأستاذة' ? 'الأستاذة' : 'الأستاذ',
    studentKind: s.studentKind === 'girl' ? 'girl' : 'boy',
  };
}

export function principalLabel(setup) {
  const s = normalizeSetup(setup);
  return s.principal ? `مدير المدرسة: ${s.principal}` : 'مدير المدرسة';
}
// رقم فتح صفحة المعلم فقط؛ الطالب بلا أي رقم سري.
export function checkTeacherPin(pin) { return String(pin ?? '').trim() === '1122'; }

export function teacherLabel(setup) {
  const s = normalizeSetup(setup);
  return s.teacher ? `${s.teacherTitle} ${s.teacher}` : s.teacherTitle;
}

export function heroWord(kind) { return kind === 'girl' ? 'بطلة' : 'بطل'; }
export function heroTitle(kind) { return kind === 'girl' ? 'ربّانة الوطن' : 'ربّان الوطن'; }
export function wellDone(kind) { return kind === 'girl' ? 'أحسنتِ' : 'أحسنتَ'; }

/** معاملات رابط التخصيص: curriculum, grade, school, teacher, tt=m|f, kind=boy|girl */
export function setupFromSearch(search) {
  const q = new URLSearchParams(String(search || '').replace(/^\?/, ''));
  if (![...q.keys()].some((k) => ['curriculum', 'grade', 'school', 'principal', 'teacher', 'tt', 'kind'].includes(k))) return null;
  return normalizeSetup({
    curriculum: q.get('curriculum') || DEFAULT_SETUP.curriculum,
    grade: q.get('grade') || '',
    school: q.get('school') || '',
    principal: q.get('principal') || '',
    teacher: q.get('teacher') || '',
    teacherTitle: q.get('tt') === 'f' ? 'الأستاذة' : 'الأستاذ',
    studentKind: q.get('kind') === 'girl' ? 'girl' : 'boy',
  });
}

export function buildSetupUrl(base, setup) {
  const s = normalizeSetup(setup);
  const u = new URL(base);
  u.search = '';
  u.hash = '';
  const q = new URLSearchParams({
    curriculum: s.curriculum, grade: s.grade, school: s.school, principal: s.principal, teacher: s.teacher,
    tt: s.teacherTitle === 'الأستاذة' ? 'f' : 'm', kind: s.studentKind,
  });
  for (const [k, v] of [...q.entries()]) if (!v) q.delete(k);
  u.search = q.toString();
  return u.toString();
}

export function emptyMission() {
  return {
    attempts: 0, completions: 0, stars: 0, mistakes: 0, bestMistakes: null,
    quizCorrect: 0, quizTotal: 0, bestQuizCorrect: 0, bestQuizTotal: 0,
    seconds: 0, startedAt: null, completedAt: null, lastPlayedAt: null,
  };
}

export function missionStatus(rec) {
  if (!rec || !rec.attempts) return 'not-started';
  return rec.completions > 0 ? 'completed' : 'in-progress';
}
export const STATUS_AR = { 'not-started': 'لم تبدأ', 'in-progress': 'قيد التنفيذ', completed: 'مكتملة' };

/**
 * نسبة إتقان المهمة: ٦٠٪ لأفضل نتيجة اختبار + ٤٠٪ للنجوم (من ٣).
 * المستوى: متقن ≥٨٥٪، جيد ٦٠–٨٤٪، يحتاج إلى دعم <٦٠٪ (للمكتملة فقط).
 */
export function missionScore(rec) {
  if (!rec || !rec.completions) return 0;
  const quiz = rec.bestQuizTotal ? rec.bestQuizCorrect / rec.bestQuizTotal : 0;
  return Math.round(quiz * 60 + (Math.min(3, rec.stars || 0) / 3) * 40);
}
export function missionLevel(rec) {
  if (!rec || !rec.completions) return '—';
  const s = missionScore(rec);
  return s >= 85 ? 'متقن' : s >= 60 ? 'جيد' : 'يحتاج إلى دعم';
}
export function overallGrade(pct) {
  return pct >= 90 ? 'ممتاز' : pct >= 80 ? 'جيد جدًا' : pct >= 65 ? 'جيد' : pct >= 50 ? 'مقبول' : 'يحتاج إلى دعم';
}

/** ملخص التقرير من سجلّات المهام بترتيب المراحل. */
export function summarizeMissions(ids, missions = {}) {
  const rows = ids.map((id) => {
    const rec = { ...emptyMission(), ...(missions[id] || {}) };
    return { id, rec, status: missionStatus(rec), score: missionScore(rec), level: missionLevel(rec) };
  });
  const pct = rows.length ? Math.round(rows.reduce((a, r) => a + r.score, 0) / rows.length) : 0;
  return {
    rows, pct, grade: overallGrade(pct),
    completed: rows.filter((r) => r.status === 'completed').length,
    strengths: rows.filter((r) => r.level === 'متقن' || r.level === 'جيد'),
    support: rows.filter((r) => r.status !== 'completed' || r.level === 'يحتاج إلى دعم'),
    seconds: rows.reduce((a, r) => a + (r.rec.seconds || 0), 0),
    attempts: rows.reduce((a, r) => a + (r.rec.attempts || 0), 0),
    mistakes: rows.reduce((a, r) => a + (r.rec.mistakes || 0), 0),
  };
}

export function fmtDuration(sec) {
  const s = Math.max(0, Math.round(sec || 0));
  if (s < 60) return `${s} ث`;
  const m = Math.floor(s / 60), r = s % 60;
  if (m < 60) return r ? `${m} د ${r} ث` : `${m} د`;
  return `${Math.floor(m / 60)} س ${m % 60} د`;
}

export function fmtDate(ts) {
  if (!ts) return '—';
  try { return new Date(ts).toLocaleDateString('ar-SA-u-ca-gregory', { year: 'numeric', month: 'long', day: 'numeric' }); }
  catch { return new Date(ts).toISOString().slice(0, 10); }
}

// ── تصدير/استيراد التقدم برمز قابل للنسخ (JSON مرمّز base64url) ──
const b64urlEncode = (str) => {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const b64urlDecode = (code) => {
  const bin = atob(String(code).trim().replace(/-/g, '+').replace(/_/g, '/'));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

export function exportProgress(save) {
  const data = {
    v: 1, app: PACK.appId,
    name: save.name || '', kind: save.kind || 'boy', diff: save.diff ?? 0,
    setup: normalizeSetup(save.setup), stars: save.stars || {}, pearls: save.pearls || [],
    missions: save.missions || {}, seenIntro: !!save.seenIntro, finale: !!save.finale,
    students: (save.students || []).map(sanitizeStudent).filter(Boolean),
    activeStudentId: save.activeStudentId || null,
  };
  return PACK.exportPrefix + b64urlEncode(JSON.stringify(data));
}

export function importProgress(code) {
  const raw = String(code || '').trim();
  if (!raw.startsWith(PACK.exportPrefix)) throw new Error('رمز غير صالح');
  const data = JSON.parse(b64urlDecode(raw.slice(PACK.exportPrefix.length)));
  if (!data || data.app !== PACK.appId || data.v !== 1) throw new Error('رمز غير صالح');
  const missions = {};
  for (const [id, rec] of Object.entries(data.missions || {})) {
    if (/^[a-z0-9_-]+$/i.test(id)) missions[id] = { ...emptyMission(), ...rec };
  }
  return {
    name: clean(data.name, 60), kind: data.kind === 'girl' ? 'girl' : 'boy',
    diff: [0, 1, 2].includes(data.diff) ? data.diff : 0,
    setup: normalizeSetup(data.setup),
    stars: data.stars && typeof data.stars === 'object' ? data.stars : {},
    pearls: Array.isArray(data.pearls) ? data.pearls.filter((n) => Number.isInteger(n)) : [],
    missions, seenIntro: !!data.seenIntro, finale: !!data.finale,
    students: (Array.isArray(data.students) ? data.students : []).map(sanitizeStudent).filter(Boolean),
    activeStudentId: data.activeStudentId || null,
  };
}

// ── قائمة الطلاب وتقرير الفصل ──
export function emptyStudent(name = '', kind = 'boy', grade = '', registered = true) {
  return {
    id: 's' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4),
    name: clean(name, 60), kind: kind === 'girl' ? 'girl' : 'boy', grade: clean(grade, 40),
    registered: registered !== false,
    diff: 0, stars: {}, pearls: [], missions: {}, seenIntro: false, finale: false, pos: null,
  };
}

export function sanitizeStudent(raw) {
  if (!raw || typeof raw !== 'object' || !clean(raw.name, 60)) return null;
  const missions = {};
  for (const [id, rec] of Object.entries(raw.missions || {})) {
    if (/^[a-z0-9_-]+$/i.test(id)) missions[id] = { ...emptyMission(), ...rec };
  }
  return {
    id: /^[a-z0-9_-]+$/i.test(raw.id || '') ? raw.id : emptyStudent().id,
    name: clean(raw.name, 60), kind: raw.kind === 'girl' ? 'girl' : 'boy', grade: clean(raw.grade, 40),
    registered: raw.registered !== false,
    diff: [0, 1, 2].includes(raw.diff) ? raw.diff : 0,
    stars: raw.stars && typeof raw.stars === 'object' ? raw.stars : {},
    pearls: Array.isArray(raw.pearls) ? raw.pearls.filter((n) => Number.isInteger(n)) : [],
    missions, seenIntro: !!raw.seenIntro, finale: !!raw.finale,
    pos: raw.pos && Number.isFinite(raw.pos.x) && Number.isFinite(raw.pos.z) ? raw.pos : null,
  };
}

/** لصق أسماء: كل سطر اسم، أو CSV: الاسم،الجنس(ولد/بنت)،الصف */
export function parseStudentList(text, defaultKind = 'boy', defaultGrade = '') {
  const out = [];
  for (const line of String(text || '').split(/\r?\n/)) {
    const parts = line.split(/[,،;\t]/).map((x) => x.trim()).filter(Boolean);
    if (!parts.length) continue;
    let kind = defaultKind, grade = defaultGrade;
    for (const part of parts.slice(1)) {
      if (/بنت|أنثى|طالبة|girl/i.test(part)) kind = 'girl';
      else if (/ولد|ذكر|طالب|boy/i.test(part)) kind = 'boy';
      else grade = part;
    }
    out.push(emptyStudent(parts[0], kind, grade));
  }
  return out;
}

// ── الاسم الثلاثي المكتوب ومطابقته مع قائمة المعلم ──
/** تطبيع عربي للمطابقة فقط: مسافات وتشكيل وهمزات وى/ي وة/ه، دون تغيير الاسم المعروض. */
export function normalizeArabicName(name) {
  return String(name ?? '')
    .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
export function cleanDisplayName(name) {
  return String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, 60);
}
/** اسم ثلاثي: ثلاثة أجزاء على الأقل، كل جزء حرفان فأكثر بعد التطبيع. */
export function isTripleName(name) {
  const parts = normalizeArabicName(name).split(' ').filter(Boolean);
  return parts.length >= 3 && parts.every((x) => x.length >= 2);
}
export function findStudentByName(students, name) {
  const key = normalizeArabicName(name);
  if (!key) return null;
  const matches = (students || []).filter((st) => normalizeArabicName(st.name) === key);
  return matches.find((st) => st.registered !== false) || matches[0] || null;
}
function mergeProgressInto(dst, src) {
  dst.stars = { ...(src.stars || {}), ...(dst.stars || {}) };
  for (const [id, v] of Object.entries(src.stars || {})) dst.stars[id] = Math.max(dst.stars[id] || 0, v || 0);
  dst.pearls = [...new Set([...(dst.pearls || []), ...(src.pearls || [])])];
  dst.missions = dst.missions || {};
  for (const [id, rec] of Object.entries(src.missions || {})) {
    const cur = { ...emptyMission(), ...(dst.missions[id] || {}) };
    const inc = { ...emptyMission(), ...rec };
    dst.missions[id] = {
      attempts: cur.attempts + inc.attempts,
      completions: cur.completions + inc.completions,
      stars: Math.max(cur.stars, inc.stars),
      mistakes: cur.mistakes + inc.mistakes,
      bestMistakes: [cur.bestMistakes, inc.bestMistakes].filter((x) => x != null).sort((a, b) => a - b)[0] ?? null,
      quizCorrect: cur.quizCorrect + inc.quizCorrect,
      quizTotal: cur.quizTotal + inc.quizTotal,
      bestQuizCorrect: Math.max(cur.bestQuizCorrect, inc.bestQuizCorrect),
      bestQuizTotal: Math.max(cur.bestQuizTotal, inc.bestQuizTotal),
      seconds: cur.seconds + inc.seconds,
      startedAt: [cur.startedAt, inc.startedAt].filter(Boolean).sort((a, b) => a - b)[0] ?? null,
      completedAt: Math.max(cur.completedAt || 0, inc.completedAt || 0) || null,
      lastPlayedAt: Math.max(cur.lastPlayedAt || 0, inc.lastPlayedAt || 0) || null,
    };
  }
  dst.seenIntro = !!(dst.seenIntro || src.seenIntro);
  dst.finale = !!(dst.finale || src.finale);
  if (!dst.pos && src.pos) dst.pos = src.pos;
}
/**
 * حلّ الاسم الثلاثي المكتوب: مطابقة مسجل فيستأنف تقدمه، أو ملف سابق غير مسجل،
 * أو إنشاء ملف جديد غير مسجل يظهر في تقرير الفصل. يعدّل مصفوفة students عند الإنشاء/الدمج.
 */
export function resolveStudentByName(students, name, { kind = 'boy', grade = '' } = {}) {
  const display = cleanDisplayName(name);
  const key = normalizeArabicName(display);
  const matches = (students || []).filter((st) => normalizeArabicName(st.name) === key);
  const registered = matches.find((st) => st.registered !== false);
  if (registered) {
    for (const dup of matches.filter((st) => st !== registered)) {
      mergeProgressInto(registered, dup);
      students.splice(students.indexOf(dup), 1);
    }
    return { student: registered, registered: true, created: false };
  }
  if (matches[0]) return { student: matches[0], registered: true, created: false };
  const st = emptyStudent(display, kind, grade, true);
  students.push(st);
  return { student: st, registered: false, created: true };
}

/** تقرير فصل: لكل طالب مهامه المكتملة ونسبته وحالته أتم/لم يتم. */
export function summarizeClass(students, ids) {
  const rows = (students || []).map((st) => {
    const sum = summarizeMissions(ids, st.missions || {});
    const stars = ids.reduce((a, id) => a + (st.stars?.[id] || 0), 0);
    const last = Math.max(0, ...sum.rows.map((r) => r.rec.lastPlayedAt || 0));
    return {
      student: st, ...sum, stars, lastActivity: last || null,
      done: ids.length > 0 && sum.completed === ids.length,
    };
  });
  return {
    rows,
    doneCount: rows.filter((r) => r.done).length,
    notDone: rows.filter((r) => !r.done),
    total: rows.length,
  };
}
