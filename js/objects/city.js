export const TILE = 2;
export const SIZE = 60;
export const LEVEL = 1.6;

const COUNT = SIZE * SIZE;
const HALF = SIZE * TILE / 2;
const ZONE_LIMIT = 54;
const MAX_STEP = .45;
const WALL = 3.2;
const ROOF = 3.2;
const SKYWAY_Z0 = -46;
const SKYWAY_Z1 = -42;
const HUB = { x: 0, z: 11 };
const BODY = .3;
const RING = [[BODY, 0], [-BODY, 0], [0, BODY], [0, -BODY], [.21, .21], [.21, -.21], [-.21, .21], [-.21, -.21]];
const KINDS = ['plaza', 'cafe', 'alley', 'bar', 'harbor', 'skydeck', 'server_garden'];
const FIXED_SLOTS = [{ x: -24, z: -40 }, { x: 16, z: -40 }];
const OUTER_SLOTS = [{ x: -42, z: 0 }, { x: 42, z: 0 }, { x: -32, z: 40 }, { x: 32, z: 40 }, { x: 0, z: 42 }];
const STREET_RECTS = [
  [-2, -26, 2, -16], [-2, 16, 2, 28], [-28, -2, -22, 2], [22, -2, 28, 2],
  [-28, -28, 28, -24], [-28, 24, 28, 28], [-28, -24, -24, 24], [24, -24, 28, 24]
];
const VENUES = { cafe: [4, 4, 2.2], bar: [2, 8, 1.1] };
const CHAIR_OFFSETS = [[1.35, 0, Math.PI / 2], [-1.35, 0, -Math.PI / 2], [0, 1.35, 0], [0, -1.35, Math.PI]];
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
const SKYDECK_EQUIPMENT = ['antenna', 'solar', 'solar', 'antenna', 'windsock', 'solar', 'viewer', 'bench', 'ac', 'antenna', 'solar'];

