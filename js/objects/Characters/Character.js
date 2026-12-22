import * as THREE from 'three';
import { refreshStory, sceneSpr, moodEffect } from '../../../main.js';
import City from '../../city/city.js';
import bubbleTexture from '../../textures/Bubble.js';
import { tagTexture } from '../../textures/Tag.js';
import { angDiff, clamp, TAU } from '../../utils/MathUtils.js';
import { R } from '../../utils/Random.js';
import DollFactory from '../Doll.js';

const doll = new DollFactory();
const heartLevel = v => v >= 35 ? 3 : v >= 20 ? 2 : v >= 8 ? 1 : 0;

export default class Character {
  /**
   * @param {String} name 
   * @param {String} fam 
   * @param {Number} x 
   * @param {Number} z 
   */
  constructor(name, fam, x, z) {
    this.name = name;
    this.fam = fam;
    this.doll = doll.create();

    this.x = x;
    this.y = 0;
    this.z = z;
    this.gy = City.instance.heightAt(x, z) ?? 0;
    this.tx = x;
    this.tz = z;
    this._citySafe = { x: 0, z: 0 };

    this.h = R(0, TAU);
    this.ph = R(0, TAU);
    this.ph0 = R(0, TAU);

    this.mv = 0;
    this.moving = 0;
    this.jump = 0;
    this.fixed = false;
    this.run = false;
    this.runT = 0;

    this.human = false;
    this.acts = [];
    this.anim = null;
    this.state = 'idle';
    this.act = 'look';
    this.wait = R(0.5, 3);
    this.stT = 0;
    this.bubbleT = 0;
    this.gone = false;

    this.trust = 0;
    this.fakeTrust = 0;
    this.heartLv = 0;
    this.susMe = 0;

    this.rogue = false;
    this.follower = false;
    this.isPlayer = false;

    this.convBusy = null;

    this.tag = Character.#createSprite({ map: tagTexture(name, fam) });
    this.bubble = Character.#createSprite({}, { center: [0.5, 0], visible: false });

    doll.dress(this);
  }

  get hidesHearts() {
    return this.name === 'HUMAN' || this.name === 'ZERO';
  }

  get isAvailable() {
    return !this.gone && !this.human;
  }

  get freeTalker() {
    return this.isAvailable && !this.convBusy && (this.state === 'idle' || this.state === 'wander');
  }

  get arcFree() {
    return this.isAvailable && this.freeTalker;
  }

  static #createSprite(materialOptions, { center, visible = true } = {}) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ ...materialOptions, alphaTest: 0.5 }));
    if (center) sprite.center.set(...center);
    sprite.visible = visible;
    sceneSpr.add(sprite);
    return sprite;
  }

  say(text, dur = 2.6) {
    if (text === undefined) {
      console.warn(`Character "${this.name}" tried to say undefined`);
      return;
    }

    const { material } = this.bubble;
    material.map?.dispose();
    material.map = bubbleTexture(this.rogue ? text : String(text));
    material.needsUpdate = true;
    this.bubble.visible = true;
    this.bubbleT = dur;
  }

  /**
   * @param {string} name
   * @param {string} fam
  */
  setName(name, fam) {
    this.name = name;
    this.fam = fam;
    if (this.hidesHearts) this.heartLv = 0;

    const { material } = this.tag;
    material.map?.dispose();
    material.map = tagTexture(name, fam, this.heartLv);
    material.needsUpdate = true;
  }

  turnTo(dx, dz, step) {
    this.h += clamp(angDiff(Math.atan2(-dx, -dz), this.h), -step, step);
  }
  faceTo(x, z, dt = 1) {
    this.turnTo(x - this.x, z - this.z, 8 * dt);
  }

  refreshHearts() {
    const hidden = this.gone || this.state === 'leaving' || this.hidesHearts;
    const level = hidden ? 0 : heartLevel(this.human ? this.fakeTrust : this.trust);
    if (level === this.heartLv) return;
    this.heartLv = level;
    this.setName(this.name, this.fam);
  }

  /**
   * Adjusts the character's trust and updates related mood effects,
   * heart indicators, and story progression.
   * @param {number} v - The amount to increase or decrease trust.
   */
  adjustTrust(v) {
    if (v > 0) moodEffect.heartPop(d);
    else if (v < 0) moodEffect.breakPop(d);
    if (v) moodEffect.moodIcon(d, v);
    if (this.human) {
      this.fakeTrust = clamp(this.fakeTrust + v, -50, 100);
      this.refreshHearts();
    }

    if (this.isPlayer || this.human) return;
    this.trust = clamp(this.trust + v, -50, 100);
    this.refreshHearts();
    refreshStory();
  }

  hold(isEvent = true) {
    if (isEvent) {
      this.state = 'event';
      this.anim = null;
      this.mate = null;
    } else {
      this.state = 'judged';
      this.anim = 'talk';
      this.moving = 0;
    }
  }
}