import * as THREE from 'three';
import { say } from '../../../../main.js';
import { mat, sceneGeo } from '../../../utils/GeoUtils.js';
import { ylerp } from '../../../utils/utils.js';
import YeetKind from '../YeetKind.js';

export default class Ufo extends YeetKind {
  make(Y) {
    const g = new THREE.Group();
    g.position.set(Y.S.x, Y.gy + 7, Y.S.z);
    sceneGeo.add(g);
    Y.meshes.push(g);
    Y.claw = g;

    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 9, 6), mat(0x5D6A73));
    cable.position.y = 4.9;
    g.add(cable);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.5, 18), mat(0xFFD60A));
    hub.position.y = 0.25;
    g.add(hub);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), mat(0xE2231A));
    cap.position.y = 0.55;
    g.add(cap);
    Y.prongs = [];
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI * 2 / 3;
      const pv = new THREE.Group();
      pv.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42);
      pv.rotation.set(0, -a, 0.6);
      g.add(pv);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.0, 0.11), mat(0xC0C6CC));
      arm.position.y = -0.5;
      pv.add(arm);
      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.11), mat(0xC0C6CC));
      tip.position.set(-0.14, -1.0, 0);
      pv.add(tip);
      Y.prongs.push(pv);
    }
    Y.open = 0.6;
    Y.cy = 7;
    Y.grow = [];
  }

  spot(Y) {
    return { x: Y.S.x - Y.dir.x * 0.85, z: Y.S.z - Y.dir.z * 0.85 };
  }

  claw(Y) {
    Y.claw.position.set(Y.S.x + Math.sin(Y.t * 1.7) * 0.05, Y.gy + Y.cy, Y.S.z);
    for (const pv of Y.prongs) pv.rotation.z = Y.open;
  }

  set(Y, k) {
    Y.ry = Math.atan2(-Y.dir.x, -Y.dir.z);
    Y.rx = -Math.PI / 2 * k;
    Y.px = Y.S.x - Y.dir.x * 0.85;
    Y.pz = Y.S.z - Y.dir.z * 0.85;
    Y.py = Y.gy + 0.25 * k;
    if (!Y.clawDown) Y.cy = 7;
    this.claw(Y);
  }

  count(Y) {
    Y.clawDown = true;
    Y.cy = 7 - Math.min(1, Y.tt / 1.95) * 3.6;
    this.claw(Y);
  }

  act(Y, _dt, T) {
    const t = Y.tt;
    const low = 1.35;
    const F = Y.ufoF || (Y.ufoF = {});
    const who = Y.crew[0] || Y.drag[0];
    if (t < 0.5) {
      Y.cy = ylerp(t, 0, 0.5, 3.4, low);
      Y.open = 0.6;
    } else if (t < 0.7) {
      Y.cy = low;
      Y.open = ylerp(t, 0.5, 0.7, 0.6, -0.12);
      if (!F.c1) {
        F.c1 = true;
        this.se('tick', Y);
      }
    } else if (t < 1.4) {
      Y.cy = ylerp(t, 0.7, 1.4, low, 3.6);
      Y.py = Y.gy + Y.cy - 1.1;
      Y.rx = -Math.PI / 2 + Math.sin(t * 9) * 0.12;
    } else if (t < 2.0) {
      if (!F.slip) {
        F.slip = true;
        F.top = Y.py;
        Y.open = 0.3;
        this.se('boing', Y);
        if (who) say(who, T.ufoMiss, 1.2);
      }
      const f = Math.min(1, (t - 1.4) / 0.42);
      Y.py = F.top - (F.top - Y.gy - 0.25) * f * f;
      Y.rx = -Math.PI / 2;
      if (f >= 1 && !F.land) {
        F.land = true;
        this.se('thud', Y);
        this.shake(Y, .25, .3);
      }
    } else if (t < 2.5) {
      Y.open = 0.6;
      Y.cy = ylerp(t, 2.0, 2.5, 3.6, low);
    } else if (t < 2.75) {
      Y.cy = low;
      Y.open = ylerp(t, 2.5, 2.75, 0.6, -0.12);
      if (!F.c2) {
        F.c2 = true;
        this.se('tick', Y);
      }
    } else {
      this.claw(Y);
      if (who) say(who, T.ufoGot, 1.6);
      this.se('ok', Y);
      this.attach(Y, Y.claw, 'carry');
      Y.acc = 9;
      Y.vmax = 14;
      this.launch(Y, 0, 0.5, 0);
      return true;
    }
    this.claw(Y);
    return false;
  }

  fly(Y) {
    Y.rx = -Math.PI / 2 + Math.sin(Y.ft * 9) * 0.15;
  }
}