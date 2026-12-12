import * as THREE from 'three';
import { mat } from '../../../data/Materials.js';
import { YEET_TX } from '../../../data/YEET.js';
import { stampTex } from '../../../textures/Trash.js';
import { sceneGeo } from '../../../utils/GeoUtils.js';
import { ylerp } from '../../../utils/MathUtils.js';
import YeetKind from '../YeetKind.js';

export default class BoxYeet extends YeetKind {
  make(Y) {
    const g = new THREE.Group();
    g.position.set(Y.S.x, Y.gy, Y.S.z);
    sceneGeo.add(g);
    Y.meshes.push(g);
    Y.pkg = g;
    const C = 0xC8A165;
    const add = (w, h, d, x, y, z, col) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(col || C));
      m.position.set(x, y, z);
      g.add(m);
      return m;
    };
    add(1.1, 0.06, 2.1, 0, 0.03, 0);
    add(0.06, 0.62, 2.1, -0.55, 0.31, 0);
    add(0.06, 0.62, 2.1, 0.55, 0.31, 0);
    add(1.1, 0.62, 0.06, 0, 0.31, -1.05);
    add(1.1, 0.62, 0.06, 0, 0.31, 1.05);
    Y.flaps = [-1, 1].map(s => {
      const pv = new THREE.Group();
      pv.position.set(0.55 * s, 0.63, 0);
      g.add(pv);
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 2.1), mat(0xB88E52));
      m.position.x = -0.275 * s;
      pv.add(m);
      pv.userData.s = s;
      return pv;
    });
    const stx = stampTex(YEET_TX.boxStamp),
      smat = new THREE.MeshBasicMaterial({
        map: stx,
        transparent: true,
        alphaTest: 0.1,
        side: THREE.DoubleSide
      });
    Y.stamps = [];
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.66), smat);
      m.rotation.y = s * Math.PI / 2;
      m.position.set(0.59 * s, 0.32, 0);
      g.add(m);
      Y.stamps.push(m);
    }
    for (const m of Y.stamps) m.visible = false;
    const dr = new THREE.Group();
    dr.position.y = 8;
    g.add(dr);
    Y.drone = dr;
    dr.visible = false;
    {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.22, 0.8), mat(0x2B3238));
      dr.add(b);
      for (const a of [Math.PI / 4, -Math.PI / 4]) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.08), mat(0x2B3238));
        arm.rotation.y = a;
        dr.add(arm);
      }
      Y.rotors = [];
      for (const [x, z] of [[0.57, 0.57], [-0.57, 0.57], [0.57, -0.57], [-0.57, -0.57]]) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.02, 0.08), mat(0xA9B2B8));
        r.position.set(x, 0.13, z);
        dr.add(r);
        Y.rotors.push(r);
      }
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), mat(0x4ADE80));
      led.position.y = -0.14;
      dr.add(led);
    }
    Y.strings = [-0.6, 0.6].map(z => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1, 4), mat(0x555555));
      m.position.set(0, 1.0, z);
      m.scale.y = 0.6;
      m.visible = false;
      g.add(m);
      return m;
    });
    Y.flapA = [1.9, 1.9];
    Y.grow = [g];
  }

  flapSet(Y) {
    Y.flaps.forEach((pv, i) => pv.rotation.z = -pv.userData.s * Y.flapA[i]);
    for (const r of Y.rotors) r.rotation.y = Y.t * 40;
  }

  spot(Y) {
    return { x: Y.S.x, z: Y.S.z + 0.85 };
  }

  set(Y, k) {
    Y.ry = 0;
    Y.rx = -Math.PI / 2 * k;
    Y.px = Y.S.x;
    Y.pz = Y.S.z + 0.85;
    Y.py = Y.gy + 0.12 + 0.5 * (1 - k);
    if (!Y.closing) Y.flapA = [1.9, 1.9];
    this.flapSet(Y);
  }

  count(Y) {
    Y.closing = true;
    const t = Y.tt;
    Y.flapA = [ylerp(t, 0.1, 0.7, 1.9, 0), ylerp(t, 0.9, 1.5, 1.9, 0)];
    if (t > 0.7 && !Y.fc1) {
      Y.fc1 = true;
      this.se('thud', Y);
    }
    if (t > 1.5 && !Y.fc2) {
      Y.fc2 = true;
      this.se('thud', Y);
    }
    this.flapSet(Y);
  }

  act(Y, _, T) {
    const t = Y.tt;
    const who = Y.crew[0] || Y.drag[0];
    if (!Y.stamped) {
      Y.stamped = true;
      for (const m of Y.stamps) m.visible = true;
      this.se('thud', Y);
      if (who) who.say(T.boxGo, 1.8);
      this.shake(Y, .2, .25);
    }
    for (const m of Y.stamps) m.scale.setScalar(t < 0.18 ? 0.3 + t / 0.18 * 1.0 : Math.max(1, 1.3 - (t - 0.18) * 2));
    if (t > 0.35) {
      Y.drone.visible = true;
      Y.drone.position.y = ylerp(t, 0.35, 1.35, 8, 1.3);
      if (!Y.dw) {
        Y.dw = true;
        this.se('whoosh', Y);
      }
    }
    if (t > 1.35) for (const m of Y.strings) m.visible = true;
    this.flapSet(Y);
    if (t > 1.6) {
      const g = Y.pkg;
      this.attach(Y, g, 'carry');
      Y.acc = 6;
      Y.vmax = 10;
      const f = Y.dir;
      this.launch(Y, f.x * 1.4, 0.4, f.z * 1.4);
      return true;
    }
    return false;
  }

  fly(Y, dt) {
    for (const r of Y.rotors) r.rotation.y += dt * 40;
  }
}