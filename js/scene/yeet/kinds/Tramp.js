import * as THREE from 'three';
import { mat } from '../../../data/Materials.js';
import { sceneGeo, ymesh } from '../../../utils/GeoUtils.js';
import YeetKind from '../YeetKind.js';
import { TAU } from '../../../utils/MathUtils.js';

export default class Tramp extends YeetKind {
  make(Y) {
    const top = ymesh(Y, new THREE.CylinderGeometry(1.25, 1.25, 0.1, 28), 0x2B3238, Y.S.x, Y.gy + 0.55, Y.S.z);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.08, 8, 28), mat(0x3B82F6));
    rim.rotation.x = Math.PI / 2;
    rim.position.set(Y.S.x, Y.gy + 0.58, Y.S.z);
    sceneGeo.add(rim);
    Y.meshes.push(rim);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.6;
      ymesh(Y, new THREE.CylinderGeometry(0.05, 0.05, 0.55, 6), 0x5D6A73, Y.S.x + Math.cos(a) * 1.1, Y.gy + 0.27, Y.S.z + Math.sin(a) * 1.1);
    }
    Y.top = top;
    Y.grow = [top, rim];
  }

  spot(Y) {
    return { x: Y.S.x, z: Y.S.z + 0.75 };
  }

  set(Y, k) {
    Y.ry = 0;
    Y.rx = -Math.PI / 2 * k;
    Y.px = Y.S.x;
    Y.pz = Y.S.z + 0.75;
    Y.py = Y.gy + 0.62 * k;
  }

  act(Y, _, T) {
    const H = [1.4, 3.0, 5.0];
    const P = [0.55, 0.75, 0.95];

    let t0 = 0, i = 0;
    while (i < 3 && Y.tt > t0 + P[i]) {
      t0 += P[i];
      i++;
    }
    if (i !== Y.bn) {
      Y.bn = i;
      this.se('boing', Y);
      if (i === 2 && Y.crew[0]) Y.crew[0].say(T.trampGo, 0.8);
    }
    if (i < 3) {
      const f = (Y.tt - t0) / P[i];
      Y.py = Y.gy + 0.62 + Math.sin(f * Math.PI) * H[i];
      Y.top.position.y = Y.gy + 0.55 - (f < 0.08 || f > 0.92 ? 0.12 : 0);
      Y.rx = -Math.PI / 2 - f * TAU * (i === 2 ? 1 : 0);
      return false;
    }
    this.launch(Y, Y.dir.x * 2, 20, Y.dir.z * 2);
    return true;
  }
}