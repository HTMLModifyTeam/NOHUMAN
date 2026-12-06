/**
 * Thrown when a shader id is requested that was never registered.
 * Extends Error so it carries a stack trace and works with instanceof checks.
 * (The original version referenced an undefined `id` variable.)
 */
class ShaderLoaderGetException extends Error {
  constructor(id) {
    super(`Cannot find shader "${id}".`);
    this.name = "ShaderLoaderGetException";
    this.id = id;
  }
}

/**
 * Thrown when a shader file could not be fetched.
 */
class ShaderLoaderLoadException extends Error {
  constructor(id, url, reason) {
    super(`Cannot load shader "${id}" from "${url}": ${reason}`);
    this.name = "ShaderLoaderLoadException";
    this.id = id;
    this.url = url;
  }
}

export default class ShaderLoader {
  /** Number of shaders finished loading. */
  loaded = 0;
  /** Number of shaders registered via add(). */
  toLoad = 0;
  /** Registered shaders keyed by id. */
  shaders = new Map();

  // Resolved once load() has completed; shared so onLoaded() can await it.
  #loadPromise = null;

  /**
   * Register a shader to be loaded.
   * @param {string} id   Unique identifier used with get().
   * @param {string} name URL / path of the shader file.
   */
  add(id, name) {
    // Re-adding an id would corrupt the counters, so reject duplicates.
    if (this.shaders.has(id)) throw new Error(`Shader "${id}" has already been added.`);

    this.toLoad++;
    this.shaders.set(id, { id, name, content: "", loaded: false });
  }

  /**
   * Fetch a single shader and store its source.
   * @param {{id: string, name: string, content: string, loaded: boolean}} shader
   */
  async #loadShader(shader) {
    let response;
    try {
      response = await fetch(shader.name);
    } catch (error) {
      throw new ShaderLoaderLoadException(shader.id, shader.name, error.message);
    }

    // fetch() does not reject on HTTP errors, so check explicitly.
    if (!response.ok) throw new ShaderLoaderLoadException(shader.id, shader.name, `HTTP ${response.status}`);

    shader.content = await response.text();
    shader.loaded = true;
    this.loaded++;
  }

  /**
   * Load all pending shaders in parallel (the original loaded them one by one).
   * Calling load() more than once returns the same promise.
   * @returns {Promise<void>}
   */
  load() {
    if (!this.#loadPromise) {
      const pending = [...this.shaders.values()].filter((s) => !s.loaded);
      this.#loadPromise = Promise.all(pending.map((s) => this.#loadShader(s)))
        .then(() => undefined)
        .catch((error) => {
          // Allow a retry after a failure.
          this.#loadPromise = null;
          throw error;
        });
    }
    return this.#loadPromise;
  }

  /**
   * Run `callback` once everything is loaded. Kept for backwards
   * compatibility; prefer `await loader.load()`.
   * @param {() => void} callback
   * @returns {Promise<void>}
   */
  onLoaded(callback) {
    // Already finished: invoke immediately, like the original.
    if (this.toLoad > 0 && this.loaded === this.toLoad) {
      callback();
      return Promise.resolve();
    }
    return this.load().then(callback);
  }

  /**
   * Get the source of a loaded shader.
   * @param {string} id
   * @returns {string}
   * @throws {ShaderLoaderGetException} If the id is unknown.
   */
  get(id) {
    const shader = this.shaders.get(id);
    if (!shader) throw new ShaderLoaderGetException(id);
    return shader.content;
  }
}