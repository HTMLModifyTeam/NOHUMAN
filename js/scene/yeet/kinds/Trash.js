import * as THREE from 'three';
import { camera, me, sceneSpr } from '../../../../main.js';
import { mat } from '../../../data/Materials.js';
import { YEET_TX } from '../../../data/YEET.js';
import { trashCurTex, trashDlgTex } from '../../../textures/Trash.js';
import { sceneGeo } from '../../../utils/GeoUtils.js';
import { R } from '../../../utils/Random.js';
import YeetKind from '../YeetKind.js';

export default class Trash extends YeetKind {
  make(Y) {
    const f = Y.dir;
    const p = { x: -f.z, z: f.x };
    const B = { x: Y.S.x + f.x * 1.8, z: Y.S.z + f.z * 1.8 };
    Y.bin = B;
    const can = new THREE.Group();
    can.position.set(B.x, Y.gy, B.z);
    sceneGeo.add(can);
    Y.meshes.push(can);
    const geo = new THREE.CylinderGeometry(0.8, 0.64, 1.75, 22, 1, true);
    const out = new THREE.Mesh(geo, mat(0xA9B2B8));
    out.position.y = 0.875;
    can.add(out);
    const inn = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      color: 0x4B5563,
      side: THREE.BackSide
    }));
    inn.position.y = 0.875;
    can.add(inn);
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.05, 22), mat(0x4B5563));
    bot.position.y = 0.03;
    can.add(bot);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4,
        st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.4, 0.06), mat(0x6B7178));
      st.position.set(Math.cos(a) * 0.74, 0.9, Math.sin(a) * 0.74);
      can.add(st);
    }
    const lid = new THREE.Group();
    lid.position.set(B.x + f.x * 0.82, Y.gy + 1.77, B.z + f.z * 0.82);
    sceneGeo.add(lid);
    Y.meshes.push(lid);
    Y.lid = lid;
    const lm = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.1, 22), mat(0x8A939A));
    lm.position.set(-f.x * 0.82, 0, -f.z * 0.82);
    lid.add(lm);
    const hd = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.12), mat(0x4B5563));
    hd.position.set(-f.x * 0.82, 0.1, -f.z * 0.82);
    hd.rotation.y = Math.atan2(f.x, f.z) + Math.PI / 2;
    lid.add(hd);
    Y.ax = new THREE.Vector3(p.x, 0, p.z);
    Y.lidA = 0;
    Y.cur = new THREE.Sprite(new THREE.SpriteMaterial({
      map: trashCurTex(),
      transparent: true,
      depthTest: false
    }));
    Y.cur.renderOrder = 41;
    Y.cur.center.set(0.16, 0.92);
    Y.cur.scale.set(1.1, 1.1, 1);
    Y.cur.visible = false;
    sceneSpr.add(Y.cur);
    Y.meshes.push(Y.cur);
    Y.dlg = new THREE.Sprite(new THREE.SpriteMaterial({
      map: trashDlgTex(YEET_TX),
      transparent: true,
      depthTest: false
    }));
    Y.dlg.renderOrder = 41;
    Y.dlg.scale.set(2.6, 1.3, 1);
    Y.dlg.visible = false;
    sceneSpr.add(Y.dlg);
    Y.meshes.push(Y.dlg);
    Y.grow = [can, lid];
  }

  lidSet(Y) {
    Y.lid.quaternion.setFromAxisAngle(Y.ax, Y.lidA);
  }

  spot(Y) {
    return { x: Y.S.x - Y.dir.x * 0.85, z: Y.S.z - Y.dir.z * 0.85 };
  }

  set(Y, k) {
    const f = Y.dir;
    Y.ry = Math.atan2(-f.x, -f.z);
    Y.rx = -Math.PI / 2 * k;
    Y.px = Y.S.x - f.x * 0.85;
    Y.pz = Y.S.z - f.z * 0.85;
    Y.py = Y.gy + 0.25 * k;
    Y.lidA = -1.9 * k;
    this.lidSet(Y);
    if (!Y.curDown) {
      Y.cur.visible = k > 0.2;
      Y.cur.position.set(Y.S.x + 0.2, Y.gy + 3.0 + Math.sin(Y.t * 2.5) * 0.08, Y.S.z);
    }
  }

  count(Y) {
    Y.curDown = true;
    const f = Math.min(1, Y.tt / 1.95);
    Y.cur.visible = true;
    Y.cur.position.set(Y.S.x + 0.2 * (1 - f), Y.gy + 3.0 - f * 2.25, Y.S.z);
  }

  act(Y, _, T) {
    const t = Y.tt;
    const f = Y.dir;
    const B = Y.bin;
    const F = Y.trF || (Y.trF = {});
    if (t < 0.25) {
      Y.cur.scale.setScalar(1.1 - Math.sin(t / 0.25 * Math.PI) * 0.15);
      if (!F.c1) {
        F.c1 = true;
        this.se('tick', Y);
      }
    } else if (t < 1.25) {
      const e = (1 - Math.cos((t - 0.25) / 1.0 * Math.PI)) / 2,
        cx = Y.S.x + (B.x - Y.S.x) * e,
        cz = Y.S.z + (B.z - Y.S.z) * e,
        cy = Y.gy + 0.3 + 2.1 * e + Math.sin(e * Math.PI) * 1.0;
      Y.px = cx - f.x * 0.85;
      Y.pz = cz - f.z * 0.85;
      Y.py = cy;
      Y.rx = -Math.PI / 2 + Math.sin(t * 11) * 0.25;
      Y.cur.scale.setScalar(1.0);
      Y.cur.position.set(cx, cy + 0.45, cz);
    } else if (t < 1.95) {
      const cy = Y.gy + 2.4 + Math.sin(t * 6) * 0.06;
      Y.px = B.x - f.x * 0.85;
      Y.pz = B.z - f.z * 0.85;
      Y.py = cy;
      Y.rx = -Math.PI / 2 + Math.sin(t * 11) * 0.2;
      if (!F.dlg) {
        F.dlg = true;
        Y.dlg.visible = true;
        Y.dlg.position.set(B.x, Y.gy + 4.0, B.z);
        this.se('info', Y);
        F.c0 = Y.cur.position.clone();
      }
      const r = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      const u = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
      const yes = Y.dlg.position.clone().addScaledVector(r, -0.61).addScaledVector(u, -0.27);
      const e = Math.min(1, (t - 1.35) / 0.45);
      if (e > 0) Y.cur.position.lerpVectors(F.c0, yes, (1 - Math.cos(e * Math.PI)) / 2);
      if (t > 1.85 && !F.c2) {
        F.c2 = true;
        this.se('tick', Y);
        Y.cur.scale.setScalar(0.9);
      }
    } else if (t < 2.4) {
      if (!F.drop) {
        F.drop = true;
        Y.dlg.visible = false;
        Y.cur.visible = false;
      }
      const e = Math.min(1, (t - 1.95) / 0.4);
      Y.rx = 0;
      Y.ry = Math.atan2(-f.x, -f.z);
      Y.px = B.x;
      Y.pz = B.z;
      Y.py = Y.gy + 2.0 - e * e * 2.4;
      if (t > 2.2) {
        Y.lidA = Math.min(0, -1.9 + (t - 2.2) * 16);
        this.lidSet(Y);
      }
    } else {
      if (!F.shut) {
        F.shut = true;
        Y.lidA = 0;
        this.lidSet(Y);
        this.se('thud', Y);
        if (Y.d === me) {
          camera.shake(.25, .3);
          lastWordsClose(true);
        }
        Y.hide = true;
        for (let i = 0; i < 5; i++) this.puff(Y, B.x + R(-0.6, 0.6), Y.gy + 1.9 + R(0, 0.3), B.z + R(-0.6, 0.6), 1.2, 0xeeeeee);
      }
      if (t > 2.65) {
        const o = Y.crew[0] || Y.drag[0];
        if (o) o.say(T.trashDone, 2.0);
        Y.py = Y.gy + 2.1;
        Y.px = B.x;
        Y.pz = B.z;
        Y.float = 'gone';
        this.launch(Y, 0, 0, 0);
        return true;
      }
    }
    return false;
  }
}