import * as THREE from 'three';
import ShaderLoader from './ShaderLoader.js';

const SHADER_PATHS = Object.freeze({
  base: 'shaders/vert/base.glsl',
  comp: 'shaders/frag/comp.glsl',
  down: 'shaders/frag/down.glsl',
});

export default class ShaderMaterials {
  compMat = null;
  downMat = null;

  #camera;
  #loader;
  #initPromise = null;

  constructor(camera, loader = new ShaderLoader()) {
    if (!camera) throw new Error('ShaderMaterials requires a camera.');
    this.#camera = camera;
    this.#loader = loader;

    for (const [id, path] of Object.entries(SHADER_PATHS)) {
      this.#loader.add(id, path);
    }
  }

  init() {
    this.#initPromise ??= this.#loader
      .load()
      .then(() => {
        this.compMat = this.#createCompMaterial();
        this.downMat = this.#createDownMaterial();
        return this;
      })
      .catch((error) => {
        this.#initPromise = null;
        throw error;
      });

    return this.#initPromise;
  }

  dispose() {
    this.compMat?.dispose();
    this.downMat?.dispose();
    this.compMat = null;
    this.downMat = null;
    this.#initPromise = null;
  }

  #createCompMaterial() {
    return new THREE.ShaderMaterial({
      uniforms: {
        tColor: { value: null },
        tDepth: { value: null },
        texel: { value: new THREE.Vector2() },
        s: { value: 2 },
        near: { value: this.#camera.near },
        far: { value: this.#camera.far },
        th: { value: new THREE.Vector2(0.045, 0.09) },
        tanH: { value: new THREE.Vector2(1, 1) },
        crease: { value: new THREE.Vector2(0.3, 0.5) },
      },
      vertexShader: this.#loader.get('base'),
      fragmentShader: this.#loader.get('comp'),
      depthFunc: THREE.AlwaysDepth,
    });
  }

  #createDownMaterial() {
    return new THREE.ShaderMaterial({
      uniforms: {
        tSrc: { value: null },
        outTexel: { value: new THREE.Vector2() },
      },
      vertexShader: this.#loader.get('base'),
      fragmentShader: this.#loader.get('down'),
      depthTest: false,
      depthWrite: false,
    });
  }
}