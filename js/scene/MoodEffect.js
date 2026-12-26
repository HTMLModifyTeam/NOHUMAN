import * as THREE from 'three';
import { Character } from '../objects/Characters/index.js';
import { textTex } from '../utils/CanvasUtils.js';
import { sceneSpr } from '../../main.js';

/**
 * @typedef {Object} Heart
 * @property {THREE.Sprite} sprite
 * @property {Character} d
 * @property {number} t
 * @property {number} big
 */

/**
 * @typedef {Object} BrokenHeart
 * @property {THREE.Sprite[]} sprites
 * @property {Character} d
 * @property {number} t
 */

/** Trust feedback: hearts and broken hearts above characters and in the chat window. */
export default class MoodEffects {
  static #MAX_DISTANCE = 28;
  static #TEXTURE_SIZE = 128;
  static #RENDER_ORDER = 10;
  static #HEART_LIFETIME = 1.4;
  static #HEART_SIDE_OFFSET = 0.75;
  static #BREAK_LIFETIME = 1.6;
  static #CRACK_DELAY = 0.35;
  static #ICON_DURATION_MS = 2600;
  static #CRACK = [[0, -24], [-7, -8], [6, 4], [-5, 18], [0, 34]];

  static #ICON_PATH = 'M50 88 C 10 60 0 35 18 20 C 32 8 46 14 50 26 C 54 14 68 8 82 20 C 100 35 90 60 50 88Z';

  static #HEART_ICON = `<svg viewBox="0 0 100 100"><path d="${MoodEffects.#ICON_PATH}" fill="#ff5a7a" stroke="#111" stroke-width="6"/><ellipse cx="32" cy="30" rx="7" ry="4.5" fill="rgba(255,255,255,.75)" transform="rotate(-35 32 30)"/></svg>`;

  static #BROKEN_ICON = MoodEffects.#halfIcon('l', 'mclL', 0) + MoodEffects.#halfIcon('r', 'mclR', 100, '<polyline points="50,26 44,40 55,52 45,68 50,88" fill="none" stroke="#111" stroke-width="5"/>');

  /** @type {THREE.Texture | null} */
  #heartTexture = null;

  /** @type {THREE.Texture[] | null} */
  #breakTextures = null;

  /** @type {Heart[]} */
  #hearts = [];

  /** @type {BrokenHeart[]} */
  #breaks = [];

  /** @type {number | undefined} */
  #iconTimer;

