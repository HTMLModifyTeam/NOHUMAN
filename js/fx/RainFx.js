import * as THREE from 'three';
import { sceneSpr } from '../../main.js';
import { R } from '../utils/Random.js';

const FLOATS_PER_DROP = 6;
const AREA_RADIUS = 18;
const SPAWN_HEIGHT = 12;
const RESPAWN_MIN_HEIGHT = 9;
const FALL_SPEED = 16;
const DROP_LENGTH = 0.45;
const DROP_SLANT = 0.05;

export default class RainFx {
  constructor(camera, amount = 700) {
    this.camera = camera;
    this.amount = amount;
    this.positions = new Float32Array(amount * FLOATS_PER_DROP);
    this.mesh = null;
    this.seeded = false;
  }

  get visible() {
    return !!this.mesh && this.mesh.visible;
  }

  init() {
    if (!this.mesh) this.mesh = this.createMesh();
    this.mesh.visible = true;
    this.seeded = false;
  }

  show(shown = true) {
    if (this.mesh) this.mesh.visible = shown;
  }

  createMesh() {
    const attribute = new THREE.BufferAttribute(this.positions, 3);
    attribute.setUsage(THREE.DynamicDrawUsage);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', attribute);
    const material = new THREE.LineBasicMaterial({
      color: 0x5e8fb0,
      transparent: true,
      opacity: 0.55
    });
    const mesh = new THREE.LineSegments(geometry, material);
    mesh.frustumCulled = false;
    mesh.visible = false;
    sceneSpr.add(mesh);
    return mesh;
  }

  isOutOfRange(index, camera) {
    const P = this.positions;
    return P[index + 1] < 0 || Math.abs(P[index] - camera.x) > AREA_RADIUS || Math.abs(P[index + 2] - camera.z) > AREA_RADIUS;
  }

  spawn(index, camera) {
    const P = this.positions;
    const x = camera.x + R(-AREA_RADIUS, AREA_RADIUS);
    const z = camera.z + R(-AREA_RADIUS, AREA_RADIUS);
    const y = this.seeded ? R(RESPAWN_MIN_HEIGHT, SPAWN_HEIGHT) : R(0, SPAWN_HEIGHT);
    P[index] = x;
    P[index + 1] = y;
    P[index + 2] = z;
    P[index + 3] = x + DROP_SLANT;
    P[index + 4] = y - DROP_LENGTH;
    P[index + 5] = z;
  }

  update(dt) {
    if (!this.visible) return;
    const P = this.positions;
    const camera = this.camera.position;
    const fall = FALL_SPEED * dt;
    for (let i = 0; i < this.amount; i++) {
      const index = i * FLOATS_PER_DROP;
      if (!this.seeded || this.isOutOfRange(index, camera)) {
        this.spawn(index, camera);
      } else {
        P[index + 1] -= fall;
        P[index + 4] -= fall;
      }
    }
    this.seeded = true;
    this.mesh.geometry.attributes.position.needsUpdate = true;
  }
}