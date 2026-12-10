import * as THREE from 'three';
import { say } from '../../../../main.js';
import { mat, sceneGeo, ymesh } from '../../../utils/GeoUtils.js';
import { faceTo } from '../../../utils/utils.js';
import YeetKind from '../YeetKind.js';

export default class GolfYeet extends YeetKind {
  make(Y) {
    const f = Y.dir;
    Y.pv = { x: -f.z, z: f.x };
    const mt = ymesh(Y, new THREE.BoxGeometry(2.4, 0.06, 2.4), 0x4ADE80, Y.S.x, Y.gy + 0.03, Y.S.z);
    const tee = ymesh(Y, new THREE.CylinderGeometry(0.07, 0.03, 0.3, 8), 0xF4F1EA, Y.S.x, Y.gy + 0.18, Y.S.z);
    const c = new THREE.Group();
    sceneGeo.add(c);
    Y.meshes.push(c);
    Y.club = c;
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 6), mat(0x2B3238));
    sh.position.y = -0.75;
    c.add(sh);
    const gr = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 6), mat(0xE2231A));
    gr.position.y = -0.1;
    c.add(gr);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.44), mat(0x8A939A));
    hd.position.y = -1.5;
    c.add(hd);
    Y.ax = new THREE.Vector3(Y.pv.x, 0, Y.pv.z);
    Y.clubA = 0;
    Y.grow = [mt, tee, c];
  }

  club(Y) {
    const p = Y.pv;
    Y.club.position.set(Y.S.x - p.x * 0.3, Y.gy + 1.58, Y.S.z - p.z * 0.3);
    Y.club.quaternion.setFromAxisAngle(Y.ax, Y.clubA);
  }

  spot(Y) {
    return { x: Y.S.x - Y.dir.x * 0.85, z: Y.S.z - Y.dir.z * 0.85 };
  }

  set(Y, k) {
    if (!Y.pvFix) {
      Y.pvFix = true;
      if (Y.d === me && ofx && ofx.side && Y.pv.x * ofx.side < 0) {
        Y.pv = { x: -Y.pv.x, z: -Y.pv.z };
        Y.ax.set(Y.pv.x, 0, Y.pv.z);
      }
    }
    const f = Y.dir;
    const p = Y.pv;
    Y.ry = Math.atan2(-f.x, -f.z);
    Y.rx = -Math.PI / 2 * k;
    Y.px = Y.S.x - f.x * 0.85;
    Y.pz = Y.S.z - f.z * 0.85;
    Y.py = Y.gy + 0.32 * k;
    const g = Y.drag[0];
    if (g) {
      g.fixed = true;
      g.moving = 0;
      g.x = Y.S.x - p.x * 1.15;
      g.z = Y.S.z - p.z * 1.15;
      g.anim = null;
      faceTo(g, Y.S.x, Y.S.z, 1);
    }
    if (!Y.swing) Y.clubA = Math.sin(Y.t * 3) * 0.18;
    this.club(Y);
  }

  act(Y, _dt, T) {
    Y.swing = true;
    const t = Y.tt;
    const g = Y.drag[0];
    if (t < 0.6) Y.clubA = -2.5 * Math.sin(t / 0.6 * Math.PI / 2);
    else if (t < 0.75) Y.clubA = -2.5;
    else Y.clubA = Math.min(0.4, -2.5 + (t - 0.75) * 24);
    if (g) g.anim = t < 0.75 ? null : 'throw';
    this.club(Y);
    if (Y.clubA >= 0) {
      this.se('thud', Y);
      this.shake(Y, .35, .4);
      if (g) say(g, T.golfGo, 1.6);
      const f = Y.dir;
      this.launch(Y, f.x * 17, 14, f.z * 17);
      const o = Y.crew[0];
      if (o) say(o, T.golfFore, 2.0);
      return true;
    }
    return false;
  }

  fly(Y, dt) {
    if (Y.clubA < 1.7) {
      Y.clubA = Math.min(1.7, Y.clubA + dt * 9);
      this.club(Y);
    }
  }
}