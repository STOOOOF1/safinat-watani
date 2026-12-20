import * as THREE from 'three';
import { Stage } from './stage.js';
import { T, DIRS, COMPASS, LANDMARKS, LANDMARK_COUNT, CITIES, CITIZEN, CITIZEN_COUNT, TERRAIN, TERRAIN_COUNT, BAGS, FARM, gx } from './content.js';
import { GRID, ISLAND, STAGE_SITES, WASAT, POI } from '../world/layout.js';
import { shuffle, toAr } from '../core/utils.js';
import { Builder, MAT } from '../core/builder.js';

const GOLD = 0xffd45a, GREEN = 0x5fd68a, CORAL = 0xe9735b, WHITE = 0xffffff;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** مسار نقاط على الماء يبدأ قرب (cx,cz) ويسير موازيًا للساحل على بعد آمن منه. */
function waterTrail(world, cx, cz, n, { r0 = 30, step = 22, clear = 10 } = {}) {
  const out = []; let px = cx, pz = cz, dir = null;
  for (let i = 0; i < n; i++) {
    let best = null, bs = -Infinity;
    for (let k = 0; k < 32; k++) {
      const a = (k / 32) * Math.PI * 2, R = i === 0 ? r0 : step;
      const x = px + Math.sin(a) * R, z = pz + Math.cos(a) * R;
      const c = world.countryAt(x, z); if (!c || c.land || c.coast > -clear) continue;
      if (out.some((o) => Math.hypot(o.x - x, o.z - z) < step * 0.8)) continue;
      if (i > 0 && Math.hypot(x - cx, z - cz) < r0 * 0.8) continue;
      const score = (dir === null ? 0 : Math.cos(a - dir) * 10) - Math.abs(c.coast + 22) * 0.25;
      if (score > bs) { bs = score; best = { x, z, a }; }
    }
    if (!best) break;
    out.push(best); px = best.x; pz = best.z; dir = best.a;
  }
  return out;
}

// ═══════════════ ١) البوصلة والاتجاهات ═══════════════
export class CompassStage extends Stage {
  setup() {
    const h = Math.floor(GRID.n / 2);
    this.h = h;
    this.cellPos = (i, j) => ({ x: GRID.x + (i - h) * GRID.cell, z: GRID.z + (j - h) * GRID.cell });
    const c = this.cellPos(h, h);
    this.start = { x: c.x, z: c.z, yaw: Math.PI };
  }

