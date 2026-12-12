import { ob } from '../../city/objects.js';
import { Character } from './Character.js';

export default class Guard extends Character {
  constructor(x, z) {
    super('ZONE SECURITY', 'SECURITY', x, z);
    this.h = Math.PI;
    this.fixed = true;
    this.state = 'guard';
    ob(x, z, 0.35);
  }
}