  /**
   * Shows a heart above a character, or restarts the one already showing.
   * @param {Character} d
   * @param {number} [big=1] Size multiplier.
   */
  heartPop(d, big = 1) {
    if ((GAME.phase !== 'play' && GAME.phase !== 'cine') || !this.#isVisible(d)) return;

    const existing = this.#hearts.find(h => h.d === d);
    if (existing) {
      existing.t = 0;
      existing.big = Math.max(existing.big || 1, big);
      return;
    }

    this.#heartTexture ??= MoodEffects.#createHeartTexture();
    this.#hearts.push({ sprite: this.#createSprite(this.#heartTexture), d, t: 0, big });
  }

  /**
   * Shows a breaking heart above a character, or restarts the one already showing.
   * @param {Character} d
   */
  breakPop(d) {
    if (GAME.phase !== 'play' || !this.#isVisible(d)) return;

    const existing = this.#breaks.find(h => h.d === d);
    if (existing) {
      existing.t = 0;
      return;
    }

    this.#breakTextures ??= [1, -1].map(side => MoodEffects.#createHalfTexture(side));
    this.#breaks.push({ sprites: this.#breakTextures.map(texture => this.#createSprite(texture)), d, t: 0 });
  }

  /**
   * @param {Character} d
   * @param {number} v Trust change. Positive shows a heart, otherwise a broken heart.
   */
  moodIcon(d, v) {
    if (dialog?.style.display !== 'block') return;
    if ($('dTag').querySelector('span')?.textContent !== d.name) return;

    let el = $('dMood');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dMood';
      dialog.querySelector('.card').append(el);
    }

    el.className = '';
    void el.offsetWidth;
    el.className = v > 0 ? 'up' : 'dn';
    el.innerHTML = v > 0 ? MoodEffects.#HEART_ICON : MoodEffects.#BROKEN_ICON;

    clearTimeout(this.#iconTimer);
    this.#iconTimer = setTimeout(() => {
      el.className = '';
      el.replaceChildren();
    }, MoodEffects.#ICON_DURATION_MS);
  }

  /**
   * Animates and expires hearts.
   * @param {number} dt Seconds since the last frame.
   */
  updateHearts(dt, yaw) {
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const offset = MoodEffects.#HEART_SIDE_OFFSET;

    for (let i = this.#hearts.length - 1; i >= 0; i--) {
      const h = this.#hearts[i];
      h.t += dt;
      const u = h.t / MoodEffects.#HEART_LIFETIME;

      if (u >= 1 || h.d.gone) {
        this.#removeSprite(h.sprite);
        this.#hearts.splice(i, 1);
        continue;
      }

      const grow = u < 0.15 ? u / 0.15 : 1;
      const pulse = 1 + Math.sin(h.t * 14) * 0.06 * (1 - u);
      const scale = 0.62 * (h.big || 1) * grow * pulse;

      h.sprite.scale.set(scale, scale, 1);
      h.sprite.position.set(h.d.x + rightX * offset, this.#heightOf(h.d) + 1.75 + u * 0.8, h.d.z + rightZ * offset);
      h.sprite.material.opacity = u < 0.7 ? 1 : 1 - (u - 0.7) / 0.3;
    }
  }

  /**
   * Animates and expires broken hearts.
   * @param {number} dt Seconds since the last frame.
   */
  updateBreaks(dt, yaw) {
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);
    const delay = MoodEffects.#CRACK_DELAY;
    const lifetime = MoodEffects.#BREAK_LIFETIME;

    for (let i = this.#breaks.length - 1; i >= 0; i--) {
      const h = this.#breaks[i];
      h.t += dt;
      const u = h.t / lifetime;

      if (u >= 1 || h.d.gone) {
        h.sprites.forEach(sprite => this.#removeSprite(sprite));
        this.#breaks.splice(i, 1);
        continue;
      }

      const base = this.#heightOf(h.d) + 2.35;
      const fall = Math.max(0, (h.t - delay) / (lifetime - delay));
      const scale = 0.9 * (h.t < 0.12 ? h.t / 0.12 : 1);
      const shake = h.t < delay ? Math.sin(h.t * 60) * 0.04 : 0;
      const opacity = u < 0.65 ? 1 : 1 - (u - 0.65) / 0.35;

      h.sprites.forEach((sprite, j) => {
        const side = j ? 1 : -1;
        const offset = side * (0.02 + fall * 0.28) + shake;

        sprite.scale.set(scale, scale, 1);
        sprite.material.rotation = -side * fall * 0.6;
        sprite.material.opacity = opacity;
        sprite.position.set(h.d.x + rightX * offset, base - fall * fall * 0.9, h.d.z + rightZ * offset);
      });
    }
  }

  /**
   * @param {Character} d
   * @returns {boolean}
   */
  #isVisible(d) {
    return Boolean(d) && !d.gone && !(distance(d, me) > MoodEffects.#MAX_DISTANCE);
  }

  /**
   * @param {Character} d
   * @returns {number}
   */
  #heightOf(d) {
    return (d.gy || 0) + (d.y || 0);
  }

  /**
   * @param {THREE.Texture} map
   * @returns {THREE.Sprite}
   */
  #createSprite(map) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map,
      transparent: true,
      depthTest: false
    }));
    sprite.renderOrder = MoodEffects.#RENDER_ORDER;
    sceneSpr.add(sprite);
    return sprite;
  }

  /** @param {THREE.Sprite} sprite */
  #removeSprite(sprite) {
    sceneSpr.remove(sprite);
    sprite.material.dispose();
  }

  /** @param {CanvasRenderingContext2D} g */
  static #traceHeart(g) {
    g.beginPath();
    g.moveTo(0, 34);
    g.bezierCurveTo(-58, -6, -40, -56, 0, -24);
    g.bezierCurveTo(40, -56, 58, -6, 0, 34);
    g.closePath();
  }

  /**
   * @param {CanvasRenderingContext2D} g
   * @param {string} fill
   */
  static #paintHeart(g, fill) {
    MoodEffects.#traceHeart(g);
    g.fillStyle = fill;
    g.fill();
    g.lineWidth = 9;
    g.strokeStyle = '#111';
    g.stroke();
  }

  /** @returns {THREE.Texture} */
  static #createHeartTexture() {
    const size = MoodEffects.#TEXTURE_SIZE;
    return textTex(size, size, g => {
      g.translate(64, 70);
      MoodEffects.#paintHeart(g, '#ff5a7a');
      g.fillStyle = 'rgba(255,255,255,.75)';
      g.beginPath();
      g.ellipse(-20, -22, 9, 6, -0.6, 0, TAU);
      g.fill();
    });
  }

  /**
   * @param {1 | -1} side 1 for the left half, -1 for the right half.
   * @returns {THREE.Texture}
   */
  static #createHalfTexture(side) {
    const size = MoodEffects.#TEXTURE_SIZE;
    const crack = MoodEffects.#CRACK;
    return textTex(size, size, g => {
      g.translate(64, 70);
      g.save();
      g.beginPath();
      g.moveTo(0, -70);
      for (const [x, y] of crack) g.lineTo(x, y);
      g.lineTo(0, 60);
      g.lineTo(side * -80, 60);
      g.lineTo(side * -80, -70);
      g.closePath();
      g.clip();
      MoodEffects.#paintHeart(g, '#7d8ea3');
      g.restore();

      g.beginPath();
      g.moveTo(...crack[0]);
      for (const [x, y] of crack) g.lineTo(x, y);
      g.lineWidth = 7;
      g.strokeStyle = '#111';
      g.stroke();
    });
  }

  /**
   * @param {string} className
   * @param {string} clipId
   * @param {number} edgeX
   * @param {string} [extra='']
   * @returns {string}
   */
  static #halfIcon(className, clipId, edgeX, extra = '') {
    return `<svg class="${className}" viewBox="0 0 100 100"><clipPath id="${clipId}"><polygon points="${edgeX},0 50,0 50,26 44,40 55,52 45,68 50,100 ${edgeX},100"/></clipPath><path d="${MoodEffects.#ICON_PATH}" clip-path="url(#${clipId})" fill="#7d8ea3" stroke="#111" stroke-width="6"/>${extra}</svg>`;
  }
}