import * as THREE from 'three';
import { shadowMat } from '../data/Materials.js';
import { TRAP_TX } from '../data/TRAP.js';
import { mat, sceneGeo, shadowGeo } from '../utils/GeoUtils.js';
import { pick } from '../utils/Random.js';
import { faceTo } from '../utils/utils.js';
import DollFactory from './Doll.js';

const COLORS = Object.freeze({
  fur: 0xF4F1EA,
  earInner: 0xFF9EB5,
  eye: 0x23C8E8,
  nose: 0xFF7F9E,
  collar: 0xE2231A,
  bell: 0xFFD60A
});

const LEG_SLOTS = Object.freeze([
  [-0.1, -0.2],
  [0.1, -0.2],
  [-0.1, 0.2],
  [0.1, 0.2]
]);

const WALK_SPEED = 1.5;
const ARRIVE_DISTANCE = 0.12;
const TRANSFORM_DURATION = 0.7;
const PUFF_LIFETIME = 0.7;
const PUFF_COUNT = 5;
const TWO_PI = Math.PI * 2;

export default class RoboCat {
  #puffs = [];
  #puffTexture = null;
  #env;

  constructor(env = {}) {
    this.#env = env;
  }

  #dep(name) {
    return this.#env[name] ?? globalThis[name];
  }

  #place(parent, mesh, x, y, z) {
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  #getPuffTexture() {
    this.#puffTexture ??= this.#dep('textTex')(96, 96, ctx => {
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(48, 48, 40, 0, TWO_PI);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#111';
      ctx.stroke();
    });
    return this.#puffTexture;
  }

  build(g) {
    const bubbleTexture = this.#dep('bubbleTexture');
    const place = this.#place;
    const mesh = (geometry, material) => new THREE.Mesh(geometry, material);

    const root = new THREE.Group();
    root.position.copy(g.position);
    sceneGeo.add(root);

    const cat = new THREE.Group();
    root.add(cat);

    const body = place(cat, mesh(DollFactory.geometries.head, DollFactory.materials.doll), 0, 0.26, 0);
    body.scale.set(0.62, 0.52, 0.95);

    const head = new THREE.Group();
    head.position.set(0, 0.5, -0.2);
    cat.add(head);

    const headMesh = place(head, mesh(DollFactory.geometries.head, DollFactory.materials.doll), 0, 0, 0);
    headMesh.scale.set(0.78, 0.7, 0.72);

    const earGeo = new THREE.ConeGeometry(0.1, 0.21, 4);
    const earInnerGeo = new THREE.ConeGeometry(0.055, 0.13, 4);
    const earMat = mat(COLORS.fur);
    const earInnerMat = mat(COLORS.earInner);
    const eyeGeo = new THREE.SphereGeometry(0.045, 12, 10);
    const eyeMat = mat(COLORS.eye);

    for (const side of [-1, 1]) {
      const ear = place(head, mesh(earGeo, earMat), side * 0.12, 0.19, 0);
      ear.rotation.z = -side * 0.35;
      const earInner = place(head, mesh(earInnerGeo, earInnerMat), side * 0.115, 0.185, -0.05);
      earInner.rotation.z = -side * 0.35;
      const eye = place(head, mesh(eyeGeo, eyeMat), side * 0.07, 0.01, -0.165);
      eye.scale.set(1, 1.25, 0.6);
    }

    place(head, mesh(new THREE.SphereGeometry(0.016, 8, 6), mat(COLORS.nose)), 0, -0.045, -0.178);

    const collar = place(cat, mesh(new THREE.TorusGeometry(0.12, 0.022, 6, 18), mat(COLORS.collar)), 0, 0.4, -0.16);
    collar.rotation.x = Math.PI / 2;
    place(cat, mesh(new THREE.SphereGeometry(0.03, 8, 6), mat(COLORS.bell)), 0, 0.36, -0.27);

    const legs = LEG_SLOTS.map(([x, z]) => {
      const leg = new THREE.Group();
      leg.position.set(x, 0.2, z);
      cat.add(leg);
      place(leg, mesh(DollFactory.geometries.limb, DollFactory.materials.doll), 0, -0.1, 0).scale.set(0.55, 0.5, 0.55);
      return leg;
    });

    const tail = new THREE.Group();
    tail.position.set(0, 0.34, 0.3);
    cat.add(tail);
    const tailMesh = place(tail, mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.34, 8), mat(COLORS.fur)), 0, 0.15, 0.04);
    tailMesh.rotation.x = -0.5;
    place(tail, mesh(new THREE.SphereGeometry(0.04, 8, 6), mat(COLORS.eye)), 0, 0.3, 0.12);

    const bub = new THREE.Sprite(new THREE.SpriteMaterial({
      map: bubbleTexture(TRAP_TX.robocat.meow),
      transparent: true,
      depthTest: false
    }));
    bub.renderOrder = 30;
    bub.visible = false;
    bub.position.set(0, 1.05, 0);
    g.add(bub);

    const shadow = mesh(shadowGeo, shadowMat);
    shadow.scale.setScalar(0.7);
    shadow.position.y = 0.02;
    g.add(shadow);

    return { root, cat, head, legs, tail, bub, walk: 0, meowT: 1.2 };
  }

  tick(o, dt) {
    const r = o.g.userData.cat;
    if (!r) return;

    if (o.tf != null) {
      this.#tickTransform(o, r, dt);
      return;
    }

    const dx = o.tgt.x - o.x;
    const dz = o.tgt.z - o.z;
    const distance = Math.hypot(dx, dz);

    if (distance > ARRIVE_DISTANCE && !o.left) {
      this.#tickWalk(o, r, dt, dx, dz, distance);
    } else {
      this.#tickIdle(o, r, dt);
    }

    r.root.position.copy(o.g.position);
    r.root.rotation.y = o.g.rotation.y;
    r.tail.rotation.z = Math.sin(o.t * 5) * 0.5;

    if (r.bubT != null && (r.bubT -= dt) <= 0) {
      r.bub.visible = false;
      r.bubT = null;
    }
  }

  #tickWalk(o, r, dt, dx, dz, distance) {
    const step = Math.min(distance, WALK_SPEED * dt);
    o.x += dx / distance * step;
    o.z += dz / distance * step;

    const { position, rotation } = o.g;
    position.x = o.x;
    position.z = o.z;
    position.y = this.#dep('CITY').heightAt(o.x, o.z) ?? position.y;
    rotation.y = Math.atan2(dx, dz) + Math.PI;

    r.walk += dt * 11;
    r.legs.forEach((leg, i) => {
      const phase = (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0);
      leg.rotation.x = Math.sin(r.walk + phase) * 0.55;
    });
    r.cat.position.y = Math.abs(Math.sin(r.walk)) * 0.03;
  }

  #tickIdle(o, r, dt) {
    const me = this.#dep('me');
    o.g.rotation.y = Math.atan2(me.x - o.x, me.z - o.z) + Math.PI;

    r.legs.forEach((leg, i) => {
      leg.rotation.x = i > 1 ? 0.9 : 0;
    });
    r.cat.position.y = -0.03;
    r.head.rotation.z = Math.sin(o.t * 1.6) * 0.25;
    r.head.rotation.x = -0.25;

    r.meowT -= dt;
    if (r.meowT <= 0) {
      r.meowT = this.#dep('R')(2.6, 3.6);
      r.bub.visible = true;
      r.bubT = 1.1;
    }
  }

  #tickTransform(o, r, dt) {
    o.tf += dt;
    r.root.position.copy(o.g.position);

    const k = Math.min(1, o.tf / TRANSFORM_DURATION);
    r.cat.rotation.y += dt * 18;
    r.cat.scale.set(1 - 0.5 * k, 1 + 2.2 * k, 1 - 0.5 * k);
    r.bub.visible = false;

    if (o.tf > 0.05 && !o.puff1) {
      o.puff1 = true;
      this.puff(o, 1.0);
    }
    if (o.tf > 0.62 && !o.puff2) {
      o.puff2 = true;
      this.puff(o, 1.8);
    }
    if (o.tf > 0.72) this.#finishTransform(o);
  }

  #finishTransform(o) {
    const CITY = this.#dep('CITY');
    const me = this.#dep('me');
    const R = this.#dep('R');
    const { w } = o;
    const T = TRAP_TX.robocat;
    const alive = () => w && !w.gone;

    this.#dep('clearWorldTrap')();

    if (alive()) {
      Object.assign(w, {
        x: o.x,
        z: o.z,
        gy: CITY.heightAt(o.x, o.z) ?? w.gy,
        state: 'idle',
        wait: 6,
        moving: 0,
        path: null,
        faceP: null
      });
      faceTo(w, me.x, me.z, 1);
    }

    this.#dep('trapCaught')(w, 30, pick(T.caught), T.why);
    this.#env.onCaught?.(R(30, 45));

    if (alive()) {
      Object.assign(w, {
        state: 'idle',
        wait: 4.5,
        moving: 0,
        path: null,
        gy: CITY.heightAt(w.x, w.z) ?? w.gy,
        convBusy: true
      });
      setTimeout(() => w.convBusy = false, 3800);
    }
  }

  puff(o, scale) {
    const texture = this.#getPuffTexture();
    const sceneSpr = this.#dep('sceneSpr');

    for (let i = 0; i < PUFF_COUNT; i++) {
      const angle = i / PUFF_COUNT * TWO_PI;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));

      sprite.position.set(o.x + cos * 0.35, 0.4 + Math.random() * 0.6, o.z + sin * 0.35);
      sprite.scale.setScalar(0.45 * scale);
      sceneSpr.add(sprite);

      this.#puffs.push({ sp: sprite, t: 0, vx: cos * 0.8, vz: sin * 0.8 });
    }
  }

  pufftick(dt) {
    const sceneSpr = this.#dep('sceneSpr');

    this.#puffs = this.#puffs.filter(p => {
      p.t += dt;

      if (p.t > PUFF_LIFETIME) {
        sceneSpr.remove(p.sp);
        p.sp.material.dispose();
        return false;
      }

      p.sp.position.x += p.vx * dt;
      p.sp.position.z += p.vz * dt;
      p.sp.position.y += dt * 0.8;
      p.sp.material.opacity = 1 - p.t / PUFF_LIFETIME;
      return true;
    });
  }
}