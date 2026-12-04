import { MeshBasicMaterial } from 'three';

export const shadowMat = new MeshBasicMaterial({
  color: 0x000000,
  transparent: true,
  opacity: 0.18,
  depthWrite: false
});