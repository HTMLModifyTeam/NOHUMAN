import * as THREE from 'three';
import { ob } from '../city/objects.js';
import { mat } from '../data/Materials.js';
import { box, sceneGeo } from '../utils/GeoUtils.js';

// ブランコ
export const swingSeats = [];
export function buildSwingSet(position = [0, 0], o = {}) {
  const [cx, cz] = Array.isArray(position) ? [position[0] ?? 0, position[1] ?? 0] : [position.x ?? 0, position.z ?? 0];

  const {
    frameColor = 0xA9B2B8,
    chainColor = 0x6B7178,
    seatColor  = 0x7FCFDB,
    beamY = 2.7,
    beamLength = 4.8,
    legTilt = 0.39,
    legThickness = 0.11,
    chainLength = 1.9,
    chainHalfSpan = 0.26,
    seatOffsets = [-1.1, 1.1],
  } = o;

  const legX = beamLength / 2 - 0.1;
  const legLength = beamY / Math.cos(legTilt);
  const legSpread = (Math.sin(legTilt) * legLength) / 2;
  const footZ = legSpread * 2;

  box(beamLength, 0.12, 0.12, frameColor, cx, beamY, cz);

  for (const sx of [-legX, legX]) {
    for (const side of [1, -1]) {
      box(legThickness, legLength, legThickness, frameColor, cx + sx, beamY / 2, cz + side * legSpread, [-side * legTilt, 0, 0]);
      box(0.26, 0.05, 0.26, frameColor, cx + sx, 0.025, cz + side * footZ);
    }
    box(0.2, 0.2, 0.2, frameColor, cx + sx, beamY - 0.02, cz);
  }

  const chainGeo = new THREE.BoxGeometry(0.035, chainLength, 0.035);
  const seatGeo  = new THREE.BoxGeometry(0.64, 0.07, 0.28);
  const hangerGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
  const chainMat = mat(chainColor);
  const seatMat = mat(seatColor);

  const pivots = [];
  seatOffsets.forEach((sx, i) => {
    const pivot = new THREE.Group();
    pivot.position.set(cx + sx, beamY, cz);

    for (const dx of [-chainHalfSpan, chainHalfSpan]) {
      const hanger = new THREE.Mesh(hangerGeo, chainMat);
      hanger.position.set(dx, -0.02, 0);
      pivot.add(hanger);

      const chain = new THREE.Mesh(chainGeo, chainMat);
      chain.position.set(dx, -chainLength / 2, 0);
      pivot.add(chain);
    }

    const seat = new THREE.Mesh(seatGeo, seatMat);
    seat.position.y = -chainLength - 0.02;
    pivot.add(seat);

    pivot.userData.phase = i * Math.PI * 0.6;
    sceneGeo.add(pivot);
    swingSeats.push(pivot);
    pivots.push(pivot);
    ob(cx + sx, cz, 0.55);
  });

  ob(cx - legX, cz, 0.75);
  ob(cx + legX, cz, 0.75);
}