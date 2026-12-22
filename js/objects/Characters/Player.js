import Character from './Character.js';

const GRAVITY = 16;
const MOVE_THRESHOLD = 0.1;

/**
 * Represents the player character and handles player movement,
 * jumping, and movement-related animation.
 * @extends Character
 */
export default class Player extends Character {
  /** @type {number} */
  RUN_SPEED = 10.6;

  /** @type {number} */
  WALK_SPEED = 4.4;

  /**
   * Creates a new player character.
   * @param {string} name - Character name.
   * @param {string} fam - Character family or group information.
   * @param {number} x - Initial X position.
   * @param {number} z - Initial Z position.
   */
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
   * Calculates the player's movement direction, speed, and next position.
   * @param {number} dt - Frame delta time in seconds.
   * @param {{mf: number, mr: number, ml: number, yaw: number}} moves - Movement input values.
   * @param {number} moves.mf - Forward movement input.
   * @param {number} moves.mr - Rightward movement input.
   * @param {number} moves.ml - Overall movement intensity.
   * @param {number} moves.yaw - Camera or movement rotation in radians.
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

  /**
   * Updates the player's vertical velocity and jump height using gravity.
   * Resets the jump height and vertical velocity when landing.
   * @param {number} dt - Frame delta time in seconds.
   */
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

  /**
   * Updates the player's movement animation, rotation, and movement interpolation.
   * @param {number} dt - Frame delta time in seconds.
   */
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