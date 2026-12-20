import * as THREE from 'three';
import { Builder, MAT, glowMat, glowTexture } from '../core/builder.js';
import { clamp, damp, angleLerp, angleDiff } from '../core/utils.js';
import { PACK } from '../pack/config.js';

const P = PACK.palette;
const _v = new THREE.Vector3();
const _d = new THREE.Vector3();

/** ربّان بلا ملامح وجه: جسم وثوب وغطاء رأس. */
function createCaptain(kind) {
  const g = new THREE.Group();
  const b = new Builder();
  const girl = kind === 'girl';
  const cloth = girl ? 0x2a4d5c : 0xf4f1ea;
  b.cyl(0.32, 0.46, 1.3, cloth, 0, 0.65, 0, 12);
  b.sphere(0.27, 0xd8b48c, 0, 1.55, 0, 1, 1.05, 1, 14, 10); // الرأس بلا ملامح
  if (girl) {
    b.sphere(0.31, 0x1d3742, 0, 1.6, -0.02, 1, 1.08, 1, 14, 10);
    b.cyl(0.33, 0.4, 0.4, 0x1d3742, 0, 1.3, 0, 12);
  } else {
    b.cyl(0.3, 0.42, 0.42, 0xe9e4da, 0, 1.6, 0, 12); // غترة
    b.add(new THREE.BoxGeometry(0.7, 0.55, 0.06), 0xe9e4da, 0, 1.4, -0.24);
    b.torus(0.25, 0.05, 0x1b1b1b, 0, 1.78, 0); // عقال
  }
  b.box(0.16, 0.6, 0.16, cloth, -0.4, 0.95, 0.12); b.box(0.16, 0.6, 0.16, cloth, 0.4, 0.95, 0.12);
  g.add(b.mesh(MAT.smooth));
  return g;
}

/** سفينة شراعية بطابع المراكب العربية: هيكل خشبي وشراع مثلث. */
function createShip() {
  const g = new THREE.Group();
  const b = new Builder();
  // الهيكل: مقاطع متناقصة نحو المقدمة والمؤخرة
  const L = 9, segs = 9;
  for (let i = 0; i < segs; i++) {
    const t = i / (segs - 1), z = -L / 2 + t * L;
    const w = 1.0 + 1.5 * Math.sin(Math.PI * Math.min(1, t * 1.15));
    const h = 1.4 + (t > 0.85 ? (t - 0.85) * 6 : 0) + (t < 0.1 ? (0.1 - t) * 8 : 0);
    b.box(w * 2, h, L / segs + 0.05, i % 2 ? P.wood : 0x86603a, 0, 0.1 + h / 2 - 0.6, z);
  }
  b.box(2.6, 0.18, 6.4, 0xc79b62, 0, 0.62, 0.2); // السطح
  b.box(0.3, 0.5, 6.6, P.woodDark, 1.45, 0.95, 0.2); b.box(0.3, 0.5, 6.6, P.woodDark, -1.45, 0.95, 0.2);
  b.box(2.2, 1.1, 1.6, P.woodDark, 0, 1.2, -3.1); // مؤخرة مرتفعة
  b.box(2.6, 0.2, 2, 0xb08a5c, 0, 1.8, -3.1);
  b.box(2.2, 0.16, 0.16, P.flag, 0, 1.1, 3.9); b.box(2.6, 0.16, 0.16, P.flag, 0, 0.75, -4.1);
  b.cyl(0.07, 0.07, 3.6, P.woodDark, 0, 1.3, 5.3, 6); // صاري المقدمة
  b.cyl(0.16, 0.2, 9, P.woodDark, 0, 5.1, 0.9, 8); // الصاري
  b.torus(0.6, 0.06, P.rope, 0, 1.1, 0.9);
  // دفة
  b.box(0.15, 1.8, 0.9, P.woodDark, 0, 0.2, -4.9);
  g.add(b.mesh(MAT.flat));
  // الشراع المثلث (لاتيني)
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(7.2, 0.5); s.lineTo(1.0, 6.8); s.closePath();
  const sg = new THREE.ShapeGeometry(s, 1);
  const sail = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: P.sail, side: THREE.DoubleSide, roughness: 0.85 }));
  sail.rotation.y = -Math.PI / 2; sail.position.set(0.05, 2.0, -2.4);
  sail.castShadow = true;
  const sb = new Builder();
  sb.box(0.12, 0.12, 9.5, P.woodDark, 0, 0, 0);
  const yard = sb.mesh(MAT.flat); yard.position.set(0, 5.4, 0.9); yard.rotation.x = -0.62;
  // شريط أخضر على الشراع
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.5), new THREE.MeshStandardMaterial({ color: P.flag, side: THREE.DoubleSide }));
  stripe.rotation.y = -Math.PI / 2; stripe.position.set(0.08, 3.1, 0.6); stripe.rotation.x = 0.04;
  const sailG = new THREE.Group(); sailG.add(sail, yard, stripe);
  g.add(sailG);
  // راية خضراء صغيرة
  const pen = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.6), new THREE.MeshStandardMaterial({ color: P.flag, side: THREE.DoubleSide }));
  pen.geometry.translate(0.8, 0, 0); pen.position.set(0, 9.4, 0.9); pen.rotation.y = Math.PI / 2;
  g.add(pen);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; } });
  return { group: g, sail: sailG, pennant: pen };
}

