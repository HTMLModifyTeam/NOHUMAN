import { board, camera } from '../../main.js';
import { distance } from '../utils/MathUtils.js';
import * as THREE from 'three';
import { CITY_TX as CTX } from '../data/city_tx.js';
import { AREA_TX as TXA } from '../data/TX.js';
import { secCam } from '../objects/Basics.js';
import boardTexture from '../textures/Board.js';
import { box, cyl, sceneGeo } from '../utils/GeoUtils.js';
import { bench, chair, crowns, ob, hedge, plane } from './objects.js';
import { mat } from '../data/Materials.js';
import { textTex } from '../utils/CanvasUtils.js';

const TILE = 2;
const SIZE = 60;
const LEVEL = 1.6;
const COUNT = SIZE * SIZE;
const HALF = (SIZE * TILE) / 2;
const ZONE_LIMIT = 54;
const MAX_STEP = 0.45;
const TRACE_STEP = 0.18;
const WALL = 3.2;
const ROOF = 3.2;
const SKYWAY_Z0 = -46;
const SKYWAY_Z1 = -42;
const HUB = {
  x: 0,
  z: 11
};
const BODY = 0.3;
const KINDS = ['plaza', 'cafe', 'alley', 'bar', 'harbor', 'skydeck', 'server_garden'];
const FIXED_SLOTS = [{ x: -24, z: -40 }, { x: 16, z: -40 }];
const OUTER_SLOTS = [{ x: -42, z: 0 }, { x: 42, z: 0 }, { x: -32, z: 40 }, { x: 32, z: 40 }, { x: 0, z: 42 }];
const STREET_RECTS = [
  [-2, -26, 2, -16],
  [-2, 16, 2, 28],
  [-28, -2, -22, 2],
  [22, -2, 28, 2],
  [-28, -28, 28, -24],
  [-28, 24, 28, 28],
  [-28, -24, -24, 24],
  [24, -24, 28, 24]
];
const VENUES = {
  cafe: [4, 4, 2.2],
  bar: [2, 8, 1.1]
};
const CHAIR_OFFSETS = [
  [1.35, 0, Math.PI / 2],
  [-1.35, 0, -Math.PI / 2],
  [0, 1.35, 0],
  [0, -1.35, Math.PI]
];
const RECIPES = {
  plaza: ['planter', 'lamp', 'bench', 'hedge'],
  cafe: ['umbrella', 'planter', 'umbrella', 'bench'],
  bar: ['table', 'speaker', 'table', 'capacitors'],
  harbor: ['pallet', 'forklift', 'container', 'pallet'],
  skydeck: ['antenna', 'solar', 'antenna', 'solar', 'viewer', 'windsock', 'bench', 'ac'],
  server_garden: ['rack', 'hedge', 'rack', 'fan'],
  alley: ['ac', 'bins', 'crates', 'pipes', 'vending']
};
const DRESSING_HEIGHTS = {
  antenna: 4.2,
  rack: 2.85,
  planter: 4,
  hedge: 1.2,
  lamp: 3.65,
  umbrella: 2.95,
  speaker: 2.2,
  container: 2.8,
  pipes: 2.7,
  vending: 2.2,
  windsock: 3.6,
  ac: 1.5
};
const SKYDECK_EQUIPMENT = [
  'antenna',
  'solar',
  'solar',
  'antenna',
  'windsock',
  'solar',
  'viewer',
  'bench',
  'ac',
  'antenna',
  'solar'
];
const ZONE_COLORS = new Map([
  ['plaza', '#E6EAEC'],
  ['cafe', '#DFE3E2'],
  ['alley', '#6B747C'],
  ['bar', '#53616D'],
  ['harbor', '#CCDDE1'],
  ['skydeck', '#D7E6E8'],
  ['server_garden', '#D3E0E2']
]);
const ZONE_MARKS = new Map([
  [
    'bar',
    (g, PX, PL, p) => {
      g.fillStyle = '#71909B';
      g.fillRect(PX(p.x - 0.04), PX(p.z - 0.8), PL(0.06), PL(1.6));
    }
  ],
  [
    'harbor',
    (g, PX, PL, p) => {
      g.strokeStyle = '#FFFFFF';
      g.lineWidth = PL(0.04);
      g.strokeRect(PX(p.x - 0.85), PX(p.z - 0.85), PL(1.7), PL(1.7));
    }
  ],
  [
    'server_garden',
    (g, PX, PL, p) => {
      g.fillStyle = '#9DBEC7';
      g.fillRect(PX(p.x - 0.7), PX(p.z - 0.04), PL(1.4), PL(0.08));
    }
  ],
  [
    'cafe',
    (g, PX, PL, p) => {
      g.fillStyle = 'rgba(45,65,70,.12)';
      g.fillRect(PX(p.x - 0.98), PX(p.z - 0.95), PL(1.96), PL(0.035));
      g.fillRect(PX(p.x - 0.98), PX(p.z), PL(1.96), PL(0.035));
    }
  ]
]);
const EPS = 0.002;
const EDGE = 56;
const LOD_DISTANCE = 25;
const SIGN_ASPECT = 332 / 512;
const SIGN_FRAME = 0.12;
const SIGN_THICKNESS = 0.12;
const SIGN_DUPLICATE_RADIUS = 14;
const HIDDEN = 0;
const VISIBLE = 1;
const DETACHED = 2;
const NEIGHBORS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const COLORS = {
  white: 0xf1f4f5,
  grey: 0xa9b7be,
  dark: 0x465760,
  cyan: 0x8ed6e0,
  floor: 0xd6e6e9,
  water: 0x548fad,
  red: 0xe0392b
};
const ACCENT = 0xae9279;
const UP = new THREE.Vector3(0, 1, 0);
const CROSSWALKS = [
  [0, -25, 0],
  [0, 25, 0],
  [-25, 0, Math.PI / 2],
  [25, 0, Math.PI / 2]
];
const BODY_RING = [
  [BODY, 0],
  [-BODY, 0],
  [0, BODY],
  [0, -BODY],
  [0.21, 0.21],
  [0.21, -0.21],
  [-0.21, 0.21],
  [-0.21, -0.21]
];
const SKYLINE_OFFSET = EDGE + 5;

export default class City {
  static COLORS = COLORS;
  static instance = null;

  seed;
  #random;

