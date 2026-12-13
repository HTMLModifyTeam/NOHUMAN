import * as THREE from 'three';
import { sceneSpr } from '../../main.js';
import { FAM } from '../data/AI.js';
import { mat, shadowMat } from '../data/Materials.js';
import { sceneGeo, shadowGeo } from '../utils/GeoUtils.js';
import { pick } from '../utils/Random.js';
import { TAU } from '../utils/MathUtils.js';

const TOON_RAMP = (() => {
  const t = new THREE.DataTexture(new Uint8Array([170, 170, 170, 255, 212, 212, 212, 255, 255, 255, 255, 255]), 3, 1);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

export default class DollFactory {
  static LOOKS = ['antenna', 'cap', 'headphones', 'bow', 'glasses', 'visor', 'scarf', 'none'];
  static EYE_STYLES = ['dot', 'big', 'sleepy'];
  static DARK = 0x2B3238;
  static METAL = 0x555E66;
  static BASE_COLOR = 0xF6F3EC;
  static FALLBACK_FAMILY_COLOR = '#888888';
  static TOON = !/[?&]flat=1/.test(location.search);

  static materials = {
    doll: DollFactory.TOON ? new THREE.MeshToonMaterial({ color: 0xFFFFFF, vertexColors: true, gradientMap: TOON_RAMP }): new THREE.MeshBasicMaterial({ color: 0xFFFFFF, vertexColors: true }),
    eye: new THREE.MeshBasicMaterial({ color: 0x1B1B1F }),
    glint: new THREE.MeshBasicMaterial({ color: 0xFFFFFF }),
  };

  static shadeGeometry(geometry, base = DollFactory.BASE_COLOR) {
    const color = new THREE.Color(base);
    const normals = geometry.attributes.normal;
    const colors = new Float32Array(normals.count * 3);

    for (let i = 0; i < normals.count; i++) {
      const light = Math.min(1, Math.max(0, normals.getY(i) * 0.5 + 0.55 - normals.getZ(i) * 0.25));
      const k = 0.9 + 0.1 * light;
      colors[i * 3] = color.r * k;
      colors[i * 3 + 1] = color.g * k;
      colors[i * 3 + 2] = color.b * k;
    }

    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  }

  static geometries = (() => {
    const shade = DollFactory.shadeGeometry;
    return {
      body: shade(new THREE.CapsuleGeometry(0.25, 0.28, 12, 32)),
      head: shade(new THREE.SphereGeometry(0.26, 40, 28)),
      limb: shade(new THREE.CapsuleGeometry(0.075, 0.27, 8, 16)),
      hand: shade(new THREE.SphereGeometry(0.08, 20, 14)),
      foot: shade(new THREE.CapsuleGeometry(0.072, 0.13, 8, 16).rotateX(Math.PI / 2).scale(1.05, 0.72, 1)),
      eye: new THREE.SphereGeometry(0.036, 16, 12),
      glint: new THREE.SphereGeometry(0.011, 8, 6),
      phone: new THREE.BoxGeometry(0.11, 0.18, 0.03)
    };
  })();

  static accessories = {
    antenna({ head, place, color }) {
      place(head, new THREE.CylinderGeometry(0.012, 0.012, 0.22, 6), DollFactory.METAL, 0.07, 0.34, 0);
      place(head, new THREE.SphereGeometry(0.045, 10, 8), color, 0.07, 0.46, 0);
    },

    cap({ head, place, color }) {
      place(head, new THREE.SphereGeometry(0.272, 18, 8, 0, TAU, 0, Math.PI * 0.42), color, 0, 0.02, 0);
      const brim = place(head, new THREE.CylinderGeometry(0.17, 0.17, 0.024, 24, 1, false, Math.PI * 0.5, Math.PI), color, 0, 0.085, -0.2);
      brim.scale.set(1.15, 1, 0.95);
      brim.rotation.x = -0.12;
    },

    headphones({ head, place, color }) {
      place(head, new THREE.TorusGeometry(0.285, 0.022, 6, 22, Math.PI), DollFactory.DARK, 0, 0, 0);
      for (const side of [-1, 1]) {
        const cup = place(head, new THREE.CylinderGeometry(0.085, 0.085, 0.07, 14), color, side * 0.27, 0, 0);
        cup.rotation.z = Math.PI / 2;
      }
    },

    bow({ head, place, color }) {
      for (const side of [-1, 1]) {
        const wing = place(head, new THREE.BoxGeometry(0.12, 0.08, 0.04), color, 0.17 + side * 0.065, 0.2, -0.04);
        wing.rotation.z = side * 0.45;
      }
      place(head, new THREE.SphereGeometry(0.03, 8, 6), color, 0.17, 0.2, -0.04);
    },

    glasses({ head, place }) {
      for (const side of [-1, 1]) place(head, new THREE.TorusGeometry(0.058, 0.012, 6, 18), DollFactory.DARK, side * 0.095, 0.03, -0.25);
      place(head, new THREE.BoxGeometry(0.07, 0.014, 0.014), DollFactory.DARK, 0, 0.04, -0.255);
    },

    visor({ head, place, color }) {
      place(head, new THREE.BoxGeometry(0.4, 0.075, 0.05), DollFactory.DARK, 0, 0.035, -0.225);
      place(head, new THREE.BoxGeometry(0.3, 0.018, 0.052), color, 0, 0.035, -0.23);
    },

    scarf({ torso, place, color }) {
      const ring = place(torso, new THREE.TorusGeometry(0.16, 0.05, 8, 18), color, 0, 0.76, 0);
      ring.rotation.x = Math.PI / 2;
      const tail = place(torso, new THREE.BoxGeometry(0.07, 0.2, 0.04), color, 0.09, 0.64, -0.18);
      tail.rotation.z = 0.15;
    }
  };

  static eyeStyles = {
    dot() {},
    big(eye) {
      eye.scale.setScalar(1.35);
    },
    sleepy(eye) {
      eye.scale.set(1.15, 0.42, 1);
    }
  };

  createLimb(x, y) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, 0);
    const mesh = new THREE.Mesh(DollFactory.geometries.limb, DollFactory.materials.doll);
    mesh.position.y = -0.2;
    pivot.add(mesh);
    return pivot;
  }

  create() {
    const { geometries: G, materials: M } = DollFactory;

    const root = new THREE.Group();
    const torso = new THREE.Group();
    torso.position.y = 0.42;
    root.add(torso);

    const body = new THREE.Mesh(G.body, M.doll);
    body.position.y = 0.39;
    torso.add(body);

    const head = new THREE.Group();
    head.position.y = 0.98;
    torso.add(head);
    head.add(new THREE.Mesh(G.head, M.doll));

    const eyes = [-0.095, 0.095].map(x => {
      const eye = new THREE.Mesh(G.eye, M.eye);
      eye.position.set(x, 0.03, -0.238);
      const glint = new THREE.Mesh(G.glint, M.glint);
      glint.position.set(0.011, 0.013, -0.031);
      glint.scale.setScalar(1.15);
      eye.add(glint);
      head.add(eye);
      return eye;
    });

    const armL = this.createLimb(-0.32, 0.66);
    const armR = this.createLimb(0.32, 0.66);
    torso.add(armL, armR);

    for (const arm of [armL, armR]) {
      const hand = new THREE.Mesh(G.hand, M.doll);
      hand.position.y = -0.42;
      arm.add(hand);
    }

    const phone = new THREE.Mesh(G.phone, mat(0x2A2D30));
    phone.position.set(0, -0.44, -0.05);
    phone.rotation.x = 0.4;
    phone.visible = false;
    armR.add(phone);

    const legL = this.createLimb(-0.13, 0.42);
    const legR = this.createLimb(0.13, 0.42);
    for (const leg of [legL, legR]) {
      const foot = new THREE.Mesh(G.foot, M.doll);
      foot.position.set(0, -0.385, -0.05);
      leg.add(foot);
    }
    root.add(legL, legR);

    sceneGeo.add(root);

    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    sceneSpr.add(shadow);

    return { root, torso, head, armL, armR, legL, legR, shadow, phone, eyes };
  }

  dress(entity) {
    const { doll } = entity;
    const colorString = FAM[entity.fam] || DollFactory.FALLBACK_FAMILY_COLOR;
    const color = parseInt(colorString.slice(1), 16);
    const isSecurity = entity.fam === 'SECURITY';

    const accessory = isSecurity ? 'none' : pick(DollFactory.LOOKS);
    const eyeStyle = isSecurity ? 'dot' : pick(DollFactory.EYE_STYLES);

    entity.look = { acc: accessory, eyes: eyeStyle, col: colorString };

    const place = (parent, geometry, materialColor, x, y, z) => {
      const mesh = new THREE.Mesh(geometry, mat(materialColor));
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };

    DollFactory.accessories[accessory]?.({
      head: doll.head,
      torso: doll.torso,
      place,
      color
    });

    const applyEyeStyle = DollFactory.eyeStyles[eyeStyle];
    for (const eye of doll.eyes) applyEyeStyle(eye);
  }
}