/** «بوصلة» — الرفيقة الناطقة: بوصلة ذهبية عائمة. */
export function createCompassGuide() {
  const g = new THREE.Group();
  const b = new Builder();
  b.cyl(0.55, 0.55, 0.16, P.gold, 0, 0, 0, 20);
  b.torus(0.55, 0.06, 0xb8862a, 0, 0, 0, 0, 24, Math.PI * 2, 0, 0);
  b.torus(0.14, 0.04, 0xb8862a, 0, 0.62, 0, 0, 12);
  g.add(b.mesh(MAT.gold, false));
  const face = new Builder(); face.cyl(0.48, 0.48, 0.03, 0xfdf6e3, 0, 0.09, 0, 20);
  g.add(face.mesh(MAT.smooth, false));
  const nb = new Builder();
  nb.add(new THREE.ConeGeometry(0.1, 0.4, 4), 0xe9735b, 0, 0.12, -0.2, -Math.PI / 2, 0, 0);
  nb.add(new THREE.ConeGeometry(0.1, 0.4, 4), 0x0b6b3a, 0, 0.12, 0.2, Math.PI / 2, 0, 0);
  const needle = nb.mesh(glowMat(1.4), false);
  g.add(needle);
  g.rotation.x = 0.9;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffd37a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  halo.scale.setScalar(2.6);
  const light = new THREE.PointLight(0xffd9a0, 0, 18, 1.6);
  const root = new THREE.Group(); root.add(g, halo, light);
  root.userData = { needle, halo, light, disc: g };
  return root;
}

/** سفينة الطالب: الحركة نسبةً إلى الكاميرا، والاصطدام باليابسة. */
export class Ship {
  constructor(game, kind = 'boy') {
    this.game = game;
    this.pos = new THREE.Vector3();
    this.yaw = Math.PI; this.speed = 0; this.turnRate = 0;
    this.camYaw = 0; this.camPitch = 0.32; this.camDist = 26; this._distK = 1;
    this.camTarget = new THREE.Vector3();
    this.frozen = false; this.speedMul = 1; this.extraColliders = null;
    this.onGround = true; this.flying = false;
    this.anim = null; this.t = 0; this.bump = 0;
    const s = createShip();
    this.model = s; this.group = s.group;
    game.scene.add(this.group);
    this.setKind(kind);
  }
  get char() { return { scale: 1 }; }

  setKind(kind) {
    if (this.captain) this.group.remove(this.captain);
    this.kind = kind;
    this.captain = createCaptain(kind);
    this.captain.position.set(0, 1.9, -3.1);
    this.group.add(this.captain);
  }
  setFlying() {}

  teleport(x, z, yaw) {
    this.pos.set(x, 0, z); this.speed = 0; this.anim = null;
    if (yaw !== undefined) { this.yaw = yaw; this.camYaw = yaw + Math.PI; }
    this.updateCamera(0, this.game.camera, true);
    this.syncVisual(0);
  }

  /** حركة منزلقة مبرمجة (لمرحلة البوصلة). */
  glideTo(x, z, yaw, dur = 0.8) {
    return new Promise((res) => { this.anim = { x0: this.pos.x, z0: this.pos.z, y0: this.yaw, x, z, yaw: yaw ?? this.yaw, t: 0, dur, res }; });
  }
  shake() { this.bump = 0.5; }

  blockedAt(x, z) {
    const w = this.game.world;
    return w.heightAt(x, z) > -1.3;
  }

