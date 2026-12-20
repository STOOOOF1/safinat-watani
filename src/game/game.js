import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Sky } from '../engine/sky.js';
import { Particles, fxTime, makeMarker, makeLabel } from '../engine/fx.js';
import { World } from '../world/world.js';
import { Input } from '../core/input.js';
import { AudioSys } from '../core/audio.js';
import { Ship, createCompassGuide } from './ship.js';
import { windTime, Builder, MAT } from '../core/builder.js';
import { UI } from '../ui/ui.js';
import { STAGE_ORDER, STAGE_INFO, T, PEARLS, pickQuiz, CITY_INFO } from './content.js';
import { STAGE_SITES, ISLAND, ISLANDS, PORT, SPAWN, POI } from '../world/layout.js';
import { GEO } from '../world/geo-data.js';
import { T as TERR } from '../world/terrain.js';
import { ABORT } from './stage.js';
import { CompassStage, CapitalStage, NajdStage, IslandTestStage } from './stages_wasat.js';
import { mulberry32, damp, toAr, clamp } from '../core/utils.js';
import { PACK } from '../pack/config.js';
import { DEFAULT_SETUP, normalizeSetup, setupFromSearch, emptyMission, emptyStudent, sanitizeStudent, heroTitle, resolveStudentByName } from './profile.js';

const STAGES = { wasat_compass: CompassStage, wasat_capital: CapitalStage, wasat_najd: NajdStage, wasat_test: IslandTestStage };
const SAVE_KEY = PACK.saveKey;
const DEF = { name: '', kind: 'boy', diff: 0, quality: null, sound: true, stars: {}, pearls: [], seenIntro: false, finale: false, pos: null, setup: { ...DEFAULT_SETUP }, missions: {}, students: [], activeStudentId: null };
const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
const _v = new THREE.Vector3(), _f = new THREE.Vector3();
const islandStages = (id) => STAGE_ORDER.filter((s) => STAGE_INFO[s].island === id);

export class Game {
  constructor() {
    this.mode = 'boot'; this.stage = null; this.cine = null; this.navTarget = null;
    this.t = 0; this.frameN = 0; this.saveT = 0; this._pendingLight = null; this.fireworks = false;
  }