  tiles = Array.from({ length: COUNT }, () => ({ type: 'blocked', h: 0, zone: 'street', solid: 0 }));
  zones = [this.#createPark()];
  props = [];
  stairs = [];
  seats = [];
  spots = {};
  rogueSpots = {};

  #circles = [];
  #graph = [];

  #component = new Int32Array(COUNT);
  #hub = -1;

  #cellCache = new Map();
  #routeCache = new Map();

  skyway;
  #jets = [];
  #flickers = [];
  #lod = [];
  #placed = [];
  #signs;

  constructor(seed = 0) {
    this.seed = Number(seed) >>> 0;
    this.#random = this.#rng(this.seed);
    this.#carveHub();
    this.#placeZones();
    this.#connectGates();
    this.#buildRooftops();
    this.skyway = this.#buildSkyway();
    this.zones.slice(1).forEach(zone => this.#furnishZone(zone));
    this.#seatFountains();
    this.#dressZones();
    this.#furnishStreets();
    this.#rebuild();
    this.#discardIslands();
    this.#placeInfill();
    this.#rebuild();
    this.#refreshSpots();
  }

  heightAt = (x, z) => {
    const t = this.tiles[this.#idAt(x, z)];
    if (!t || t.type === 'blocked') return null;
    if (t.type !== 'ramp') return t.h;
    const z0 = this.#snap(z + HALF) - HALF;
    return t.h0 + (t.h1 - t.h0) * (1 - (z - z0) / TILE);
  };

  lineClear = (a, b, obstacles = true) => {
    let h = this.heightAt(a.x, a.z);
    if (h === null) return false;
    const count = Math.max(1, Math.ceil(distance(a, b) / TRACE_STEP));
    let px = a.x;
    let pz = a.z;
    for (let k = 1; k <= count; ++k) {
      const u = k / count;
      const x = a.x + (b.x - a.x) * u;
      const z = a.z + (b.z - a.z) * u;
      const next = this.heightAt(x, z);
      if (next === null || Math.abs(next - h) > MAX_STEP || (obstacles && !this.#circleClear(x, z))) return false;
      if (k > 1 && !(this.#cornerClear(px, z, h, next) && this.#cornerClear(x, pz, h, next))) return false;
      h = next;
      px = x;
      pz = z;
    }
    return true;
  };

  #cornerClear(x, z, from, to) {
    const h = this.heightAt(x, z);
    return h !== null && Math.abs(h - from) <= MAX_STEP && Math.abs(h - to) <= MAX_STEP;
  }

  roomy = (x, z) => {
    const h = this.heightAt(x, z);
    if (h === null) return false;
    for (const [ox, oz] of BODY_RING) {
      const s = this.heightAt(x + ox, z + oz);
      if (s === null || s - h > MAX_STEP) return false;
    }
    return true;
  };

  wideClear = (a, b) => {
    if (!this.lineClear(a, b)) return false;
    const n = Math.max(1, Math.ceil(distance(a, b) / 0.25));
    for (let k = 1; k < n; ++k) {
      const u = k / n;
      if (!this.roomy(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u)) return false;
    }
    return true;
  };

  nearest = p => {
    const i = this.#idAt(p.x, p.z);
    if (i >= 0 && this.tiles[i].type !== 'blocked') {
      if (this.#graph[i].length && this.#component[i] === this.#hub && this.#circleClear(p.x, p.z))
        return { x: p.x, z: p.z, y: this.heightAt(p.x, p.z) };
      if (this.#circleClear(p.x, p.z, 0.33) && this.#anchor(p) >= 0) return { x: p.x, z: p.z, y: this.heightAt(p.x, p.z) };
    }
    let best = -1;
    let score = Infinity;
    for (let j = 0; j < COUNT; ++j)
      if (this.#graph[j].length && this.#component[j] === this.#hub) {
        const d = distance(this.#point(j), p);
        if (d < score) {
          score = d;
          best = j;
        }
      }
    const a = best >= 0 ? this.#point(best) : { x: HUB.x, z: HUB.z };
    return { ...a, y: this.heightAt(a.x, a.z) };
  };

  findPath = (from, to) => {
    const rawStart = this.#idAt(from.x, from.z);
    const rawGoal = this.#idAt(to.x, to.z);
    if (rawStart < 0 || rawGoal < 0 || this.tiles[rawStart].type === 'blocked' || this.tiles[rawGoal].type === 'blocked')
      return [];
    if (this.lineClear(from, to)) return [{ x: to.x, z: to.z }];
    const start = this.#anchor(from);
    const goal = this.#anchor(to);
    if (start < 0 || goal < 0) return [];
    const key = start * COUNT + goal;
    let route = this.#routeCache.get(key);
    if (!route) {
      const raw = this.#searchRoute(start, goal);
      if (!raw) return [];
      route = this.#smoothRoute(raw);
      if (this.#routeCache.size > 2048) this.#routeCache.clear();
      this.#routeCache.set(key, route);
    }
    const result = route.map(p => ({ ...p }));
    if (result.length && this.lineClear(from, result[0]))
      while (result.length > 1 && this.wideClear(from, result[1])) result.shift();
    if (result.length && this.lineClear(result.at(-1), to)) result.push({ x: to.x, z: to.z });
    return result;
  };

  move = (pos, nx, nz, body = false) => {
    const origin = this.heightAt(pos.x, pos.z) === null ? this.nearest(pos) : pos;
    const originHeight = this.heightAt(origin.x, origin.z);
    const free = body && this.roomy(origin.x, origin.z);
    const attempt = (x, z) => {
      if (!this.lineClear(origin, { x, z }, false)) return null;
      const y = this.heightAt(x, z);
      return Math.abs(originHeight - y) <= MAX_STEP && (!free || this.roomy(x, z)) ? { x, z, y } : null;
    };
    return attempt(nx, nz) || attempt(nx, origin.z) || attempt(origin.x, nz) || { x: origin.x, z: origin.z, y: originHeight };
  };

  areaOf = (x, z) => {
    const i = this.#idAt(x, z);
    return i >= 0 ? this.tiles[i].zone : 'street';
  };

  pathLen = (from, to) => {
    const p = this.findPath(from, to);
    if (!p.length) return Infinity;
    return p.reduce((a, b, i) => a + distance(i ? p[i - 1] : from, b), 0);
  };

  camClear = (x, y, z) => {
    const i = this.#idAt(x, z);
    if (i < 0) return false;
    const t = this.tiles[i];
    return t.type === 'blocked' ? y >= (t.solid || 0) + 0.3 : y >= this.heightAt(x, z) + 0.3;
  };

  randIn = zoneId => {
    const cells = this.#walkableCells(zoneId);
    if (!cells.length) return this.nearest(HUB);
    const p = this.#point(this.#pick(cells));
    return { ...p, y: this.heightAt(p.x, p.z) };
  };

  pickZone = () => {
    return this.#random() < 0.36 ? 'park' : this.zones[1 + Math.floor(this.#random() * (this.zones.length - 1))].id;
  };

  setObstacles = list => {
    this.#circles.length = 0;
    for (const o of list) this.#circles.push(o);
    this.#rebuild();
    this.#refreshSpots();
  };

  sealZone = id => {
    const zone = this.zones.find(o => o.id === id);
    if (!zone || id === 'park' || zone.sealed) return false;
    zone.sealed = true;
    for (let i = 0; i < COUNT; ++i)
      if (this.tiles[i].zone === id && this.tiles[i].type !== 'blocked')
        this.tiles[i] = { ...this.tiles[i], type: 'blocked', solid: (this.tiles[i].h || 0) + 0.15, sealed: true };
    this.#rebuild();
    this.#refreshSpots();
    return true;
  };

  paint = (g, S, PX, PL) => {
    this.tiles.forEach((t, i) => {
      if (t.zone === 'park' || (t.type === 'blocked' && !t.prop) || t.h > 0) return;
      const p = this.#point(i);
      g.fillStyle = (t.zone !== 'street' && ZONE_COLORS.get(t.zone)) || S.walk;
      g.fillRect(PX(p.x - 1), PX(p.z - 1), PL(2) + 1, PL(2) + 1);
      g.strokeStyle = 'rgba(10,32,40,.09)';
      g.lineWidth = 1;
      g.strokeRect(PX(p.x - 1), PX(p.z - 1), PL(2), PL(2));
      if (t.zone === 'street' && i % 3 === 0) {
        g.fillStyle = '#B4D6DB';
        g.fillRect(PX(p.x - 0.35), PX(p.z - 0.04), PL(0.7), PL(0.08));
      }
      ZONE_MARKS.get(t.zone)?.(g, PX, PL, p);
    });
  };

  #rng(seed) {
    let n = seed >>> 0;
    return () => {
      n += 0x6d2b79f5;
      let t = n;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  #snap(v) {
    return Math.floor(v / TILE) * TILE;
  }

  #idAt(x, z) {
    return x < -HALF || z < -HALF || x >= HALF || z >= HALF
      ? -1
      : Math.floor((z + HALF) / TILE) * SIZE + Math.floor((x + HALF) / TILE);
  }

  #point(i) {
    return { x: (i % SIZE) * TILE - HALF + 1, z: Math.floor(i / SIZE) * TILE - HALF + 1 };
  }

  #neighbors(i) {
    const list = [];
    if (i % SIZE > 0) list.push(i - 1);
    if (i % SIZE < SIZE - 1) list.push(i + 1);
    if (i >= SIZE) list.push(i - SIZE);
    if (i < COUNT - SIZE) list.push(i + SIZE);
    return list;
  }

  #createPark() {
    return { id: 'park', kind: 'park', x0: -22, z0: -16, x1: 22, z1: 16, x: 0, z: 0, gate: { x: 0, z: 15 }, gateSide: 'S' };
  }

  #integer(a, b) {
    return a + Math.floor(this.#random() * (b - a + 1));
  }

  #shuffle(list) {
    for (let i = list.length - 1; i > 0; --i) {
      const j = this.#integer(0, i);
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  #pick(a) {
    return a[Math.floor(this.#random() * a.length)];
  }

  #rect(x0, z0, x1, z1, h = 0, zone = 'street', type = 'floor') {
    for (let z = z0; z < z1; z += TILE)
      for (let x = x0; x < x1; x += TILE) {
        const i = this.#idAt(x + 1, z + 1);
        if (i >= 0) this.tiles[i] = { type, h, zone, solid: type === 'blocked' ? WALL : h };
      }
  }

  #paveCell(i) {
    const p = this.#point(i);
    this.#rect(p.x - 1, p.z - 1, p.x + 1, p.z + 1);
  }

  #carveHub() {
    this.#rect(-22, -16, 22, 16, 0, 'park');
    for (const [x0, z0, x1, z1] of STREET_RECTS) this.#rect(x0, z0, x1, z1);
  }

  #placeZones() {
    const slots = [...FIXED_SLOTS, ...this.#shuffle([...OUTER_SLOTS])];
    const chosen = this.#shuffle([...KINDS]);
    chosen.forEach((kind, n) => {
      const slot = slots[n];
      const w = this.#integer(9, 11) * 2;
      const d = n < 2 ? 24 : this.#integer(9, 12) * 2;
      const x = slot.x + this.#integer(-1, 1) * 2;
      const z = n < 2 ? -40 : slot.z + this.#integer(-1, 1) * 2;
      const gateSide = ['S', 'E', 'W'][this.#integer(0, 2)];
      const x0 = Math.max(-ZONE_LIMIT, this.#snap(x - w / 2));
      const x1 = Math.min(ZONE_LIMIT, this.#snap(x + w / 2));
      const z0 = Math.max(-ZONE_LIMIT, this.#snap(z - d / 2));
      const z1 = Math.min(ZONE_LIMIT, this.#snap(z + d / 2));
      const zone = {
        id: kind,
        kind,
        x: (x0 + x1) / 2,
        z: (z0 + z1) / 2,
        x0,
        x1,
        z0,
        z1,
        gateSide,
        rooftop: n < 2 || kind === 'skydeck' || kind === 'alley' || kind === 'harbor',
        gate: gateSide === 'S' ? { x: this.#snap(x) + 1, z: z1 - 1 } : { x: gateSide === 'E' ? x1 - 1 : x0 + 1, z: z1 - 3 }
      };
      this.zones.push(zone);
      this.#rect(zone.x0, zone.z0, zone.x1, zone.z1, 0, zone.id);
    });
  }

  #findStreetRoute(start) {
    const prev = new Int32Array(COUNT).fill(-2);
    const queue = [start];
    prev[start] = -1;
    for (let q = 0; q < queue.length; ++q) {
      const i = queue[q];
      if (this.tiles[i].type === 'floor' && this.tiles[i].zone === 'street') {
        const route = [];
        for (let k = i; k >= 0; k = prev[k]) route.push(k);
        return route;
      }
      for (const j of this.#neighbors(i)) {
        if (prev[j] !== -2) continue;
        const a = this.#point(j);
        if (Math.abs(a.x) > 55 || Math.abs(a.z) > 55 || (Math.abs(a.x) < 23 && Math.abs(a.z) < 19)) continue;
        if (this.tiles[j].zone !== 'street') continue;
        prev[j] = i;
        queue.push(j);
      }
    }
    return [];
  }

  #connectGates() {
    for (const zone of this.zones.slice(1)) {
      const { gate, gateSide } = zone;
      const start = this.#idAt(gate.x + (gateSide === 'E' ? 2 : gateSide === 'W' ? -2 : 0), gate.z + (gateSide === 'S' ? 2 : 0));
      for (const i of this.#findStreetRoute(start)) if (this.tiles[i].zone !== zone.id) this.#paveCell(i);
    }
  }

  #rampRun(x0, zEnd, height, zone) {
    const runs = Math.round(height / LEVEL);
    const zStart = zEnd + runs * 2;
    for (let k = 0; k < runs; ++k)
      for (let dx = 0; dx < 4; dx += TILE) {
        const i = this.#idAt(x0 + dx + 1, zStart - (k + 1) * 2 + 1);
        if (i < 0) continue;
        this.tiles[i] = {
          type: 'ramp',
          h: k * LEVEL,
          h0: k * LEVEL,
          h1: (k + 1) * LEVEL,
          dir: 'N',
          zone,
          solid: (k + 1) * LEVEL
        };
      }
    this.stairs.push({ x0, x1: x0 + 4, z0: zEnd, z1: zStart, h0: 0, h1: height, zone });
  }

  #buildRooftops() {
    this.zones.forEach((zone, index) => {
      if (index === 0 || !zone.rooftop) return;
      const linked = index < 3;
      const height =
        zone.kind === 'skydeck' && this.#random() < 0.5 ? 4.8 : zone.kind === 'harbor' ? LEVEL * this.#integer(1, 3) : ROOF;
      const rear = zone.z0 + 8;
      this.#rect(zone.x0, zone.z0, zone.x1, rear, height, zone.id);
      if (linked) this.#rect(zone.x0, zone.z0, zone.x1, SKYWAY_Z1, ROOF, zone.id);
      const end = linked ? SKYWAY_Z1 : rear;
      const deckHeight = linked ? ROOF : height;
      this.#rampRun(this.#snap(zone.x) - 2, end, deckHeight, zone.id);
      zone.stair = this.stairs.at(-1);
      zone.deckHeight = deckHeight;
    });
  }

  #buildSkyway() {
    const west = this.zones[1];
    const east = this.zones[2];
    this.#rect(west.x1, SKYWAY_Z0, east.x0, SKYWAY_Z1, ROOF, 'street');
    return { x0: west.x0, x1: east.x1, z0: SKYWAY_Z0, z1: SKYWAY_Z1, h: ROOF, zones: [west.id, east.id] };
  }

  #blockedProp(zone, kind, x0, z0, w, d, h) {
    x0 = this.#snap(x0);
    z0 = this.#snap(z0);
    const cells = [];
    for (let z = z0; z < z0 + d; z += TILE)
      for (let x = x0; x < x0 + w; x += TILE) {
        const i = this.#idAt(x + 1, z + 1);
        if (i < 0) return;
        const t = this.tiles[i];
        if (t.type !== 'floor' || t.h !== 0 || t.zone !== zone.id) return;
        if (distance({ x: x + 1, z: z + 1 }, zone.gate) < 4) return;
        if (this.stairs.some(r => x + 1 >= r.x0 - 1 && x + 1 <= r.x1 + 1 && z + 1 >= r.z1 && z + 1 <= r.z1 + 3)) return;
        cells.push(i);
      }
    for (const i of cells) this.tiles[i] = { type: 'blocked', h: 0, zone: zone.id, solid: h, prop: kind };
    const prop = { kind, zone: zone.id, x: x0 + w / 2, z: z0 + d / 2, w, d, h };
    this.props.push(prop);
    return prop;
  }

  #furnishZone(zone) {
    const feature = (kind, w, d, h) => {
      const first = this.#blockedProp(zone, kind, zone.x0 + 2, zone.z1 - 8, w, d, h);
      if (first) return first;
      for (let pz = zone.z1 - d - 2; pz >= zone.z0; pz -= TILE)
        for (let px = zone.x0 + 2; px <= zone.x1 - w; px += TILE) {
          const placed = this.#blockedProp(zone, kind, px, pz, w, d, h);
          if (placed) return placed;
        }
      throw new Error(`No space for ${kind} in seed ${this.seed}`);
    };
    switch (zone.kind) {
      case 'plaza':
        feature('fountain', 4, 4, 0.8);
        break;
      case 'cafe': {
        feature('cafe', ...VENUES.cafe);
        const tables = [feature('lowtable', 2, 2, 0.75), feature('lowtable', 2, 2, 0.75)];
        for (const table of tables)
          for (const [dx, dz, heading] of CHAIR_OFFSETS) {
            const sx = table.x + dx;
            const sz = table.z + dz;
            if (this.heightAt(sx, sz) === 0 && !this.seats.some(s => Math.hypot(s.x - sx, s.z - sz) < 0.7))
              this.seats.push({ x: sx, z: sz, h: heading, chair: true, y: 0, zone: zone.id });
          }
        break;
      }
      case 'bar': {
        const venue = feature('bar', ...VENUES.bar);
        const side = venue.x < zone.x ? 1 : -1;
        for (let k = 0; k < 6; k++)
          this.seats.push({
            x: venue.x + side * 1.6,
            z: venue.z - 3 + k * 1.2,
            h: (side * Math.PI) / 2,
            chair: true,
            stool: true,
            y: 0,
            zone: zone.id
          });
        this.#blockedProp(zone, 'table', zone.x1 - 6, zone.z1 - 8, 2, 2, 1.1);
        break;
      }
      case 'alley':
        feature('vending', 2, 4, 2);
        this.#blockedProp(zone, 'alleywall', zone.x1 - 2, zone.z1 - 10, 2, 6, 5);
        for (let pz = zone.z0; pz < zone.z1; pz += TILE)
          for (const px of [zone.x0, zone.x1 - 2]) this.#blockedProp(zone, 'alleyFacade', px, pz, 2, 2, 5.5);
        break;
      case 'harbor':
        feature('water', 4, 4, 0);
        feature('crane', 2, 2, 7);
        break;
      case 'server_garden':
        for (let j = 0; j < 3; ++j) this.#blockedProp(zone, 'servers', zone.x0 + 2 + j * 6, zone.z1 - 10, 2, 6, 2.4);
        break;
    }
  }

  #seatFountains() {
    for (const p of this.props.filter(prop => prop.kind === 'fountain')) {
      const zone = this.zones.find(z => z.id === p.zone);
      const z = zone.z1 - 2.2;
      for (const dx of [-3.4, 3.4]) {
        const x = p.x + dx;
        if (this.heightAt(x, z) === 0) this.seats.push({ x, z, h: 0, zone: p.zone });
      }
    }
  }

  #occupy(zone, kind, i, x, z, h) {
    const t = this.tiles[i];
    this.tiles[i] = { ...t, type: 'blocked', solid: t.h + h, prop: kind };
    this.props.push({ kind, zone: zone.id, x, z, w: 1.6, d: 1.6, h, y: t.h, dressing: true });
  }

  #tryDress(zone, kind, x, z, h) {
    const i = this.#idAt(x, z);
    const t = this.tiles[i];
    if (!t || t.type !== 'floor' || t.zone !== zone.id) return false;
    if (distance({ x, z }, zone.gate) < 3.5 || this.seats.some(s => distance(s, { x, z }) < 2.2)) return false;
    if (this.stairs.some(r => x > r.x0 - 2 && x < r.x1 + 2 && z > r.z0 - 2 && z < r.z1 + 3)) return false;
    if (this.#neighbors(i).some(j => this.tiles[j].type !== 'floor' || this.tiles[j].h !== t.h)) return false;
    if (t.h > 0 && z > SKYWAY_Z0 - 1 && z < SKYWAY_Z1 + 1) return false;
    this.#occupy(zone, kind, i, x, z, h);
    return true;
  }

  #dressSkydeckStrip(zone) {
    let k = 0;
    for (let x = zone.x0 + 1; x < zone.x1; x += TILE) {
      const z = zone.z0 + 1;
      const i = this.#idAt(x, z);
      const t = this.tiles[i];
      if (t.type !== 'floor' || t.h < 1) continue;
      const kind = SKYDECK_EQUIPMENT[k++ % SKYDECK_EQUIPMENT.length];
      this.#occupy(zone, kind, i, x, z, kind === 'antenna' ? 4.2 : kind === 'windsock' ? 3.6 : 1.6);
    }
  }

  #dressZones() {
    for (const zone of this.zones.slice(1)) {
      const recipe = RECIPES[zone.kind];
      let n = 0;
      for (let z = zone.z1 - 3; z > zone.z0 + 1; z -= 4)
        for (let x = zone.x0 + 3; x < zone.x1 - 1; x += 4) {
          if (zone.kind === 'skydeck' && (this.heightAt(x, z) || 0) > 0) continue;
          const kind = recipe[n % recipe.length];
          if (this.#tryDress(zone, kind, x, z, DRESSING_HEIGHTS[kind] || 1.4)) n++;
        }
      if (zone.kind === 'skydeck') this.#dressSkydeckStrip(zone);
    }
  }

  #furnishStreets() {
    for (let z = -25; z <= 25; z += 10)
      for (const x of [-27, 27]) {
        const t = this.tiles[this.#idAt(x, z)];
        if (t?.type !== 'floor' || t.zone !== 'street' || t.h !== 0) continue;
        const px = x + (x < 0 ? -2 : 2);
        const outer = this.tiles[this.#idAt(px, z)];
        if (outer?.type !== 'blocked' || outer.prop || outer.solid !== 0) continue;
        outer.prop = 'streetPlanter';
        outer.solid = 4.5;
        this.props.push({
          kind: z % 20 === -5 ? 'streetTree' : 'streetLamp',
          zone: 'street',
          x: px,
          z,
          w: 1.5,
          d: 1.5,
          h: 4,
          y: 0,
          dressing: true
        });
      }
  }

  #circleClear(x, z, pad = 0.35) {
    return this.#circles.every(o => Math.hypot(x - o.x, z - o.z) >= o.r + pad);
  }

  #linkTile(i) {
    const a = this.#point(i);
    const col = i % SIZE;
    const row = Math.floor(i / SIZE);
    const adjacent = this.#neighbors(i);
    for (const dx of [-1, 1])
      for (const dz of [-1, 1]) {
        const x = col + dx;
        const z = row + dz;
        if (x >= 0 && x < SIZE && z >= 0 && z < SIZE) adjacent.push(z * SIZE + x);
      }
    for (const j of adjacent) {
      if (this.tiles[j].type === 'blocked') continue;
      const b = this.#point(j);
      const mx = (a.x + b.x) / 2;
      const mz = (a.z + b.z) / 2;
      const ex = (b.x - a.x) * 0.0001;
      const ez = (b.z - a.z) * 0.0001;
      const ah = this.heightAt(mx - ex, mz - ez);
      const bh = this.heightAt(mx + ex, mz + ez);
      if (ah !== null && bh !== null && Math.abs(ah - bh) <= MAX_STEP && this.lineClear(a, b)) this.#graph[i].push(j);
    }
  }

  #labelComponents() {
    this.#component = new Int32Array(COUNT).fill(-1);
    let c = 0;
    for (let i = 0; i < COUNT; ++i) {
      if (this.tiles[i].type === 'blocked' || this.#component[i] >= 0) continue;
      const p = this.#point(i);
      if (!this.#circleClear(p.x, p.z)) continue;
      const queue = [i];
      this.#component[i] = c;
      for (let k = 0; k < queue.length; ++k)
        for (const j of this.#graph[queue[k]])
          if (this.#component[j] < 0) {
            this.#component[j] = c;
            queue.push(j);
          }
      ++c;
    }
  }

  #rebuild() {
    this.#graph = Array.from({ length: COUNT }, () => []);
    this.#routeCache.clear();
    this.#cellCache = new Map();
    for (let i = 0; i < COUNT; ++i) {
      if (this.tiles[i].type === 'blocked') continue;
      const p = this.#point(i);
      if (this.#circleClear(p.x, p.z)) this.#linkTile(i);
    }
    this.#labelComponents();
    this.#hub = this.#component[this.#idAt(HUB.x, HUB.z)];
  }

  #discardIslands() {
    for (let i = 0; i < COUNT; ++i)
      if (this.tiles[i].type !== 'blocked' && this.#component[i] !== this.#hub)
        this.tiles[i] = { ...this.tiles[i], type: 'blocked', solid: 0.15, unused: true };
  }

  #placeInfill() {
    for (let z = -52; z <= 46; z += 8)
      for (let x = -52; x <= 46; x += 8) {
        if ((Math.abs(x) < 24 && Math.abs(z) < 20) || (x < 8 && x + 6 > -8 && z >= 16 && z < 32) || this.#random() > 0.62)
          continue;
        const cells = [];
        for (let dz = 0; dz < 6; dz += TILE)
          for (let dx = 0; dx < 6; dx += TILE) {
            const i = this.#idAt(x + dx + 1, z + dz + 1);
            const t = this.tiles[i];
            if (t.type === 'blocked' && !t.prop && !t.unused && t.solid === 0) cells.push(i);
          }
        if (cells.length !== 9) continue;
        const h = this.#integer(3, 7) * LEVEL;
        for (const i of cells) this.tiles[i].solid = h;
        this.props.push({ kind: 'building', zone: 'street', x: x + 3, z: z + 3, w: 6, d: 6, h });
      }
  }

  #anchor(p) {
    const i = this.#idAt(p.x, p.z);
    if (i < 0) return -1;
    if (this.#graph[i].length && this.#component[i] === this.#hub && this.lineClear(p, this.#point(i))) return i;
    const ix = i % SIZE;
    const iz = Math.floor(i / SIZE);
    let best = -1;
    let score = Infinity;
    for (let dz = -2; dz <= 2; dz++)
      for (let dx = -2; dx <= 2; dx++) {
        const x = ix + dx;
        const z = iz + dz;
        if (x < 0 || x >= SIZE || z < 0 || z >= SIZE) continue;
        const j = z * SIZE + x;
        if (!this.#graph[j].length || this.#component[j] !== this.#hub) continue;
        const a = this.#point(j);
        const d = distance(p, a);
        if (d < score && this.lineClear(p, a)) {
          best = j;
          score = d;
        }
      }
    return best;
  }

  #searchRoute(start, goal) {
    const target = this.#point(goal);
    const score = new Float64Array(COUNT).fill(Infinity);
    const estimate = new Float64Array(COUNT).fill(Infinity);
    const prev = new Int32Array(COUNT).fill(-1);
    const open = [];
    score[start] = 0;
    estimate[start] = distance(this.#point(start), target);
    this.#heapPush(open, estimate[start], start);
    while (open.length) {
      const { cost, node } = this.#heapPop(open);
      if (cost > estimate[node]) continue;
      if (node === goal) {
        const raw = [];
        for (let k = goal; k >= 0; k = prev[k]) {
          raw.push(this.#point(k));
          if (k === start) break;
        }
        return raw.reverse();
      }
      const from = this.#point(node);
      for (const j of this.#graph[node]) {
        const to = this.#point(j);
        const s = score[node] + distance(from, to) + Math.abs(this.tiles[node].h - this.tiles[j].h) * 0.15;
        if (s >= score[j]) continue;
        score[j] = s;
        prev[j] = node;
        estimate[j] = s + distance(to, target);
        this.#heapPush(open, estimate[j], j);
      }
    }
    return null;
  }

  #heapPush(heap, cost, node) {
    let i = heap.length;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (heap[parent].cost <= cost) break;
      heap[i] = heap[parent];
      i = parent;
    }
    heap[i] = { cost, node };
  }

  #heapPop(heap) {
    const top = heap[0];
    const last = heap.pop();
    if (!heap.length) return top;
    let i = 0;
    for (let child = 1; child < heap.length; child = i * 2 + 1) {
      if (child + 1 < heap.length && heap[child + 1].cost < heap[child].cost) ++child;
      if (heap[child].cost >= last.cost) break;
      heap[i] = heap[child];
      i = child;
    }
    heap[i] = last;
    return top;
  }

  #smoothRoute(raw) {
    const route = [raw[0]];
    for (let k = 0; k < raw.length - 1;) {
      let n = raw.length - 1;
      while (n > k + 1 && !this.wideClear(raw[k], raw[n])) --n;
      route.push(raw[n]);
      k = n;
    }
    return route;
  }

  #walkableCells(zoneId) {
    let cells = this.#cellCache.get(zoneId);
    if (!cells) {
      cells = [];
      for (let i = 0; i < COUNT; ++i)
        if (
          this.tiles[i].zone === zoneId &&
          this.tiles[i].type === 'floor' &&
          this.#graph[i].length &&
          this.#component[i] === this.#hub
        )
          cells.push(i);
      this.#cellCache.set(zoneId, cells);
    }
    return cells;
  }