  update(dt, input, allowMove) {
    this.t += dt;
    if (this.anim) {
      const a = this.anim; a.t += dt;
      const k = clamp(a.t / a.dur, 0, 1), e = k * k * (3 - 2 * k);
      this.pos.x = a.x0 + (a.x - a.x0) * e; this.pos.z = a.z0 + (a.z - a.z0) * e;
      this.yaw = angleLerp(a.y0, a.yaw, Math.min(1, e * 1.6));
      this.speed = k < 1 ? 6 : 0;
      if (k >= 1) { this.anim = null; a.res(); }
      if (allowMove) this.look(input, dt);
      this.syncVisual(dt);
      return;
    }
    let mx = 0, my = 0, sprint = false;
    if (allowMove && !this.frozen) { mx = input.moveX; my = input.moveY; sprint = input.sprint; this.look(input, dt); }
    const fX = -Math.sin(this.camYaw), fZ = -Math.cos(this.camYaw), rX = Math.cos(this.camYaw), rZ = -Math.sin(this.camYaw);
    const dx = fX * my + rX * mx, dz = fZ * my + rZ * mx;
    const len = Math.min(1, Math.hypot(dx, dz));
    const prev = this.yaw;
    let thr = 0;
    if (len > 0.08) {
      const target = Math.atan2(dx, dz);
      const diff = angleDiff(this.yaw, target);
      const rate = 1.5 + 0.6 * (1 - Math.min(1, Math.abs(this.speed) / 16));
      this.yaw += clamp(diff, -rate * dt, rate * dt);
      thr = len * Math.max(0.15, Math.cos(diff) * 0.5 + 0.5);
    }
    const maxSp = (sprint ? 22 : 15) * this.speedMul;
    this.speed = damp(this.speed, thr * maxSp, thr > this.speed / maxSp ? 1.4 : 1.1, dt);
    let dyaw = angleDiff(prev, this.yaw);
    this.turnRate = damp(this.turnRate, dt > 0 ? dyaw / dt : 0, 5, dt);
    const sx = Math.sin(this.yaw), sz = Math.cos(this.yaw);
    let nx = this.pos.x + sx * this.speed * dt, nz = this.pos.z + sz * this.speed * dt;
    // اليابسة: افحص المقدمة والوسط
    const bowX = nx + sx * 4.2, bowZ = nz + sz * 4.2;
    if (this.blockedAt(bowX, bowZ) || this.blockedAt(nx, nz)) {
      if (Math.abs(this.speed) > 4) { this.game.audio.sfx.hit(); this.bump = 0.6; }
      this.speed = -Math.sign(this.speed) * Math.min(2, Math.abs(this.speed) * 0.3);
      nx = this.pos.x; nz = this.pos.z;
    }
    [nx, nz] = this.game.world.resolve(nx, nz, 2.6, this.extraColliders);
    if (this.blockedAt(nx, nz)) { nx = this.pos.x; nz = this.pos.z; }
    this.pos.x = nx; this.pos.z = nz;
    this.syncVisual(dt);
  }

  look(input, dt) {
    this.camYaw -= input.lookX;
    this.camPitch = clamp(this.camPitch + input.lookY, 0.05, 1.3);
    this.camDist = clamp(this.camDist + input.zoom * 2, 12, 60);
    // الكاميرا تتبع مؤخرة السفينة ما لم يحركها الطالب
    if (input.time - input.lastLook > 1.2 && Math.abs(this.speed) > 1) {
      this.camYaw = angleLerp(this.camYaw, this.yaw + Math.PI, 1 - Math.exp(-1.2 * dt));
    }
  }

  syncVisual(dt) {
    const g = this.group, t = this.t;
    this.bump = Math.max(0, this.bump - dt);
    const bob = Math.sin(t * 1.3) * 0.18 + Math.sin(t * 2.1 + 1) * 0.08;
    g.position.set(this.pos.x, bob - 0.35, this.pos.z);
    g.rotation.set(Math.sin(t * 1.1) * 0.03 + Math.sin(this.bump * 30) * this.bump * 0.06, this.yaw, -this.turnRate * 0.12 + Math.sin(t * 0.9) * 0.04);
    this.model.sail.rotation.y = 0.55 + clamp(-this.turnRate * 0.25, -0.35, 0.35);
    this.model.pennant.rotation.y = Math.PI / 2 + Math.sin(t * 5) * 0.25;
    this.pos.y = 0.6;
  }

  updateCamera(dt, camera, instant = false) {
    const world = this.game.world;
    _v.set(this.pos.x, 3.2, this.pos.z);
    if (instant) this.camTarget.copy(_v); else this.camTarget.lerp(_v, 1 - Math.exp(-10 * dt));
    const cp = Math.cos(this.camPitch);
    _d.set(Math.sin(this.camYaw) * cp, Math.sin(this.camPitch), Math.cos(this.camYaw) * cp);
    let k = 1;
    for (const s of [0.3, 0.55, 0.8, 1]) {
      const px = this.camTarget.x + _d.x * this.camDist * s, pz = this.camTarget.z + _d.z * this.camDist * s;
      const py = this.camTarget.y + _d.y * this.camDist * s;
      if (py < Math.max(world.groundAt(px, pz), 0) + 1) { k = Math.max(0.3, s - 0.2); break; }
    }
    this._distK = instant ? k : damp(this._distK, k, k < this._distK ? 12 : 3, dt);
    _v.copy(this.camTarget).addScaledVector(_d, this.camDist * this._distK);
    const gy = Math.max(world.groundAt(_v.x, _v.z), 0) + 1.2;
    if (_v.y < gy) _v.y = gy;
    if (instant) camera.position.copy(_v); else camera.position.lerp(_v, 1 - Math.exp(-10 * dt));
    camera.lookAt(this.camTarget);
  }
}
