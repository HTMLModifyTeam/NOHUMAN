export default class FpsStats {
  constructor({ parent = document.body, interval = 500, id = 'fpsStats' } = {}) {
    this.interval = interval;
    this.windowStart = null;
    this.frameCount = 0;
    this.update = this.update.bind(this);

    this.element = document.createElement('div');
    this.element.id = id;
    this.element.setAttribute('aria-label', 'Frame rate and frame time');
    this.element.setAttribute('aria-live', 'off');
    this.element.textContent = '0FPS | dt 0ms';
    parent.append(this.element);
  }

  update(now = performance.now()) {
    if (this.windowStart === null) {
      this.windowStart = now;
      return;
    }

    this.frameCount += 1;
    const elapsed = now - this.windowStart;

    if (elapsed >= this.interval) {
      const fps = Math.round((this.frameCount * 1000) / elapsed);
      const dt = elapsed / this.frameCount;
      this.element.textContent = `${fps}FPS | dt ${dt.toFixed(1)}ms`;
      this.frameCount = 0;
      this.windowStart = now;
    }
  }
}