  buildGrid() {
    const { n, cell } = GRID, h = this.h, half = (n / 2) * cell;
    const pts = [];
    for (let k = 0; k <= n; k++) {
      const o = -half + k * cell;
      pts.push(GRID.x + o, 0.3, GRID.z - half, GRID.x + o, 0.3, GRID.z + half);
      pts.push(GRID.x - half, 0.3, GRID.z + o, GRID.x + half, 0.3, GRID.z + o);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0xfdf6e3, transparent: true, opacity: 0.55 })));
    const b = new Builder();
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) if ((i + j) % 2 === 0) b.sphere(0.45, i % 2 ? CORAL : 0xfdf6e3, GRID.x - half + i * cell, 0.35, GRID.z - half + j * cell, 1, 0.7, 1, 8, 6);
    this.add(b.mesh(MAT.smooth));
    const show = this.diff < 2 ? ['n', 's', 'e', 'w'] : ['n'];
    for (const k of show) {
      const d = DIRS[k];
      this.label(d.name, GRID.x + d.dx * (half + 9), 3, GRID.z + d.dz * (half + 9), { scale: 3.2, size: 52, bg: 'rgba(253,246,227,.95)', border: '#0b6b3a', color: k === 'n' ? '#b54a36' : '#0b5a31' });
    }
    void h;
  }

  overhead() {
    const g = this.g, look = new THREE.Vector3(GRID.x, 0, GRID.z - 6);
    const portrait = g.camera.aspect < 0.9;
    const cam = new THREE.Vector3(GRID.x, portrait ? 150 : 96, GRID.z + (portrait ? 46 : 58));
    return this.g.cinematic([g.camera.position.clone(), cam], look, 1.4, { hold: true });
  }

  async move(di, dj) {
    const ni = this.ci + di, nj = this.cj + dj;
    const p = this.cellPos(ni, nj);
    this.ci = ni; this.cj = nj;
    this.sfx.whoosh();
    await this.guard(this.player.glideTo(p.x, p.z, Math.atan2(di, dj), 0.7));
  }
  inside(i, j) { return i >= 0 && j >= 0 && i < GRID.n && j < GRID.n; }

  async run() {
    const P = this.player;
    P.frozen = true;
    this.ci = this.h; this.cj = this.h;
    this.buildGrid();
    this.overhead();
    await this.say(T.compass.intro);

    const keys = this.diff === 0 ? ['n', 'e', 's', 'w'] : Object.keys(DIRS);
    const labels = this.diff === 0 ? 'all' : this.diff === 1 ? 'all' : 'north';
    this.ui.showPad(keys, labels);
    const press = () => this.guard(this.ui.padWait());

    // أ) اتبع أوامر البوصلة
    let left = shuffle(COMPASS.commands[this.diff]);
    const total = left.length;
    let done = 0;
    while (left.length) {
      const idx = left.findIndex((k) => this.inside(this.ci + DIRS[k].dx, this.cj + DIRS[k].dz));
      const k = left.splice(idx < 0 ? 0 : idx, 1)[0];
      const d = DIRS[k];
      const phrase = this.diff === 2 && COMPASS.clues[k] && Math.random() < 0.7 ? COMPASS.clues[k] : d.name;
      this.counter(`أوامر البوصلة ${toAr(done)} / ${toAr(total)}`);
      this.objective(gx(`{أبحر|أبحري} نحو ${phrase}`, P.kind), 'اضغط الاتجاه الصحيح في وردة البوصلة');
      for (;;) {
        const got = await press();
        if (got === k) break;
        this.miss(gx(`هذا ${DIRS[got].name}. {ابحث|ابحثي} عن ${d.name}!`, P.kind), 'cmd' + got, 0.5);
        P.shake();
      }
      if (this.inside(this.ci + d.dx, this.cj + d.dz)) await this.move(d.dx, d.dz);
      this.good(null, new THREE.Vector3(P.pos.x, 2, P.pos.z), GOLD);
      done++;
    }
    this.counter(null);

    // ب) الوصول إلى الرايات مع تجنب الصخور
    this.ui.hidePad();
    await this.say(T.compass.nav);
    this.ui.showPad(keys, labels);
    const rocks = new Set();
    const key = (i, j) => i + ',' + j;
    const nRocks = COMPASS.rocks[this.diff], nT = COMPASS.targets[this.diff];
    for (let t = 0; t < 200 && rocks.size < nRocks; t++) {
      const i = Math.floor(Math.random() * GRID.n), j = Math.floor(Math.random() * GRID.n);
      if (Math.max(Math.abs(i - this.ci), Math.abs(j - this.cj)) < 2) continue;
      rocks.add(key(i, j));
    }
    const rb = new Builder();
    for (const r of rocks) {
      const [i, j] = r.split(',').map(Number), p = this.cellPos(i, j);
      rb.add(new THREE.DodecahedronGeometry(3.2, 0), 0x7d6d5c, p.x, 0.6, p.z, Math.random(), Math.random(), 0, 1, 0.7, 1);
    }
    if (rocks.size) this.add(rb.mesh(MAT.flat));
    const steps = (si, sj, ti, tj) => { // BFS بثماني حركات
      const q = [[si, sj, 0]], seen = new Set([key(si, sj)]);
      while (q.length) {
        const [i, j, d] = q.shift();
        if (i === ti && j === tj) return d;
        for (const k of keys) {
          const ni = i + DIRS[k].dx, nj = j + DIRS[k].dz;
          if (!this.inside(ni, nj) || rocks.has(key(ni, nj)) || seen.has(key(ni, nj))) continue;
          seen.add(key(ni, nj)); q.push([ni, nj, d + 1]);
        }
      }
      return Infinity;
    };
    for (let t = 0; t < nT; t++) {
      let ti, tj, need = Infinity;
      for (let k = 0; k < 300; k++) {
        ti = Math.floor(Math.random() * GRID.n); tj = Math.floor(Math.random() * GRID.n);
        if (rocks.has(key(ti, tj))) continue;
        if (Math.max(Math.abs(ti - this.ci), Math.abs(tj - this.cj)) < 3) continue;
        need = steps(this.ci, this.cj, ti, tj);
        if (need < Infinity) break;
      }
      if (need === Infinity) continue;
      this.nav = { ti, tj, rocks };
      const tp = this.cellPos(ti, tj);
      const flag = this.marker(tp.x, tp.z, GOLD, 4, 26);
      this.counter(`الرايات ${toAr(t)} / ${toAr(nT)}`);
      // في أي اتجاه تقع الراية؟
      const dk = Object.keys(DIRS).find((k) => DIRS[k].dx === Math.sign(ti - this.ci) && DIRS[k].dz === Math.sign(tj - this.cj));
      if (this.diff > 0 && keys.includes(dk)) {
        this.objective('في أي اتجاه تقع الراية الذهبية من سفينتك؟', 'اضغط الاتجاه في وردة البوصلة');
        for (;;) {
          const got = await press();
          if (got === dk) { this.good(`صحيح: الراية في ${DIRS[dk].name}`); break; }
          this.miss(`ليس ${DIRS[got].name}. {انظر|انظري} أين تقع الراية من السفينة.`, 'ask' + got, 0.5);
        }
      }
      this.objective(gx('{أوصل|أوصلي} السفينة إلى الراية الذهبية', P.kind), this.diff === 0 ? `الراية في جهة ${dk ? DIRS[dk].name : ''} — {تجنّب|تجنّبي} الصخور` : 'تجنّب الصخور واختر أقصر طريق');
      let moves = 0, slow = false;
      while (this.ci !== ti || this.cj !== tj) {
        const got = await press();
        const d = DIRS[got], ni = this.ci + d.dx, nj = this.cj + d.dz;
        if (!this.inside(ni, nj)) { this.ui.toast('هذه حافة الخريطة! اختر اتجاهًا آخر.', 'bad'); P.shake(); continue; }
        if (rocks.has(key(ni, nj))) { this.miss('صخرة في الطريق! غيّر الاتجاه.', 'rock', 0.3); P.shake(); continue; }
        await this.move(d.dx, d.dz);
        moves++;
        if (!slow && moves > need + 3) { slow = true; this.miss('الطريق طويل! حاول أن تختار أقصر طريق.'); }
      }
      this.remove(flag);
      this.good('وصلت إلى الراية!', new THREE.Vector3(P.pos.x, 2, P.pos.z), GOLD);
      this.fx.fountain(new THREE.Vector3(P.pos.x, 2, P.pos.z), [GOLD, WHITE, GREEN], 80, 9);
    }
    this.counter(null); this.objective('');
    this.ui.hidePad();
    this.sfx.win();
    await this.say(T.compass.after);
    P.frozen = false;
    this.g.endCine();
  }
  cleanup() { this.ui.hidePad(); this.player.frozen = false; super.cleanup(); }
}

