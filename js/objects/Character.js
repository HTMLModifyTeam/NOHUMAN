import * as THREE from 'three';
import { CITY, sceneSpr } from '../../main.js';
import { tagTexture } from '../textures/Tag.js';
import { R } from '../utils/Random.js';
import DollFactory from './Doll.js';

const doll = new DollFactory();
const TAU = Math.PI * 2;

export class Character {
  constructor(name, fam, x, z) {
    this.name = name;
    this.fam = fam;
    this.doll = doll.create();

    this.x = x;
    this.z = z;
    this.y = 0;
    this.gy = CITY.heightAt(x, z) ?? 0;

    this.h = R(0, TAU);
    this.ph = R(0, TAU);
    this.ph0 = R(0, TAU);

    this.mv = 0;
    this.moving = 0;
    this.jump = 0;
    this.run = false;
    this.fixed = false;

    this.anim = null;
    this.state = 'idle';
    this.act = 'look';
    this.wait = R(0.5, 3);
    this.stT = 0;
    this.bubbleT = 0;

    this.tx = x;
    this.tz = z;

    this.tag = Character.#createSprite({ map: tagTexture(name, fam) });
    this.bubble = Character.#createSprite({}, { center: [0.5, 0], visible: false });

    doll.dress(this);
  }

  static #createSprite(materialOptions, { center, visible = true } = {}) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ ...materialOptions, alphaTest: 0.5 }));
    if (center) sprite.center.set(...center);
    sprite.visible = visible;
    sceneSpr.add(sprite);
    return sprite;
  }
}

export class Player extends Character {
  constructor(name, fam, x, z) {
    super(name, fam, x, z);
    this.animT = 0;

    this.isPlayer = true;
    this.h = 0;
    this.state = 'player';
  }
}