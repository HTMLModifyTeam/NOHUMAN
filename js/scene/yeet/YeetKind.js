import * as THREE from 'three';
import { me } from '../../../main.js';
import { sceneGeo } from '../../utils/GeoUtils.js';

export default class YeetKind {
  constructor(show) {
    this.show = show;
  }

  make() { }

  spot(Y) {
    return this.offset(Y, 0);
  }

  set() { }

  count() { }

  float() { }

  act() {
    return false;
  }

  fly() { }

  offset(Y, distance) {
    return { x: Y.S.x + Y.dir.x * distance, z: Y.S.z + Y.dir.z * distance };
  }

  ring(Y, color) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.25, 40), new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide
    }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(Y.S.x, Y.gy + 0.03, Y.S.z);
    sceneGeo.add(ring);
    Y.meshes.push(ring);
    Y.grow = [ring];
  }

  shake(Y, strength, duration) {
    if (Y.d === me) camera.shake(strength, duration);
  }

  attach(Y, object, mode) {
    Y.carry = object;
    Y.carryOff = {
      dx: object.position.x - Y.px,
      dy: object.position.y - Y.py,
      dz: object.position.z - Y.pz
    };
    Y.float = mode;
  }

  se(name, Y) {
    this.show.se(name, Y);
  }

  puff(...args) {
    this.show.puff(...args);
  }

  launch(Y, vx, vy, vz) {
    this.show.launch(Y, vx, vy, vz);
  }
}
