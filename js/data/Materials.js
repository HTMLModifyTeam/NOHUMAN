import { MeshBasicMaterial } from 'three';

export const shadowMat = new MeshBasicMaterial({
  color: 0x000000,
  transparent: true,
  opacity: 0.18,
  depthWrite: false
});
export const whiteMat = new MeshBasicMaterial({ color: 0xffffff });

const mats = {};
export const mat = hex => mats[hex] || (mats[hex] = new MeshBasicMaterial({ color: hex }));