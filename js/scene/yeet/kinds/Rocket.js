import * as THREE from 'three';
import { mat } from '../../../data/Materials.js';
import { sceneGeo } from '../../../utils/GeoUtils.js';
import { R } from '../../../utils/Random.js';
import YeetKind from '../YeetKind.js';
import { TAU } from '../../../utils/MathUtils.js';

export default class Rocket extends YeetKind {
  make(Y) {
    const g = new THREE.Group();
    g.position.set(Y.S.x, Y.gy, Y.S.z);
    sceneGeo.add(g);
    Y.meshes.push(g);
    Y.rocket = g;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2.8, 18), mat(0xF4F1EA));
    body.position.y = 1.6;
    g.add(body);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.9, 18), mat(0xE2231A));
    cone.position.y = 3.45;
    g.add(cone);
    for (let i = 0; i < 3; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.6), mat(0xE2231A));
      const a = i * TAU / 3;
      fin.position.set(Math.cos(a) * 0.55, 0.45, Math.sin(a) * 0.55);
      fin.rotation.y = -a;
      g.add(fin);
    }
    Y.grow = [g];
  }

  spot(Y) {
    return { x: Y.S.x + .85, z: Y.S.z };
  }

  set(Y, k) {
    Y.ry = -Math.PI / 2;
    Y.rx = 0;
    Y.px = Y.S.x + 0.85;
    Y.pz = Y.S.z;
    Y.py = Y.gy + 0.6 * k;
  }

  act(Y, _, T) {
    const g = Y.rocket;
    if (Y.tt < 1.2) {
      g.position.x = Y.S.x + R(-0.04, 0.04);
      g.position.z = Y.S.z + R(-0.04, 0.04);
      Y.px = g.position.x + 0.85;
      if (Math.random() < 0.6) this.puff(Y, Y.S.x + R(-0.6, 0.6), Y.gy + 0.2, Y.S.z + R(-0.6, 0.6), 1.2, 0xeeeeee);
      if (!Y.rum) {
        Y.rum = true;
        this.se('whoosh', Y);
      }
      return false;
    }
    (Y.drag[0] || Y.d).say(T.rocketGo, 1.4);
    this.se('boom', Y);
    this.attach(Y, g, 'rocket');
    this.launch(Y, 0, 2, 0);
    return true;
  }
}