// ═══════════════ ٢) الرياض العاصمة: المعالم والمدن والمواطنة ═══════════════
export class CapitalStage extends Stage {
  setup() {
    const s = STAGE_SITES.wasat_capital;
    this.start = { x: s.x, z: s.z + 6, yaw: Math.PI * 0.85 };
  }
  async run() {
    const P = this.player;
    const R = WASAT.riyadh, S0 = STAGE_SITES.wasat_capital;
    this.cine([V(S0.x, 40, S0.z), V((S0.x + R.x) / 2, 70, (S0.z + R.z) / 2), V(R.x + 34, 38, R.z + 30)], V(R.x, 10, R.z), 8, { hold: true });
    await this.say(T.capital.intro);
    this.g.endCine();

    // أ) بطاقات المعالم العائمة
    const n = LANDMARK_COUNT[this.diff];
    const cards = shuffle(LANDMARKS).slice(0, n);
    const trail = waterTrail(this.g.world, P.pos.x, P.pos.z, n);
    const orbs = cards.map((c, i) => {
      const p = trail[i] || { x: P.pos.x + 20 * (i + 1), z: P.pos.z };
      return this.orb(p.x, 3.2, p.z, GOLD, '🃏 ' + c.t, { card: c }, 1.1, { size: 44, scale: 2.2 });
    });
    let got = 0;
    this.counter(`بطاقات المعالم ${toAr(0)} / ${toAr(n)}`);
    this.objective(gx('{أبحر|أبحري} إلى بطاقات المعالم الذهبية {واجمعها|واجمعيها}', P.kind), 'اتبع السهم الذهبي');
    await this.until(() => {
      const next = orbs.find((o) => o.parent);
      this.g.navTarget = next ? { x: next.position.x, z: next.position.z } : null;
      for (const o of orbs) {
        if (!o.parent || !this.touching(o, 7)) continue;
        const c = o.userData.card;
        this.good(null, o.position, GOLD); this.sfx.collect(); this.remove(o); got++;
        this.counter(`بطاقات المعالم ${toAr(got)} / ${toAr(n)}`);
        this.ui.toast(`🃏 ${c.t}: ${c.f}`, 'gold', this.diff === 0 ? 6 : 8);
      }
      return got >= n;
    });
    this.g.navTarget = null;
    this.counter(null);
    if (this.diff > 0) await this.say(cards.map((c) => `«${c.t}»: ${c.f}`));

    // ب) ضع كل مدينة في منطقتها
    await this.say(T.capital.sort);
    const pool = CITIES.items, k = CITIES.count[this.diff];
    const pick = [...shuffle(pool.filter((x) => x[1] === 0)).slice(0, k / 2), ...shuffle(pool.filter((x) => x[1] === 1)).slice(0, k / 2)];
    const m = await this.guard(this.ui.sortBins('ضع كل مدينة في منطقتها الإدارية', CITIES.bins, shuffle(pick), 'اضغط اسم المدينة ثم اضغط منطقتها'));
    this.mistakes += Math.min(m, 3);

    // ج) مواقف المواطنة
    await this.say(T.capital.citizen);
    const qs = shuffle(CITIZEN.filter((q) => q.l <= this.diff + 1)).slice(0, CITIZEN_COUNT[this.diff]);
    await this.ask(qs, 'مواقف المواطنة');
    this.sfx.win();
    this.fx.fountain(new THREE.Vector3(P.pos.x, 3, P.pos.z), [GOLD, GREEN, WHITE], 140, 12);
    await this.say(T.capital.after);
  }
}