  // ───────────────────────── save ─────────────────────────
  loadSave() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { s = null; }
    const save = Object.assign(JSON.parse(JSON.stringify(DEF)), s || {});
    save.setup = normalizeSetup(save.setup);
    if (!save.missions || typeof save.missions !== 'object') save.missions = {};
    save.students = (Array.isArray(save.students) ? save.students : []).map(sanitizeStudent).filter(Boolean);
    const active = save.students.find((x) => x.id === save.activeStudentId) || save.students[0];
    if (active) {
      save.activeStudentId = active.id;
      Object.assign(save, {
        name: active.name, kind: active.kind, diff: active.diff, stars: active.stars,
        pearls: active.pearls, missions: active.missions, seenIntro: active.seenIntro,
        finale: active.finale, pos: active.pos,
      });
    }
    try {
      const fromUrl = setupFromSearch(location.search);
      if (fromUrl) { save.setup = fromUrl; save.kind = fromUrl.studentKind; }
    } catch (e) { /* ignore */ }
    return save;
  }
  missionRec(id) {
    if (!this.save.missions[id]) this.save.missions[id] = emptyMission();
    return this.save.missions[id];
  }
  syncActiveStudent() {
    const s = this.save;
    const st = (s.students || []).find((x) => x.id === s.activeStudentId);
    if (!st) return;
    Object.assign(st, { kind: s.kind, diff: s.diff, stars: s.stars, pearls: s.pearls, missions: s.missions, seenIntro: s.seenIntro, finale: s.finale, pos: s.pos });
  }
  switchStudent(id) {
    const s = this.save;
    this.syncActiveStudent();
    const st = (s.students || []).find((x) => x.id === id);
    if (!st) return false;
    s.activeStudentId = st.id;
    Object.assign(s, { name: st.name, kind: st.kind, diff: st.diff, stars: st.stars, pearls: st.pearls, missions: st.missions, seenIntro: st.seenIntro, finale: st.finale, pos: st.pos });
    if (this.pearls) for (const o of this.pearls) o.visible = !s.pearls.includes(o.userData.i);
    this.persist();
    return true;
  }
  persist() {
    this.syncActiveStudent();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.save)); } catch (e) { /* private mode */ }
  }

  // ───────────────────────── boot ─────────────────────────
  async init() {
    const bar = document.getElementById('bootbar'), txt = document.getElementById('boottxt');
    const prog = (k, m) => { bar.style.width = Math.round(k * 100) + '%'; if (m) txt.textContent = m; };
    const paint = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
    prog(0.05, 'تحميل الخطوط العربية…');
    try {
      await Promise.race([Promise.all(['900 40px Cairo', '700 40px Cairo', '400 40px Cairo'].map((f) => document.fonts.load(f, 'وطن'))), sleep(3)]);
    } catch (e) { /* fonts optional */ }

    this.save = this.loadSave();
    const touch = matchMedia('(pointer: coarse)').matches;
    if (this.save.quality === null) this.save.quality = touch ? 0 : 1;
    const q = this.save.quality;

    const canvas = document.getElementById('c');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    const r = this.renderer;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, 1, 0.5, 4000);
    this.sky = new Sky(this.scene);
    this.particles = new Particles(this.scene);
    this.audio = new AudioSys();
    this.input = new Input(canvas);
    this.ui = new UI(this);
    this.input.onTouchMode = () => this.ui.setTouch();
    this.input.onJoy = (on, x, y, dx, dy) => this.ui.joy(on, x, y, dx, dy);
    if (touch) { this.input.isTouch = true; this.ui.setTouch(); }

    prog(0.15, 'رسم البحر والدول…');
    await paint();
    this.world = new World(this.scene, this.sky, this.particles, {}, (k) => prog(0.15 + k * 0.75));
    prog(0.92, 'تجهيز السفينة…');
    await paint();
    this.player = new Ship(this, this.save.kind);
    this.player.teleport(SPAWN.x, SPAWN.z, SPAWN.yaw);
    this.guide = createCompassGuide();
    this.scene.add(this.guide);

    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q >= 1 ? 4 : 0 });
    this.composer = new EffectComposer(r, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.45, 0.6, 1.0);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());

    this.buildPearls();
    this.buildSiteMarkers();
    this.applySettings();
    this.refreshWorld();
    try { r.compile(this.scene, this.camera); } catch (e) { /* ignore */ }
    prog(1, 'جاهز!');
    this._lw = 0; this._lh = 0;
    this.resize();
    this.last = performance.now();
    requestAnimationFrame((t) => this.frame(t));
    const boot = document.getElementById('boot');
    boot.style.opacity = '0';
    setTimeout(() => boot.remove(), 900);
    window.addEventListener('beforeunload', () => this.persist());
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.persist(); });
    window.__game = this;
    this.showMenu();
  }

  applySettings() {
    const s = this.save, q = s.quality;
    const dpr = window.devicePixelRatio || 1;
    this.renderer.setPixelRatio([Math.min(dpr, 1), Math.min(dpr, 1.5), Math.min(dpr, 2)][q]);
    this.bloom.enabled = q >= 1;
    const sz = [1024, 2048, 4096][q];
    const sh = this.sky.sun.shadow;
    if (sh.mapSize.x !== sz) { sh.mapSize.set(sz, sz); if (sh.map) { sh.map.dispose(); sh.map = null; } }
    this.audio.setEnabled(s.sound);
    this._lw = 0;
    this.ui.updateProgress();
  }

  resize() {
    const c = this.renderer.domElement;
    const w = Math.max(2, c.clientWidth || innerWidth), h = Math.max(2, c.clientHeight || innerHeight);
    if (w === this._lw && h === this._lh) return;
    this._lw = w; this._lh = h;
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 0.8 ? 72 : 58;
    this.camera.clearViewOffset();
    if (this.mode === 'menu' && w >= 940) this.camera.setViewOffset(w, h, Math.min(0.24 * w, 255), 0, w, h);
    else if (this.mode === 'menu' && h >= 760 && w < 700) this.camera.setViewOffset(w, h, 0, h * 0.335, w, h);
    this.camera.updateProjectionMatrix();
    this.particles.scale.value = h * this.renderer.getPixelRatio() * 0.9;
  }

  // ───────────────────────── progress ─────────────────────────
  isDone(id) { return !!this.save.stars[id]; }
  isUnlocked(id) {
    const i = STAGE_ORDER.indexOf(id);
    return i === 0 || this.isDone(id) || this.isDone(STAGE_ORDER[i - 1]);
  }
  nextStageId() { return STAGE_ORDER.find((id) => !this.isDone(id)) || null; }
  islandDone(id) { const l = islandStages(id); return l.length > 0 && l.every((s) => this.isDone(s)); }
  refreshWorld() {
    for (const I of ISLANDS) {
      const lit = this.islandDone(I.id) && this._pendingLight !== I.id;
      this.world.lighthouses[I.id].setLit(lit);
    }
    this.refreshSiteMarkers();
    this.ui.updateProgress();
  }

  // ───────────────────────── world markers ─────────────────────────
  buildSiteMarkers() {
    this.siteMarkers = {};
    for (const id of STAGE_ORDER) {
      const s = STAGE_SITES[id], info = STAGE_INFO[id];
      const g = new THREE.Group();
      const m = makeMarker(0xffd45a, 5, 60);
      const l = makeLabel(`${info.icon} ${info.title}`, { scale: 2.2 });
      l.position.y = 9;
      g.add(m, l);
      g.position.set(s.x, 0.2, s.z);
      g.userData = { m, l };
      this.scene.add(g);
      this.siteMarkers[id] = g;
    }
  }
  refreshSiteMarkers() {
    const next = this.nextStageId();
    for (const id of STAGE_ORDER) {
      const g = this.siteMarkers[id], done = this.isDone(id), open = this.isUnlocked(id);
      g.visible = open && this.mode !== 'stage';
      g.userData.m.userData.setColor(done ? 0x5fe39a : 0xffd45a);
      g.userData.m.children[2].visible = id === next;
      g.userData.l.setText(`${STAGE_INFO[id].icon} ${STAGE_INFO[id].title}${done ? ' ' + '★'.repeat(this.save.stars[id]) : ''}`);
    }
  }
  /** رسائل في زجاجات عائمة في البحر. */
  buildPearls() {
    const rnd = mulberry32(2024), w = this.world, pts = [];
    const keys = [...Object.values(STAGE_SITES), PORT.dock];
    for (let t = 0; t < 8000 && pts.length < PEARLS.length; t++) {
      const x = TERR.cx - TERR.size / 2 + 60 + rnd() * (TERR.size - 120), z = TERR.cz - TERR.size / 2 + 60 + rnd() * (TERR.size - 120);
      const ca = w.countryAt(x, z);
      if (!ca || ca.coast > -12 || ca.coast < -90) continue; // في البحر قرب الدول
      if (pts.some((p) => Math.hypot(p.x - x, p.z - z) < 110)) continue;
      if (keys.some((p) => Math.hypot(p.x - x, p.z - z) < 60)) continue;
      pts.push({ x, z });
    }
    const b = new Builder();
    b.cyl(0.35, 0.35, 1.3, 0x7fcf9f, 0, 0, 0, 10); b.cyl(0.14, 0.2, 0.5, 0x7fcf9f, 0, 0.85, 0, 8); b.cyl(0.16, 0.16, 0.25, 0x8a5a2a, 0, 1.2, 0, 8);
    b.box(0.4, 0.8, 0.05, 0xfdf6e3, 0, 0, 0);
    const geo = b.geometry();
    this.pearls = pts.map((p, i) => {
      const o = new THREE.Mesh(geo, MAT.smooth);
      o.scale.setScalar(1.6);
      o.position.set(p.x, 0.4, p.z);
      o.userData.i = i;
      o.visible = !this.save.pearls.includes(i);
      const l = makeLabel('✉️', { scale: 1.6, plain: true, size: 60 }); l.position.y = 2.2; o.add(l);
      this.scene.add(o);
      return o;
    });
  }
  updatePearls(dt, t) {
    const p = this.player.pos;
    for (const o of this.pearls) {
      if (!o.visible) continue;
      o.position.y = 0.4 + Math.sin(t * 1.6 + o.userData.i) * 0.25;
      o.rotation.z = Math.sin(t * 1.2 + o.userData.i) * 0.5;
      o.rotation.y += dt * 0.5;
      const dx = o.position.x - p.x, dz = o.position.z - p.z;
      if (dx * dx + dz * dz < 36 && this.mode === 'free' && (!this.player.isFalcon || p.y < 14)) {
        o.visible = false;
        if (!this.save.pearls.includes(o.userData.i)) this.save.pearls.push(o.userData.i);
        this.persist();
        this.audio.sfx.collect();
        this.particles.burst(o.position, 0x7fe0c0, 30, 4, 1, 0.4, 4);
        this.ui.toast(`✉️ رسالة زجاجة (${toAr(this.save.pearls.length)} / ${toAr(PEARLS.length)}): ${PEARLS[o.userData.i]}`, 'gold', 7);
        this.ui.updateProgress();
      }
    }
  }

  // ───────────────────────── cinematics ─────────────────────────
  cinematic(points, look, dur, { hold = false, lookTo = null } = {}) {
    return new Promise((res) => {
      if (this.cine && this.cine.res) this.cine.res();
      if (points.length < 2) points = [this.camera.position.clone(), ...points];
      this.cine = { curve: new THREE.CatmullRomCurve3(points), look: look.clone(), lookTo: lookTo ? lookTo.clone() : null, t: 0, dur, hold, res, done: false };
    });
  }
  endCine() {
    if (!this.cine) return;
    const c = this.cine; this.cine = null;
    if (!c.done) c.res();
    this.player.updateCamera(0, this.camera, true);
  }
  updateCine(dt) {
    const c = this.cine;
    c.t += dt;
    const k = clamp(c.t / c.dur, 0, 1), e = k * k * (3 - 2 * k);
    this.camera.position.copy(c.curve.getPoint(e));
    _v.copy(c.look); if (c.lookTo) _v.lerp(c.lookTo, e);
    this.camera.lookAt(_v);
    if (k >= 1 && !c.done) { c.done = true; c.res(); if (!c.hold) this.cine = null; }
  }

  // ───────────────────────── menus ─────────────────────────
  previewKind(kind) { if (kind !== this.player.kind) this.player.setKind(kind); }

  async showMenu() {
    this.mode = 'menu';
    this._lw = 0;
    this.ui.showHud(false);
    this.ui.setObjective(''); this.ui.setPrompt(null); this.ui.setNav(null);
    this.sky.speed = 0.04;
    this.player.teleport(SPAWN.x, SPAWN.z, SPAWN.yaw);
    const r = await this.ui.mainMenu();
    this.audio.init();
    const res = resolveStudentByName(this.save.students, r.name, { kind: r.kind, grade: this.save.setup.grade });
    this.switchStudent(res.student.id);
    if (r.fresh) {
      Object.assign(res.student, { stars: {}, pearls: [], missions: {}, seenIntro: false, finale: false, pos: null });
      Object.assign(this.save, { stars: res.student.stars, pearls: res.student.pearls, missions: res.student.missions, seenIntro: false, finale: false, pos: null });
      for (const o of this.pearls) o.visible = true;
    }
    this.save.name = res.student.name; this.save.kind = res.student.kind; this.save.diff = r.diff;
    this.persist();
    this.previewKind(res.student.kind);
    this.applySettings();
    this.sky.speed = 0.015;
    this.ui.showHud(true);
    this.refreshWorld();
    this._lw = 0;
    if (!this.save.seenIntro) {
      this.player.teleport(SPAWN.x, SPAWN.z, SPAWN.yaw);
      await this.intro();
    } else {
      const p = this.save.pos;
      if (p && Number.isFinite(p.x) && !this.player.blockedAt(p.x, p.z)) this.player.teleport(p.x, p.z, p.yaw);
      else this.player.teleport(SPAWN.x, SPAWN.z, SPAWN.yaw);
      this.mode = 'free';
      this.ui.banner(this.ui.name(`أهلًا بعودتك يا ${this.save.name || heroTitle(this.save.kind)}!`), 'تابع رحلتك');
    }
  }

  async intro() {
    this.mode = 'cutscene';
    const tb = this.world.mapTable;
    const S = SPAWN;
    const pts = [[tb.x + 26, 18, tb.z + 22], [tb.x + 10, 13, tb.z + 6], [tb.x + 60, 140, tb.z + 40], [TERR.cx + 120, 620, TERR.cz + 520], [S.x - 40, 60, S.z + 50], [S.x + 22, 14, S.z + 14]].map((p) => new THREE.Vector3(...p));
    const c = this.cinematic(pts, new THREE.Vector3(tb.x, tb.y, tb.z), 26, { hold: true, lookTo: new THREE.Vector3(TERR.cx, 0, TERR.cz - 60) });
    this.ui.banner(PACK.title, PACK.subtitle);
    await this.ui.dialog(this.ui.lv(T.welcome));
    await Promise.race([c, sleep(0.1)]);
    this.endCine();
    this.save.seenIntro = true; this.persist();
    this.mode = 'free';
    this.ui.toast(this.input.isTouch ? T.controlsTouch : T.controls, 'gold', 9);
  }

  hudAction(a) {
    if (this.mode === 'menu' || this.mode === 'boot') return;
    if (a === 'sound') { this.save.sound = !this.save.sound; this.applySettings(); this.persist(); return; }
    if (this.ui.busy) return;
    if (a === 'pause') this.openPause();
    else if (a === 'map') this.openMap();
    else if (a === 'journal') this.ui.journal();
    else if (a === 'missions') this.openMissions();
  }
  async openMissions() {
    const go = await this.ui.missions(this.mode === 'free' && !this.stage);
    this.persist();
    if (go && this.mode === 'free' && !this.stage) await this.travel(go);
  }
  async openPause() {
    const r = await this.ui.pause();
    if (r === 'map') return this.openMap();
    if (r === 'journal') return this.ui.journal();
    if (r === 'missions') { await this.openMissions(); return; }
    if (r === 'settings') { await this.ui.settings(); this.persist(); return; }
    if (r === 'how') return this.ui.howTo();
    if (r === 'menu') {
      if (this.stage) this.quitStage(true);
      if (this.cine) this.endCine();
      this.persist();
      return this.showMenu();
    }
  }
  async openMap() {
    const r = await this.ui.map();
    if (!r) return;
    if (this.stage || this.mode !== 'free') { this.ui.toast('أكمل المهمة الحالية أو اخرج منها أولًا', 'bad'); return; }
    await this.travel(r);
  }
  siteSpot(id) {
    const s = STAGE_SITES[id], I = ISLAND[STAGE_INFO[id].island];
    const dx = s.x - I.x, dz = s.z - I.z, d = Math.hypot(dx, dz) || 1;
    const x = s.x + (dx / d) * 16, z = s.z + (dz / d) * 16;
    return { x, z, yaw: Math.atan2(s.x - x, s.z - z) };
  }
  async travel(id) {
    this.mode = 'cutscene';
    this.audio.sfx.whoosh();
    await this.ui.fade(true, 0.4);
    if (id === 'plaza') this.player.teleport(SPAWN.x, SPAWN.z, SPAWN.yaw);
    else { const s = this.siteSpot(id); this.player.teleport(s.x, s.z, s.yaw); }
    await this.ui.fade(false, 0.4);
    this.mode = 'free';
  }

  // ───────────────────────── stages ─────────────────────────
  async startStage(id) {
    if (this.stage || this.mode !== 'free') return;
    const info = STAGE_INFO[id];
    const S = new STAGES[id](this, id);
    this.stage = S; this.mode = 'stage';
    this.navTarget = null;
    this.ui.setPrompt(null); this.ui.clearToasts();
    this.audio.sfx.whoosh();
    await this.ui.fade(true, 0.45);
    this.sky.speed = 0;
    this.sky.setWeather('clear');
    S.setup();
    this.player.extraColliders = S.colliders;
    for (const c of S.colliders) if (c.br === undefined) c.br = c.hw !== undefined ? Math.hypot(c.hw, c.hd) : c.r;
    const rec = this.missionRec(id);
    rec.attempts++; rec.lastPlayedAt = Date.now();
    if (!rec.startedAt) rec.startedAt = rec.lastPlayedAt;
    this._mission = { id, t0: performance.now(), quizCorrect: 0, quizTotal: 0 };
    this.persist();
    const st = S.start || this.siteSpot(id);
    this.player.teleport(st.x, st.z, st.yaw);
    this.refreshSiteMarkers();
    this.ui.setStage(info.full);
    await this.ui.fade(false, 0.45);
    this.ui.banner(info.full, info.place);
    let ok = false;
    try {
      await S.run();
      S.objective(info.test ? info.title : 'اختبار المهمة', 'أجب عن الأسئلة لتحصل على النجوم');
      const qs = pickQuiz(id, this.save.diff);
      const wrong = await S.ask(qs, info.test ? info.title : 'اختبار: ' + info.title);
      if (this._mission) { this._mission.quizTotal = qs.length; this._mission.quizCorrect = qs.length - wrong; }
      ok = true;
    } catch (e) {
      if (e !== ABORT) { console.error(e); this.ui.toast('حدث خطأ غير متوقع، أعد المحاولة', 'bad'); }
    }
    if (!ok) { this.recordMission(id, S, false); if (this.stage === S) this.endStage(S); return; }
    const [a, b] = info.thr, m = S.mistakes;
    const stars = m <= a ? 3 : m <= b ? 2 : 1;
    const first = !this.isDone(id);
    this.save.stars[id] = Math.max(this.save.stars[id] || 0, stars);
    this.recordMission(id, S, true, stars);
    this.persist();
    const islandNow = info.island && this.islandDone(info.island);
    if (first && islandNow) this._pendingLight = info.island;
    this.endStage(S);
    this.mode = 'cutscene';
    this.audio.sfx.win();
    this.particles.fountain(this.player.pos.clone().setY(3), [0xffd45a, 0xffffff, 0x7fe0a0, 0x0b6b3a], 140, 13);
    const r = await this.ui.result({ id, stars });
    if (r === 'replay') { this._pendingLight = null; this.refreshWorld(); this.mode = 'free'; return this.startStage(id); }
    await this.ui.stageCertificate(id, stars);
    await this.celebrate(id, first && islandNow);
  }

  /** يثبّت محاولة المهمة: المدة والأخطاء والاختبار والنجوم والتواريخ. */
  recordMission(id, S, completed, stars = 0) {
    if (S && S._recorded) return;
    if (S) S._recorded = true;
    const rec = this.missionRec(id), now = Date.now();
    if (this._mission && this._mission.id === id) {
      rec.seconds += Math.max(0, (performance.now() - this._mission.t0) / 1000);
      rec.quizCorrect += this._mission.quizCorrect;
      rec.quizTotal += this._mission.quizTotal;
      if (completed && this._mission.quizTotal) {
        const better = !rec.bestQuizTotal || this._mission.quizCorrect / this._mission.quizTotal > rec.bestQuizCorrect / rec.bestQuizTotal;
        if (better) { rec.bestQuizCorrect = this._mission.quizCorrect; rec.bestQuizTotal = this._mission.quizTotal; }
      }
      this._mission = null;
    }
    rec.mistakes += S ? S.mistakes : 0;
    rec.lastPlayedAt = now;
    if (completed) {
      rec.completions++;
      rec.completedAt = now;
      rec.stars = Math.max(rec.stars || 0, stars);
      rec.bestMistakes = rec.bestMistakes === null ? (S ? S.mistakes : 0) : Math.min(rec.bestMistakes, S ? S.mistakes : 0);
    }
    this.persist();
  }

  endStage(S) {
    S.cleanup();
    this.stage = null; this.mode = 'free';
    const p = this.player;
    p.extraColliders = null; p.frozen = false; p.speedMul = 1; p.anim = null;
    this.endCine();
    this.navTarget = null;
    this.ui.setStage(null); this.ui.setObjective(''); this.ui.setNav(null); this.ui.setPrompt(null);
    this.sky.setWeather('clear');
    this.sky.animateTo(10, 2.5).then(() => { if (!this.stage) this.sky.speed = 0.015; });
    this.refreshWorld();
  }

  quitStage(silent = false) {
    const S = this.stage;
    if (!S) return;
    this.recordMission(S.id, S, false);
    S.abort();
    this.ui.closeAll();
    this.endStage(S);
    if (!silent) this.ui.toast('خرجتَ من المهمة، ويمكنك العودة إليها متى شئت.', 'gold');
  }

  async celebrate(id, lightIsland) {
    if (!lightIsland) { this.mode = 'free'; this.showNextHint(); return; }
    const I = ISLAND[STAGE_INFO[id].island], lh = this.world.lighthouses[I.id];
    this.mode = 'cutscene';
    await this.ui.fade(true, 0.5);
    this.sky.setTime(19.6);
    const look = new THREE.Vector3(I.light.x, lh.top, I.light.z);
    const pts = [];
    for (let k = 0; k <= 4; k++) { const a = -0.6 + k * 0.35; pts.push(new THREE.Vector3(I.light.x + Math.sin(a) * 46, lh.top - 4 + k * 2, I.light.z - Math.cos(a) * 46)); }
    const c = this.cinematic(pts, look, 8);
    await this.ui.fade(false, 0.5);
    await sleep(1.2);
    this._pendingLight = null;
    this.refreshWorld();
    this.audio.sfx.win();
    this.particles.fountain(new THREE.Vector3(I.light.x, lh.top + 4, I.light.z), [0xffd45a, 0xffffff, 0x0b6b3a], 200, 14);
    this.ui.banner(`أضاءت منارة ${I.name}!`, `${toAr(STAGE_ORDER.filter((x) => this.isDone(x)).length)} من ${toAr(STAGE_ORDER.length)} ${PACK.progressUnit}`);
    await c;
    this.sky.animateTo(10, 3);
    this.mode = 'free';
    if (STAGE_ORDER.every((x) => this.isDone(x)) && !this.save.finale) await this.finale();
    else this.showNextHint();
  }

  // ───────────────────────── زيارة المدن ─────────────────────────
  /** أقرب مدينة أو عاصمة يمكن زيارتها حين تكون السفينة قرب ساحل دولتها. */
  visitTarget(p) {
    if (this.frameN % 6 !== 0 && this._vt !== undefined) return this._vt;
    const ca = this.world.countryAt(p.x, p.z);
    let best = null;
    if (this.player.isFalcon) { // الصقر يزور أي مدينة أو عاصمة يحلّق قريبًا منها
      const all = [
        ...GEO.cities.map((c) => ({ name: c.name, x: c.x, z: c.z, icon: c.kind === 'holy' ? '🕌' : c.kind === 'capital' ? '🏙️' : '🏘️', key: 'sa' })),
        ...ISLANDS.filter((I) => I.id !== 'sa').map((I) => ({ name: I.capital.name, x: I.capital.x, z: I.capital.z, icon: I.icon, key: I.id, country: I.name })),
      ];
      let bd = 45;
      if (p.y - Math.max(0, this.world.groundAt(p.x, p.z)) < 90) for (const c of all) { const d = Math.hypot(c.x - p.x, c.z - p.z); if (d < bd) { bd = d; best = c; } }
      this._vt = best;
      return best;
    }
    if (ca && !ca.land && ca.coast > -36) {
      const list = ca.key === 'sa'
        ? GEO.cities.map((c) => ({ name: c.name, x: c.x, z: c.z, icon: c.kind === 'holy' ? '🕌' : c.kind === 'capital' ? '🏙️' : '🏘️', key: 'sa' }))
        : [{ name: ISLAND[ca.key].capital.name, x: ISLAND[ca.key].capital.x, z: ISLAND[ca.key].capital.z, icon: ISLAND[ca.key].icon, key: ca.key, country: ISLAND[ca.key].name }];
      let bd = Infinity;
      for (const c of list) { const d = Math.hypot(c.x - p.x, c.z - p.z); if (d < bd) { bd = d; best = c; } }
    }
    this._vt = best;
    return best;
  }
  /** جولة سينمائية حول المدينة مع تعريف بها. */
  async visit(v) {
    this.mode = 'cutscene';
    this.audio.sfx.whoosh();
    const y = Math.max(2, this.world.groundAt(v.x, v.z));
    const from = this.player.pos;
    const a0 = Math.atan2(from.x - v.x, from.z - v.z);
    const R = v.key === 'sa' && ['مكة المكرمة', 'المدينة المنورة', 'الرياض'].includes(v.name) ? 46 : 40;
    const pts = [this.camera.position.clone(), new THREE.Vector3((from.x + v.x) / 2, y + 70, (from.z + v.z) / 2)];
    for (let k = 0; k <= 6; k++) { const a = a0 + k * 0.42; pts.push(new THREE.Vector3(v.x + Math.sin(a) * R, y + 22 - k * 1.2, v.z + Math.cos(a) * R)); }
    const c = this.cinematic(pts, new THREE.Vector3(v.x, y + 4, v.z), 14, { hold: true });
    const info = CITY_INFO[v.name];
    await this.ui.dialog([`${v.icon} ${v.name}${v.country ? ' — ' + v.country : ''}${info ? ': ' + info : ''}`]);
    await Promise.race([c, sleep(0.1)]);
    this.endCine();
    if (!this.save.visits) this.save.visits = [];
    if (!this.save.visits.includes(v.name)) { this.save.visits.push(v.name); this.persist(); this.ui.toast(`🧭 زرتَ ${toAr(this.save.visits.length)} من المدن والعواصم`, 'gold', 4); }
    this.mode = 'free';
  }

  /** التحول بين السفينة والصقر (زر 🦅 أو F). */
  toggleFalcon() {
    const pl = this.player;
    if (pl.isFalcon) {
      this.particles.burst(pl.pos.clone(), 0xc9a26b, 26, 4, 1, 0.5, 3);
      pl.toShip();
      this.audio.sfx.whoosh();
      this.particles.burst(new THREE.Vector3(pl.pos.x, 3, pl.pos.z), 0xffffff, 30, 5, 1, 0.5, 3);
      this.ui.toast('⛵ عدتَ إلى سفينتك', 'gold', 2.5);
    } else {
      pl.toFalcon();
      this.audio.sfx.whoosh();
      this.particles.burst(new THREE.Vector3(pl.pos.x, 4, pl.pos.z), 0xc9a26b, 40, 6, 1.2, 0.6, 3);
      const touch = this.input.isTouch;
      this.ui.toast(touch
        ? '🦅 أصبحتَ صقرًا! ▲ للصعود و▼ للنزول، و⚡ للسرعة، و🦅 للعودة إلى السفينة'
        : '🦅 أصبحتَ صقرًا! Space للصعود و C للنزول، و Shift أو ⚡ للسرعة، و F للعودة إلى السفينة', 'gold', 7);
    }
    this.ui.setForm(pl.isFalcon);
  }

  showNextHint() {
    const next = this.nextStageId();
    if (next) this.ui.toast(`التالي: ${STAGE_INFO[next].full} — اتبع السهم الذهبي`, 'gold', 5);
  }

  async finale() {
    this.mode = 'cutscene';
    this.fireworks = true;
    await this.ui.dialog(T.finale);
    this.fireworks = false;
    this.save.finale = true; this.persist();
    this.mode = 'free';
    this.ui.toast('أبحر بين الدول وزر عواصمها، واجمع رسائل الزجاجات، وأعد المهام لتجمع كل النجوم!', 'gold', 7);
  }

  // ───────────────────────── frame ─────────────────────────
  updateFree() {
    const p = this.player.pos;
    let best = null, bd = 16;
    for (const id of STAGE_ORDER) {
      const s = STAGE_SITES[id], d = Math.hypot(p.x - s.x, p.z - s.z);
      if (d < bd) { bd = d; best = id; }
    }
    if (best && this.player.isFalcon) {
      this.ui.setPrompt('🦅 عُد إلى سفينتك لتبدأ المهمة', true);
    } else if (best) {
      const info = STAGE_INFO[best];
      if (this.isUnlocked(best)) {
        const st = this.save.stars[best];
        this.ui.setPrompt(`${info.icon} ${st ? 'أعد المهمة' : 'ابدأ المهمة'}: ${info.full}${st ? ' ' + '★'.repeat(st) : ''}`);
        if (!this.ui.busy && this.input.take('interact')) this.startStage(best);
      } else {
        const prev = STAGE_ORDER[STAGE_ORDER.indexOf(best) - 1];
        this.ui.setPrompt(`🔒 أكمل «${STAGE_INFO[prev].title}» أولًا`, true);
      }
    } else {
      // زيارة المدن والعواصم من الساحل
      const v = this.visitTarget(p);
      if (v) {
        this.ui.setPrompt(`${v.icon} زيارة ${v.name}${v.country ? ' — ' + v.country : ''}`);
        if (!this.ui.busy && this.input.take('interact')) this.visit(v);
      } else this.ui.setPrompt(null);
    }
    const next = this.nextStageId();
    if (next) {
      const info = STAGE_INFO[next];
      this.ui.setObjective(`المهمة التالية: ${info.full}`, `أبحر إلى «${info.place}» — اتبع السهم الذهبي`);
      this.navTarget = STAGE_SITES[next];
    } else {
      this.ui.setObjective('أضاءت منارة المملكة! 🌟', 'أبحر إلى الدول وزر عواصمها، واجمع رسائل الزجاجات، وأعد المهام');
      this.navTarget = null;
    }
  }

  updateGuide(dt, t) {
    const G = this.guide, p = this.player.pos, cy = this.player.camYaw;
    _v.set(p.x + Math.cos(cy) * 2.6 - Math.sin(cy) * 3, 7.5 + Math.sin(t * 2) * 0.25, p.z - Math.sin(cy) * 2.6 - Math.cos(cy) * 3);
    const nt = this.navTarget;
    if (nt && this.mode !== 'menu') {
      const dx = nt.x - p.x, dz = nt.z - p.z, d = Math.hypot(dx, dz);
      if (d > 12) { const k = Math.min(4, d * 0.1); _v.x += (dx / d) * k; _v.z += (dz / d) * k; }
    }
    if (G.position.distanceToSquared(_v) > 900) G.position.copy(_v);
    G.position.x = damp(G.position.x, _v.x, 4, dt); G.position.y = damp(G.position.y, _v.y, 4, dt); G.position.z = damp(G.position.z, _v.z, 4, dt);
    // إبرة البوصلة تشير إلى الشمال دائمًا
    G.userData.disc.rotation.z = Math.sin(t * 0.8) * 0.1;
    G.userData.needle.rotation.y = 0;
    G.lookAt(this.camera.position.x, G.position.y, this.camera.position.z);
    G.userData.disc.rotation.y = -G.rotation.y;
    const n = this.sky.night;
    G.userData.light.intensity = 2 + n * 16;
    G.userData.halo.scale.setScalar(2.4 + n * 1.4 + Math.sin(t * 3) * 0.1);
  }

  updateNav() {
    const nt = this.navTarget;
    if (!nt || this.mode === 'menu' || this.cine) { this.ui.setNav(null); return; }
    const p = this.player.pos, dx = nt.x - p.x, dz = nt.z - p.z, d = Math.hypot(dx, dz);
    if (d < 10) { this.ui.setNav(null); return; }
    this.camera.getWorldDirection(_f); _f.y = 0; _f.normalize();
    const rx = -_f.z, rz = _f.x;
    this.ui.setNav(Math.atan2(dx * rx + dz * rz, dx * _f.x + dz * _f.z), d);
  }

  frame(now) {
    requestAnimationFrame((t) => this.frame(t));
    const dt = Math.min(0.05, Math.max(0.0001, (now - this.last) / 1000));
    this.last = now;
    this.t += dt; this.frameN++;
    const t = this.t, ui = this.ui, input = this.input;
    this.resize();
    input.frame(dt);
    fxTime.value = t; windTime.value = t;

    const canMove = (this.mode === 'free' || this.mode === 'stage') && !this.cine && !ui.busy;
    if (this.mode !== 'menu') this.player.update(dt, input, canMove);
    else this.player.syncVisual(dt);

    if (this.cine) this.world.focus.copy(this.cine.look); else this.world.focus.copy(this.player.pos);
    this.sky.update(dt, this.camera, this.world.focus);
    this.world.update(dt, t);
    if (this.stage) this.stage.update(dt, t);
    this.particles.update(dt);
    this.updatePearls(dt, t);
    this.updateGuide(dt, t);
    for (const id in this.siteMarkers) { const g = this.siteMarkers[id]; if (g.visible) g.userData.m.userData.update(t); }

    if (this.mode === 'free') this.updateFree();
    if (this.mode === 'free' && !ui.busy && !this.cine && input.take('fly')) this.toggleFalcon();
    if ((this.mode === 'free' || this.mode === 'stage') && !ui.busy && !this.cine) {
      if (input.take('pause')) this.openPause();
      else if (input.take('map')) this.openMap();
      else if (input.take('journal')) ui.journal();
    }
    if (this.fireworks && Math.random() < dt * 3) {
      const cols = [0xffd45a, 0x0b6b3a, 0xe9735b, 0xffffff, 0x7fd1ff];
      const I = ISLAND.sa, a = Math.random() * 6.28, rr = 10 + Math.random() * 30;
      this.particles.burst(new THREE.Vector3(I.light.x + Math.sin(a) * rr, 30 + Math.random() * 18, I.light.z + Math.cos(a) * rr), cols[Math.floor(Math.random() * cols.length)], 70, 9, 1.8, 0.55, 3);
      this.audio.sfx.pop();
    }

    // camera
    if (this.mode === 'menu') {
      const a = t * 0.04 - 0.3, tb = this.world.mapTable;
      const portrait = this.camera.aspect < 0.8;
      const radius = portrait ? 70 : Math.max(44, 64 / this.camera.aspect);
      this.camera.position.set(tb.x + Math.sin(a) * radius, 26 + Math.sin(t * 0.13) * 4, tb.z + Math.cos(a) * radius);
      this.camera.lookAt(tb.x - 20, 6, tb.z);
    } else if (this.cine) this.updateCine(dt);
    else this.player.updateCamera(dt, this.camera);

    this.world.updateLabels(this.camera.position, this.mode !== 'menu');
    this.updateNav();
    if (this.mode !== 'menu' && this.frameN % 4 === 0) ui.drawMinimap();
    if (this.mode === 'stage' && this._mission && this.frameN % 300 === 0) {
      const rec = this.missionRec(this._mission.id);
      rec.seconds += Math.max(0, (performance.now() - this._mission.t0) / 1000);
      this._mission.t0 = performance.now();
      rec.lastPlayedAt = Date.now();
      this.persist();
    }
    if (this.mode === 'free') {
      this.saveT += dt;
      if (this.saveT > 6) { this.saveT = 0; const p = this.player.isFalcon ? this.player.anchor : this.player.pos; this.save.pos = { x: +p.x.toFixed(1), z: +p.z.toFixed(1), yaw: +(this.player.isFalcon ? this.player.anchor.yaw : this.player.yaw).toFixed(2) }; this.persist(); }
    }
    const ca = this.frameN % 10 === 0 ? this.world.countryAt(this.player.pos.x, this.player.pos.z) : null;
    if (ca) this._coast = 1 - clamp(-ca.coast / 80, 0, 1);
    const coast = this._coast ?? 0.5;
    const pl = this.player, high = pl.isFalcon ? clamp((pl.pos.y - 4) / 50, 0, 1) + clamp(pl.speed / 85, 0, 1) : 0;
    this.audio.update(dt, { night: this.sky.night, coast: Math.max(0.5, coast) * (1 - clamp(high, 0, 0.8)), rain: this.sky.rain, high });

    this.composer.render(dt);
    input.endFrame();
  }
}
