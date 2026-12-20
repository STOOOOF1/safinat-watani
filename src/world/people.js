import * as THREE from 'three';
import { Builder, MAT } from '../core/builder.js';
import { mulberry32 } from '../core/utils.js';

// الناس في المدن: أشكال مبسطة بلا ملامح وجه (instanced).
// كل شخص يمشي على مسار دائري صغير أو يقف، ويهتز قليلًا أثناء المشي.
const SKIN = [0xc99a72, 0xb07d55, 0x8e5f3d, 0xd8b08c];

function manGeo() { // ثوب أبيض، وغترة، وعقال
  const b = new Builder();
  b.cyl(0.2, 0.32, 1.12, 0xffffff, 0, 0.56, 0, 10);
  b.cyl(0.16, 0.2, 0.2, 0xffffff, 0, 1.2, 0, 10);
  b.sphere(0.16, 0xc99a72, 0, 1.4, 0, 1, 1.1, 1, 10, 8);
  b.cone(0.24, 0.44, 0xf4f1ea, 0, 1.42, -0.03, 10);
  b.torus(0.15, 0.03, 0x1b1b1b, 0, 1.5, 0, Math.PI / 2, 14);
  return b.geometry();
}
function womanGeo() { // عباءة وطرحة
  const b = new Builder();
  b.cyl(0.18, 0.34, 1.12, 0xffffff, 0, 0.56, 0, 10);
  b.cyl(0.15, 0.19, 0.2, 0xffffff, 0, 1.2, 0, 10);
  b.sphere(0.18, 0xffffff, 0, 1.39, 0, 1, 1.12, 1, 10, 8);
  return b.geometry();
}
function pilgrimGeo() { // إحرام أبيض (رداء وإزار)
  const b = new Builder();
  b.cyl(0.22, 0.3, 0.7, 0xffffff, 0, 0.35, 0, 10);
  b.cyl(0.2, 0.22, 0.5, 0xffffff, 0, 0.95, 0, 10);
  b.sphere(0.15, 0xb88760, 0, 1.33, 0, 1, 1.1, 1, 10, 8);
  b.cyl(0.07, 0.07, 0.5, 0xb88760, 0.2, 0.95, 0.05, 6);
  return b.geometry();
}

/**
 * مجموعة الناس في العالم. add() يضيف شخصًا:
 *  { x, z, kind: 'man'|'woman'|'pilgrim', r (نصف قطر المسار), w (سرعة زاوية), a0, cw (اتجاه) , stand }
 */
export class People {
  constructor(world) {
    this.world = world;
    this.list = { man: [], woman: [], pilgrim: [] };
    this.rnd = mulberry32(77);
  }
  add(p) { this.list[p.kind || 'man'].push({ r: 0, w: 0, a0: this.rnd() * 6.28, ...p }); }
  /** حشد في مدينة: n شخصًا حول (x,z) ضمن نصف قطر R، على اليابسة فقط. */
  crowd(x, z, R, n, seed = 1, minH = 0.4) {
    const rnd = mulberry32(seed);
    for (let k = 0, t = 0; k < n && t < n * 10; t++) {
      const a = rnd() * 6.28, d = Math.sqrt(rnd()) * R, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
      if (this.world.heightAt(px, pz) < minH) continue;
      const walk = rnd() < 0.7;
      this.add({ x: px, z: pz, kind: rnd() < 0.55 ? 'man' : 'woman', r: walk ? 1.5 + rnd() * 3.5 : 0, w: walk ? (0.25 + rnd() * 0.35) * (rnd() < 0.5 ? 1 : -1) : 0, a0: rnd() * 6.28 });
      k++;
    }
  }
  build() {
    const geos = { man: manGeo(), woman: womanGeo(), pilgrim: pilgrimGeo() };
    const cols = { man: () => 0xffffff, woman: () => [0x1a1a1e, 0x23202a, 0x2c2622][Math.floor(this.rnd() * 3)], pilgrim: () => 0xffffff };
    this.meshes = [];
    for (const kind of Object.keys(geos)) {
      const L = this.list[kind]; if (!L.length) continue;
      const mesh = new THREE.InstancedMesh(geos[kind], MAT.smooth, L.length);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      const c = new THREE.Color();
      L.forEach((p, i) => { mesh.setColorAt(i, c.set(cols[kind]())); p.skin = SKIN[i % SKIN.length]; });
      mesh.castShadow = true; mesh.frustumCulled = false;
      this.world.scene.add(mesh);
      this.meshes.push({ mesh, L });
    }
    this.update(0, 0, true);
  }
  update(dt, t, force = false) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
    const f = this.world.focus;
    for (const { mesh, L } of this.meshes) {
      for (let i = 0; i < L.length; i++) {
        const p = L[i];
        if (!force && (Math.abs(p.x - f.x) > 220 || Math.abs(p.z - f.z) > 220)) continue;
        let x = p.x, z = p.z, yaw = p.a0, bob = 0;
        if (p.r > 0) {
          const a = p.a0 + t * p.w;
          x = p.x + Math.cos(a) * p.r; z = p.z - Math.sin(a) * p.r;
          yaw = Math.atan2(-Math.sin(a), -Math.cos(a)) + (p.w > 0 ? 0 : Math.PI);
          bob = Math.abs(Math.sin(t * 7 + i)) * 0.06;
        }
        const y = (p.y ?? this.world.groundAt(x, z)) + bob;
        e.set(0, yaw, 0); q.setFromEuler(e);
        m.compose(v.set(x, y, z), q, s);
        mesh.setMatrixAt(i, m);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