const rng = seed => {
  let n = seed >>> 0;
  return () => {
    n += 0x6D2B79F5;
    let t = n;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};

const snap = v => Math.floor(v / TILE) * TILE;
const idAt = (x, z) => x < -HALF || z < -HALF || x >= HALF || z >= HALF ? -1 : Math.floor((z + HALF) / TILE) * SIZE + Math.floor((x + HALF) / TILE);
const point = i => ({ x: i % SIZE * TILE - HALF + 1, z: Math.floor(i / SIZE) * TILE - HALF + 1 });
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

const neighbors = i => {
  const list = [];
  if (i % SIZE > 0) list.push(i - 1);
  if (i % SIZE < SIZE - 1) list.push(i + 1);
  if (i >= SIZE) list.push(i - SIZE);
  if (i < COUNT - SIZE) list.push(i + SIZE);
  return list;
};

const createPark = () => ({
  id: 'park',
  kind: 'park',
  x0: -22,
  z0: -16,
  x1: 22,
  z1: 16,
  x: 0,
  z: 0,
  gate: { x: 0, z: 15 },
  gateSide: 'S'
});

export function generateCity(seed = 0) {
  seed = Number(seed) >>> 0;
  const random = rng(seed);
  const integer = (a, b) => a + Math.floor(random() * (b - a + 1));
  const shuffle = list => {
    for (let i = list.length - 1; i > 0; --i) {
      const j = integer(0, i);
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };

  const tiles = Array.from({ length: COUNT }, () => ({ type: 'blocked', h: 0, zone: 'street', solid: 0 }));
  const zones = [createPark()];
  const props = [];
  const stairs = [];
  const seats = [];
  const spots = {};
  const rogueSpots = {};
  const circles = [];
  let graph = [];
  let component = new Int32Array(COUNT);
  let hub = -1;
  let cellCache = new Map();
  const routeCache = new Map();

  const heightAt = (x, z) => {
    const i = idAt(x, z);
    if (i < 0 || tiles[i].type === 'blocked') return null;
    const t = tiles[i];
    if (t.type !== 'ramp') return t.h;
    const z0 = Math.floor((z + HALF) / TILE) * TILE - HALF;
    return t.h0 + (t.h1 - t.h0) * (1 - (z - z0) / TILE);
  };

  const rect = (x0, z0, x1, z1, h = 0, zone = 'street', type = 'floor') => {
    for (let z = z0; z < z1; z += TILE)
      for (let x = x0; x < x1; x += TILE) {
        const i = idAt(x + 1, z + 1);
        if (i >= 0) tiles[i] = { type, h, zone, solid: type === 'blocked' ? WALL : h };
      }
  };

  const paveCell = i => {
    const p = point(i);
    rect(p.x - 1, p.z - 1, p.x + 1, p.z + 1);
  };

  const carveHub = () => {
    rect(-22, -16, 22, 16, 0, 'park');
    for (const [x0, z0, x1, z1] of STREET_RECTS) rect(x0, z0, x1, z1);
  };

  const placeZones = () => {
    const slots = [...FIXED_SLOTS, ...shuffle([...OUTER_SLOTS])];
    const chosen = shuffle([...KINDS]);
    chosen.forEach((kind, n) => {
      const slot = slots[n];
      const w = integer(9, 11) * 2;
      const d = n < 2 ? 24 : integer(9, 12) * 2;
      const x = slot.x + integer(-1, 1) * 2;
      const z = n < 2 ? -40 : slot.z + integer(-1, 1) * 2;
      const gateSide = ['S', 'E', 'W'][integer(0, 2)];
      const x0 = Math.max(-ZONE_LIMIT, snap(x - w / 2));
      const x1 = Math.min(ZONE_LIMIT, snap(x + w / 2));
      const z0 = Math.max(-ZONE_LIMIT, snap(z - d / 2));
      const z1 = Math.min(ZONE_LIMIT, snap(z + d / 2));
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
        gate: gateSide === 'S' ? { x: snap(x) + 1, z: z1 - 1 } : { x: gateSide === 'E' ? x1 - 1 : x0 + 1, z: z1 - 3 }
      };
      zones.push(zone);
      rect(zone.x0, zone.z0, zone.x1, zone.z1, 0, zone.id);
    });
  };

  const findStreetRoute = start => {
    const prev = new Int32Array(COUNT).fill(-2);
    const queue = [start];
    prev[start] = -1;
    for (let q = 0; q < queue.length; ++q) {
      const i = queue[q];
      if (tiles[i].type === 'floor' && tiles[i].zone === 'street') {
        const route = [];
        for (let k = i; k >= 0; k = prev[k]) route.push(k);
        return route;
      }
      for (const j of neighbors(i)) {
        if (prev[j] !== -2) continue;
        const a = point(j);
        if (Math.abs(a.x) > 55 || Math.abs(a.z) > 55 || Math.abs(a.x) < 23 && Math.abs(a.z) < 19) continue;
        if (tiles[j].zone !== 'street') continue;
        prev[j] = i;
        queue.push(j);
      }
    }
    return [];
  };

  const connectGates = () => {
    for (const zone of zones.slice(1)) {
      const { gate, gateSide } = zone;
      const start = idAt(
        gate.x + (gateSide === 'E' ? 2 : gateSide === 'W' ? -2 : 0),
        gate.z + (gateSide === 'S' ? 2 : 0)
      );
      for (const i of findStreetRoute(start))
        if (tiles[i].zone !== zone.id) paveCell(i);
    }
  };

  const rampRun = (x0, zEnd, height, zone) => {
    const runs = Math.round(height / LEVEL);
    const zStart = zEnd + runs * 2;
    for (let k = 0; k < runs; ++k)
      for (let dx = 0; dx < 4; dx += TILE) {
        const i = idAt(x0 + dx + 1, zStart - (k + 1) * 2 + 1);
        if (i < 0) continue;
        tiles[i] = {
          type: 'ramp',
          h: k * LEVEL,
          h0: k * LEVEL,
          h1: (k + 1) * LEVEL,
          dir: 'N',
          zone,
          solid: (k + 1) * LEVEL
        };
      }
    stairs.push({ x0, x1: x0 + 4, z0: zEnd, z1: zStart, h0: 0, h1: height, zone });
  };

  const buildRooftops = () => {
    zones.forEach((zone, index) => {
      if (index === 0 || !zone.rooftop) return;
      const linked = index < 3;
      const height = zone.kind === 'skydeck' && random() < .5 ? 4.8 : zone.kind === 'harbor' ? LEVEL * integer(1, 3) : ROOF;
      const rear = zone.z0 + 8;
      rect(zone.x0, zone.z0, zone.x1, rear, height, zone.id);
      if (linked) rect(zone.x0, zone.z0, zone.x1, SKYWAY_Z1, ROOF, zone.id);
      const end = linked ? SKYWAY_Z1 : rear;
      const deckHeight = linked ? ROOF : height;
      rampRun(snap(zone.x) - 2, end, deckHeight, zone.id);
      zone.stair = stairs.at(-1);
      zone.deckHeight = deckHeight;
    });
  };

  const buildSkyway = () => {
    const west = zones[1];
    const east = zones[2];
    rect(west.x1, SKYWAY_Z0, east.x0, SKYWAY_Z1, ROOF, 'street');
    return {
      x0: west.x0,
      x1: east.x1,
      z0: SKYWAY_Z0,
      z1: SKYWAY_Z1,
      h: ROOF,
      zones: [west.id, east.id]
    };
  };

  const blockedProp = (zone, kind, x0, z0, w, d, h) => {
    x0 = snap(x0);
    z0 = snap(z0);
    const cells = [];
    for (let z = z0; z < z0 + d; z += TILE)
      for (let x = x0; x < x0 + w; x += TILE) {
        const i = idAt(x + 1, z + 1);
        if (i < 0) return;
        const t = tiles[i];
        if (t.type !== 'floor' || t.h !== 0 || t.zone !== zone.id) return;
        if (distance({ x: x + 1, z: z + 1 }, zone.gate) < 4) return;
        if (stairs.some(r => x + 1 >= r.x0 - 1 && x + 1 <= r.x1 + 1 && z + 1 >= r.z1 && z + 1 <= r.z1 + 3)) return;
        cells.push(i);
      }
    for (const i of cells) tiles[i] = { type: 'blocked', h: 0, zone: zone.id, solid: h, prop: kind };
    const prop = { kind, zone: zone.id, x: x0 + w / 2, z: z0 + d / 2, w, d, h };
    props.push(prop);
    return prop;
  };

  const furnishZone = zone => {
    const feature = (kind, w, d, h) => {
      const first = blockedProp(zone, kind, zone.x0 + 2, zone.z1 - 8, w, d, h);
      if (first) return first;
      for (let pz = zone.z1 - d - 2; pz >= zone.z0; pz -= TILE)
        for (let px = zone.x0 + 2; px <= zone.x1 - w; px += TILE) {
          const placed = blockedProp(zone, kind, px, pz, w, d, h);
          if (placed) return placed;
        }
      throw new Error(`No space for ${kind} in seed ${seed}`);
    };

    switch (zone.kind) {
      case 'plaza':
        feature('fountain', 4, 4, .8);
        break;
      case 'cafe': {
        feature('cafe', ...VENUES.cafe);
        const tables = [feature('lowtable', 2, 2, .75), feature('lowtable', 2, 2, .75)];
        for (const table of tables)
          for (const [dx, dz, heading] of CHAIR_OFFSETS) {
            const sx = table.x + dx;
            const sz = table.z + dz;
            if (heightAt(sx, sz) === 0 && !seats.some(s => Math.hypot(s.x - sx, s.z - sz) < .7))
              seats.push({ x: sx, z: sz, h: heading, chair: true, y: 0, zone: zone.id });
          }
        break;
      }
      case 'bar': {
        const venue = feature('bar', ...VENUES.bar);
        const side = venue.x < zone.x ? 1 : -1;
        for (let k = 0; k < 6; k++)
          seats.push({ x: venue.x + side * 1.6, z: venue.z - 3 + k * 1.2, h: side * Math.PI / 2, chair: true, stool: true, y: 0, zone: zone.id });
        blockedProp(zone, 'table', zone.x1 - 6, zone.z1 - 8, 2, 2, 1.1);
        break;
      }
      case 'alley':
        feature('vending', 2, 4, 2);
        blockedProp(zone, 'alleywall', zone.x1 - 2, zone.z1 - 10, 2, 6, 5);
        for (let pz = zone.z0; pz < zone.z1; pz += TILE)
          for (const px of [zone.x0, zone.x1 - 2]) blockedProp(zone, 'alleyFacade', px, pz, 2, 2, 5.5);
        break;
      case 'harbor':
        feature('water', 4, 4, 0);
        feature('crane', 2, 2, 7);
        break;
      case 'server_garden':
        for (let j = 0; j < 3; ++j) blockedProp(zone, 'servers', zone.x0 + 2 + j * 6, zone.z1 - 10, 2, 6, 2.4);
        break;
    }
  };

  const seatFountains = () => {
    for (const p of props.filter(prop => prop.kind === 'fountain')) {
      const zone = zones.find(z => z.id === p.zone);
      const z = zone.z1 - 2.2;
      for (const dx of [-3.4, 3.4]) {
        const x = p.x + dx;
        if (heightAt(x, z) === 0) seats.push({ x, z, h: 0, zone: p.zone });
      }
    }
  };

  const occupy = (zone, kind, i, x, z, h) => {
    const t = tiles[i];
    tiles[i] = { ...t, type: 'blocked', solid: t.h + h, prop: kind };
    props.push({ kind, zone: zone.id, x, z, w: 1.6, d: 1.6, h, y: t.h, dressing: true });
  };

  const tryDress = (zone, kind, x, z, h) => {
    const i = idAt(x, z);
    const t = tiles[i];
    if (!t || t.type !== 'floor' || t.zone !== zone.id) return false;
    if (distance({ x, z }, zone.gate) < 3.5 || seats.some(s => distance(s, { x, z }) < 2.2)) return false;
    if (stairs.some(r => x > r.x0 - 2 && x < r.x1 + 2 && z > r.z0 - 2 && z < r.z1 + 3)) return false;
    if (neighbors(i).some(j => tiles[j].type !== 'floor' || tiles[j].h !== t.h)) return false;
    if (t.h > 0 && z > -47 && z < -41) return false;
    occupy(zone, kind, i, x, z, h);
    return true;
  };

  const dressSkydeckStrip = zone => {
    let k = 0;
    for (let x = zone.x0 + 1; x < zone.x1; x += TILE) {
      const z = zone.z0 + 1;
      const i = idAt(x, z);
      const t = tiles[i];
      if (t.type !== 'floor' || t.h < 1) continue;
      const kind = SKYDECK_EQUIPMENT[k++ % SKYDECK_EQUIPMENT.length];
      occupy(zone, kind, i, x, z, kind === 'antenna' ? 4.2 : kind === 'windsock' ? 3.6 : 1.6);
    }
  };

  const dressZones = () => {
    for (const zone of zones.slice(1)) {
      const recipe = RECIPES[zone.kind];
      let n = 0;
      for (let z = zone.z1 - 3; z > zone.z0 + 1; z -= 4)
        for (let x = zone.x0 + 3; x < zone.x1 - 1; x += 4) {
          if (zone.kind === 'skydeck' && (heightAt(x, z) || 0) > 0) continue;
          const kind = recipe[n % recipe.length];
          if (tryDress(zone, kind, x, z, DRESSING_HEIGHTS[kind] || 1.4)) n++;
        }
      if (zone.kind === 'skydeck') dressSkydeckStrip(zone);
    }
  };

  const furnishStreets = () => {
    for (let z = -25; z <= 25; z += 10)
      for (const x of [-27, 27]) {
        const t = tiles[idAt(x, z)];
        if (t?.type !== 'floor' || t.zone !== 'street' || t.h !== 0) continue;
        const px = x + (x < 0 ? -2 : 2);
        const outer = tiles[idAt(px, z)];
        if (outer?.type !== 'blocked' || outer.prop || outer.solid !== 0) continue;
        outer.prop = 'streetPlanter';
        outer.solid = 4.5;
        props.push({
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
  };

  const circleClear = (x, z, pad = .35) => circles.every(o => Math.hypot(x - o.x, z - o.z) >= o.r + pad);

  const trace = (a, b, obstacles = true) => {
    let h = heightAt(a.x, a.z);
    if (h === null) return false;
    const count = Math.max(1, Math.ceil(distance(a, b) / .18));
    for (let k = 1; k <= count; ++k) {
      const u = k / count;
      const x = a.x + (b.x - a.x) * u;
      const z = a.z + (b.z - a.z) * u;
      const next = heightAt(x, z);
      if (next === null || Math.abs(next - h) > MAX_STEP || obstacles && !circleClear(x, z)) return false;
      if (k > 1) {
        const prevU = (k - 1) / count;
        const px = a.x + (b.x - a.x) * prevU;
        const pz = a.z + (b.z - a.z) * prevU;
        for (const [cx, cz] of [[px, z], [x, pz]]) {
          const ch = heightAt(cx, cz);
          if (ch === null || Math.abs(ch - h) > MAX_STEP || Math.abs(ch - next) > MAX_STEP) return false;
        }
      }
      h = next;
    }
    return true;
  };

  const linkTile = i => {
    const a = point(i);
    const col = i % SIZE;
    const row = Math.floor(i / SIZE);
    const adjacent = neighbors(i);
    for (const dx of [-1, 1])
      for (const dz of [-1, 1]) {
        const x = col + dx;
        const z = row + dz;
        if (x >= 0 && x < SIZE && z >= 0 && z < SIZE) adjacent.push(z * SIZE + x);
      }
    for (const j of adjacent) {
      if (tiles[j].type === 'blocked') continue;
      const b = point(j);
      const mx = (a.x + b.x) / 2;
      const mz = (a.z + b.z) / 2;
      const ex = (b.x - a.x) * .0001;
      const ez = (b.z - a.z) * .0001;
      const ah = heightAt(mx - ex, mz - ez);
      const bh = heightAt(mx + ex, mz + ez);
      if (ah !== null && bh !== null && Math.abs(ah - bh) <= MAX_STEP && trace(a, b)) graph[i].push(j);
    }
  };

  const labelComponents = () => {
    component = new Int32Array(COUNT).fill(-1);
    let c = 0;
    for (let i = 0; i < COUNT; ++i) {
      if (tiles[i].type === 'blocked' || component[i] >= 0) continue;
      const p = point(i);
      if (!circleClear(p.x, p.z)) continue;
      const queue = [i];
      component[i] = c;
      for (let k = 0; k < queue.length; ++k)
        for (const j of graph[queue[k]])
          if (component[j] < 0) {
            component[j] = c;
            queue.push(j);
          }
      ++c;
    }
  };

  const rebuild = () => {
    graph = Array.from({ length: COUNT }, () => []);
    routeCache.clear();
    cellCache = new Map();
    for (let i = 0; i < COUNT; ++i) {
      if (tiles[i].type === 'blocked') continue;
      const p = point(i);
      if (circleClear(p.x, p.z)) linkTile(i);
    }
    labelComponents();
    hub = component[idAt(HUB.x, HUB.z)];
  };

  const discardIslands = () => {
    for (let i = 0; i < COUNT; ++i)
      if (tiles[i].type !== 'blocked' && component[i] !== hub)
        tiles[i] = { ...tiles[i], type: 'blocked', solid: .15, unused: true };
  };

  const placeInfill = () => {
    for (let z = -52; z <= 46; z += 8)
      for (let x = -52; x <= 46; x += 8) {
        if (Math.abs(x) < 24 && Math.abs(z) < 20 || x < 8 && x + 6 > -8 && z >= 16 && z < 32 || random() > .62) continue;
        const cells = [];
        for (let dz = 0; dz < 6; dz += TILE)
          for (let dx = 0; dx < 6; dx += TILE) {
            const i = idAt(x + dx + 1, z + dz + 1);
            const t = tiles[i];
            if (t.type === 'blocked' && !t.prop && !t.unused && t.solid === 0) cells.push(i);
          }
        if (cells.length !== 9) continue;
        const h = integer(3, 7) * LEVEL;
        for (const i of cells) tiles[i].solid = h;
        props.push({ kind: 'building', zone: 'street', x: x + 3, z: z + 3, w: 6, d: 6, h });
      }
  };

  const roomy = (x, z) => {
    const h = heightAt(x, z);
    if (h === null) return false;
    for (const [ox, oz] of RING) {
      const s = heightAt(x + ox, z + oz);
      if (s === null || s - h > MAX_STEP) return false;
    }
    return true;
  };

  const wide = (a, b) => {
    if (!trace(a, b)) return false;
    const n = Math.max(1, Math.ceil(distance(a, b) / .25));
    for (let k = 1; k < n; ++k) {
      const u = k / n;
      if (!roomy(a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u)) return false;
    }
    return true;
  };

  const anchor = p => {
    const i = idAt(p.x, p.z);
    if (i < 0) return -1;
    if (graph[i].length && component[i] === hub && trace(p, point(i))) return i;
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
        if (!graph[j].length || component[j] !== hub) continue;
        const a = point(j);
        const d = distance(p, a);
        if (d < score && trace(p, a)) {
          best = j;
          score = d;
        }
      }
    return best;
  };

  const nearest = p => {
    const i = idAt(p.x, p.z);
    if (i >= 0 && tiles[i].type !== 'blocked' && graph[i].length && component[i] === hub && circleClear(p.x, p.z))
      return { x: p.x, z: p.z, y: heightAt(p.x, p.z) };
    if (i >= 0 && tiles[i].type !== 'blocked' && circleClear(p.x, p.z, .33) && anchor(p) >= 0)
      return { x: p.x, z: p.z, y: heightAt(p.x, p.z) };
    let best = -1;
    let score = Infinity;
    for (let j = 0; j < COUNT; ++j)
      if (graph[j].length && component[j] === hub) {
        const d = distance(point(j), p);
        if (d < score) {
          score = d;
          best = j;
        }
      }
    const a = best >= 0 ? point(best) : { x: HUB.x, z: HUB.z };
    return { ...a, y: heightAt(a.x, a.z) };
  };

  const searchRoute = (start, goal) => {
    const open = [start];
    const inOpen = new Uint8Array(COUNT);
    const score = new Float64Array(COUNT).fill(Infinity);
    const f = new Float64Array(COUNT).fill(Infinity);
    const prev = new Int32Array(COUNT).fill(-1);
    score[start] = 0;
    f[start] = distance(point(start), point(goal));
    inOpen[start] = 1;
    while (open.length) {
      let n = 0;
      for (let k = 1; k < open.length; ++k)
        if (f[open[k]] < f[open[n]]) n = k;
      const i = open[n];
      open[n] = open.at(-1);
      open.pop();
      inOpen[i] = 0;
      if (i === goal) {
        const raw = [];
        for (let k = goal; k >= 0; k = prev[k]) {
          raw.push(point(k));
          if (k === start) break;
        }
        return raw.reverse();
      }
      for (const j of graph[i]) {
        const s = score[i] + distance(point(i), point(j)) + Math.abs(tiles[i].h - tiles[j].h) * .15;
        if (s >= score[j]) continue;
        score[j] = s;
        prev[j] = i;
        f[j] = s + distance(point(j), point(goal));
        if (!inOpen[j]) {
          inOpen[j] = 1;
          open.push(j);
        }
      }
    }
    return null;
  };

  const smoothRoute = raw => {
    const route = [raw[0]];
    for (let k = 0; k < raw.length - 1;) {
      let n = raw.length - 1;
      while (n > k + 1 && !wide(raw[k], raw[n])) --n;
      route.push(raw[n]);
      k = n;
    }
    return route;
  };

  const findPath = (from, to) => {
    const rawStart = idAt(from.x, from.z);
    const rawGoal = idAt(to.x, to.z);
    if (rawStart < 0 || rawGoal < 0 || tiles[rawStart].type === 'blocked' || tiles[rawGoal].type === 'blocked') return [];
    if (trace(from, to)) return [{ x: to.x, z: to.z }];
    const start = anchor(from);
    const goal = anchor(to);
    if (start < 0 || goal < 0) return [];
    const key = start * COUNT + goal;
    let route = routeCache.get(key);
    if (!route) {
      const raw = searchRoute(start, goal);
      if (!raw) return [];
      route = smoothRoute(raw);
      if (routeCache.size > 2048) routeCache.clear();
      routeCache.set(key, route);
    }
    const result = route.map(p => ({ ...p }));
    if (result.length && trace(from, result[0]))
      while (result.length > 1 && wide(from, result[1])) result.shift();
    if (result.length && trace(result.at(-1), to)) result.push({ x: to.x, z: to.z });
    return result;
  };

  const move = (pos, nx, nz, body = false) => {
    const origin = heightAt(pos.x, pos.z) === null ? nearest(pos) : pos;
    const free = body && roomy(origin.x, origin.z);
    const attempt = (x, z) => trace(origin, { x, z }, false) &&
      Math.abs(heightAt(origin.x, origin.z) - heightAt(x, z)) <= MAX_STEP &&
      (!free || roomy(x, z))
      ? { x, z, y: heightAt(x, z) }
      : null;
    return attempt(nx, nz) || attempt(nx, origin.z) || attempt(origin.x, nz) ||
      { x: origin.x, z: origin.z, y: heightAt(origin.x, origin.z) };
  };

  const areaOf = (x, z) => {
    const i = idAt(x, z);
    return i >= 0 ? tiles[i].zone : 'street';
  };

  const walkableCells = zoneId => {
    let cells = cellCache.get(zoneId);
    if (!cells) {
      cells = [];
      for (let i = 0; i < COUNT; ++i)
        if (tiles[i].zone === zoneId && tiles[i].type === 'floor' && graph[i].length && component[i] === hub) cells.push(i);
      cellCache.set(zoneId, cells);
    }
    return cells;
  };

  const refreshSpots = () => {
    for (const zone of zones) {
      if (zone.sealed) {
        spots[zone.id] = spots.park;
        rogueSpots[zone.id] = { x: spots.park[1].x, z: spots.park[1].z };
        continue;
      }
      const cells = walkableCells(zone.id);
      if (!cells.length) throw new Error(`Empty zone ${zone.id} seed ${seed}: ${JSON.stringify(zone)}`);
      const samples = [...cells].sort((a, b) => distance(point(a), zone.gate) - distance(point(b), zone.gate));
      const indices = [.22, .5, .8].map(share => Math.floor(samples.length * share));
      spots[zone.id] = indices.map((k, n) => {
        const p = point(samples[k]);
        return { ...p, r: .28, y: heightAt(p.x, p.z), act: ['look', 'talk', 'hop'][n] };
      });
      if (zone.id !== 'park') rogueSpots[zone.id] = { x: spots[zone.id][1].x, z: spots[zone.id][1].z };
    }
    spots.street = [
      { ...point(idAt(1, -25)), r: .2, act: 'look' },
      { x: 25, z: 1, r: .2, act: 'talk' },
      { x: -25, z: 1, r: .2, act: 'hop' }
    ].map(s => ({ ...s, y: heightAt(s.x, s.z) ?? 0 }));
  };

  carveHub();
  placeZones();
  connectGates();
  buildRooftops();
  const skyway = buildSkyway();
  zones.slice(1).forEach(furnishZone);
  seatFountains();
  dressZones();
  furnishStreets();
  rebuild();
  discardIslands();
  placeInfill();
  rebuild();
  refreshSpots();

  return {
    seed,
    tiles,
    zones,
    props,
    stairs,
    skyway,
    seats,
    spots,
    rogueSpots,
    roomy,
    wideClear: wide,
    heightAt,
    move,
    findPath,
    areaOf,
    nearest,
    pathLen(from, to) {
      const p = findPath(from, to);
      if (!p.length) return Infinity;
      return p.reduce((a, b, i) => a + distance(i ? p[i - 1] : from, b), 0);
    },
    camClear(x, y, z) {
      const i = idAt(x, z);
      if (i < 0) return false;
      const t = tiles[i];
      return t.type === 'blocked' ? y >= (t.solid || 0) + .3 : y >= heightAt(x, z) + .3;
    },
    randIn(zoneId) {
      const cells = walkableCells(zoneId);
      if (!cells.length) return nearest(HUB);
      const p = point(cells[Math.floor(random() * cells.length)]);
      return { ...p, y: heightAt(p.x, p.z) };
    },
    pickZone() {
      return random() < .36 ? 'park' : zones[1 + Math.floor(random() * (zones.length - 1))].id;
    },
    setObstacles(list) {
      circles.length = 0;
      for (const o of list) circles.push(o);
      rebuild();
      refreshSpots();
    },
    sealZone(id) {
      const zone = zones.find(o => o.id === id);
      if (!zone || id === 'park' || zone.sealed) return false;
      zone.sealed = true;
      for (let i = 0; i < COUNT; ++i)
        if (tiles[i].zone === id && tiles[i].type !== 'blocked')
          tiles[i] = { ...tiles[i], type: 'blocked', solid: (tiles[i].h || 0) + .15, sealed: true };
      rebuild();
      refreshSpots();
      return true;
    },
    stats() {
      return {
        walkable: tiles.filter(t => t.type !== 'blocked').length,
        cache: routeCache.size,
        components: new Set([...component].filter(c => c >= 0)).size
      };
    },
    lineClear: trace
  };
}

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
  ['bar', (g, PX, PL, p) => {
    g.fillStyle = '#71909B';
    g.fillRect(PX(p.x - .04), PX(p.z - .8), PL(.06), PL(1.6));
  }],
  ['harbor', (g, PX, PL, p) => {
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = PL(.04);
    g.strokeRect(PX(p.x - .85), PX(p.z - .85), PL(1.7), PL(1.7));
  }],
  ['server_garden', (g, PX, PL, p) => {
    g.fillStyle = '#9DBEC7';
    g.fillRect(PX(p.x - .7), PX(p.z - .04), PL(1.4), PL(.08));
  }],
  ['cafe', (g, PX, PL, p) => {
    g.fillStyle = 'rgba(45,65,70,.12)';
    g.fillRect(PX(p.x - .98), PX(p.z - .95), PL(1.96), PL(.035));
    g.fillRect(PX(p.x - .98), PX(p.z), PL(1.96), PL(.035));
  }]
]);

export function paintCity(city, g, S, PX, PL) {
  city.tiles.forEach((t, i) => {
    if (t.zone === 'park' || t.type === 'blocked' && !t.prop || t.h > 0) return;
    const p = point(i);
    g.fillStyle = (t.zone !== 'street' && ZONE_COLORS.get(t.zone)) || S.walk;
    g.fillRect(PX(p.x - 1), PX(p.z - 1), PL(2) + 1, PL(2) + 1);
    g.strokeStyle = 'rgba(10,32,40,.09)';
    g.lineWidth = 1;
    g.strokeRect(PX(p.x - 1), PX(p.z - 1), PL(2), PL(2));
    if (t.zone === 'street' && i % 3 === 0) {
      g.fillStyle = '#B4D6DB';
      g.fillRect(PX(p.x - .35), PX(p.z - .04), PL(.7), PL(.08));
    }
    ZONE_MARKS.get(t.zone)?.(g, PX, PL, p);
  });
}