// ═══════════════ ٣) نجد: التضاريس والمناخ والنخيل ═══════════════
export class NajdStage extends Stage {
  setup() {
    const s = STAGE_SITES.wasat_najd;
    this.start = { x: s.x - 4, z: s.z, yaw: Math.PI * 0.75 };
  }
  async run() {
    const P = this.player;
    // جولة جوية فوق نجد: من المدينة المنورة إلى القصيم ثم جبال طويق والرياض فالدهناء
    const Q = WASAT.qassim, Tw = WASAT.tuwaiq, D = WASAT.dahna, M = POI.madinah;
    const pts = [V(M.x + 10, 60, M.z + 10), V(Q.x - 20, 55, Q.z + 40), V(Tw.x - 40, 52, Tw.z + 20), V(D.x - 10, 50, D.z + 40)];
    this.cine(pts, V(Q.x, 8, Q.z), 16, { hold: true, lookTo: V(Tw.x + 30, 8, Tw.z) });
    await this.say(T.najd.intro);
    this.g.endCine();

    // أ) طابق صور التضاريس
    const terr = shuffle(TERRAIN).slice(0, TERRAIN_COUNT[this.diff]);
    const pairs = this.diff < 2
      ? terr.map((t) => [t.svg, t.name])
      : terr.map((t) => [t.name, t.def]);
    await this.match(this.diff < 2 ? 'طابق كل صورة باسمها' : 'طابق كل نوع من التضاريس بوصفه', pairs,
      this.diff < 2 ? 'اختر الصورة ثم اضغط اسمها' : 'اختر الاسم ثم اضغط وصفه', { htmlLeft: this.diff < 2 });

    // ب) حقيبة الرحلة حسب المناخ
    await this.say(T.najd.climate);
    const bags = this.diff === 2 ? BAGS : [BAGS[0]];
    for (const bag of bags) {
      const good = this.diff === 0 ? bag.good.slice(0, 3) : bag.good;
      const bad = this.diff === 0 ? bag.bad.slice(0, 2) : bag.bad;
      const m = await this.guard(this.ui.pack(bag.title, good, bad, bag.hint));
      this.mistakes += Math.min(m, 3);
    }

    // ج) اجمع إنتاج مزارع القصيم
    await this.say(T.najd.farm);
    const [ng, nb] = FARM.counts[this.diff];
    const items = shuffle([...shuffle(FARM.good).slice(0, ng).map((t) => ({ t, ok: true })), ...shuffle(FARM.bad).slice(0, nb).map((t) => ({ t, ok: false }))]);
    const trail = waterTrail(this.g.world, P.pos.x, P.pos.z, items.length, { step: 18 });
    const orbs = items.map((it, i) => {
      const p = trail[i] || { x: P.pos.x - 18 * (i + 1), z: P.pos.z };
      return this.orb(p.x, 3, p.z, GOLD, it.t, { it }, 1, { size: 46, scale: 2.2 });
    });
    let got = 0;
    this.counter(`إنتاج المزارع ${toAr(0)} / ${toAr(ng)}`);
    this.objective(gx('{اجمع|اجمعي} ما تنتجه مزارع القصيم فقط', P.kind), 'اتبع السهم الذهبي، وتجنّب ما ليس من إنتاجها');
    await this.until(() => {
      const next = orbs.find((o) => o.parent && o.userData.it.ok);
      this.g.navTarget = next ? { x: next.position.x, z: next.position.z } : null;
      for (const o of orbs) {
        if (!o.parent || !this.touching(o, 6.5)) continue;
        const it = o.userData.it;
        if (it.ok) {
          this.good(`✔ ${it.t} من إنتاج المزارع`, o.position, GREEN); this.remove(o); got++;
          this.counter(`إنتاج المزارع ${toAr(got)} / ${toAr(ng)}`);
        } else {
          this.miss(`✘ «${it.t}» ليس من إنتاج مزارع القصيم.`); this.fx.burst(o.position, CORAL, 30, 5); this.remove(o);
        }
      }
      return got >= ng;
    });
    this.g.navTarget = null;
    this.counter(null); this.objective('');
    for (const o of orbs) if (o.parent) this.remove(o);
    this.sfx.win();
    this.fx.fountain(new THREE.Vector3(P.pos.x, 3, P.pos.z), [GREEN, GOLD, WHITE], 140, 12);
    await this.say(T.najd.after);
  }
}

// ═══════════════ ٤) اختبار الجزيرة عند المنارة ═══════════════
export class IslandTestStage extends Stage {
  setup() {
    const s = STAGE_SITES.wasat_test;
    this.start = { x: s.x, z: s.z - 4, yaw: 0 };
  }
  async run() {
    const L = ISLAND.sa.light, lh = this.g.world.lighthouses.sa;
    this.cine([new THREE.Vector3(L.x + 30, lh.top + 6, L.z - 40), new THREE.Vector3(L.x + 14, lh.top + 2, L.z - 30)], new THREE.Vector3(L.x, lh.top, L.z), 5, { hold: true });
    await this.say(T.test.intro);
    this.g.endCine();
  }
}
