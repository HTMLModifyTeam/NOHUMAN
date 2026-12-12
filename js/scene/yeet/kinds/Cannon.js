import * as THREE from 'three';
import { mat } from '../../../data/Materials.js';
import { sceneGeo, ymesh } from '../../../utils/GeoUtils.js';
import { R } from '../../../utils/Random.js';
import YeetKind from '../YeetKind.js';

export default class Cannon extends YeetKind {
  make(Y) {
    const a = new THREE.Vector3(Y.dir.x * 0.75, 1, Y.dir.z * 0.75).normalize();
    Y.aim = a;
    const base = ymesh(Y, new THREE.BoxGeometry(1.3, 0.55, 1.3), 0x5D6A73, Y.S.x, Y.gy + 0.28, Y.S.z);
    const g = new THREE.Group();
    g.position.set(Y.S.x, Y.gy + 0.7, Y.S.z);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a);
    sceneGeo.add(g);
    Y.meshes.push(g);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 2.4, 18), mat(0x2B3238));
    barrel.position.y = 1.0;
    g.add(barrel);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.08, 8, 20), mat(0xE2231A));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 2.2;
    g.add(rim);
    for (const s of [-1, 1]) {
      const w = ymesh(Y, new THREE.CylinderGeometry(0.42, 0.42, 0.18, 16), 0x8A939A, Y.S.x + s * 0.75, Y.gy + 0.42, Y.S.z);
      w.rotation.z = Math.PI / 2;
    }
    Y.grow = [base, g];
  }

  spot(Y) {
    return { x: Y.S.x + Y.dir.x * 0.3, z: Y.S.z + Y.dir.z * 0.3 };
  }

  set(Y, k) {
    const a = Y.aim;
    Y.ry = Math.atan2(-Y.dir.x, -Y.dir.z);
    Y.rx = -Math.atan2(Math.hypot(a.x, a.z), a.y) * k;
    const s = 0.7 + 0.9 * k;
    Y.px = Y.S.x + a.x * s;
    Y.py = Y.gy + 0.7 + a.y * s - 0.1;
    Y.pz = Y.S.z + a.z * s;
  }

  act(Y, _, T) {
    if (Math.floor(Y.tt / 0.3) !== Y.fz2) {
      Y.fz2 = Math.floor(Y.tt / 0.3);
      this.se('tick', Y);
      this.puff(Y, Y.S.x - Y.dir.x * 0.6, Y.gy + 0.7, Y.S.z - Y.dir.z * 0.6, 0.5, 0xFFB347);
    }
    if (Y.tt >= 1.0) {
      const a = Y.aim;
      (Y.drag[0] || Y.d).say(T.cannonGo, 1.4);
      this.se('boom', Y);
      this.shake(Y, .6, .6);
      for (let i = 0; i < 6; i++) this.puff(Y, Y.S.x + a.x * 2.6 + R(-0.4, 0.4), Y.gy + 0.7 + a.y * 2.6 + R(-0.3, 0.3), Y.S.z + a.z * 2.6 + R(-0.4, 0.4), 1.6, 0xeeeeee);
      this.launch(Y, a.x * 20, a.y * 20, a.z * 20);
      return true;
    }
  }
}