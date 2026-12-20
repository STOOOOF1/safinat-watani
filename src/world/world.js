import * as THREE from 'three';
import * as TR from './terrain.js';
import { buildHeights, heightAt, buildTerrainMesh, buildWater, buildMapCanvas, countryAt } from './terrain.js';
import { buildPort, buildLighthouse, buildSaudi, buildCapitals, buildCountryNames } from './props.js';
import { ISLANDS, placeSites, PADS } from './layout.js';
import { People } from './people.js';
import { clamp, lerp } from '../core/utils.js';
import { nearFade } from '../engine/fx.js';

/** عالم «سفينة الدول»: البحر، والدول جزرًا بأشكالها، والميناء، والمدن، والناس، والمنارات. */
export class World {
  constructor(scene, sky, particles, quality, progress = () => {}) {
    this.scene = scene; this.sky = sky; this.particles = particles;
    this.colliders = []; this.platforms = []; this.updaters = []; this.labels = [];
    this.focus = new THREE.Vector3();
    this.heightAt = heightAt;
    this.countryAt = countryAt;
    this.people = new People(this);
    // حرم المعالم الكبرى: لا تُزرع فيه أشجار ولا تُبنى مبانٍ عامة
    this.keepout = PADS.filter((p, i) => i < 6).map((p) => ({ x: p.x, z: p.z, r: p.r + 1 }));
    { const h = TR.T.size / 2 - 30; this.bounds = { x0: TR.T.cx - h, x1: TR.T.cx + h, z0: TR.T.cz - h, z1: TR.T.cz + h }; }

    buildHeights(); placeSites(TR); progress(0.25);
    this.terrain = buildTerrainMesh(); scene.add(this.terrain); progress(0.45);
    this.water = buildWater(sky.U); scene.add(this.water);
    this.mapCanvas = buildMapCanvas(1024);
    this.mapBig = null; progress(0.6);
    buildPort(this); progress(0.7);
    buildSaudi(this); progress(0.8);
    buildCapitals(this); buildCountryNames(this); progress(0.88);
    this.people.build();
    this.lighthouses = {};
    for (const I of ISLANDS) this.lighthouses[I.id] = buildLighthouse(this, I);
    for (const c of this.colliders) c.br = c.hw !== undefined ? Math.hypot(c.hw, c.hd) : c.r;
    progress(0.95);
  }

  /** خريطة كبيرة مفصلة (للوحة الخريطة) تُرسم عند أول طلب. */
  bigMap() { if (!this.mapBig) this.mapBig = buildMapCanvas(1400); return this.mapBig; }

  groundAt(x, z) {
    let h = heightAt(x, z);
    for (const p of this.platforms) if (p.y > h && Math.hypot(x - p.x, z - p.z) < p.r) h = p.y;
    return h;
  }

  /** Push a circle (x,z,pr) out of all colliders. Returns [x,z]. */
  resolve(x, z, pr, extra = null) {
    for (let pass = 0; pass < 2; pass++) {
      const lists = extra ? [this.colliders, extra] : [this.colliders];
      for (const list of lists) for (const c of list) {
        const dx = x - c.x, dz = z - c.z;
        const lim = (c.br ?? c.r ?? 3) + pr;
        if (dx > lim || dx < -lim || dz > lim || dz < -lim) continue;
        if (c.hw === undefined) {
          const d = Math.hypot(dx, dz), m = c.r + pr;
          if (d < m && d > 1e-4) { x = c.x + (dx / d) * m; z = c.z + (dz / d) * m; }
        } else {
          const cs = Math.cos(c.rot || 0), sn = Math.sin(c.rot || 0);
          let lx = dx * cs - dz * sn, lz = dx * sn + dz * cs;
          const qx = clamp(lx, -c.hw, c.hw), qz = clamp(lz, -c.hd, c.hd);
          const ox = lx - qx, oz = lz - qz, d = Math.hypot(ox, oz);
          if (d < pr) {
            if (d > 1e-4) { lx = qx + (ox / d) * pr; lz = qz + (oz / d) * pr; }
            else {
              const px = c.hw - Math.abs(lx), pz = c.hd - Math.abs(lz);
              if (px < pz) lx = Math.sign(lx || 1) * (c.hw + pr); else lz = Math.sign(lz || 1) * (c.hd + pr);
            }
            x = c.x + lx * cs + lz * sn; z = c.z - lx * sn + lz * cs;
          }
        }
      }
    }
    return [x, z];
  }

  updateLabels(camPos, show) {
    for (const l of this.labels) {
      const d = camPos.distanceTo(l.position);
      const far = l.userData.far || 260;
      l.material.opacity = nearFade(d) * (1 - clamp((d - far) / (far * 0.45), 0, 1));
      l.visible = show && l.material.opacity > 0.01;
    }
  }

  update(dt, t) {
    for (const u of this.updaters) u(dt, t);
    for (const k in this.lighthouses) this.lighthouses[k].update(dt, t);
    this.people.update(dt, t);
    void lerp;
  }
}
