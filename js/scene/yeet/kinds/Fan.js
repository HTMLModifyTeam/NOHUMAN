import * as THREE from 'three';
import { mat } from '../../../data/Materials.js';
import { sceneGeo } from '../../../utils/GeoUtils.js';
import YeetKind from '../YeetKind.js';
import { TAU } from '../../../utils/MathUtils.js';

export default class Fan extends YeetKind {
  make(Y) {
    const f = Y.dir;
    const F = { x: Y.S.x - f.x * 2.3, z: Y.S.z - f.z * 2.3 };
    Y.fanP = F;
    const base = ymesh(Y, new THREE.CylinderGeometry(0.6, 0.7, 0.16, 20), 0xF4F1EA, F.x, Y.gy + 0.08, F.z);
    const pole = ymesh(Y, new THREE.CylinderGeometry(0.1, 0.1, 1.8, 10), 0xE5E7EB, F.x, Y.gy + 1.0, F.z);
    const head = new THREE.Group();
    head.position.set(F.x, Y.gy + 2.0, F.z);
    head.rotation.y = Math.atan2(f.x, f.z);
    sceneGeo.add(head);
    Y.meshes.push(head);
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.6, 16), mat(0xF4F1EA));
    motor.rotation.x = Math.PI / 2;
    motor.position.z = -0.35;
    head.add(motor);
    const blades = new THREE.Group();
    blades.position.z = 0.05;
    head.add(blades);
    Y.blades = blades;
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Group();
      b.rotation.z = i * TAU / 3;
      blades.add(b);
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.05, 0.06), mat(0xBFE9FB));
      m.position.y = 0.66;
      m.rotation.y = 0.3;
      b.add(m);
    }
    const hubm = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 12), mat(0x3B82F6));
    hubm.rotation.x = Math.PI / 2;
    hubm.position.z = 0.12;
    head.add(hubm);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.09, 8, 36), mat(0x3B82F6));
    ring.position.z = 0.1;
    head.add(ring);
    Y.grow = [base, pole, head];
    Y.fa = 0;
  }

  spot(Y) {
    return { x: Y.S.x, z: Y.S.z };
  }

  set(Y) {
    const f = Y.dir;
    Y.rx = 0;
    Y.ry = Math.atan2(f.x, f.z);
    Y.px = Y.S.x;
    Y.pz = Y.S.z;
    Y.py = Y.gy;
    if (!Y.spinUp) {
      Y.fa = Y.t * 1.5;
      Y.blades.rotation.z = Y.fa;
    }
  }

  count(Y, dt) {
    Y.spinUp = true;
    Y.fa += dt * (1.5 + Y.tt * 4);
    Y.blades.rotation.z = Y.fa;
  }

  wind(Y, n) {
    const F = Y.fanP;
    for (let i = 0; i < n; i++) {
      const e = R(0.15, 1.0);
      this.puff(Y, F.x + (Y.px - F.x) * e + R(-0.4, 0.4), Y.gy + R(0.9, 2.6), F.z + (Y.pz - F.z) * e + R(-0.4, 0.4), 0.45, 0xffffff);
    }
  }

  act(Y, dt, T) {
    const t = Y.tt,
      f = Y.dir;
    if (!Y.fanOn) {
      Y.fanOn = true;
      const who = Y.crew[0] || Y.drag[0];
      if (who) who.say(T.fanGo, 1.4);
      this.se('whoosh', Y);
    }
    Y.fa += dt * (4 + t * 30);
    Y.blades.rotation.z = Y.fa;
    Y.rx = Math.min(0.55, t * 0.5);
    Y.px += f.x * dt * 0.5 * t;
    Y.pz += f.z * dt * 0.5 * t;
    Y.d.anim = 'nervous';
    if (Math.random() < 0.35) this.wind(Y, 1);
    this.shake(Y, .08 + t * .08, .1);
    if (t >= 1.3) {
      this.launch(Y, f.x * 12, 11, f.z * 12);
      return true;
    }
    return false;
  }

  fly(Y, dt) {
    Y.fa += dt * 30;
    Y.blades.rotation.z = Y.fa;
    if (Math.random() < 0.2) this.wind(Y, 1);
  }
}