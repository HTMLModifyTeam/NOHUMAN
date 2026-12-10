import * as THREE from 'three';
import { CITY, sceneSpr } from '../../main.js';
import { obstacles } from '../city/objects.js';
import bubbleTexture from '../textures/Bubble.js';
import { tagTexture } from '../textures/Tag.js';
import { R } from '../utils/Random.js';
import { angDiff, clamp, dist2 } from '../utils/utils.js';
import DollFactory from './Doll.js';

const doll = new DollFactory();
const TAU = Math.PI * 2;
const heartLevel = v => v >= 35 ? 3 : v >= 20 ? 2 : v >= 8 ? 1 : 0;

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
    this.fixed = false;

    this.runT = 0;
    this.run = false;

    this.heartLv = 0;

    this.human = false;
    this.acts = [];

    this.anim = null;
    this.state = 'idle';
    this.act = 'look';
    this.wait = R(0.5, 3);
    this.stT = 0;
    this.bubbleT = 0;
    this.gone = false;

    this.fakeTrust = 0;
    this.trust = 0;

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

  say(text, dur = 2.6) {
    if (typeof text === undefined) console.warn("WARN: " + text);
    if (!this.rogue) text = String(text);
    this.bubble.material.map = bubbleTexture(text);
    this.bubble.material.needsUpdate = true;
    this.bubble.visible = true;
    this.bubbleT = dur;
  }

  setName(name, fam) {
    this.name = name;
    this.fam = fam;
    if (name === 'HUMAN' || name === 'ZERO') this.heartLv = 0;
    const mat = this.tag.material;
    if (mat !== null) {
      mat.map?.dispose();
      mat.map = tagTexture(name, fam, this.heartLv || 0);
      mat.needsUpdate = true;
    }
  }

  faceTo(x, z, dt) {
    this.h += clamp(angDiff(Math.atan2(-(x - this.x), -(z - this.z)), this.h), -8 * dt, 8 * dt);
  }

  refreshHearts() {
    const lv = this.gone || this.state === 'leaving' ? 0 : heartLevel(this.human ? (this.fakeTrust || 0) : (this.trust || 0));
    if (lv !== (this.heartLv || 0)) {
      this.heartLv = lv;
      this.setName(this.name, this.fam);
    }
  }

  confine() {
    let p = CITY.nearest(this);
    if (this._citySafe && dist2(this, d._citySafe) < 3) p = CITY.move(this._citySafe, p.x, p.z, d === me);
    this.x = p.x;
    this.z = p.z;
    this.gy = p.y;
    this._citySafe = { x: this.x, z: this.z };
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