  #refreshSpots() {
    for (const zone of this.zones) {
      if (zone.sealed) {
        this.spots[zone.id] = this.spots.park;
        this.rogueSpots[zone.id] = { x: this.spots.park[1].x, z: this.spots.park[1].z };
        continue;
      }
      const cells = this.#walkableCells(zone.id);
      if (!cells.length) throw new Error(`Empty zone ${zone.id} seed ${this.seed}: ${JSON.stringify(zone)}`);
      const samples = [...cells].sort((a, b) => distance(this.#point(a), zone.gate) - distance(this.#point(b), zone.gate));
      const indices = [0.22, 0.5, 0.8].map(share => Math.floor(samples.length * share));
      this.spots[zone.id] = indices.map((k, n) => {
        const p = this.#point(samples[k]);
        return { ...p, r: 0.28, y: this.heightAt(p.x, p.z), act: ['look', 'talk', 'hop'][n] };
      });
      if (zone.id !== 'park') this.rogueSpots[zone.id] = { x: this.spots[zone.id][1].x, z: this.spots[zone.id][1].z };
    }
    this.spots.street = [
      { ...this.#point(this.#idAt(1, -25)), r: 0.2, act: 'look' },
      { x: 25, z: 1, r: 0.2, act: 'talk' },
      { x: -25, z: 1, r: 0.2, act: 'hop' }
    ].map(s => ({ ...s, y: this.heightAt(s.x, s.z) ?? 0 }));
  }

  #zoneOf(id) {
    return this.zones.find(z => z.id === id);
  }

  #tileAtCell(col, row) {
    return col >= 0 && col < SIZE && row >= 0 && row < SIZE ? this.tiles[row * SIZE + col] : undefined;
  }

