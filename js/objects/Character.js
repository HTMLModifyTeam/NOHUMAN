import * as THREE from 'three';
import { CITY, sceneSpr } from '../../main.js';
import bubbleTexture from '../textures/Bubble.js';
import { tagTexture } from '../textures/Tag.js';
import { R } from '../utils/Random.js';
import { angDiff, clamp } from '../utils/utils.js';
import DollFactory from './Doll.js';

const doll = new DollFactory();
const TAU = Math.PI * 2;
const GRAVITY = 16;
const MOVE_THRESHOLD = 0.1;

const heartLevel = v => v >= 35 ? 3 : v >= 20 ? 2 : v >= 8 ? 1 : 0;
const hidesHearts = name => name === 'HUMAN' || name === 'ZERO';

export class Character {
  constructor(name, fam, x, z) {
    this.name = name;
    this.fam = fam;
    this.doll = doll.create();

    this.x = x;
    this.y = 0;
    this.z = z;
    this.gy = CITY.heightAt(x, z) ?? 0;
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

    this.convBusy = null;

    this.tag = Character.#createSprite({ map: tagTexture(name, fam) });
    this.bubble = Character.#createSprite({}, { center: [0.5, 0], visible: false });

    doll.dress(this);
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
    if (hidesHearts(name)) this.heartLv = 0;

    const { material } = this.tag;
    material.map?.dispose();
    material.map = tagTexture(name, fam, this.heartLv);
    material.needsUpdate = true;
  }

  turnTo(dx, dz, step) {
    this.h += clamp(angDiff(Math.atan2(-dx, -dz), this.h), -step, step);
  }
  faceTo(x, z, dt) {
    this.turnTo(x - this.x, z - this.z, 8 * dt);
  }

  refreshHearts() {
    const hidden = this.gone || this.state === 'leaving' || hidesHearts(this.name);
    const level = hidden ? 0 : heartLevel(this.human ? this.fakeTrust : this.trust);
    if (level === this.heartLv) return;
    this.heartLv = level;
    this.setName(this.name, this.fam);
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

export class Player extends Character {
  RUN_SPEED = 10.6;
  WALK_SPEED = 4.4;

  constructor(name, fam, x, z) {
    super(name, fam, x, z);

    this.isPlayer = true;
    this.state = 'player';
    this.h = 0;
    this.animT = 0;

    this.infiniteJump = true;
    this.running = false;
    this.speed = 0;

    this.vx = 0;
    this.vy = 0;
    this.vz = 0;

    this.curX = 0;
    this.curZ = 0;

    this.sy = 0;
    this.cy = 0;

    this.moveLeft = 0;
  }

  /**
   * @param {number} dt - deltatime
   * @param {{mf, mr, ml, yaw}} moves 
  */
  updateMovement(dt, moves) {
    this.run = this.running && moves.ml > MOVE_THRESHOLD;
    this.speed = this.run ? this.RUN_SPEED : this.WALK_SPEED;
    this.moveLeft = moves.ml;

    this.sy = Math.sin(moves.yaw);
    this.cy = Math.cos(moves.yaw);

    this.vx = this.cy * moves.mr - this.sy * moves.mf;
    this.vz = -this.cy * moves.mf - this.sy * moves.mr;

    const step = this.speed * dt;
    this.curX = this.x + this.vx * step;
    this.curZ = this.z + this.vz * step;
  }

  updateJump(dt) {
    if (this.infiniteJump || (this.vy !== 0 || this.jump > 0)) {
      this.vy -= GRAVITY * dt;
      this.jump += this.vy * dt;
      if (this.jump <= 0) {
        this.jump = 0;
        this.vy = 0;
      }
    }
  }

  update(dt) {
    if (this.moveLeft > MOVE_THRESHOLD) {
      this.turnTo(this.vx, this.vz, 12 * dt);
      this.ph += dt * (4 + this.speed * this.moveLeft * 2.2);
      this.anim = null;
    }
    if (this.animT > 0) {
      this.animT -= dt;
      if (this.animT <= 0) this.anim = null;
    }
    this.mv += (this.moveLeft - this.mv) * Math.min(1, dt * 10);
  }
}