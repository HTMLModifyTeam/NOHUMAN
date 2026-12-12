import { Character } from './Character.js';

const GRAVITY = 16;
const MOVE_THRESHOLD = 0.1;

export default class Player extends Character {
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