  #tileAtPoint(px, pz) {
    return this.#tileAtCell(Math.floor((px + HALF) / TILE), Math.floor((pz + HALF) / TILE));
  }

  #sign(lines, x, y, z, ry = 0, w = 3.8, warning = false) {
    const hw = (w + SIGN_FRAME) / 2;
    const hh = (w * SIGN_ASPECT + SIGN_FRAME) / 2;
    const baseY = y;
    const key = lines.filter(t => t !== CTX.header).join('|');
    const dirX = Math.cos(ry);
    const dirZ = -Math.sin(ry);
    if (this.#placed.some(o => o.key === key && Math.hypot(o.x - x, o.z - z) < SIGN_DUPLICATE_RADIUS)) return null;
    const heightAboveGround = (px, pz) => {
      const floor = this.heightAt(px, pz);
      return floor !== null ? Math.max(baseY, floor + 2.15 + (w * SIGN_ASPECT) / 2) : baseY;
    };
    const overlapping = (px, py, pz) =>
      this.#placed.find(o => Math.hypot(o.x - px, o.z - pz) < o.hw + hw + 0.25 && Math.abs(o.y - py) < o.hh + hh + 0.25);
    const inWall = (px, pz) => this.heightAt(px, pz) === null;
    const endsInWall = (px, pz) => [inWall(px + dirX * hw, pz + dirZ * hw), inWall(px - dirX * hw, pz - dirZ * hw)];
    const halfSunk = (px, pz) => {
      const [a, b] = endsInWall(px, pz);
      return a !== b;
    };
    if (!inWall(x, z)) {
      for (let k = 0; k < 16; k++) {
        const [a, b] = endsInWall(x, z);
        if (a === b) break;
        const step = a ? -0.25 : 0.25;
        x += dirX * step;
        z += dirZ * step;
      }
    }
    y = heightAboveGround(x, z);
    const findFreeSpot = blocker => {
      for (const scale of [1, 1.5, 2.2]) {
        for (const side of [1, -1]) {
          const offset = (blocker.hw + hw + 0.35) * scale;
          const nx = blocker.x + dirX * offset * side;
          const nz = blocker.z + dirZ * offset * side;
          if (inWall(nx, nz) || halfSunk(nx, nz)) continue;
          const ny = heightAboveGround(nx, nz);
          if (!overlapping(nx, ny, nz)) return { x: nx, y: ny, z: nz };
        }
      }
      const ny = blocker.y + blocker.hh + hh + 0.35;
      return overlapping(x, ny, z) ? null : { x, y: ny, z };
    };
    const blocker = overlapping(x, y, z);
    if (blocker) {
      const spot = findFreeSpot(blocker);
      if (!spot) return null;
      ({ x, y, z } = spot);
    }
    this.#placed.push({ x, y, z, hw, hh, key });
    const frame = box(w + SIGN_FRAME, w * SIGN_ASPECT + SIGN_FRAME, SIGN_THICKNESS, warning ? COLORS.red : COLORS.dark, x, y, z, [
      0,
      ry,
      0
    ]);
    frame.userData.cityLive = true;
    const boards = [1, -1].map(side =>
      board(
        boardTexture(lines),
        x + Math.sin(ry) * 0.07 * side,
        z + Math.cos(ry) * 0.07 * side,
        ry + (side < 0 ? Math.PI : 0),
        y,
        w
      )
    );
    for (const b of boards) if (b?.material) b.material.transparent = true;
    this.#signs?.push({ x, y, z, ry, hw, hh, fr: frame, bs: boards, a: 1 });
    return { x, z };
  }

  #isMergeable(t) {
    return t.type === 'floor' || t.prop;
  }

  #buildElevatedFloors() {
    const used = new Uint8Array(COUNT);
    for (let i = 0; i < COUNT; ++i) {
      const t = this.tiles[i];
      if (used[i] || !this.#isMergeable(t) || t.h <= 0) continue;
      const harbor = t.zone === 'harbor';
      const matches = j =>
        j < COUNT &&
        !used[j] &&
        this.#isMergeable(this.tiles[j]) &&
        this.tiles[j].h === t.h &&
        (this.tiles[j].zone === 'harbor') === harbor;
      const rowMatches = (start, width) => {
        for (let k = 0; k < width; ++k) if (!matches(start + k)) return false;
        return true;
      };
      let w = 1;
      let d = 1;
      while ((i % SIZE) + w < SIZE && matches(i + w)) ++w;
      while (Math.floor(i / SIZE) + d < SIZE && rowMatches(i + d * SIZE, w)) ++d;
      for (let dz = 0; dz < d; ++dz) for (let dx = 0; dx < w; ++dx) used[i + dz * SIZE + dx] = 1;
      const x = (i % SIZE) * TILE - HALF + w;
      const z = Math.floor(i / SIZE) * TILE - HALF + d;
      box(w * TILE, t.h, d * TILE, COLORS.floor, x, t.h / 2, z);
      if (harbor) {
        for (let y = 0.4; y < t.h; y += 1.6) box(w * TILE + 0.03, 0.08, d * TILE + 0.03, COLORS.dark, x, y, z);
        for (let a = -w + 0.5; a < w; a += 1) box(0.08, t.h - 0.15, 0.07, COLORS.grey, x + a, t.h / 2, z + d + 0.02);
      }
    }
  }

  #buildStairWedge({ x0, x1, z0, z1, h1: h }, material) {
    const faces = [[[x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]], [[x0, h, z0], [x1, h, z0], [x1, 0, z1], [x0, 0, z1]], [[x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]], [[x0, 0, z0], [x0, h, z0], [x0, 0, z1]], [[x1, 0, z1], [x1, h, z0], [x1, 0, z0]]];
    const vertices = [];
    const indices = [];
    for (const face of faces) {
      const base = vertices.length / 3;
      vertices.push(...face.flat());
      indices.push(base, base + 1, base + 2);
      if (face.length === 4) indices.push(base, base + 2, base + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, material);
  }

  #buildStairs() {
    const stepMaterial = mat(COLORS.white);
    const wedgeMaterial = new THREE.MeshBasicMaterial({ color: COLORS.white, side: THREE.DoubleSide });
    for (const run of this.stairs) {
      const near = new THREE.Group();
      const far = new THREE.Group();
      far.visible = false;
      sceneGeo.add(near, far);
      const count = Math.max(1, Math.round(run.h1 / 0.2));
      const length = run.z1 - run.z0;
      const width = run.x1 - run.x0;
      const cx = (run.x0 + run.x1) / 2;
      const stepDepth = length / count;
      for (let k = 0; k < count; ++k) {
        const h = ((k + 1) * run.h1) / count;
        const step = new THREE.Mesh(new THREE.BoxGeometry(width, h, stepDepth + 0.002), stepMaterial);
        step.position.set(cx, h / 2, run.z1 - (k + 0.5) * stepDepth);
        near.add(step);
      }
      far.add(this.#buildStairWedge(run, wedgeMaterial));
      this.#lod.push({ near, far, x: cx, z: (run.z0 + run.z1) / 2 });
      this.#sign([...CTX.stairs, CTX.header], cx + width / 2 + 1.4, 1.7, run.z1 + 0.3, 0, 2.1);
    }
  }

  #buildRails() {
    for (let i = 0; i < COUNT; ++i) {
      const t = this.tiles[i];
      if (t.type === 'blocked') continue;
      const { x, z } = this.#point(i);
      for (const [dx, dz] of NEIGHBORS) {
        const ex = x + dx;
        const ez = z + dz;
        const ax = dx ? ex : x - 1;
        const az = dz ? ez : z - 1;
        const bx = dx ? ex : x + 1;
        const bz = dz ? ez : z + 1;
        const ha = this.heightAt(ax - dx * EPS + (dx ? 0 : EPS), az - dz * EPS + (dz ? 0 : EPS));
        const hb = this.heightAt(bx - dx * EPS - (dx ? 0 : EPS), bz - dz * EPS - (dz ? 0 : EPS));
        const inner = this.heightAt(ex - dx * EPS, ez - dz * EPS);
        const outer = this.heightAt(ex + dx * EPS, ez + dz * EPS);
        if (inner === null || inner < 0.4 || (outer !== null && inner - outer <= MAX_STEP)) continue;
        const outerTile = this.#tileAtPoint(ex + dx * EPS, ez + dz * EPS);
        if (outerTile?.prop && outerTile.solid >= inner) continue;
        const a = ha ?? inner;
        const b = hb ?? inner;
        const mid = (a + b) / 2;
        const length = Math.hypot(TILE, b - a);
        const slope = Math.atan2(b - a, TILE);
        for (const r of [0.5, 1.05]) box(dx ? 0.055 : length, 0.065, dx ? length : 0.055, COLORS.dark, ex, mid + r, ez, dx ? [-slope, 0, 0] : [0, 0, slope]);
        for (const [px, pz, py] of [[ax, az, a], [bx, bz, b]]) box(0.07, 1.1, 0.07, COLORS.dark, px, py + 0.55, pz);
      }
    }
  }

  #buildCurbs() {
    for (let i = 0; i < COUNT; i++) {
      const t = this.tiles[i];
      if (t.type !== 'floor' || t.h !== 0 || t.zone === 'park') continue;
      const { x, z } = this.#point(i);
      const col = i % SIZE;
      const row = Math.floor(i / SIZE);
      for (const [dx, dz] of NEIGHBORS) {
        const n = this.#tileAtCell(col + dx, row + dz);
        if (!n || n.type !== 'blocked' || n.zone !== 'street' || n.prop) continue;
        box(dx ? 0.18 : TILE, 0.35, dx ? TILE : 0.18, COLORS.grey, x + dx, 0.175, z + dz);
      }
    }
  }

  #buildSkyline() {
    for (let a = -EDGE; a <= EDGE; a += 8) {
      const height = 12 + ((Math.abs(a) + (this.seed ?? 0)) % 5) * 3;
      for (const [x, z, w, d] of [
        [a, -SKYLINE_OFFSET, 7, 8],
        [a, SKYLINE_OFFSET, 7, 8],
        [-SKYLINE_OFFSET, a, 8, 7],
        [SKYLINE_OFFSET, a, 8, 7]
      ]) {
        box(w, height, d, COLORS.white, x, height / 2, z);
        box(w + 0.04, 0.8, d + 0.04, COLORS.dark, x, height * 0.68, z);
        box(w + 0.04, 0.5, d + 0.04, COLORS.grey, x, height * 0.32, z);
        box(w * 0.7, 0.16, d * 0.7, COLORS.cyan, x, height + 0.1, z);
        box(0.12, 2, 0.12, COLORS.grey, x, height + 1, z);
      }
    }
  }

  #buildFence() {
    const span = EDGE * 2;
    for (const a of [-EDGE, EDGE]) {
      for (const y of [0.2, 2, 4]) {
        box(span, 0.09, 0.09, COLORS.grey, 0, y, a);
        box(0.09, 0.09, span, COLORS.grey, a, y, 0);
      }
      for (let b = -EDGE; b <= EDGE; b += 2) {
        box(0.07, 4.2, 0.07, COLORS.grey, b, 2.1, a);
        box(0.07, 4.2, 0.07, COLORS.grey, a, 2.1, b);
      }
      const warningLines = [CTX.header, CTX.prohibited, CTX.header];
      for (const b of [-36, 0, 36]) {
        this.#sign(warningLines, b, 4.6, a, a < 0 ? 0 : Math.PI, 5.5, true);
        this.#sign(warningLines, a, 4.6, b, a < 0 ? Math.PI / 2 : -Math.PI / 2, 5.5, true);
      }
    }
  }

  #addGateSign(zone) {
    const { gate, gateSide } = zone;
    const texts = TXA.sign[zone.kind] || CTX.sign[zone.kind];
    if (!texts) return;
    const ry = gateSide === 'E' ? Math.PI / 2 : gateSide === 'W' ? -Math.PI / 2 : 0;
    const sx = gate.x + (gateSide === 'S' ? 3 : 0);
    const sz = gate.z + (gateSide === 'S' ? 0 : -3);
    const result = this.#sign([...texts, CTX.header], sx, 2.7, sz, ry, 3.8);
    if (!result) return;
    box(0.12, 2.5, 0.12, COLORS.grey, result.x, 1.25, result.z);
    ob(result.x, result.z, 0.15);
  }

  #addRearWall(zone) {
    const rearY = this.heightAt(zone.x0 + 1, zone.z0 + 1) ?? 0;
    const runs = [];
    let run = null;
    for (let x = zone.x0; x < zone.x1; x += 2) {
      const inside = this.heightAt(x + 1, zone.z0 + 1);
      const outside = this.heightAt(x + 1, zone.z0 - 1);
      const open = inside !== null && outside !== null && Math.abs(inside - outside) <= MAX_STEP;
      if (open) run = null;
      else if (run) run[1] = x + 2;
      else runs.push((run = [x, x + 2]));
    }
    for (const [start, end] of runs) {
      const length = end - start;
      const center = (start + end) / 2;
      box(length, 3.2, 0.3, COLORS.white, center, rearY + 1.6, zone.z0 - 0.2);
      box(length + 0.02, 0.35, 0.32, COLORS.dark, center, rearY + 2.4, zone.z0 - 0.2);
    }
  }

  #furnishAlley(zone) {
    this.#sign([...CTX.graffiti, CTX.header], zone.x1 - 1, 1.8, zone.z1 - 9, -Math.PI / 2, 4, true);
    secCam([zone.x0 + 1, zone.z1 - 5], { height: 3.4, broken: true });
    for (let k = 0; k < 3; k++) {
      const x = zone.x0 + 0.3;
      const z = zone.z1 - 4 - k * 3;
      box(0.08, 3.8, 0.08, COLORS.grey, x, 1.9, z);
      ob(x, z, 0.12);
      this.#flickers.push({ m: box(0.65, 0.08, 0.3, COLORS.white, x + 0.3, 3.8, z), phase: k });
    }
  }

  #buildZones() {
    const zoneFurnishings = new Map([
      ['alley', zone => this.#furnishAlley(zone)],
      ['skydeck', zone => this.#sign([...CTX.rooftop, CTX.header], zone.x, zone.deckHeight + 3.6, zone.z0 + 1, 0, 3)],
      ['harbor', zone => this.#sign([...CTX.sign.harbor, CTX.header], zone.x, zone.deckHeight + 3.6, zone.z0 + 1, 0, 3)],
      [
        'cafe',
        zone => {
          this.#sign([...TXA.menu, CTX.header], zone.x1 - 2, 1.5, zone.z1 - 4, 0, 2.8);
          this.#sign([...TXA.seat, CTX.header], zone.x1 - 4, 2.1, zone.z1 - 2, 0, 2.6);
        }
      ]
    ]);
    for (const zone of this.zones.slice(1)) {
      this.#addGateSign(zone);
      this.#addRearWall(zone);
      zoneFurnishings.get(zone.kind)?.(zone);
    }
  }

  #buildProps() {
    const propExtras = new Map([
      [
        'alleyFacade',
        ({ x, z, w, d, zone: zoneId }) => {
          const zone = this.#zoneOf(zoneId);
          const side = zone && x >= zone.x ? -1 : 1;
          box(w + 0.035, 0.65, d + 0.035, COLORS.dark, x, 3.3, z);
          box(0.4, 0.65, 1, COLORS.grey, x + side * 0.72, 2.6, z);
          box(0.045, 0.45, 0.8, COLORS.dark, x + side * 0.94, 2.6, z);
          box(0.12, 4, 0.12, COLORS.grey, x + side * 0.85, 2, z - 0.7);
          box(0.6, 0.8, 0.7, COLORS.grey, x + side * 0.6, 0.4, z + 0.45);
          box(0.65, 0.08, 0.75, COLORS.dark, x + side * 0.6, 0.85, z + 0.45);
        }
      ],
      [
        'servers',
        ({ x, z, w, d }) => {
          for (let a = 0; a < d; a += 0.5) {
            box(w + 0.02, 0.14, 0.22, COLORS.dark, x, 1.2, z - d / 2 + a + 0.2);
            box(0.12, 0.12, 0.08, COLORS.cyan, x + 0.6, 1.6, z - d / 2 + a + 0.2);
          }
          for (const dx of [-0.7, 0.7]) box(0.25, 0.15, d - 0.2, COLORS.grey, x + dx, 2.48, z);
        }
      ],
      [
        'vending',
        ({ x, z, w, d }) => {
          box(w * 0.8, 1, d + 0.02, COLORS.cyan, x, 1.3, z);
          box(0.7, 0.15, d + 0.04, COLORS.dark, x, 0.4, z);
        }
      ],
      [
        'cafe',
        ({ x, z, w, d, h }) => {
          box(w + 0.2, 0.15, d + 0.2, COLORS.dark, x, h, z);
          box(w * 0.85, 0.12, d + 0.02, COLORS.cyan, x, h - 0.5, z);
          this.#sign([TXA.sign.cafe[0], TXA.sign.cafe[1], CTX.header], x, 3.7, z + d / 2 + 0.12, 0, 4);
        }
      ],
      [
        'building',
        ({ x, z, w, d, h }) => {
          for (let y = 1.6; y < h; y += 2.4) box(w + 0.04, 0.38, d + 0.04, COLORS.dark, x, y, z);
          box(w * 0.7, 0.18, d * 0.7, COLORS.cyan, x, h + 0.1, z);
          for (const dx of [-1.6, 1.6]) box(0.25, h * 0.8, 0.05, COLORS.grey, x + dx, h * 0.45, z + d / 2 + 0.03);
        }
      ]
    ]);
    const propBuilders = new Map([
      [
        'water',
        ({ x, z, w, d }) => {
          box(w, 0.04, d, COLORS.water, x, 0.015, z);
          for (let k = 0; k < 7; k++)
            box(w * (k % 2 ? 0.4 : 0.65), 0.01, 0.035, COLORS.cyan, x + (k % 2 ? 0.45 : -0.3), 0.045, z - d / 2 + 0.3 + k * 0.52);
        }
      ],
      [
        'fountain',
        p => {
          const { x, z } = p;
          cyl(1.9, 1.95, 0.4, COLORS.white, x, 0, z, 32);
          cyl(1.72, 1.72, 0.05, COLORS.water, x, 0.4, z, 32);
          cyl(0.35, 0.45, 1.4, COLORS.white, x, 0, z, 16);
          cyl(1, 0.7, 0.22, COLORS.white, x, 1.3, z, 24);
          cyl(0.9, 0.9, 0.04, COLORS.water, x, 1.52, z, 24);
          cyl(0.14, 0.2, 0.65, COLORS.white, x, 1.5, z, 12);
          cyl(0.5, 0.35, 0.14, COLORS.white, x, 2.1, z, 16);
          this.#jets.push({ m: cyl(0.06, 0.1, 1, COLORS.water, x, 2.2, z, 10) });
          for (let k = 0; k < 6; k++) {
            const angle = (k * Math.PI) / 3;
            this.#jets.push({
              m: cyl(0.025, 0.045, 0.6, COLORS.water, x + Math.cos(angle) * 1.45, 0.5, z + Math.sin(angle) * 1.45, 6)
            });
          }
          this.#sign([...TXA.fountain, CTX.header], x, 1.3, z + 3.2, 0, 2.7);
          const zone = this.#zoneOf(p.zone);
          if (zone) {
            const towerZ = zone.z1 - 2.2;
            ob(x, towerZ, 0.45);
            box(0.6, 4.3, 0.6, COLORS.white, x, 2.15, towerZ);
            box(2, 0.9, 1.1, COLORS.white, x, 4.4, towerZ);
            this.#sign([...CTX.uptime, CTX.header], x, 4.5, towerZ + 0.6, 0, 1.8);
          }
          for (const seat of this.seats.filter(s => s.zone === p.zone && !s.chair)) bench(seat.x, seat.z, seat.h);
        }
      ],
      [
        'crane',
        ({ x, z }) => {
          box(0.5, 7, 0.5, COLORS.grey, x, 3.5, z);
          box(7, 0.35, 0.5, COLORS.white, x + 2, 6.8, z);
          box(0.04, 4, 0.04, COLORS.dark, x + 5, 4.7, z);
          box(0.4, 0.3, 0.3, COLORS.cyan, x + 5, 2.7, z);
          box(2, 0.4, 2, COLORS.dark, x, 0.2, z);
        }
      ],
      [
        'table',
        ({ x, z }) => {
          cyl(0.05, 0.05, 1.05, COLORS.grey, x, 0, z, 8);
          cyl(0.6, 0.6, 0.06, COLORS.white, x, 1.05, z, 20);
        }
      ],
      [
        'lowtable',
        ({ x, z }) => {
          cyl(0.05, 0.05, 0.72, COLORS.grey, x, 0, z, 8);
          cyl(0.5, 0.5, 0.06, COLORS.white, x, 0.72, z, 20);
        }
      ],
      ['bar', () => { }]
    ]);
    for (const p of this.props) {
      if (p.dressing) continue;
      const custom = propBuilders.get(p.kind);
      if (custom) {
        custom(p);
        continue;
      }
      box(p.w, p.h, p.d, p.kind === 'alleywall' ? COLORS.dark : COLORS.white, p.x, p.h / 2, p.z);
      propExtras.get(p.kind)?.(p);
    }
  }

  #cylinder(r, h, c, x, y, z) {
    return cyl(r, r, h, c, x, y, z, 12);
  }

  #line(a, b, width, color = COLORS.dark) {
    const dir = new THREE.Vector3();
    dir.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const mesh = box(width, dir.length(), width, color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
    return mesh;
  }

  #markLive(childCount) {
    for (const child of sceneGeo.children.slice(childCount)) child.traverse(o => (o.userData.cityLive = true));
  }

  #dressBench(x, y, z) {
    box(1.65, 0.1, 0.6, COLORS.white, x, y + 0.5, z);
    box(1.65, 0.5, 0.09, COLORS.white, x, y + 0.8, z - 0.27);
    for (const dx of [-0.65, 0.65]) box(0.12, 0.48, 0.55, COLORS.dark, x + dx, y + 0.24, z);
  }

  #fan(x, y, z, r = 0.52) {
    this.#cylinder(r, 0.13, COLORS.dark, x, y, z);
    this.#cylinder(r * 0.84, 0.15, COLORS.white, x, y + 0.13, z);
    for (let k = 0; k < 4; k++) box(r * 1.45, 0.04, 0.16, COLORS.grey, x, y + 0.3, z, [0, (k * Math.PI) / 2, 0]);
    this.#cylinder(0.12, 0.06, COLORS.dark, x, y + 0.32, z);
  }

  #rack(x, y, z, w = 1.5, d = 1.4) {
    box(w, 2.5, d, COLORS.white, x, y + 1.25, z);
    box(w * 0.83, 2.2, 0.04, COLORS.dark, x, y + 1.22, z + d / 2 + 0.025);
    for (let k = 0; k < 8; k++) {
      box(w * 0.7, 0.045, 0.03, COLORS.grey, x - 0.03, y + 0.28 + k * 0.25, z + d / 2 + 0.055);
      for (const dx of [-0.4, -0.22]) box(0.065, 0.065, 0.035, COLORS.cyan, x + dx, y + 0.38 + k * 0.25, z + d / 2 + 0.08);
    }
    this.#fan(x, y + 2.5, z, 0.42);
  }

  #container(x, y, z, w, d, h, color) {
    box(w, h, d, color, x, y + h / 2, z);
    for (let dz = -d / 2 + 0.25; dz < d / 2; dz += 0.45)
      for (const sx of [-1, 1]) box(0.045, h - 0.12, 0.055, COLORS.grey, x + sx * (w / 2 + 0.02), y + h / 2, z + dz);
    for (let dx = -w / 2 + 0.25; dx < w / 2; dx += 0.45)
      for (const sz of [-1, 1]) box(0.055, h - 0.12, 0.045, COLORS.grey, x + dx, y + h / 2, z + sz * (d / 2 + 0.02));
    for (const sx of [-1, 1]) box(0.06, h - 0.12, 0.055, COLORS.white, x + sx * w * 0.22, y + h / 2, z + d / 2 + 0.06);
    box(w * 0.45, 0.25, 0.03, COLORS.dark, x, y + h * 0.72, z + d / 2 + 0.08);
  }

  #lamp(x, y, z) {
    this.#cylinder(0.065, 3.5, COLORS.grey, x, y, z);
    box(0.9, 0.12, 0.42, COLORS.dark, x + 0.3, y + 3.5, z);
    box(0.7, 0.05, 0.32, COLORS.white, x + 0.3, y + 3.42, z);
  }

  #planter(x, y, z, tree = false) {
    box(1.6, 0.5, 1.6, COLORS.white, x, y + 0.25, z);
    box(1.4, 0.05, 1.4, COLORS.dark, x, y + 0.52, z);
    if (tree) {
      this.#cylinder(0.12, 2.7, COLORS.grey, x, y + 0.5, z);
      hedge(x, z, 1.7, 1.7, 1.5, y + 2.5);
    } else hedge(x, z, 1.35, 1.35, 0.65, y + 0.5);
  }

  #umbrella(x, y, z) {
    this.#cylinder(0.055, 2.7, COLORS.grey, x, y, z);
    this.#cylinder(0.68, 0.08, COLORS.white, x, y + 1.03, z);
    cyl(0, 1.0, 0.4, COLORS.cyan, x, y + 2.4, z, 8);
    this.#cylinder(0.07, 0.15, COLORS.dark, x, y + 2.8, z);
  }

  #solar(x, y, z) {
    box(0.12, 0.8, 1.2, COLORS.grey, x, y + 0.4, z);
    box(1.65, 0.08, 1.55, COLORS.dark, x, y + 0.85, z, [0.32, 0, 0]);
    for (let k = -2; k <= 2; k++) box(0.025, 0.025, 1.4, COLORS.cyan, x + k * 0.29, y + 0.9, z, [0.32, 0, 0]);
  }

  #antenna(x, y, z) {
    const h = 2.8 + ((x + z + 200) % 3) * 0.55;
    box(1.4, 0.2, 1.4, COLORS.white, x, y + 0.1, z);
    this.#cylinder(0.08, h, COLORS.grey, x, y, z);
    for (const dy of [h * 0.55, h * 0.9]) {
      const dish = cyl(0.55, 0.4, 0.12, COLORS.white, x, y + dy, z, 12);
      dish.rotation.x = Math.PI / 2;
      dish.position.z += 0.12;
      this.#line([x, y + dy, z + 0.15], [x, y + dy + 0.2, z + 0.65], 0.055);
      box(1.4, 0.045, 0.045, COLORS.cyan, x, y + dy + 0.3, z);
    }
  }

  #viewer(x, y, z) {
    this.#cylinder(0.12, 1.2, COLORS.grey, x, y, z);
    box(0.9, 0.36, 0.4, COLORS.white, x, y + 1.3, z, [0.2, 0, 0]);
    box(0.2, 0.24, 0.48, COLORS.dark, x + 0.35, y + 1.3, z);
    box(0.24, 0.3, 0.02, COLORS.dark, x, y + 0.8, z + 0.14);
  }

  #windsock(x, y, z) {
    this.#cylinder(0.055, 3.5, COLORS.grey, x, y, z);
    this.#line([x, y + 3.5, z], [x + 0.65, y + 3.5, z], 0.04);
    const sock = cyl(0.22, 0.13, 0.85, COLORS.cyan, x + 0.65, y + 3, z, 12);
    sock.rotation.z = Math.PI / 2;
    sock.position.y = y + 3.45;
    box(0.1, 0.3, 0.3, COLORS.white, x + 1, y + 3.45, z);
  }

  #cooler(x, y, z, tall) {
    const h = tall ? 1.1 : 0.55;
    box(1.5, h, 1.4, COLORS.grey, x, y + h / 2, z);
    this.#fan(x, y + h, z);
    for (let k = 0; k < 5; k++) box(1.2, 0.035, 0.025, COLORS.dark, x, y + 0.16 + k * 0.16, z + 0.71);
  }

  #table(x, y, z) {
    this.#cylinder(0.065, 1.07, COLORS.grey, x, y, z);
    this.#cylinder(0.65, 0.08, COLORS.white, x, y + 1.07, z);
    for (const dx of [-0.3, 0.25]) this.#cylinder(0.07, 0.22, COLORS.cyan, x + dx, y + 1.15, z);
  }

  #speaker(x, y, z) {
    box(1.2, 2.2, 0.8, COLORS.dark, x, y + 1.1, z);
    for (const dy of [0.5, 1.4]) {
      const cone = cyl(0.35, 0.35, 0.08, COLORS.grey, x, y + dy, z + 0.45, 12);
      cone.rotation.x = Math.PI / 2;
    }
    box(1, 0.15, 0.83, COLORS.cyan, x, y + 1.9, z);
    box(0.7, 0.28, 0.04, COLORS.white, x, y + 2.07, z + 0.43);
  }

  #capacitors(x, y, z) {
    box(1.5, 0.55, 1.4, COLORS.grey, x, y + 0.275, z);
    for (const dx of [-0.45, 0, 0.45]) {
      this.#cylinder(0.16, 0.75, COLORS.dark, x + dx, y + 0.55, z);
      this.#cylinder(0.12, 0.18, COLORS.cyan, x + dx, y + 1.3, z);
    }
  }

  #palletStack(x, y, z, color) {
    for (let k = 0; k < 4; k++) box(1.6, 0.12, 0.22, COLORS.grey, x, y + 0.1, z - 0.5 + k * 0.33);
    for (const dx of [-0.4, 0.4]) {
      box(0.7, 0.65, 0.85, color, x + dx, y + 0.5, z);
      box(0.04, 0.67, 0.87, COLORS.dark, x + dx, y + 0.5, z);
    }
  }

  #forklift(x, y, z) {
    box(1.15, 0.65, 1.35, ACCENT, x, y + 0.5, z);
    box(0.8, 0.7, 0.6, COLORS.white, x, y + 1.1, z - 0.3);
    for (const dx of [-0.62, 0.62]) for (const dz of [-0.5, 0.5]) box(0.16, 0.45, 0.4, COLORS.dark, x + dx, y + 0.25, z + dz);
    for (const dx of [-0.4, 0.4]) {
      box(0.08, 2, 0.08, COLORS.dark, x + dx, y + 1, z + 0.6);
      box(0.14, 0.09, 0.7, COLORS.grey, x + dx, y + 0.15, z + 0.9);
    }
  }

  #vending(x, y, z) {
    box(1.4, 2.2, 1.2, COLORS.white, x, y + 1.1, z);
    box(1.1, 1.25, 0.06, COLORS.dark, x, y + 1.3, z + 0.64);
    for (let k = 0; k < 6; k++)
      box(0.22, 0.32, 0.04, COLORS.cyan, x - 0.35 + (k % 3) * 0.35, y + 0.95 + Math.floor(k / 3) * 0.5, z + 0.69);
    box(0.7, 0.15, 0.05, COLORS.dark, x, y + 0.3, z + 0.64);
  }

  #pipes(x, y, z) {
    for (const dx of [-0.5, 0, 0.5]) {
      this.#cylinder(0.1, 2.6, COLORS.grey, x + dx, y, z);
      this.#line([x + dx, y + 2.6, z], [x + dx, y + 2.6, z - 0.7], 0.16);
    }
  }

  #bins(x, y, z) {
    for (const dx of [-0.42, 0.42]) {
      box(0.7, 0.95, 0.9, COLORS.grey, x + dx, y + 0.475, z);
      box(0.76, 0.1, 0.96, COLORS.dark, x + dx, y + 1, z);
      box(0.25, 0.12, 0.03, COLORS.cyan, x + dx, y + 0.8, z + 0.46);
    }
  }

  #safeWall(x, z, w, d, h, color = COLORS.white) {
    const samples = [];
    for (let px = x - w / 2 + 0.01; px < x + w / 2; px += 0.4)
      for (let pz = z - d / 2 + 0.01; pz < z + d / 2; pz += 0.4) samples.push([px, pz]);
    if (samples.some(([px, pz]) => this.heightAt(px, pz) !== null)) return;
    box(w, h, d, color, x, h / 2, z);
    for (const [px, pz] of samples) {
      const tile = this.#tileAtPoint(px, pz);
      if (tile) tile.solid = Math.max(tile.solid, h);
    }
  }

  #findProp(kind, zone) {
    return this.props.find(p => p.kind === kind && p.zone === zone.id);
  }

  #decorateBar(zone) {
    const counter = this.#findProp('bar', zone);
    if (!counter) return;
    const { x1, x0, z0, z1 } = zone;
    const { x, z } = counter;
    const side = x < zone.x ? 1 : -1;
    box(1.8, 1.05, 7.8, COLORS.dark, x, 0.525, z);
    box(2.1, 0.12, 8, COLORS.white, x, 1.1, z);
    box(0.15, 3.2, 8.3, COLORS.dark, x - side * 0.9, 1.6, z);
    for (const y of [1.55, 2.15, 2.75]) {
      box(0.7, 0.08, 7.6, COLORS.grey, x - side * 0.65, y, z);
      for (let k = 0; k < 14; k++) {
        const bz = z - 3.4 + k * 0.52;
        this.#cylinder(0.105, 0.3, COLORS.cyan, x - side * 0.6, y + 0.04, bz);
        this.#cylinder(0.065, 0.09, COLORS.white, x - side * 0.6, y + 0.34, bz);
      }
    }
    for (const seat of this.seats.filter(s => s.zone === zone.id && s.stool)) {
      this.#cylinder(0.07, 0.48, COLORS.grey, seat.x, 0, seat.z);
      this.#cylinder(0.28, 0.09, COLORS.dark, seat.x, 0.48, seat.z);
      ob(seat.x, seat.z, 0.28);
    }
    for (const dz of [-3.8, 3.8]) box(0.12, 3.55, 0.12, COLORS.grey, x, 1.775, z + dz);
    for (let dz = -4; dz <= 4; dz += 0.8) box(5.1, 0.08, 0.4, COLORS.dark, x + side * 1.1, 3.6, z + dz);
    box(0.15, 3.5, 8.2, COLORS.grey, x - side * 1.01, 1.75, z);
    const endWall = box(5.1, 1.1, 0.12, COLORS.dark, x + side * 1.1, 0.55, z - 4.1);
    endWall.scale.x = 1.8 / 5.1;
    endWall.position.x = x;
    const neon = textTex(1024, 128, (g, w, h) => {
      g.fillStyle = '#26343d';
      g.fillRect(0, 0, w, h);
      g.fillStyle = '#8ed6e0';
      g.textAlign = 'center';
      g.font = 'bold 92px sans-serif';
      g.fillText(CTX.barNeon, w / 2, 98);
    });
    plane(neon, 5.8, 0.72, x - side * 0.78, 3.15, z, (side * Math.PI) / 2);
    this.#sign([CTX.barNeon, CTX.barMenu[1], CTX.header], x + side * 0.1, 3.0, z + 4.15, 0, 3.6);
    this.#sign([...CTX.barMenu, CTX.header], x, 1.9, z + 4.17, 0, 2.3);
    this.#safeWall(zone.gateSide === 'W' ? x1 + 0.2 : x0 - 0.2, (z0 + z1) / 2, 0.35, z1 - z0, 3.8, COLORS.dark);
    this.#safeWall(zone.x, z0 - 0.2, x1 - x0, 0.35, 3.8, COLORS.dark);
  }

  #decorateHarbor(zone) {
    const { x0, x1, z0 } = zone;
    const water = this.#findProp('water', zone);
    if (water) {
      const { x, z, w, d } = water;
      for (const sx of [-1, 1]) box(0.16, 0.22, d + 0.2, COLORS.white, x + (sx * w) / 2, 0.11, z);
      for (const sz of [-1, 1]) box(w, 0.22, 0.16, COLORS.white, x, 0.11, z + (sz * d) / 2);
      for (const dx of [-1.7, 1.7])
        for (const dz of [-1.7, 1.7]) {
          this.#cylinder(0.12, 0.48, COLORS.dark, x + dx, 0, z + dz);
          box(0.42, 0.1, 0.16, COLORS.dark, x + dx, 0.43, z + dz);
        }
      box(1.35, 0.4, 2.3, COLORS.dark, x, 0.28, z);
      box(1.17, 0.12, 2.05, COLORS.grey, x, 0.52, z);
      box(0.65, 0.55, 0.7, COLORS.white, x, 0.85, z - 0.5);
      for (const dz of [-1.45, 1.45]) {
        this.#cylinder(0.16, 0.36, COLORS.cyan, x + 0.8, 0.08, z + dz);
        this.#line([x + 0.7, 0.45, z + dz], [x + w / 2, 0.48, z + dz], 0.025);
      }
    }
    const deckHeight = zone.deckHeight;
    for (let x = x0 + 2; x < x1; x += 4)
      for (let y = 0; y < deckHeight - 0.1; y += 1.6) {
        const h = Math.min(1.6, deckHeight - y);
        const lidLift = y + h >= deckHeight - 0.001 ? 0.03 : 0;
        this.#container(x, y, z0 + 2, 3.9, 3.9, h + lidLift, Math.round((x - x0) / 4) % 2 ? ACCENT : COLORS.grey);
      }
    const gate = zone.gate;
    const harborSign = [...CTX.sign.harbor, CTX.header];
    if (zone.gateSide === 'S') {
      box(5, 0.3, 0.35, COLORS.dark, gate.x, 3.7, gate.z + 1);
      for (const dx of [-2.5, 2.5]) {
        const px = gate.x + dx;
        const pz = gate.z + 1;
        if (this.heightAt(px, pz) === null) box(0.22, 3.7, 0.22, COLORS.grey, px, 1.85, pz);
      }
      this.#sign(harborSign, gate.x, 3.5, gate.z + 1.2, 0, 3.4);
    } else {
      box(0.35, 0.3, 5, COLORS.dark, gate.x, 3.7, gate.z);
      this.#sign(harborSign, gate.x, 3.5, gate.z, Math.PI / 2, 3.4);
    }
    const crane = this.#findProp('crane', zone);
    if (crane) {
      const { x, z } = crane;
      this.#line([x, 3, z], [x + 5, 6.6, z], 0.08, COLORS.grey);
      this.#line([x + 5, 2.7, z], [x + 5, 2.35, z], 0.12);
      this.#line([x + 5, 2.35, z], [x + 4.7, 2.35, z], 0.12);
      this.#line([x + 4.7, 2.35, z], [x + 4.7, 2.6, z], 0.1);
    }
  }

  #decorateSkydeck(zone) {
    this.#sign([...CTX.solar, CTX.header], zone.x1 - 0.9, 1.8, zone.z1 - 4, -Math.PI / 2, 2.3);
  }

  #decorateServerGarden(zone) {
    const { x0, x1, z0, z1 } = zone;
    for (const p of this.props)
      if (p.zone === zone.id && p.kind === 'servers')
        for (let dz = -p.d / 2 + 0.8; dz < p.d / 2; dz += 1.7) this.#rack(p.x, 0, p.z + dz, 1.6, 1.45);
    for (let z = z1 - 5; z > Math.max(z0 + 8, z1 - 14); z -= 4) {
      box(x1 - x0 - 2, 0.12, 0.55, COLORS.dark, zone.x, 3.45, z);
      for (let x = x0 + 1; x < x1 - 1; x += 0.7) box(0.07, 0.04, 0.5, COLORS.cyan, x, 3.53, z);
    }
    this.#sign([...CTX.cooling, CTX.header], x1 - 0.8, 2, z1 - 3, -Math.PI / 2, 2.5);
  }

  #decorateCafe(zone) {
    const { x0, x1, z1 } = zone;
    const kiosk = this.#findProp('cafe', zone);
    if (kiosk) {
      const front = kiosk.z + kiosk.d / 2;
      box(kiosk.w + 0.25, 0.25, 0.6, COLORS.cyan, kiosk.x, 2.5, front);
      for (const dx of [-1.2, 1.2]) {
        box(0.9, 1.4, 0.08, COLORS.dark, kiosk.x + dx, 1.3, front + 0.06);
        box(0.07, 1.4, 0.04, COLORS.white, kiosk.x + dx, 1.3, front + 0.11);
      }
      this.#sign([...TXA.sign.cafe, CTX.header], kiosk.x, 3, front + 0.1, 0, 3.1);
    }
    for (let x = x0 + 0.8; x < x1; x += 2) {
      if (Math.hypot(x - zone.gate.x, z1 - zone.gate.z) < 3) continue;
      if (this.heightAt(x, z1 + 0.1) === null) {
        box(1.6, 0.07, 0.07, COLORS.grey, x, 0.65, z1 + 0.08);
        box(0.07, 0.8, 0.07, COLORS.grey, x, 0.4, z1 + 0.08);
      }
    }
  }

  #decoratePlaza(zone) {
    const fountain = this.#findProp('fountain', zone);
    if (!fountain) return;
    const material = mat(COLORS.grey);
    for (const r of [2.4, 3, 3.6]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.055, 64), material);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(fountain.x, 0.035, fountain.z);
      sceneGeo.add(ring);
    }
  }

  #decorateAlley(zone) {
    const { x0, x1, z0, z1 } = zone;
    for (const x of [x0 - 0.25, x1 + 0.25]) {
      for (let z = z0 + 1; z < z1; z += 2) this.#safeWall(x, z, 0.4, 1.96, 5.5, COLORS.white);
      for (let z = z1 - 3; z > z0; z -= 4) {
        box(0.45, 0.7, 1.1, COLORS.grey, x, 3.1, z);
        box(0.05, 0.5, 0.8, COLORS.dark, x + (x < zone.x ? 0.26 : -0.26), 3.1, z);
        this.#line([x, 1, z], [x, 4.6, z], 0.12, COLORS.grey);
      }
    }
    for (let z = z1 - 3; z > z0 + 1; z -= 4) {
      this.#line([x0, 5, z], [zone.x, 4.4, z + 0.3], 0.035);
      this.#line([zone.x, 4.4, z + 0.3], [x1, 5, z], 0.035);
    }
  }

  #inlayDeck(zone) {
    const { x0, x1, z0, z1 } = zone;
    for (let z = z0 + 1; z < z1; z += 2)
      for (let x = x0 + 1; x < x1; x += 2) {
        const h = this.heightAt(x, z);
        if (h === null || h < 1 || this.#tileAtPoint(x, z)?.type !== 'floor') continue;
        box(1.9, 0.012, 0.025, COLORS.grey, x, h + 0.012, z - 0.94);
        box(0.025, 0.012, 1.9, COLORS.grey, x - 0.94, h + 0.012, z);
      }
  }

  #dressProps() {
    const dressers = new Map([
      ['planter', (x, y, z) => this.#planter(x, y, z, true)],
      ['streetTree', (x, y, z) => this.#planter(x, y, z, true)],
      ['hedge', (x, y, z) => this.#planter(x, y, z)],
      ['lamp', (x, y, z) => this.#lamp(x, y, z)],
      ['streetLamp', (x, y, z) => this.#lamp(x, y, z)],
      ['bench', (x, y, z) => this.#dressBench(x, y, z)],
      ['umbrella', (x, y, z) => this.#umbrella(x, y, z)],
      ['rack', (x, y, z) => this.#rack(x, y, z)],
      ['solar', (x, y, z) => this.#solar(x, y, z)],
      ['antenna', (x, y, z) => this.#antenna(x, y, z)],
      ['viewer', (x, y, z) => this.#viewer(x, y, z)],
      ['windsock', (x, y, z) => this.#windsock(x, y, z)],
      ['ac', (x, y, z) => this.#cooler(x, y, z, true)],
      ['fan', (x, y, z) => this.#cooler(x, y, z, false)],
      ['table', (x, y, z) => this.#table(x, y, z)],
      ['speaker', (x, y, z) => this.#speaker(x, y, z)],
      ['capacitors', (x, y, z) => this.#capacitors(x, y, z)],
      ['container', (x, y, z) => this.#container(x, y, z, 1.6, 1.6, 2.8, ACCENT)],
      ['pallet', (x, y, z) => this.#palletStack(x, y, z, ACCENT)],
      ['crates', (x, y, z) => this.#palletStack(x, y, z, COLORS.white)],
      ['forklift', (x, y, z) => this.#forklift(x, y, z)],
      ['vending', (x, y, z) => this.#vending(x, y, z)],
      ['pipes', (x, y, z) => this.#pipes(x, y, z)],
      ['bins', (x, y, z) => this.#bins(x, y, z)]
    ]);
    for (const p of this.props) {
      if (!p.dressing) continue;
      dressers.get(p.kind)?.(p.x, p.y || 0, p.z);
    }
  }

  #dressZoneDetails() {
    const decorators = new Map([
      ['bar', zone => this.#decorateBar(zone)],
      ['harbor', zone => this.#decorateHarbor(zone)],
      ['skydeck', zone => this.#decorateSkydeck(zone)],
      ['server_garden', zone => this.#decorateServerGarden(zone)],
      ['cafe', zone => this.#decorateCafe(zone)],
      ['plaza', zone => this.#decoratePlaza(zone)],
      ['alley', zone => this.#decorateAlley(zone)]
    ]);
    for (const zone of this.zones.slice(1)) {
      decorators.get(zone.kind)?.(zone);
      this.#inlayDeck(zone);
    }
  }

  #paintCrosswalks() {
    const stencilTexture = textTex(256, 64, (g, w) => {
      g.fillStyle = '#465760';
      g.font = 'bold 35px sans-serif';
      g.textAlign = 'center';
      g.fillText(CTX.aiOnly, w / 2, 46);
    });
    for (const [x, z, ry] of CROSSWALKS) {
      for (let k = -2; k <= 2; k++) {
        const dx = ry ? k * 0.42 : 0;
        const dz = ry ? 0 : k * 0.42;
        box(ry ? 0.2 : 2.8, 0.018, ry ? 2.8 : 0.2, COLORS.white, x + dx, 0.025, z + dz);
      }
      const stencil = plane(stencilTexture, 2, 0.5, x, 0.04, z + 3, 0);
      stencil.rotation.x = -Math.PI / 2;
    }
  }

  #dressStreetProps() {
    for (const p of this.props) {
      if (p.zone !== 'street' || !p.dressing) continue;
      for (const dx of [-0.7, 0.7]) this.#cylinder(0.09, 0.6, COLORS.dark, p.x + dx, 0, p.z + 0.75);
      if (Math.abs(p.z) % 3 === 1) {
        const before = sceneGeo.children.length;
        secCam([p.x, p.z], { height: 3.4, broken: false });
        this.#markLive(before);
      }
    }
  }

  #dressScene() {
    this.#dressProps();
    this.#dressZoneDetails();
    this.#paintCrosswalks();
    this.#dressStreetProps();
  }

  build(signs) {
    this.#jets = [];
    this.#flickers = [];
    this.#lod = [];
    this.#placed = [];
    this.#signs = signs;
    const originalChildren = new Set(sceneGeo.children);
    this.#buildElevatedFloors();
    this.#buildStairs();
    this.#buildRails();
    this.#buildCurbs();
    this.#buildSkyline();
    this.#buildFence();
    this.#buildZones();
    this.#buildProps();
    for (const seat of this.seats.filter(s => s.chair && !s.stool)) chair(seat.x, seat.z, seat.h);
    this.#sign([...CTX.rooftop, CTX.header], (this.skyway.x0 + this.skyway.x1) / 2, 7, (SKYWAY_Z0 + SKYWAY_Z1) / 2, 0, 4);
    this.#dressScene();
    const animated = new Set([...this.#jets, ...this.#flickers].map(j => j.m));
    for (const r of this.#lod) {
      r.near.traverse(o => animated.add(o));
      r.far.traverse(o => animated.add(o));
    }
    const seasonal = new Set((crowns ?? []).map(c => c.m));
    City.#bake(sceneGeo, originalChildren, o => animated.has(o) || seasonal.has(o.material));
    return {
      update: t => {
        for (const r of this.#lod) {
          const close = Math.hypot(camera.position.x - r.x, camera.position.z - r.z) < LOD_DISTANCE;
          r.near.visible = close;
          r.far.visible = !close;
        }
        for (const j of this.#jets) j.m.scale.y = 0.8 + 0.2 * Math.sin(t * 2.2);
        for (const f of this.#flickers) f.m.visible = !(Math.sin(t * 1.3 + f.phase) > 0.9 && Math.sin(t * 37) > -0.2);
      }
    };
  }

  static #bake(scene, originalChildren, keepLive = () => false) {
    scene.updateMatrixWorld(true);
    const groups = new Map();
    const sources = [];
    const v = new THREE.Vector3();
    const isBakeable = o => {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.userData.cityLive || keepLive(o)) return false;
      const m = o.material;
      return !Array.isArray(m) && m.isMeshBasicMaterial && !m.map && !m.vertexColors;
    };
    const groupFor = m => {
      const key = [m.side, m.transparent, m.opacity, m.depthWrite, m.alphaTest].join('/');
      let group = groups.get(key);
      if (!group) {
        group = { material: m, positions: [], colors: [], indices: [] };
        groups.set(key, group);
      }
      return group;
    };
    const absorb = o => {
      const m = o.material;
      const group = groupFor(m);
      const geo = o.geometry;
      const position = geo.attributes.position;
      const base = group.positions.length / 3;
      for (let i = 0; i < position.count; i++) {
        v.fromBufferAttribute(position, i).applyMatrix4(o.matrixWorld);
        group.positions.push(v.x, v.y, v.z);
        group.colors.push(m.color.r, m.color.g, m.color.b);
      }
      if (geo.index) for (const index of geo.index.array) group.indices.push(base + index);
      else for (let i = 0; i < position.count; i++) group.indices.push(base + i);
      sources.push(o);
    };
    const collect = o => {
      if (!o.visible) return;
      if (isBakeable(o)) absorb(o);
      for (const child of o.children) collect(child);
    };
    for (const root of [...scene.children]) if (!originalChildren.has(root)) collect(root);
    for (const o of sources) o.removeFromParent();
    for (const group of groups.values()) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(group.positions, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(group.colors, 3));
      geo.setIndex(group.indices);
      geo.computeBoundingSphere();
      const m = group.material;
      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({
          vertexColors: true,
          side: m.side,
          transparent: m.transparent,
          opacity: m.opacity,
          depthWrite: m.depthWrite,
          alphaTest: m.alphaTest
        })
      );
      mesh.userData.cityStatic = true;
      mesh.name = 'City static dressing';
      scene.add(mesh);
    }
  }

  static createBatcher(scene) {
    const groups = new Map();
    const known = new WeakSet();
    const signatures = new WeakMap();
    const unitBox = new THREE.BoxGeometry(1, 1, 1);
    const scale = new THREE.Matrix4();
    const matrix = new THREE.Matrix4();
    const hashArray = (hash, array) => {
      const words = array.byteLength % 4 === 0 ? new Uint32Array(array.buffer, array.byteOffset, array.byteLength / 4) : new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
      for (const v of words) hash = Math.imul(hash ^ v, 16777619);
      return hash;
    };
    const signature = geo => {
      if (signatures.has(geo)) return signatures.get(geo);
      const position = geo.attributes.position;
      let key;
      if (position?.array) {
        let hash = hashArray(2166136261, position.array);
        if (geo.index?.array) hash = hashArray(hash, geo.index.array);
        key = geo.type + JSON.stringify(geo.parameters || {}) + ':' + (hash >>> 0);
      } else key = geo.uuid;
      signatures.set(geo, key);
      return key;
    };
    const isBatchable = o =>
      o.isMesh &&
      !o.userData.cityStatic &&
      !o.isInstancedMesh &&
      !known.has(o) &&
      !Array.isArray(o.material) &&
      (o.material?.isMeshBasicMaterial || o.material?.isMeshToonMaterial) &&
      !o.material.map;
    const treeState = o => {
      let state = VISIBLE;
      for (let p = o; p; p = p.parent) {
        if (!p.visible) state = HIDDEN;
        if (p === scene) return state;
      }
      return DETACHED;
    };
    const createGroupMaterial = m =>
      m.isMeshToonMaterial
        ? new THREE.MeshToonMaterial({
          color: 0xffffff,
          gradientMap: m.gradientMap,
          side: m.side,
          vertexColors: !!m.vertexColors
        })
        : new THREE.MeshBasicMaterial({
          color: 0xffffff,
          side: m.side,
          transparent: m.transparent,
          opacity: m.opacity,
          depthWrite: m.depthWrite,
          alphaTest: m.alphaTest,
          vertexColors: !!m.vertexColors
        });
    const groupFor = (o, isBox) => {
      const m = o.material;
      const key = (isBox ? 'box' : signature(o.geometry)) + ':' + [m.type, m.side, m.transparent, m.opacity, m.depthWrite, m.alphaTest, !!m.vertexColors, m.gradientMap?.uuid].join(',');
      let group = groups.get(key);
      if (!group) {
        group = { sources: [], geo: isBox ? unitBox : o.geometry, material: createGroupMaterial(m), mesh: null, capacity: 0 };
        groups.set(key, group);
      }
      return group;
    };
    const ensureCapacity = group => {
      if (group.sources.length <= group.capacity) return;
      if (group.mesh) {
        scene.remove(group.mesh);
        group.mesh.dispose();
      }
      group.capacity = Math.max(16, group.sources.length * 2);
      group.mesh = new THREE.InstancedMesh(group.geo, group.material, group.capacity);
      group.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      group.mesh.frustumCulled = false;
      scene.add(group.mesh);
    };
    const discover = () => {
      const found = [];
      scene.traverse(o => {
        if (isBatchable(o)) found.push(o);
      });
      const grown = new Set();
      for (const o of found) {
        known.add(o);
        const isBox = o.geometry.type === 'BoxGeometry';
        const p = o.geometry.parameters;
        const group = groupFor(o, isBox);
        group.sources.push({ o, mask: o.layers.mask, dim: isBox ? [p.width, p.height, p.depth] : null });
        grown.add(group);
        o.layers.set(31);
      }
      for (const group of grown) ensureCapacity(group);
    };
    const syncGroup = group => {
      const { sources, mesh } = group;
      let kept = 0;
      let count = 0;
      for (const source of sources) {
        const { o, dim } = source;
        const state = treeState(o);
        if (state === DETACHED) {
          known.delete(o);
          o.layers.mask = source.mask;
          continue;
        }
        sources[kept++] = source;
        if (state === HIDDEN) continue;
        matrix.copy(o.matrixWorld);
        if (dim) matrix.multiply(scale.makeScale(...dim));
        mesh.setMatrixAt(count, matrix);
        mesh.setColorAt(count, o.material.color);
        ++count;
      }
      sources.length = kept;
      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    };
    return {
      update() {
        discover();
        scene.updateMatrixWorld(true);
        for (const group of groups.values()) syncGroup(group);
      }
    };
  }
}