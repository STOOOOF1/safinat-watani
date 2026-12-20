import { toAr, shuffle } from '../core/utils.js';
import { STAGE_ORDER, STAGE_INFO, LEARNED, PEARLS, T, DIRS, gx, byLv } from '../game/content.js';
import { worldToMap } from '../world/terrain.js';
import { STAGE_SITES, ISLANDS, PORT } from '../world/layout.js';
import { PACK } from '../pack/config.js';
import {
  normalizeSetup, teacherLabel, principalLabel, checkTeacherPin, heroWord, heroTitle, wellDone, buildSetupUrl,
  STATUS_AR, summarizeMissions, summarizeClass, fmtDuration, fmtDate, exportProgress, importProgress,
  emptyStudent, parseStudentList, isTripleName, cleanDisplayName, findStudentByName, normalizeArabicName,
} from '../game/profile.js';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const LANTERN = `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
<circle cx="40" cy="40" r="36" fill="#d9b04a" stroke="#8a6a1e" stroke-width="4"/>
<circle cx="40" cy="40" r="28" fill="#fdf6e3" stroke="#8a6a1e" stroke-width="2"/>
<g stroke="#c9a13b" stroke-width="1.5"><path d="M40 14 V20 M40 60 V66 M14 40 H20 M60 40 H66"/></g>
<path d="M40 16 L46 40 L40 44 L34 40 Z" fill="#e9735b"/><path d="M40 64 L46 40 L40 36 L34 40 Z" fill="#0b6b3a"/>
<circle cx="40" cy="40" r="4" fill="#8a6a1e"/><circle cx="40" cy="4" r="5" fill="none" stroke="#8a6a1e" stroke-width="3"/>
<text x="40" y="12" font-size="0" fill="none">ش</text></svg>`;

const TEMPLATE = `
<div id="hud" class="hide">
  <div id="topbar">
    <div id="progress" title="تقدّمك">
      <div class="prow"><span class="plabel">${PACK.progressGroups[0].label}</span><span class="chips" id="chips-g1"></span></div>
      <div class="prow"><span class="plabel">المنارات</span><span class="chips" id="chips-lights"><span class="chipc light" data-isl="sa" title="منارة المملكة">🗼</span><span class="lightsoon" title="${ISLANDS.filter((I) => !I.open).map((I) => I.short).join('، ')} — قريبًا">+${toAr(ISLANDS.length - 1)} قريبًا</span></span></div>
      <div id="starcount"></div>
    </div>
    <div id="objective" class="empty"><div class="ot"></div><div class="os"></div></div>
    <div id="hudbtns">
      <button data-act="pause" title="القائمة">☰</button>
      <button data-act="map" title="الخريطة (M)">🗺️</button>
      <button data-act="journal" title="كتاب المعرفة (J)">📖</button>
      <button data-act="missions" title="مهامي">🎯</button>
      <button data-act="sound" title="الصوت">🔊</button>
    </div>
  </div>
  <div id="stagebar" class="hide"><span id="stagename"></span><span id="counter" class="chip hide"></span><span id="timer" class="chip hide"></span><button id="quitstage">خروج من التحدّي ✕</button></div>
  <div id="nav" class="hide"><div class="arrow"></div><span></span></div>
  <div id="meter" class="hide"><div class="zone"></div><div class="needle"></div></div>
  <div id="prompt" class="hide"></div>
  <div id="minimap" title="الخريطة"><canvas width="168" height="168"></canvas></div>
  <div id="toasts"></div>
  <div id="modebar">
    <button id="mb-fly" title="تحوّل إلى صقر (F)"><b>🦅</b><span>صقر</span></button>
    <button id="mb-fast" title="سرعة (Shift)"><b>⚡</b><span>سرعة</span></button>
  </div>
  <div id="touch" class="hide">
    <div id="joy"><i></i></div>
    <button id="tb-act" aria-label="ابدأ">✋</button><button id="tb-run" aria-label="سرعة">⚡</button>
    <button id="tb-fly" aria-label="صقر">🦅</button>
    <button id="tb-jump" class="fo" aria-label="صعود">▲</button><button id="tb-down" class="fo" aria-label="نزول">▼</button>
  </div>
</div>
<div id="bannerwrap"></div>
<div id="dialog" class="hide"><div class="dlg glass">
  <div class="avatar">${LANTERN}</div>
  <div class="dbody"><div class="dname">${PACK.companionName}</div><div class="dtext"></div><div class="dref"></div></div>
  <button class="dnext">التالي ◀</button>
</div></div>
<div id="panelwrap" class="hide"><div id="panel" class="glass"></div></div>
<div id="pad" class="hide"></div>
<div id="fade"></div>`;

export class UI {
  constructor(game) {
    this.g = game;
    this.root = document.getElementById('ui');
    for (const [k, v] of Object.entries(PACK.ui.vars)) document.documentElement.style.setProperty(k, v);
    document.title = `${PACK.title} — ${PACK.subtitle}`;
    this.root.innerHTML = TEMPLATE;
    this.hud = $('#hud'); this.dialogEl = $('#dialog'); this.wrap = $('#panelwrap'); this.panel = $('#panel');
    this.modalCount = 0; this.lockT = 0; this.keyHandler = null; this._toastN = 0;
    this.mm = $('#minimap canvas').getContext('2d', { willReadFrequently: true });
    // ارتفاع الشريط العلوي متغير (تلتف المهمة على الشاشات الضيقة): ننقله إلى CSS
    const topEl = $('#topbar');
    const syncTb = () => document.documentElement.style.setProperty('--tb', topEl.offsetHeight + 'px');
    if (window.ResizeObserver) new ResizeObserver(syncTb).observe(topEl); else window.addEventListener('resize', syncTb);

    $('#hudbtns').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      this.g.audio.sfx.ui(); this.g.hudAction(b.dataset.act);
    });
    $('#minimap').addEventListener('click', () => this.g.hudAction('map'));
    $('#quitstage').addEventListener('click', () => this.g.quitStage());
    $('#prompt').addEventListener('click', () => this.g.input.press('interact'));
    const tb = (id, fn) => $(id).addEventListener('pointerdown', (e) => { e.preventDefault(); fn(); });
    const hold = (id, action) => {
      const button = $(id);
      let pointer = null;
      button.addEventListener('pointerdown', (e) => {
        if (pointer !== null) return;
        e.preventDefault();
        pointer = e.pointerId;
        button.setPointerCapture(pointer);
        this.g.input.held.add(action);
        this.g.input.press(action);
      });
      const release = (e) => {
        if (pointer !== e.pointerId) return;
        pointer = null;
        this.g.input.held.delete(action);
      };
      for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(event, release);
      window.addEventListener('blur', () => { pointer = null; });
    };
    hold('#tb-jump', 'jump');
    hold('#tb-down', 'descend');
    tb('#tb-act', () => this.g.input.press('interact'));
    const fast = () => { const i = this.g.input; i.sprintToggle = !i.sprintToggle; for (const id of ['#tb-run', '#mb-fast']) $(id).classList.toggle('on', i.sprintToggle); this.g.audio.sfx.ui(); };
    tb('#tb-run', fast);
    $('#mb-fast').addEventListener('click', fast);
    const fly = () => { if (this.g.mode === 'free' && !this.busy) this.g.input.press('fly'); else if (this.g.mode === 'stage') this.toast('الصقر متاح خارج المهام', 'bad', 2.5); };
    tb('#tb-fly', fly);
    $('#mb-fly').addEventListener('click', fly);
    window.addEventListener('keydown', (e) => {
      if (this.keyHandler && !(e.target && e.target.tagName === 'INPUT')) this.keyHandler(e);
    });
    // chips
    const mk = (kind) => STAGE_ORDER.filter((id) => STAGE_INFO[id].kind === kind)
      .map((id, i) => `<span class="chipc ${kind}" data-id="${id}" title="${STAGE_INFO[id].title}">${toAr(i + 1)}</span>`).join('');
    $('#chips-g1').innerHTML = mk(PACK.progressGroups[0].kind);

  }

  get busy() { return this.modalCount > 0 || performance.now() < this.lockT; }
  _open() { this.modalCount++; }
  _close() { this.modalCount = Math.max(0, this.modalCount - 1); this.lockT = performance.now() + 260; this.keyHandler = null; }
  /** {name} واسم الطالب، و{مذكر|مؤنث} حسب شخصيته. */
  name(s) { return gx(String(s ?? '').replace(/\{name\}/g, this.g.save.name || '{صديقي|صديقتي}'), this.g.save.kind); }
  lv(v) { return byLv(v, this.g.save.diff ?? 0); }

  // ───────────── HUD ─────────────
  showHud(on) { this.hud.classList.toggle('hide', !on); }
  /** حالة أزرار الصقر: الشكل الحالي وأزرار الصعود والنزول. */
  setForm(falcon) {
    this.hud.classList.toggle('falcon', falcon);
    for (const id of ['#tb-fly', '#mb-fly']) $(id).classList.toggle('on', falcon);
    $('#mb-fly').title = falcon ? 'عودة إلى السفينة (F)' : 'تحوّل إلى صقر (F)';
    $('#mb-fly span').textContent = falcon ? 'سفينة' : 'صقر';
    $('#mb-fly b').textContent = falcon ? '⛵' : '🦅';
    $('#tb-fly').textContent = falcon ? '⛵' : '🦅';
  }
  setTouch() { this.hud.classList.add('touch'); $('#touch').classList.remove('hide'); }
  joy(on, x, y, dx, dy) {
    const j = $('#joy');
    j.style.display = on ? 'block' : 'none';
    if (on) { j.style.left = x + 'px'; j.style.top = y + 'px'; j.firstElementChild.style.transform = `translate(${dx * 40}px,${-dy * 40}px)`; }
  }
  setObjective(title, sub = '') {
    const key = (title || '') + '|' + (sub || '');
    if (key === this._obj) return;
    this._obj = key;
    const o = $('#objective');
    o.classList.toggle('empty', !title);
    $('.ot', o).textContent = this.name(title || ''); $('.os', o).textContent = this.name(sub || '');
  }
  setPrompt(text, locked = false) {
    const p = $('#prompt');
    if (!text) { if (this._prompt) { p.classList.add('hide'); this._prompt = null; } return; }
    if (this._prompt === text) return;
    this._prompt = text;
    p.classList.remove('hide'); p.classList.toggle('locked', locked);
    p.innerHTML = esc(this.name(text)) + (locked ? '' : '<kbd>E</kbd>');
  }
  setStage(name) { $('#stagebar').classList.toggle('hide', !name); $('#stagename').textContent = name || ''; if (!name) { this.setCounter(null); this.setTimer(null); this.setMeter(null); } }
  setCounter(text) { const c = $('#counter'); c.classList.toggle('hide', !text); if (text && c.textContent !== text) c.textContent = text; }
  setTimer(sec) {
    const t = $('#timer');
    t.classList.toggle('hide', sec === null || sec === undefined);
    if (sec !== null && sec !== undefined) { const s = Math.max(0, Math.ceil(sec)); const tx = '⏳ ' + toAr(s); if (t.textContent !== tx) t.textContent = tx; t.classList.toggle('low', s <= 5); }
  }
  setMeter(v, lo = 0.4, hi = 0.6) {
    const m = $('#meter');
    m.classList.toggle('hide', v === null || v === undefined);
    if (v === null || v === undefined) return;
    $('.zone', m).style.left = lo * 100 + '%'; $('.zone', m).style.width = (hi - lo) * 100 + '%';
    $('.needle', m).style.left = v * 100 + '%';
  }
  setNav(angle, dist) {
    const n = $('#nav');
    n.classList.toggle('hide', angle === null);
    if (angle === null) return;
    $('.arrow', n).style.transform = `rotate(${angle}rad)`;
    $('span', n).textContent = toAr(Math.round(dist)) + ' م';
  }
  toast(text, type = 'info', dur = 3.2) {
    const box = $('#toasts');
    while (box.children.length >= 3) box.firstElementChild.remove();
    const t = document.createElement('div');
    t.className = 'toast ' + type; t.textContent = this.name(text);
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 420); }, dur * 1000);
  }
  clearToasts() { $('#toasts').innerHTML = ''; }
  banner(title, sub = '') {
    const w = $('#bannerwrap');
    w.innerHTML = `<div id="banner"><h2>${esc(this.name(title))}</h2><p>${esc(this.name(sub))}</p></div>`;
    clearTimeout(this._bt); this._bt = setTimeout(() => (w.innerHTML = ''), 3700);
  }
  fade(on, dur = 0.5) {
    const f = $('#fade');
    f.style.transitionDuration = dur + 's'; f.classList.toggle('on', on);
    return new Promise((r) => setTimeout(r, dur * 1000 + 30));
  }
  updateProgress() {
    const s = this.g.save, next = this.g.nextStageId();
    let total = 0;
    for (const id of STAGE_ORDER) {
      const c = this.root.querySelector(`.chipc[data-id="${id}"]`);
      c.classList.toggle('on', !!s.stars[id]); c.classList.toggle('next', id === next);
      total += s.stars[id] || 0;
    }
    const lc = this.root.querySelector('.chipc.light[data-isl="sa"]');
    if (lc) lc.classList.toggle('on', this.g.world ? this.g.world.lighthouses.sa.lit : false);
    $('#starcount').innerHTML = `⭐ ${toAr(total)} / ${toAr(STAGE_ORDER.length * 3)} &nbsp; ✉️ ${toAr(s.pearls.length)} / ${toAr(PEARLS.length)}`;
    $('#hudbtns [data-act="sound"]').textContent = s.sound ? '🔊' : '🔇';
  }
  drawMinimap() {
    const g = this.mm, S = 168, game = this.g, mc = game.world.mapCanvas, MP = mc.width;
    const pl = game.player, VIEW = 0.22; // جزء الخريطة الظاهر حول السفينة
    const [cu, cv] = worldToMap(pl.pos.x, pl.pos.z);
    const u0 = cu - VIEW / 2, v0 = cv - VIEW / 2;
    const tr = (u, v) => [(u - u0) / VIEW, (v - v0) / VIEW];
    g.fillStyle = '#4f86a0'; g.fillRect(0, 0, S, S);
    g.drawImage(mc, u0 * MP, v0 * MP, VIEW * MP, VIEW * MP, 0, 0, S, S);
    const next = game.nextStageId();
    for (const id of STAGE_ORDER) {
      const p = STAGE_SITES[id]; const [u, v] = tr(...worldToMap(p.x, p.z));
      g.beginPath(); g.arc(u * S, v * S, id === next ? 5 : 3.5, 0, 7);
      g.fillStyle = game.save.stars[id] ? '#3ecf7a' : id === next ? '#ffd45a' : '#9aa3b5';
      g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#0b1b3a'; g.stroke();
    }
    for (const I of ISLANDS) {
      const [u, v] = tr(...worldToMap(I.light.x, I.light.z));
      g.beginPath(); g.arc(u * S, v * S, 3, 0, 7); g.fillStyle = game.world.lighthouses[I.id].lit ? '#ffd45a' : '#5a4a32'; g.fill();
    }
    if (game.navTarget) {
      const [u, v] = tr(...worldToMap(game.navTarget.x, game.navTarget.z));
      g.beginPath(); g.arc(u * S, v * S, 7 + Math.sin(performance.now() / 200) * 2, 0, 7);
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
    }
    const [pu, pv] = [0.5, 0.5];
    g.save(); g.translate(pu * S, pv * S); g.rotate(Math.PI - pl.yaw);
    g.beginPath(); g.moveTo(0, -8); g.lineTo(6, 6); g.lineTo(0, 2.5); g.lineTo(-6, 6); g.closePath();
    g.fillStyle = '#ff5a4a'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
    g.restore();
  }

  // ───────────── panels ─────────────
  showPanel(html, cls = '') {
    if (this.wrap.classList.contains('hide')) this._open();
    this.panel.className = 'glass ' + cls;
    this.wrap.className = cls.includes('menu') ? 'menuwrap' : '';
    this.panel.innerHTML = html;
    this.panel.scrollTop = 0;
    return this.panel;
  }
  hidePanel() {
    if (this.wrap.classList.contains('hide')) return;
    this.wrap.classList.add('hide'); this.panel.innerHTML = '';
    this._close();
  }
  closeAll() {
    this.hidePad();
    clearInterval(this._tw);
    this.wrap.classList.add('hide'); this.panel.innerHTML = '';
    this.dialogEl.classList.add('hide');
    this.modalCount = 0; this.keyHandler = null; this.lockT = performance.now() + 260;
  }

  /** Guide dialog. lines: string | {ayah, ref} | {hadith, ref} */
  dialog(lines) {
    return new Promise((resolve) => {
      const d = this.dialogEl, txt = $('.dtext', d), ref = $('.dref', d), btn = $('.dnext', d);
      let i = -1, full = '', shown = 0, typing = false;
      this._open(); d.classList.remove('hide');
      const finishType = () => { clearInterval(this._tw); typing = false; txt.textContent = full; };
      const show = () => {
        const l = lines[i];
        btn.textContent = i === lines.length - 1 ? 'هيا ◀' : 'التالي ◀';
        if (typeof l === 'string') {
          txt.className = 'dtext'; ref.textContent = '';
          full = this.name(l); shown = 0; typing = true; txt.textContent = '';
          clearInterval(this._tw);
          this._tw = setInterval(() => {
            shown += 2; txt.textContent = full.slice(0, shown);
            if (shown >= full.length) finishType();
          }, 22);
        } else {
          clearInterval(this._tw); typing = false;
          txt.className = 'dtext holy';
          txt.textContent = l.ayah ? `﴿ ${l.ayah} ﴾` : `« ${l.hadith} »`;
          ref.textContent = l.ref || '';
          this.g.audio.sfx.pop();
        }
      };
      const next = () => {
        if (typing) { finishType(); return; }
        this.g.audio.sfx.ui();
        i++;
        if (i >= lines.length) {
          clearInterval(this._tw);
          d.classList.add('hide'); d.onclick = null;
          this._close(); resolve(); return;
        }
        show();
      };
      d.onclick = next;
      this.keyHandler = (e) => { if (['Enter', 'NumpadEnter', 'Space', 'KeyE'].includes(e.code)) { e.preventDefault(); next(); } };
      next();
    });
  }

  /** Multiple-choice quiz. Returns the number of questions answered wrong on first try. */
  quiz(questions, { title = 'اختبار قصير' } = {}) {
    return new Promise((resolve) => {
      let qi = 0, wrong = 0;
      const ask = () => {
        const q = questions[qi];
        const opts = shuffle(q.a.map((t, k) => ({ t, ok: k === 0 })));
        const p = this.showPanel(`
          <div class="phead"><span class="ptitle">${esc(title)}</span>${questions.length > 1 ? `<span class="pstep">السؤال ${toAr(qi + 1)} من ${toAr(questions.length)}</span>` : ''}</div>
          <div class="qtext">${esc(this.name(q.q))}</div>
          <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${toAr(k + 1)}</span><span>${esc(this.name(o.t))}</span></button>`).join('')}</div>
          <div class="explain hide"></div>
          <div class="btnrow"><button class="primary next hide">${qi === questions.length - 1 ? 'تمّ ✔' : 'التالي ◀'}</button></div>`);
        let missed = false, done = false;
        const btns = [...p.querySelectorAll('.opt')];
        const choose = (k) => {
          const b = btns[k];
          if (!b || b.disabled || done) return;
          if (opts[k].ok) {
            done = true; b.classList.add('ok'); btns.forEach((x) => (x.disabled = true));
            const ex = $('.explain', p); ex.classList.remove('hide'); ex.textContent = '✔ ' + this.name(q.e || 'إجابة صحيحة!');
            $('.next', p).classList.remove('hide');
            this.g.audio.sfx.correct();
          } else {
            b.classList.add('bad'); b.disabled = true;
            if (!missed) { missed = true; wrong++; }
            this.g.audio.sfx.wrong();
          }
        };
        const go = () => { if (!done) return; this.g.audio.sfx.ui(); qi++; if (qi < questions.length) ask(); else { this.hidePanel(); resolve(wrong); } };
        btns.forEach((b, k) => (b.onclick = () => choose(k)));
        $('.next', p).onclick = go;
        this.keyHandler = (e) => {
          const m = /^(Digit|Numpad)([1-4])$/.exec(e.code);
          if (m) choose(+m[2] - 1);
          else if (['Enter', 'NumpadEnter', 'Space'].includes(e.code)) { e.preventDefault(); go(); }
        };
      };
      ask();
    });
  }

  /** Tap the items in the correct order. Returns the number of mistakes. */
  order(title, items, hint = 'اضغط على الخطوات بالترتيب الصحيح') {
    return new Promise((resolve) => {
      const sh = shuffle(items.map((t, k) => ({ t, k })));
      const p = this.showPanel(`<div class="phead"><span class="ptitle">${esc(title)}</span><span class="pstep"></span></div>
        <p class="hint">${esc(hint)}</p><div class="seq"></div>
        <div class="pool">${sh.map((o) => `<button class="it" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>`);
      let next = 0, mistakes = 0;
      const step = () => ($('.pstep', p).textContent = `${toAr(next)} / ${toAr(items.length)}`);
      step();
      $('.pool', p).onclick = (e) => {
        const b = e.target.closest('.it'); if (!b) return;
        if (+b.dataset.k === next) {
          const it = document.createElement('div'); it.className = 'it';
          it.innerHTML = `<b>${toAr(next + 1)}</b><span>${esc(items[next])}</span>`;
          $('.seq', p).appendChild(it); b.remove(); next++; step();
          this.g.audio.sfx.pop();
          if (next === items.length) { this.g.audio.sfx.correct(); setTimeout(() => { this.hidePanel(); resolve(mistakes); }, 1100); }
        } else {
          mistakes++; this.g.audio.sfx.wrong();
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        }
      };
    });
  }

  /** Match pairs [[left, right], ...]. Returns the number of mistakes. */
  match(title, pairs, hint = 'اختر الاسم ثم اضغط على معناه', { htmlLeft = false } = {}) {
    return new Promise((resolve) => {
      const A = shuffle(pairs.map((pr, k) => ({ t: pr[0], k }))), B = shuffle(pairs.map((pr, k) => ({ t: pr[1], k })));
      const p = this.showPanel(`<div class="phead"><span class="ptitle">${esc(this.name(title))}</span></div><p class="hint">${esc(this.name(hint))}</p>
        <div class="match${htmlLeft ? ' pics' : ''}"><div class="mcol a">${A.map((o) => `<button class="it" data-k="${o.k}">${htmlLeft ? o.t : esc(o.t)}</button>`).join('')}</div>
        <div class="mcol b">${B.map((o) => `<button class="it" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div></div>`);
      let sel = null, done = 0, mistakes = 0;
      $('.match', p).onclick = (e) => {
        const b = e.target.closest('.it'); if (!b || b.disabled) return;
        if (b.parentElement.classList.contains('a')) {
          p.querySelectorAll('.mcol.a .sel').forEach((x) => x.classList.remove('sel'));
          sel = b; b.classList.add('sel'); this.g.audio.sfx.ui();
        } else if (sel) {
          if (sel.dataset.k === b.dataset.k) {
            for (const x of [sel, b]) { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; }
            sel = null; done++; this.g.audio.sfx.correct();
            if (done === pairs.length) setTimeout(() => { this.hidePanel(); resolve(mistakes); }, 1000);
          } else {
            mistakes++; this.g.audio.sfx.wrong();
            b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          }
        }
      };
    });
  }

  result({ id, stars, isNewBest }) {
    return new Promise((resolve) => {
      const info = STAGE_INFO[id];
      const kind = this.g.save.kind;
      const msg = stars === 3 ? `ممتاز يا ${heroTitle(kind)}! 🌟` : stars === 2 ? `${wellDone(kind)}! عملٌ جميل` : this.name('جيد! {أعد|أعيدي} المهمة {لتجمع|لتجمعي} نجومًا أكثر');
      const p = this.showPanel(`<div class="result">
        <div class="rtitle">${this.name('{أتممتَ|أتممتِ}')} مهمة: ${esc(info.full)}</div>
        <div class="stars"><span>★</span><span>★</span><span>★</span></div>
        <div class="rmsg">${msg}</div>
        <div class="learned"><h4>${kind === 'girl' ? 'تعلّمتِ' : 'تعلّمتَ'} اليوم:</h4><ul>${LEARNED[id].map((l) => `<li>${esc(this.name(l))}</li>`).join('')}</ul></div>
        <div class="btnrow"><button class="primary" data-r="next">شهادتي 🎓</button><button class="ghost" data-r="replay">إعادة المهمة ↻</button></div></div>`);
      p.querySelectorAll('.stars span').forEach((s, i) => { if (i < stars) setTimeout(() => { s.classList.add('on'); this.g.audio.sfx.pop(); }, 350 + i * 380); });
      const fin = (r) => { this.hidePanel(); resolve(r); };
      p.querySelector('.btnrow').onclick = (e) => { const b = e.target.closest('button'); if (b) fin(b.dataset.r); };
      this.keyHandler = (e) => { if (['Enter', 'NumpadEnter'].includes(e.code)) fin('next'); };
    });
  }

  mainMenu(prefillName = '') {
    this._teacherUnlocked = false;
    return new Promise((resolve) => {
      const s = this.g.save, has = Object.keys(s.stars).length > 0 || s.seenIntro;
      const p = this.showPanel(`
        <div class="mtitle"><div class="bism">${PACK.menuTop}</div><h1>${PACK.title}</h1><h3>${PACK.menuSubtitle}</h3>
        <div class="setupline">${esc([s.setup.curriculum, s.setup.grade, s.setup.teacher ? teacherLabel(s.setup) : ''].filter(Boolean).join(' • '))}</div></div>
        <div class="field"><label>اكتب اسمك الثلاثي</label><input type="text" id="pname" maxlength="60" autocomplete="off" placeholder="مثال: محمد أحمد علي" value="${esc(prefillName || '')}">
        <small class="namehint">اكتبه كاملًا حتى يُحفظ تقدمك باسمك وتعود إليه كل مرة.</small>
        <small class="nameerr hide" id="pnameerr">من فضلك اكتب اسمك الثلاثي كاملًا: الاسم الأول واسم الأب واسم العائلة.</small></div>
        <div class="field"><label>اختر شخصيتك</label><div class="seg" id="pkind"><button data-v="boy">ربّان (ولد)</button><button data-v="girl">ربّانة (بنت)</button></div></div>
        <div class="field"><label>مستوى الصعوبة</label><div class="seg" id="pdiff">
          <button data-v="0">مبتدئ<small>٥ – ٧ سنوات</small></button><button data-v="1">متوسط<small>٨ – ١٠ سنوات</small></button><button data-v="2">متقدّم<small>١١ سنة فأكثر</small></button></div></div>
        <button class="primary big" id="mstart">${has ? 'متابعة الإبحار ⛵' : 'ابدأ الإبحار ⛵'}</button>
        <div class="mrow"><button class="ghost" id="mmissions">🎯 مهامي</button><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>
        <div class="mrow"><button class="ghost" id="mhow">كيف ألعب؟</button><button class="ghost" id="mset">الإعدادات</button>${has ? '<button class="ghost danger" id="mreset">بداية جديدة</button>' : ''}</div>`, 'menu');
      let kind = s.kind || 'boy', diff = s.diff ?? 0;
      const seg = (id, get, set) => {
        const box = $(id, p);
        const upd = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === String(get())));
        box.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; set(b.dataset.v); upd(); this.g.audio.init(); this.g.audio.sfx.ui(); };
        upd();
        return upd;
      };
      const segKindUpd = seg('#pkind', () => kind, (v) => { kind = v; this.g.previewKind(v); });
      seg('#pdiff', () => diff, (v) => (diff = +v));
      const nameInput = $('#pname', p);
      nameInput.oninput = () => {
        $('#pnameerr', p).classList.add('hide');
        const st = findStudentByName(s.students || [], nameInput.value);
        if (st && st.registered !== false && kind !== st.kind) { kind = st.kind; segKindUpd(); this.g.previewKind(kind); }
      };
      const out = (fresh) => {
        const name = cleanDisplayName(nameInput.value);
        if (!isTripleName(name)) {
          $('#pnameerr', p).classList.remove('hide');
          this.toast('اكتب اسمك الثلاثي كاملًا أولًا 🧭', 'bad');
          nameInput.focus();
          return;
        }
        this.hidePanel(); resolve({ name, kind, diff, fresh });
      };
      $('#mstart', p).onclick = () => out(false);
      const reopen = async (fn) => { const typed = $('#pname', p).value; s.kind = kind; s.diff = diff; await fn(); resolve(await this.mainMenu(typed)); };
      $('#mmissions', p).onclick = () => reopen(() => this.missions(false));
      $('#mhow', p).onclick = async () => { const typed = $('#pname', p).value; await this.howTo(); resolve(await this.mainMenu(typed)); };
      $('#mset', p).onclick = async () => { const typed = $('#pname', p).value; s.kind = kind; s.diff = diff; await this.settings(); resolve(await this.mainMenu(typed)); };
      const rs = $('#mreset', p);
      if (rs) rs.onclick = () => { if (rs.dataset.sure) out(true); else { rs.dataset.sure = 1; rs.textContent = 'اضغط مرة أخرى للتأكيد: سيُمسح التقدّم'; } };
    });
  }

  simple(title, body, cls = '') {
    return new Promise((resolve) => {
      const p = this.showPanel(`<div class="phead"><span class="ptitle">${title}</span><button class="pclose">✕</button></div>${body}`, cls);
      const fin = (v) => { this.hidePanel(); resolve(v); };
      $('.pclose', p).onclick = () => fin(null);
      this.keyHandler = (e) => { if (e.code === 'Escape') fin(null); };
      this._fin = fin;
    });
  }

  howTo() {
    return this.simple('كيف ألعب؟', `<ul class="howto">
      <li>وجّه السفينة بـ <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> أو الأسهم نحو الجهة التي تريدها على الشاشة، وأسرِع بـ <kbd>Shift</kbd>.</li>
      <li>اسحب الفأرة لتدير الكاميرا، وقرّب أو أبعد بالعجلة.</li>
      <li>على الهاتف واللوحي: حرّك العصا يسار الشاشة لتوجيه السفينة، واسحب يمينها لتدير الكاميرا، وزر ⚡ للإسراع.</li>
      <li>🦅 تحوّل إلى صقر بزر الصقر أو <kbd>F</kbd>: حلّق فوق الدول وتجوّل في العواصم والمدن. اصعد بـ <kbd>Space</kbd> أو ▲، وانزل بـ <kbd>C</kbd> أو ▼، وزر ⚡ (أو <kbd>Shift</kbd>) يجعله سريعًا جدًّا. اقترب من أي مدينة لتزورها، وعُد إلى سفينتك بالزر نفسه.</li>
      <li>اقترب من الشعاع الذهبي على الماء، ثم اضغط <kbd>E</kbd> أو زر ✋ أو الشريط الذهبي لتبدأ المهمة.</li>
      <li>${PACK.companionHelp}</li>
      <li>كل جزيرة دولة بشكلها الحقيقي. للمملكة ثلاث مهام ثم اختبار عند منارتها قرب جدة، وتضيء المنارة حين تُتمّها.</li>
      <li>اقترب من ساحل أي دولة واضغط <kbd>E</kbd> أو ✋ لتزور أقرب مدينة أو العاصمة وتتعرف عليها.</li>
      <li>اجمع ⭐ النجوم و✉️ رسائل الزجاجات العائمة.</li>
      <li>الخريطة <kbd>M</kbd> • دفتر الرحلة <kbd>J</kbd> • القائمة <kbd>Esc</kbd></li></ul>`);
  }

  settings() {
    const s = this.g.save;
    const pr = this.simple('الإعدادات', `
      <div class="field"><label>جودة الرسوم</label><div class="seg" data-key="quality"><button data-v="0">منخفضة</button><button data-v="1">متوسطة</button><button data-v="2">عالية</button></div></div>
      <div class="field"><label>الصوت</label><div class="seg" data-key="sound"><button data-v="1">مفعَّل 🔊</button><button data-v="0">صامت 🔇</button></div></div>
      <div class="field"><label>مستوى الصعوبة</label><div class="seg" data-key="diff"><button data-v="0">مبتدئ</button><button data-v="1">متوسط</button><button data-v="2">متقدّم</button></div></div>
      <div class="btnrow"><button class="ghost" id="smissions">🎯 مهامي</button><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>
      <div class="btnrow"><button class="primary" id="sok">حفظ ✔</button></div>`);
    const p = this.panel;
    const get = { quality: () => s.quality, sound: () => (s.sound ? 1 : 0), diff: () => s.diff };
    p.querySelectorAll('.seg').forEach((box) => {
      const key = box.dataset.key;
      const upd = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === String(get[key]())));
      box.onclick = (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (key === 'sound') s.sound = b.dataset.v === '1'; else s[key] = +b.dataset.v;
        this.g.applySettings(); upd(); this.g.audio.sfx.ui();
      };
      upd();
    });
    $('#sok', p).onclick = () => this._fin(null);
    const sub = (fn) => async () => { await fn(); await this.settings(); this._fin(null); };
    $('#smissions', p).onclick = sub(() => this.missions(false));
    return pr;
  }

  pause() {
    this._teacherUnlocked = false;
    const pr = this.simple('استراحة', `<div class="menulist">
      <button class="primary" data-a="resume">متابعة اللعب ◀</button>
      <button class="ghost" data-a="map">🗺️ الخريطة والمهام</button>
      <button class="ghost" data-a="journal">📖 دفتر الرحلة</button>
      <button class="ghost" data-a="missions">🎯 مهامي وتقدّمي</button>
      <button class="ghost" data-a="settings">⚙️ الإعدادات</button>
      <button class="ghost" data-a="how">❔ كيف ألعب؟</button>
      <button class="ghost danger" data-a="menu">الخروج إلى القائمة الرئيسية</button></div>`, 'menu');
    this.panel.querySelector('.menulist').onclick = (e) => {
      const b = e.target.closest('button');
      if (b) this._fin(b.dataset.a);
    };
    return pr;
  }

  map() {
    const g = this.g, s = g.save, next = g.nextStageId();
    const row = (id, i) => {
      const info = STAGE_INFO[id], st = s.stars[id] || 0, open = g.isUnlocked(id);
      return `<div class="strow ${open ? '' : 'locked'}"><span class="n">${toAr(i + 1)}</span><span>${info.icon}</span>
        <span class="tt">${esc(info.title)}<small>${esc(info.place)}</small></span>
        <span class="ss">${open ? '★'.repeat(st) + '☆'.repeat(3 - st) : '🔒'}</span>
        ${open ? `<button data-go="${id}">${id === next ? 'اذهب' : 'انتقال'}</button>` : ''}</div>`;
    };
    const sections = PACK.progressGroups.map((gr) => {
      const ids = STAGE_ORDER.filter((id) => STAGE_INFO[id].kind === gr.kind);
      return ids.length ? `<h4>${gr.heading}</h4>${ids.map(row).join('')}` : '';
    }).join('');
    const pr = this.simple(`خريطة مهام ${PACK.title}`, `<div class="mapgrid">
      <div class="mapimg"><canvas width="700" height="700"></canvas></div>
      <div class="stlist">${sections}
        <div class="strow"><span>⚓</span><span class="tt">${PACK.plazaName}<small>نقطة الانطلاق وطاولة الخريطة</small></span><button data-go="plaza">انتقال</button></div>
        <h4>الدول والعواصم</h4>
        ${ISLANDS.map((I) => `<div class="strow${I.open ? '' : ' locked'}"><span>${I.icon}</span><span class="tt">${I.name}<small>العاصمة: ${I.capital.name}${(g.save.visits || []).includes(I.capital.name) ? ' ✔ زرتها' : ''}</small></span><span class="ss">${I.open ? '' : 'قريبًا'}</span></div>`).join('')}</div></div>`, 'wide');
    const cv = this.panel.querySelector('canvas'), c = cv.getContext('2d', { willReadFrequently: true }), S = 700;
    c.drawImage(g.world.bigMap(), 0, 0, S, S);
    for (const I of ISLANDS) {
      const [u, v] = worldToMap(I.light.x, I.light.z);
      c.beginPath(); c.arc(u * S, v * S, 8, 0, 7); c.fillStyle = g.world.lighthouses[I.id].lit ? '#ffd45a' : '#5a4a32'; c.fill(); c.strokeStyle = '#fdf6e3'; c.lineWidth = 2; c.stroke();
    }
    c.font = '900 22px Cairo, sans-serif'; c.textAlign = 'center'; c.direction = 'rtl';
    const seen = {};
    STAGE_ORDER.forEach((id) => {
      const p = STAGE_SITES[id], [u, v] = worldToMap(p.x, p.z), info = STAGE_INFO[id];
      c.beginPath(); c.arc(u * S, v * S, 10, 0, 7);
      c.fillStyle = s.stars[id] ? '#3ecf7a' : id === next ? '#ffd45a' : '#9aa3b5'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#0b1b3a'; c.stroke();
      if (!seen[info.title]) { seen[info.title] = 1; c.lineWidth = 4; c.strokeStyle = 'rgba(253,246,227,.95)'; c.strokeText(info.icon, u * S, v * S - 16); c.fillStyle = '#3b2a14'; c.fillText(info.icon, u * S, v * S - 16); }
    });
    const [pu, pv] = worldToMap(g.player.pos.x, g.player.pos.z);
    c.beginPath(); c.arc(pu * S, pv * S, 11, 0, 7); c.fillStyle = '#e9735b'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
    void PORT;
    this.panel.querySelector('.stlist').onclick = (e) => { const b = e.target.closest('button[data-go]'); if (b) this._fin(b.dataset.go); };
    return pr;
  }

  journal() {
    const s = this.g.save;
    const card = (id) => (s.stars[id]
      ? `<div class="jcard"><b>${STAGE_INFO[id].icon} ${esc(STAGE_INFO[id].full)}</b><ul>${LEARNED[id].map((l) => `<li>${esc(this.name(l))}</li>`).join('')}</ul></div>`
      : `<div class="jcard locked"><b>🔒 ${esc(STAGE_INFO[id].full)}</b></div>`);
    const sections = PACK.progressGroups.map((gr) => {
      const ids = STAGE_ORDER.filter((id) => STAGE_INFO[id].kind === gr.kind);
      return ids.length ? `<div class="jsec"><h4>${gr.label}</h4>${ids.map(card).join('')}</div>` : '';
    }).join('');
    const pearls = s.pearls.length ? s.pearls.map((i) => `<div class="pearl">✉️ ${esc(PEARLS[i])}</div>`).join('') : `<div class="jcard locked">${this.name('{ابحث|ابحثي} عن الزجاجات العائمة في البحر بين الدول!')}</div>`;
    return this.simple('📖 دفتر الرحلة', `
      ${sections}
      <div class="jsec"><h4>رسائل الزجاجات (${toAr(s.pearls.length)} / ${toAr(PEARLS.length)})</h4>${pearls}</div>`, 'wide');
  }

  // ───────────── صفحة المعلم والمهام والتقارير ─────────────
  async copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); this.toast(okMsg, 'good'); return true; }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { /* ignore */ }
      ta.remove();
      this.toast(ok ? okMsg : 'انسخ النص يدويًا من الحقل', ok ? 'good' : 'bad');
      return ok;
    }
  }
  printAs(cls) {
    document.body.classList.add(cls);
    const done = () => document.body.classList.remove(cls);
    window.addEventListener('afterprint', done, { once: true });
    setTimeout(done, 4000);
    window.print();
  }
  setupLine() {
    const s = this.g.save.setup;
    return [s.curriculum, s.grade, s.school, s.teacher ? teacherLabel(s) : ''].filter(Boolean).join(' • ');
  }

  /** بوابة صفحة المعلم: رقم سري للمعلم فقط، والطالب بلا أي رقم. */
  teacherGate() {
    if (this._teacherUnlocked) return Promise.resolve(true);
    return new Promise((resolve) => {
      const p = this.showPanel(`
        <div class="mtitle"><h1>👩‍🏫 صفحة المعلم</h1><h3>هذه الصفحة للمعلم فقط</h3></div>
        <div class="field"><label>رقم المعلم السري</label>
        <input type="password" id="tpin" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="••••">
        <small class="nameerr hide" id="tpinerr">الرقم غير صحيح، حاول مرة أخرى.</small></div>
        <div class="btnrow"><button class="primary" id="tpinok">فتح صفحة المعلم 🔓</button>
        <button class="ghost" id="tpincancel">إلغاء</button></div>`, 'menu');
      const fin = (v) => { this.hidePanel(); resolve(v); };
      const submit = () => {
        if (checkTeacherPin($('#tpin', p).value)) { this._teacherUnlocked = true; fin(true); }
        else { $('#tpinerr', p).classList.remove('hide'); $('#tpin', p).value = ''; $('#tpin', p).focus(); }
      };
      $('#tpinok', p).onclick = submit;
      $('#tpincancel', p).onclick = () => fin(false);
      this.keyHandler = (e) => { if (['Enter', 'NumpadEnter'].includes(e.code)) submit(); else if (e.code === 'Escape') fin(false); };
      setTimeout(() => $('#tpin', p)?.focus(), 50);
    });
  }

  /** صفحة المعلم: إعداد النظام والمنهج، رابط التخصيص، التقارير، نقل البيانات. لا إدارة أسماء طلاب. */
  async teacherSetup() {
    if (!await this.teacherGate()) return null;
    const g = this.g, s = g.save, st = normalizeSetup(s.setup);
    const link = buildSetupUrl(location.href, st);
    const entered = (s.students || []).length;
    const pr = this.simple('👩‍🏫 صفحة المعلم', `
      <p class="hint">إعداد النظام: اسم المعلم واسم المدرسة واسم المدير والمنهج والصف. لا حاجة لإدخال أسماء الطلاب؛ يكتب كل طالب اسمه الثلاثي بنفسه عند بدء اللعب فيُنشأ ملف تقدمه تلقائيًا. البيانات محفوظة على هذا الجهاز فقط بلا حساب ولا خادم؛ انقلها برمز التصدير أسفل الصفحة عند الحاجة.</p>
      <div class="formgrid">
        <div class="field"><label>اسم المعلم</label><input type="text" id="tteacher" maxlength="60" placeholder="مثال: محمد أحمد" value="${esc(st.teacher)}"></div>
        <div class="field"><label>لقب المعلم</label><div class="seg" id="ttitle"><button data-v="الأستاذ">الأستاذ</button><button data-v="الأستاذة">الأستاذة</button></div></div>
        <div class="field"><label>اسم المدرسة</label><input type="text" id="tschool" maxlength="80" value="${esc(st.school)}"></div>
        <div class="field"><label>اسم المدير</label><input type="text" id="tprincipal" maxlength="60" placeholder="مثال: خالد سعيد" value="${esc(st.principal)}"></div>
        <div class="field"><label>اسم المنهج / المادة</label><input type="text" id="tcur" maxlength="80" value="${esc(st.curriculum)}"></div>
        <div class="field"><label>الصف / الفصل</label><input type="text" id="tgrade" maxlength="80" placeholder="مثال: الصف الثالث الابتدائي — فصل أ" value="${esc(st.grade)}"></div>
        <div class="field"><label>جنس الطالب الافتراضي</label><div class="seg" id="tkind"><button data-v="boy">ولد</button><button data-v="girl">بنت</button></div></div>
      </div>
      <div class="btnrow"><button class="primary" id="tsave">حفظ الإعدادات ✔</button></div>
      <div class="field"><label>رابط التخصيص للطلاب (يفتحه الطالب فيكتب اسمه الثلاثي فقط)</label>
        <input type="text" id="tlink" readonly value="${esc(link)}"></div>
      <div class="btnrow"><button class="ghost" id="tcopylink">🔗 نسخ رابط التخصيص</button>
        <button class="ghost" id="tclass">📋 تقرير الفصل: من أتم ومن لم يتم (${toAr(entered)} طالبًا دخلوا)</button>
        <button class="ghost" id="treport">📋 تقرير الطالب الحالي</button></div>
      <h4 class="sech">💾 نقل البيانات بين الأجهزة</h4>
      <div class="field"><label>رمز تصدير تقدم الطلاب والإعدادات</label>
        <textarea id="texport" class="txtarea" rows="3" readonly>${esc(exportProgress(s))}</textarea></div>
      <div class="btnrow"><button class="ghost" id="tcopyexp">نسخ رمز التصدير</button></div>
      <div class="field"><label>استيراد رمز من جهاز آخر (يستبدل التقدم الحالي)</label>
        <textarea id="timport" class="txtarea" rows="3" placeholder="الصق الرمز هنا"></textarea></div>
      <div class="btnrow"><button class="ghost danger" id="timportbtn">استيراد واستبدال</button></div>`, 'wide');
    const p = this.panel;
    let title = st.teacherTitle, kind = st.studentKind;
    const seg = (id, get, set) => {
      const box = $(id, p);
      const upd = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === String(get())));
      box.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; set(b.dataset.v); upd(); };
      upd();
    };
    seg('#ttitle', () => title, (v) => (title = v));
    seg('#tkind', () => kind, (v) => (kind = v));
    const readSetup = () => normalizeSetup({
      curriculum: $('#tcur', p).value, grade: $('#tgrade', p).value, school: $('#tschool', p).value,
      principal: $('#tprincipal', p).value,
      teacher: $('#tteacher', p).value, teacherTitle: title, studentKind: kind,
    });
    const refreshLink = () => { $('#tlink', p).value = buildSetupUrl(location.href, readSetup()); };
    p.querySelectorAll('#tcur,#tgrade,#tschool,#tprincipal,#tteacher').forEach((i) => (i.oninput = refreshLink));
    $('#tsave', p).onclick = () => {
      s.setup = readSetup();
      s.kind = s.setup.studentKind;
      g.persist(); g.previewKind(s.kind); refreshLink();
      $('#texport', p).value = exportProgress(s);
      this.toast('حُفظت إعدادات النظام والمعلم والمنهج ✔', 'good');
    };
    $('#tcopylink', p).onclick = () => { s.setup = readSetup(); g.persist(); refreshLink(); this.copyText($('#tlink', p).value, 'نُسخ رابط التخصيص 🔗'); };
    $('#tclass', p).onclick = async () => { await this.classReport(); await this.teacherSetup(); this._fin(null); };
    $('#treport', p).onclick = async () => { await this.teacherReport(); await this.teacherSetup(); this._fin(null); };
    $('#tcopyexp', p).onclick = () => { $('#texport', p).value = exportProgress(s); this.copyText($('#texport', p).value, 'نُسخ رمز التصدير 💾'); };
    $('#timportbtn', p).onclick = async () => {
      try {
        const data = importProgress($('#timport', p).value);
        Object.assign(s, data);
        if (s.students.length && !s.students.some((x) => x.id === s.activeStudentId)) s.activeStudentId = s.students[0].id;
        if (s.activeStudentId) g.switchStudent(s.activeStudentId);
        g.persist(); g.previewKind(s.kind); g.refreshWorld?.();
        this.toast('استُورد تقدم الطلاب والإعدادات ✔', 'good');
        await this.teacherSetup(); this._fin(null);
      } catch { this.toast('الرمز غير صالح، تحقق من نسخه كاملًا', 'bad'); }
    };
    return pr;
  }

  /** لوحة مهام الطالب الحالي وحالة كل مهمة. ترجع معرف مهمة للانتقال إليها أو null. */
  missions(canTravel = false) {
    const g = this.g, s = g.save;
    const sum = summarizeMissions(STAGE_ORDER, s.missions || {});
    const rows = sum.rows.map((r, i) => {
      const info = STAGE_INFO[r.id], rec = r.rec;
      const best = rec.bestQuizTotal ? `${toAr(rec.bestQuizCorrect)}/${toAr(rec.bestQuizTotal)}` : '—';
      return `<div class="missionrow"><span class="n">${toAr(i + 1)}</span><span>${info.icon}</span>
        <span class="tt"><b>${esc(info.title)}</b><small>${esc(info.place)} • الحالة: ${STATUS_AR[r.status]} • المحاولات: ${toAr(rec.attempts)} • الأخطاء: ${toAr(rec.mistakes)} • أفضل اختبار: ${best} • المدة: ${esc(fmtDuration(rec.seconds))}</small></span>
        <span class="ss">${'★'.repeat(rec.stars || 0)}${'☆'.repeat(3 - (rec.stars || 0))}</span>
        <span class="lvl">${r.level}${r.status === 'completed' ? ` (${toAr(r.score)}٪)` : ''}</span>
        ${canTravel ? `<button data-go="${r.id}">اذهب</button>` : ''}</div>`;
    }).join('');
    const pr = this.simple('🎯 مهامي وتقدّمي', `
      <p class="hint">${esc(s.name || heroTitle(s.kind))} • ${this.name('{أتممتَ|أتممتِ}')} ${toAr(sum.completed)} من ${toAr(STAGE_ORDER.length)} مهمة • النسبة العامة ${toAr(sum.pct)}٪ (${sum.grade}) • رسائل الزجاجات ${toAr(s.pearls.length)}/${toAr(PEARLS.length)}</p>
      <div class="stlist">${rows}
      <div class="missionrow soon"><span>🗼</span><span class="tt"><b>دول قادمة</b><small>${esc(PACK.islandsSoon)}</small></span><span class="lvl">قريبًا</span></div></div>
      <div class="btnrow"><a class="ghost portal-link" href="teacher.html" target="_blank" rel="noopener">بوابة المعلم</a></div>`, 'wide');
    const p = this.panel;
    p.querySelector('.stlist').onclick = (e) => { const b = e.target.closest('button[data-go]'); if (b) this._fin(b.dataset.go); };
    return pr;
  }

  /** تقرير طالب فردي A4 عمودي قابل للطباعة/حفظ PDF. */
  async teacherReport(student = null) {
    if (!await this.teacherGate()) return null;
    const s = this.g.save, setup = normalizeSetup(s.setup);
    const stu = student || (s.students || []).find((x) => x.id === s.activeStudentId) || {
      name: s.name, kind: s.kind, grade: setup.grade, stars: s.stars, pearls: s.pearls, missions: s.missions,
    };
    const sum = summarizeMissions(STAGE_ORDER, stu.missions || {});
    const stars = STAGE_ORDER.reduce((a, id) => a + (stu.stars?.[id] || 0), 0);
    const trs = sum.rows.map((r, i) => {
      const info = STAGE_INFO[r.id], rec = r.rec;
      return `<tr><td>${toAr(i + 1)}</td><td>${esc(info.title)}<small>${esc(info.place)}</small></td>
        <td>${STATUS_AR[r.status]}</td><td class="starscell">${'★'.repeat(rec.stars || 0)}${'☆'.repeat(3 - (rec.stars || 0))}</td>
        <td>${toAr(rec.attempts)}</td><td>${toAr(rec.mistakes)}</td>
        <td>${rec.bestQuizTotal ? `${toAr(rec.bestQuizCorrect)}/${toAr(rec.bestQuizTotal)}` : '—'}</td>
        <td>${esc(fmtDuration(rec.seconds))}</td><td>${r.level}${r.status === 'completed' ? `<small>${toAr(r.score)}٪</small>` : ''}</td></tr>`;
    }).join('');
    const names = (list) => list.length ? list.map((r) => esc(STAGE_INFO[r.id].title)).join('، ') : '—';
    const pr = this.simple('📋 تقرير المعلم', `
      <div class="a4 reportpage print-area">
        <header class="rephead"><div><h2>تقرير مستوى الطالب</h2><p>${esc(PACK.title)} — ${esc(PACK.subtitle)}</p></div>
        <div class="repscore"><b>${toAr(sum.pct)}٪</b><span>${sum.grade}</span></div></header>
        <table class="repinfo">
          <tr><th>الطالب</th><td>${esc(stu.name || '—')} (${stu.kind === 'girl' ? 'بنت' : 'ولد'})</td><th>المعلم</th><td>${esc(teacherLabel(setup))}</td></tr>
          <tr><th>المدرسة</th><td>${esc(setup.school || '—')}</td><th>مدير المدرسة</th><td>${esc(setup.principal || '—')}</td></tr>
          <tr><th>الصف / الفصل</th><td>${esc(stu.grade || setup.grade || '—')}</td><th>المنهج</th><td>${esc(setup.curriculum)}</td></tr>
          <tr><th>التاريخ</th><td>${esc(fmtDate(Date.now()))}</td><th></th><td></td></tr>
        </table>
        <table class="reptable"><thead><tr><th>#</th><th>المهمة</th><th>الحالة</th><th>النجوم</th><th>المحاولات</th><th>الأخطاء</th><th>أفضل اختبار</th><th>المدة</th><th>المستوى</th></tr></thead>
        <tbody>${trs}</tbody></table>
        <div class="repsum">
          <p><b>المهام المكتملة:</b> ${toAr(sum.completed)} من ${toAr(STAGE_ORDER.length)} &nbsp;•&nbsp; <b>النجوم:</b> ${toAr(stars)} من ${toAr(STAGE_ORDER.length * 3)} &nbsp;•&nbsp; <b>رسائل الزجاجات:</b> ${toAr((stu.pearls || []).length)} من ${toAr(PEARLS.length)} &nbsp;•&nbsp; <b>زمن اللعب:</b> ${esc(fmtDuration(sum.seconds))}</p>
          <p><b>نقاط القوة:</b> ${names(sum.strengths)}</p>
          <p><b>يحتاج إلى دعم / لم يُتم بعد:</b> ${names(sum.support)}</p>
          <p class="repnote">معيار المستوى لكل مهمة: ٦٠٪ لأفضل نتيجة اختبار + ٤٠٪ للنجوم؛ متقن ≥٨٥٪، جيد ٦٠–٨٤٪، يحتاج إلى دعم أقل من ٦٠٪. البيانات محفوظة على جهاز الطالب فقط.</p>
        </div>
        <footer class="repsign"><span>توقيع ${esc(setup.teacherTitle)}: ${esc(setup.teacher || '........................')}</span><span>${esc(principalLabel(setup))}: ........................</span><span>التاريخ: ${esc(fmtDate(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="rprint">🖨️ طباعة / حفظ PDF (A4)</button></div>`, 'wide printwrap');
    $('#rprint', this.panel).onclick = () => this.printAs('print-report');
    return pr;
  }

  /** تقرير فصل A4: من أتم من الطلاب ومن لم يتم، إجمالًا ولكل مهمة. */
  async classReport() {
    if (!await this.teacherGate()) return null;
    const s = this.g.save, setup = normalizeSetup(s.setup);
    const cls = summarizeClass(s.students || [], STAGE_ORDER);
    const missionHeads = STAGE_ORDER.map((id) => `<th>${esc(STAGE_INFO[id].title)}</th>`).join('');
    const trs = cls.rows.map((r, i) => {
      const cells = r.rows.map((m) => `<td>${m.status === 'completed' ? '✅ أتم' : m.status === 'in-progress' ? '⏳ بدأ ولم يتم' : '⬜ لم يتم'}</td>`).join('');
      return `<tr class="${r.done ? 'done' : 'notdone'}"><td>${toAr(i + 1)}</td><td><b>${esc(r.student.name)}</b><small>${r.student.kind === 'girl' ? 'بنت' : 'ولد'}${r.student.grade ? ' • ' + esc(r.student.grade) : ''}</small></td>
        ${cells}<td>${toAr(r.completed)}/${toAr(STAGE_ORDER.length)}</td><td>${toAr(r.stars)}/${toAr(STAGE_ORDER.length * 3)}</td>
        <td>${toAr(r.pct)}٪</td><td>${esc(fmtDate(r.lastActivity))}</td><td><b>${r.done ? '✅ أتم' : 'لم يتم'}</b></td></tr>`;
    }).join('') || '<tr><td colspan="9">لم يدخل أي طالب بعد. يظهر هنا من كتب اسمه الثلاثي ولعب فعلًا.</td></tr>';
    const notDoneNames = cls.notDone.length
      ? cls.notDone.map((r) => `${esc(r.student.name)} (أتم ${toAr(r.completed)}/${toAr(STAGE_ORDER.length)})`).join('، ')
      : 'لا أحد ممن دخلوا — جميعهم أتموا 🎉';
    const pr = this.simple('📋 تقرير الفصل', `
      <div class="a4land classpage print-area">
        <header class="rephead"><div><h2>تقرير الفصل: من أتم ومن لم يتم</h2><p>${esc(this.setupLine() || PACK.title)}</p></div>
        <div class="repscore"><b>${toAr(cls.doneCount)}/${toAr(cls.total)}</b><span>أتموا كل المهام</span></div></header>
        <p class="repmeta">المعلم: ${esc(teacherLabel(setup))} &nbsp;•&nbsp; ${esc(principalLabel(setup))} &nbsp;•&nbsp; المدرسة: ${esc(setup.school || '—')} &nbsp;•&nbsp; الصف/الفصل: ${esc(setup.grade || '—')} &nbsp;•&nbsp; المنهج: ${esc(setup.curriculum)} &nbsp;•&nbsp; التاريخ: ${esc(fmtDate(Date.now()))}</p>
        <table class="reptable classtable"><thead><tr><th>#</th><th>الطالب</th>${missionHeads}<th>المهام المكتملة</th><th>النجوم</th><th>النسبة</th><th>آخر نشاط</th><th>الحالة</th></tr></thead>
        <tbody>${trs}</tbody></table>
        <div class="repsum">
          <p><b>الملخص:</b> أتم ${toAr(cls.doneCount)} من ${toAr(cls.total)} طالبًا ممن دخلوا كل المهام، ولم يتم ${toAr(cls.notDone.length)} ممن دخلوا.</p>
          <p><b>من لم يتموا:</b> ${notDoneNames}</p>
          <p class="repnote">النسبة: ٦٠٪ لأفضل اختبار + ٤٠٪ للنجوم لكل مهمة، وتُحسب المهام غير المكتملة صفرًا. البيانات محفوظة على هذا الجهاز فقط؛ انقلها برمز التصدير من صفحة المعلم.</p>
        </div>
        <footer class="repsign"><span>توقيع ${esc(setup.teacherTitle)}: ${esc(setup.teacher || '........................')}</span><span>${esc(principalLabel(setup))}: ........................</span><span>التاريخ: ${esc(fmtDate(Date.now()))}</span></footer>
      </div>
      <div class="btnrow noprint"><button class="primary" id="cprint2">🖨️ طباعة / حفظ PDF (A4)</button></div>`, 'wide printwrap');
    $('#cprint2', this.panel).onclick = () => this.printAs('print-class');
    return pr;
  }

  /** رابط شهادة الخريطة البحرية (certificate.html) بمعاملاتها. */
  certUrl(stage, icon, stars, embed = false) {
    const s = this.g.save, setup = normalizeSetup(s.setup);
    const q = new URLSearchParams({
      school: setup.school || '', icon, student: s.name || heroTitle(s.kind), stage,
      curriculum: setup.curriculum || '', grade: setup.grade || '', stars: String(stars),
      teacherTitle: setup.teacherTitle || '', teacher: setup.teacher || '', principal: setup.principal || '',
      kind: s.kind === 'girl' ? 'girl' : 'boy', ts: String(Date.now()),
    });
    if (embed) q.set('embed', '1');
    return new URL('certificate.html?' + q.toString(), location.href).href;
  }
  /** شهادة تهنئة A4 أفقية بعد كل مهمة: معاينة داخل اللعبة وطباعة. */
  showCert(title, stage, icon, stars) {
    const url = this.certUrl(stage, icon, stars, true);
    const pr = this.simple(title, `
      <div class="certframe"><iframe src="${esc(url)}" title="الشهادة" loading="eager"></iframe></div>
      <div class="btnrow noprint"><button class="primary" id="scok">متابعة الإبحار ⛵</button>
      <button class="ghost" id="scprint">🖨️ طباعة الشهادة (A4 أفقي)</button></div>`, 'wide');
    $('#scok', this.panel).onclick = () => this._fin(null);
    $('#scprint', this.panel).onclick = () => {
      const f = this.panel.querySelector('iframe');
      try { f.contentWindow.focus(); f.contentWindow.print(); } catch { window.open(this.certUrl(stage, icon, stars), '_blank'); }
    };
    return pr;
  }
  stageCertificate(id, stars) {
    const info = STAGE_INFO[id];
    return this.showCert('🎓 شهادة إتمام مهمة', info.title, info.icon, stars);
  }
  certificate() {
    const s = this.g.save;
    const total = STAGE_ORDER.reduce((a, id) => a + (s.stars[id] || 0), 0);
    return this.showCert('🎉 مبارك!', 'مهام المملكة كاملة', '🗼', Math.round(total / STAGE_ORDER.length));
  }

  // ───────────── أدوات المراحل الجديدة ─────────────
  /** وردة اتجاهات: أزرار ثمانية (أو أربعة). labels: 'all' | 'north'. */
  showPad(keys, labels = 'all') {
    const pad = $('#pad');
    const pos = { n: [1, 0], ne: [0, 0], e: [0, 1], se: [0, 2], s: [1, 2], sw: [2, 2], w: [2, 1], nw: [2, 0] };
    pad.innerHTML = `<div class="padgrid">${Object.keys(pos).map((k) => {
      const [c, r] = pos[k], on = keys.includes(k), show = labels === 'all' || k === 'n';
      return `<button class="pd ${DIRS[k].main ? 'main' : 'sub'} ${k}" data-k="${k}" style="grid-column:${c + 1};grid-row:${r + 1}" ${on ? '' : 'disabled'}>${show ? DIRS[k].name.replace('ال', '').replace(' ال', ' ') : '?'}</button>`;
    }).join('')}<div class="pdc" style="grid-column:2;grid-row:2">🧭</div></div>`;
    pad.classList.remove('hide'); this.hud.classList.add('padon');
    pad.onclick = (e) => {
      const b = e.target.closest('button.pd'); if (!b || b.disabled) return;
      this.g.audio.sfx.ui();
      const r = this._padRes; this._padRes = null;
      if (r) r(b.dataset.k);
    };
    this._padKeyH = (e) => {
      const map = { ArrowUp: 'n', KeyW: 'n', ArrowDown: 's', KeyS: 's', ArrowRight: 'e', KeyD: 'e', ArrowLeft: 'w', KeyA: 'w', KeyE: 'ne', KeyQ: 'nw', KeyC: 'se', KeyZ: 'sw' };
      const k = map[e.code]; if (!k || !keys.includes(k) || this.busy) return;
      const r = this._padRes; this._padRes = null; if (r) r(k);
    };
    window.addEventListener('keydown', this._padKeyH);
  }
  padWait() { return new Promise((r) => (this._padRes = r)); }
  hidePad() {
    const pad = $('#pad'); if (!pad) return;
    pad.classList.add('hide'); pad.innerHTML = ''; this._padRes = null; this.hud.classList.remove('padon');
    if (this._padKeyH) window.removeEventListener('keydown', this._padKeyH);
    this._padKeyH = null;
  }

  /** تصنيف: اضغط العنصر ثم سلّته. يرجع عدد الأخطاء. items: [[نص, رقم السلة]] */
  sortBins(title, bins, items, hint) {
    return new Promise((resolve) => {
      const p = this.showPanel(`<div class="phead"><span class="ptitle">${esc(this.name(title))}</span><span class="pstep"></span></div>
        <p class="hint">${esc(this.name(hint))}</p>
        <div class="pool sortpool">${items.map((it, k) => `<button class="it" data-k="${k}">${esc(it[0])}</button>`).join('')}</div>
        <div class="bins">${bins.map((b, k) => `<div class="bin" data-b="${k}"><b>${esc(b)}</b><div class="binin"></div></div>`).join('')}</div>`);
      let sel = null, done = 0, mistakes = 0;
      const step = () => ($('.pstep', p).textContent = `${toAr(done)} / ${toAr(items.length)}`);
      step();
      $('.sortpool', p).onclick = (e) => {
        const b = e.target.closest('.it'); if (!b) return;
        p.querySelectorAll('.sortpool .sel').forEach((x) => x.classList.remove('sel'));
        sel = b; b.classList.add('sel'); this.g.audio.sfx.ui();
      };
      $('.bins', p).onclick = (e) => {
        const bin = e.target.closest('.bin'); if (!bin || !sel) return;
        const it = items[+sel.dataset.k];
        if (+bin.dataset.b === it[1]) {
          const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = it[0];
          $('.binin', bin).appendChild(tag); sel.remove(); sel = null; done++; step();
          this.g.audio.sfx.correct();
          if (done === items.length) setTimeout(() => { this.hidePanel(); resolve(mistakes); }, 900);
        } else {
          mistakes++; this.g.audio.sfx.wrong();
          this.toast(`«${it[0]}» ليست من ${bins[+bin.dataset.b]}`, 'bad', 2.4);
          bin.classList.remove('shake'); void bin.offsetWidth; bin.classList.add('shake');
        }
      };
    });
  }

  /** حقيبة الرحلة: اضغط ما يناسب المناخ فقط. يرجع عدد الأخطاء. */
  pack(title, good, bad, hint) {
    return new Promise((resolve) => {
      const all = shuffle([...good.map((t) => ({ t, ok: true })), ...bad.map((t) => ({ t, ok: false }))]);
      const p = this.showPanel(`<div class="phead"><span class="ptitle">🎒 ${esc(this.name(title))}</span><span class="pstep"></span></div>
        <p class="hint">${esc(this.name(hint))} — ${this.name('{اضغط|اضغطي} ما يناسب الرحلة فقط')}</p>
        <div class="pool packpool">${all.map((o, k) => `<button class="it" data-k="${k}">${esc(o.t)}</button>`).join('')}</div>
        <div class="bag"><b>🎒 الحقيبة</b><div class="binin"></div></div>`);
      let n = 0, mistakes = 0;
      const step = () => ($('.pstep', p).textContent = `${toAr(n)} / ${toAr(good.length)}`);
      step();
      $('.packpool', p).onclick = (e) => {
        const b = e.target.closest('.it'); if (!b || b.disabled) return;
        const o = all[+b.dataset.k];
        if (o.ok) {
          const tag = document.createElement('span'); tag.className = 'tag'; tag.textContent = o.t;
          $('.bag .binin', p).appendChild(tag); b.remove(); n++; step(); this.g.audio.sfx.correct();
          if (n === good.length) setTimeout(() => { this.hidePanel(); resolve(mistakes); }, 900);
        } else {
          mistakes++; this.g.audio.sfx.wrong(); b.disabled = true; b.classList.add('no');
          this.toast(`«${o.t}» لا يناسب هذا المناخ`, 'bad', 2.4);
        }
      };
    });
  }
}

export { T };
