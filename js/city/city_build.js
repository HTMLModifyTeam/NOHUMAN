import * as THREE from 'three';
import { CITY_TX as CTX } from '../data/city_tx.js';
import { AREA_TX as TXA } from '../data/TX.js';
import { bakeCity, dressCity } from './city_dress.js';
import { box, cyl, mat, sceneGeo } from '../utils/GeoUtils.js';
import { boardTexture } from '../textures/Board.js';
import { ob, bench, chair, crowns } from './objects.js';
import { secCam } from '../objects/Basics.js';

const GRID = 60;
const CELL_COUNT = GRID * GRID;
const TILE = 2;
const HALF_SPAN = GRID * TILE / 2;
const EPS = .002;
const EDGE = 56;
const LOD_DISTANCE = 25;
const SIGN_ASPECT = 332 / 512;
const SIGN_FRAME = .12;
const SIGN_THICKNESS = .12;
const SIGN_DUPLICATE_RADIUS = 14;
const RING = EDGE + 5;
const HIDDEN = 0;
const VISIBLE = 1;
const DETACHED = 2;
const NEIGHBORS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export const COLORS = {
  white: 0xF1F4F5,
  grey: 0xA9B7BE,
  dark: 0x465760,
  cyan: 0x8ED6E0,
  floor: 0xD6E6E9,
  water: 0x548FAD,
  red: 0xE0392B
};

const cellCenter = i => [i % GRID * TILE - HALF_SPAN + 1, Math.floor(i / GRID) * TILE - HALF_SPAN + 1];

export function buildCity(city, H) {
  const originalChildren = new Set(sceneGeo.children);
  const jets = [];
  const flickers = [];
  const lod = [];
  const placed = [];
  const zoneOf = id => city.zones.find(z => z.id === id);
  const tileAtCell = (col, row) => col >= 0 && col < GRID && row >= 0 && row < GRID ? city.tiles[row * GRID + col] : undefined;
  const tileAtPoint = (px, pz) => tileAtCell(Math.floor((px + HALF_SPAN) / TILE), Math.floor((pz + HALF_SPAN) / TILE));

  const sign = (lines, x, y, z, ry = 0, w = 3.8, warning = false) => {
    const hw = (w + SIGN_FRAME) / 2;
    const hh = (w * SIGN_ASPECT + SIGN_FRAME) / 2;
    const baseY = y;
    const key = lines.filter(t => t !== CTX.header).join('|');
    const dirX = Math.cos(ry);
    const dirZ = -Math.sin(ry);

    if (placed.some(o => o.key === key && Math.hypot(o.x - x, o.z - z) < SIGN_DUPLICATE_RADIUS)) return null;

    const heightAboveGround = (px, pz) => {
      const floor = city.heightAt(px, pz);
      return floor !== null ? Math.max(baseY, floor + 2.15 + w * SIGN_ASPECT / 2) : baseY;
    };
    const overlapping = (px, py, pz) => placed.find(o =>
      Math.hypot(o.x - px, o.z - pz) < o.hw + hw + .25 && Math.abs(o.y - py) < o.hh + hh + .25);
    const inWall = (px, pz) => city.heightAt(px, pz) === null;
    const endsInWall = (px, pz) => [
      inWall(px + dirX * hw, pz + dirZ * hw),
      inWall(px - dirX * hw, pz - dirZ * hw)
    ];
    const halfSunk = (px, pz) => {
      const [a, b] = endsInWall(px, pz);
      return a !== b;
    };

    if (!inWall(x, z)) {
      let moved = false;
      for (let k = 0; k < 16; k++) {
        const [a, b] = endsInWall(x, z);
        if (a === b) break;
        const step = a ? -.25 : .25;
        x += dirX * step;
        z += dirZ * step;
        moved = true;
      }
      if (moved) H.signFix?.push(key);
    }

    y = heightAboveGround(x, z);

    const findFreeSpot = blocker => {
      for (const scale of [1, 1.5, 2.2]) {
        for (const side of [1, -1]) {
          const distance = (blocker.hw + hw + .35) * scale;
          const nx = blocker.x + dirX * distance * side;
          const nz = blocker.z + dirZ * distance * side;
          if (inWall(nx, nz) || halfSunk(nx, nz)) continue;
          const ny = heightAboveGround(nx, nz);
          if (!overlapping(nx, ny, nz)) return { x: nx, y: ny, z: nz };
        }
      }
      const ny = blocker.y + blocker.hh + hh + .35;
      return overlapping(x, ny, z) ? null : { x, y: ny, z };
    };

    const blocker = overlapping(x, y, z);
    if (blocker) {
      const spot = findFreeSpot(blocker);
      if (!spot) return null;
      ({ x, y, z } = spot);
    }

    placed.push({ x, y, z, hw, hh, key });

    const frame = box(w + SIGN_FRAME, w * SIGN_ASPECT + SIGN_FRAME, SIGN_THICKNESS, warning ? COLORS.red : COLORS.dark, x, y, z, [0, ry, 0]);
    frame.userData.cityLive = true;

    const boards = [1, -1].map(side => H.board(boardTexture(lines), x + Math.sin(ry) * .07 * side, z + Math.cos(ry) * .07 * side, ry + (side < 0 ? Math.PI : 0), y, w));
    for (const b of boards) if (b?.material) b.material.transparent = true;

    H.signs?.push({ x, y, z, ry, hw, hh, fr: frame, bs: boards, a: 1 });
    return { x, z };
  };

  const isMergeable = t => t.type === 'floor' || t.prop;

  const buildElevatedFloors = () => {
    const used = new Uint8Array(CELL_COUNT);
    for (let i = 0; i < CELL_COUNT; ++i) {
      const t = city.tiles[i];
      if (used[i] || !isMergeable(t) || t.h <= 0) continue;
      const harbor = t.zone === 'harbor';
      const matches = j => j < CELL_COUNT && !used[j] && isMergeable(city.tiles[j]) && city.tiles[j].h === t.h && (city.tiles[j].zone === 'harbor') === harbor;
      const rowMatches = (start, width) => {
        for (let k = 0; k < width; ++k) if (!matches(start + k)) return false;
        return true;
      };

      let w = 1;
      let d = 1;
      while (i % GRID + w < GRID && matches(i + w)) ++w;
      while (Math.floor(i / GRID) + d < GRID && rowMatches(i + d * GRID, w)) ++d;

      for (let dz = 0; dz < d; ++dz)
        for (let dx = 0; dx < w; ++dx) used[i + dz * GRID + dx] = 1;

      const x = i % GRID * TILE - HALF_SPAN + w;
      const z = Math.floor(i / GRID) * TILE - HALF_SPAN + d;
      box(w * TILE, t.h, d * TILE, COLORS.floor, x, t.h / 2, z);

      if (harbor) {
        for (let y = .4; y < t.h; y += 1.6) box(w * TILE + .03, .08, d * TILE + .03, COLORS.dark, x, y, z);
        for (let a = -w + .5; a < w; a += 1) box(.08, t.h - .15, .07, COLORS.grey, x + a, t.h / 2, z + d + .02);
      }
    }
  };

  const buildStairWedge = ({ x0, x1, z0, z1, h1: h }, material) => {
    const faces = [
      [[x0, 0, z0], [x1, 0, z0], [x1, h, z0], [x0, h, z0]],
      [[x0, h, z0], [x1, h, z0], [x1, 0, z1], [x0, 0, z1]],
      [[x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0]],
      [[x0, 0, z0], [x0, h, z0], [x0, 0, z1]],
      [[x1, 0, z1], [x1, h, z0], [x1, 0, z0]]
    ];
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
  };

  const buildStairs = () => {
    const stepMaterial = mat(COLORS.white);
    const wedgeMaterial = new THREE.MeshBasicMaterial({ color: COLORS.white, side: THREE.DoubleSide });
    for (const run of city.stairs) {
      const near = new THREE.Group();
      const far = new THREE.Group();
      far.visible = false;
      sceneGeo.add(near, far);

      const count = Math.max(1, Math.round(run.h1 / .2));
      const length = run.z1 - run.z0;
      const width = run.x1 - run.x0;
      const cx = (run.x0 + run.x1) / 2;
      const stepDepth = length / count;

      for (let k = 0; k < count; ++k) {
        const h = (k + 1) * run.h1 / count;
        const step = new THREE.Mesh(new THREE.BoxGeometry(width, h, stepDepth + .002), stepMaterial);
        step.position.set(cx, h / 2, run.z1 - (k + .5) * stepDepth);
        near.add(step);
      }

      far.add(buildStairWedge(run, wedgeMaterial));
      lod.push({ near, far, x: cx, z: (run.z0 + run.z1) / 2 });
      sign([...CTX.stairs, CTX.header], cx + width / 2 + 1.4, 1.7, run.z1 + .3, 0, 2.1);
    }
  };

  const buildRails = () => {
    for (let i = 0; i < CELL_COUNT; ++i) {
      const t = city.tiles[i];
      if (t.type === 'blocked') continue;
      const [x, z] = cellCenter(i);

      for (const [dx, dz] of NEIGHBORS) {
        const ex = x + dx;
        const ez = z + dz;
        const ax = dx ? ex : x - 1;
        const az = dz ? ez : z - 1;
        const bx = dx ? ex : x + 1;
        const bz = dz ? ez : z + 1;

        const ha = city.heightAt(ax - dx * EPS + (dx ? 0 : EPS), az - dz * EPS + (dz ? 0 : EPS));
        const hb = city.heightAt(bx - dx * EPS - (dx ? 0 : EPS), bz - dz * EPS - (dz ? 0 : EPS));
        const inner = city.heightAt(ex - dx * EPS, ez - dz * EPS);
        const outer = city.heightAt(ex + dx * EPS, ez + dz * EPS);
        if (inner === null || inner < .4 || outer !== null && inner - outer <= .45) continue;

        const outerTile = tileAtPoint(ex + dx * EPS, ez + dz * EPS);
        if (outerTile?.prop && outerTile.solid >= inner) continue;

        const a = ha ?? inner;
        const b = hb ?? inner;
        const mid = (a + b) / 2;
        const length = Math.hypot(TILE, b - a);
        const slope = Math.atan2(b - a, TILE);

        for (const r of [.5, 1.05])
          box(dx ? .055 : length, .065, dx ? length : .055, COLORS.dark, ex, mid + r, ez, dx ? [-slope, 0, 0] : [0, 0, slope]);
        for (const [px, pz, py] of [[ax, az, a], [bx, bz, b]])
          box(.07, 1.1, .07, COLORS.dark, px, py + .55, pz);
      }
    }
  };

  const buildCurbs = () => {
    for (let i = 0; i < CELL_COUNT; i++) {
      const t = city.tiles[i];
      if (t.type !== 'floor' || t.h !== 0 || t.zone === 'park') continue;
      const [x, z] = cellCenter(i);
      const col = i % GRID;
      const row = Math.floor(i / GRID);
      for (const [dx, dz] of NEIGHBORS) {
        const n = tileAtCell(col + dx, row + dz);
        if (!n || n.type !== 'blocked' || n.zone !== 'street' || n.prop) continue;
        box(dx ? .18 : TILE, .35, dx ? TILE : .18, COLORS.grey, x + dx, .175, z + dz);
      }
    }
  };

  const buildSkyline = () => {
    for (let a = -EDGE; a <= EDGE; a += 8) {
      const height = 12 + ((Math.abs(a) + (city.seed ?? 0)) % 5) * 3;
      for (const [x, z, w, d] of [[a, -RING, 7, 8], [a, RING, 7, 8], [-RING, a, 8, 7], [RING, a, 8, 7]]) {
        box(w, height, d, COLORS.white, x, height / 2, z);
        box(w + .04, .8, d + .04, COLORS.dark, x, height * .68, z);
        box(w + .04, .5, d + .04, COLORS.grey, x, height * .32, z);
        box(w * .7, .16, d * .7, COLORS.cyan, x, height + .1, z);
        box(.12, 2, .12, COLORS.grey, x, height + 1, z);
      }
    }
  };

  const buildFence = () => {
    const span = EDGE * 2;
    for (const a of [-EDGE, EDGE]) {
      for (const y of [.2, 2, 4]) {
        box(span, .09, .09, COLORS.grey, 0, y, a);
        box(.09, .09, span, COLORS.grey, a, y, 0);
      }
      for (let b = -EDGE; b <= EDGE; b += 2) {
        box(.07, 4.2, .07, COLORS.grey, b, 2.1, a);
        box(.07, 4.2, .07, COLORS.grey, a, 2.1, b);
      }
      const warningLines = [CTX.header, CTX.prohibited, CTX.header];
      for (const b of [-36, 0, 36]) {
        sign(warningLines, b, 4.6, a, a < 0 ? 0 : Math.PI, 5.5, true);
        sign(warningLines, a, 4.6, b, a < 0 ? Math.PI / 2 : -Math.PI / 2, 5.5, true);
      }
    }
  };

  const addGateSign = zone => {
    const { gate, gateSide } = zone;
    const texts = TXA.sign[zone.kind] || CTX.sign[zone.kind];
    if (!texts) return;
    const ry = gateSide === 'E' ? Math.PI / 2 : gateSide === 'W' ? -Math.PI / 2 : 0;
    const sx = gate.x + (gateSide === 'S' ? 3 : 0);
    const sz = gate.z + (gateSide === 'S' ? 0 : -3);
    const result = sign([...texts, CTX.header], sx, 2.7, sz, ry, 3.8);
    if (!result) return;
    box(.12, 2.5, .12, COLORS.grey, result.x, 1.25, result.z);
    ob(result.x, result.z, .15);
  };

  const addRearWall = zone => {
    const rearY = city.heightAt(zone.x0 + 1, zone.z0 + 1) ?? 0;
    const runs = [];
    let run = null;
    for (let x = zone.x0; x < zone.x1; x += 2) {
      const inside = city.heightAt(x + 1, zone.z0 + 1);
      const outside = city.heightAt(x + 1, zone.z0 - 1);
      const open = inside !== null && outside !== null && Math.abs(inside - outside) <= .45;
      if (open) run = null;
      else if (run) run[1] = x + 2;
      else runs.push(run = [x, x + 2]);
    }
    for (const [start, end] of runs) {
      const length = end - start;
      const center = (start + end) / 2;
      box(length, 3.2, .3, COLORS.white, center, rearY + 1.6, zone.z0 - .2);
      box(length + .02, .35, .32, COLORS.dark, center, rearY + 2.4, zone.z0 - .2);
    }
  };

  const furnishAlley = zone => {
    sign([...CTX.graffiti, CTX.header], zone.x1 - 1, 1.8, zone.z1 - 9, -Math.PI / 2, 4, true);
    secCam([zone.x0 + 1, zone.z1 - 5], {height: 3.4, broken: true});
    for (let k = 0; k < 3; k++) {
      const x = zone.x0 + .3;
      const z = zone.z1 - 4 - k * 3;
      box(.08, 3.8, .08, COLORS.grey, x, 1.9, z);
      ob(x, z, .12);
      flickers.push({ m: box(.65, .08, .3, COLORS.white, x + .3, 3.8, z), phase: k });
    }
  };

  const zoneFurnishings = new Map([
    ['alley', furnishAlley],
    ['skydeck', zone => sign([...CTX.rooftop, CTX.header], zone.x, zone.deckHeight + 3.6, zone.z0 + 1, 0, 3)],
    ['harbor', zone => sign([...CTX.sign.harbor, CTX.header], zone.x, zone.deckHeight + 3.6, zone.z0 + 1, 0, 3)],
    ['cafe', zone => {
      sign([...TXA.menu, CTX.header], zone.x1 - 2, 1.5, zone.z1 - 4, 0, 2.8);
      sign([...TXA.seat, CTX.header], zone.x1 - 4, 2.1, zone.z1 - 2, 0, 2.6);
    }]
  ]);

  const buildZones = () => {
    for (const zone of city.zones.slice(1)) {
      addGateSign(zone);
      addRearWall(zone);
      zoneFurnishings.get(zone.kind)?.(zone);
    }
  };

  const addJet = m => jets.push({ m });

  const propBuilders = new Map([
    ['water', ({ x, z, w, d }) => {
      box(w, .04, d, COLORS.water, x, .015, z);
      for (let k = 0; k < 7; k++) box(w * (k % 2 ? .4 : .65), .01, .035, COLORS.cyan, x + (k % 2 ? .45 : -.3), .045, z - d / 2 + .3 + k * .52);
    }],
    ['fountain', p => {
      const { x, z } = p;
      cyl(1.9, 1.95, .4, COLORS.white, x, 0, z, 32);
      cyl(1.72, 1.72, .05, COLORS.water, x, .4, z, 32);
      cyl(.35, .45, 1.4, COLORS.white, x, 0, z, 16);
      cyl(1, .7, .22, COLORS.white, x, 1.3, z, 24);
      cyl(.9, .9, .04, COLORS.water, x, 1.52, z, 24);
      cyl(.14, .2, .65, COLORS.white, x, 1.5, z, 12);
      cyl(.5, .35, .14, COLORS.white, x, 2.1, z, 16);
      addJet(cyl(.06, .1, 1, COLORS.water, x, 2.2, z, 10));
      for (let k = 0; k < 6; k++) {
        const angle = k * Math.PI / 3;
        addJet(cyl(.025, .045, .6, COLORS.water, x + Math.cos(angle) * 1.45, .5, z + Math.sin(angle) * 1.45, 6));
      }
      sign([...TXA.fountain, CTX.header], x, 1.3, z + 3.2, 0, 2.7);

      const zone = zoneOf(p.zone);
      if (zone) {
        const towerZ = zone.z1 - 2.2;
        ob(x, towerZ, .45);
        box(.6, 4.3, .6, COLORS.white, x, 2.15, towerZ);
        box(2, .9, 1.1, COLORS.white, x, 4.4, towerZ);
        sign([...CTX.uptime, CTX.header], x, 4.5, towerZ + .6, 0, 1.8);
      }

      for (const seat of city.seats.filter(s => s.zone === p.zone && !s.chair)) bench(seat.x, seat.z, seat.h);
    }],
    ['crane', ({ x, z }) => {
      box(.5, 7, .5, COLORS.grey, x, 3.5, z);
      box(7, .35, .5, COLORS.white, x + 2, 6.8, z);
      box(.04, 4, .04, COLORS.dark, x + 5, 4.7, z);
      box(.4, .3, .3, COLORS.cyan, x + 5, 2.7, z);
      box(2, .4, 2, COLORS.dark, x, .2, z);
    }],
    ['table', ({ x, z }) => {
      cyl(.05, .05, 1.05, COLORS.grey, x, 0, z, 8);
      cyl(.6, .6, .06, COLORS.white, x, 1.05, z, 20);
    }],
    ['lowtable', ({ x, z }) => {
      cyl(.05, .05, .72, COLORS.grey, x, 0, z, 8);
      cyl(.5, .5, .06, COLORS.white, x, .72, z, 20);
    }],
    ['bar', () => {}]
  ]);

  const propExtras = new Map([
    ['alleyFacade', ({ x, z, w, d, zone: zoneId }) => {
      const zone = zoneOf(zoneId);
      const side = zone && x >= zone.x ? -1 : 1;
      box(w + .035, .65, d + .035, COLORS.dark, x, 3.3, z);
      box(.4, .65, 1, COLORS.grey, x + side * .72, 2.6, z);
      box(.045, .45, .8, COLORS.dark, x + side * .94, 2.6, z);
      box(.12, 4, .12, COLORS.grey, x + side * .85, 2, z - .7);
      box(.6, .8, .7, COLORS.grey, x + side * .6, .4, z + .45);
      box(.65, .08, .75, COLORS.dark, x + side * .6, .85, z + .45);
    }],
    ['servers', ({ x, z, w, d }) => {
      for (let a = 0; a < d; a += .5) {
        box(w + .02, .14, .22, COLORS.dark, x, 1.2, z - d / 2 + a + .2);
        box(.12, .12, .08, COLORS.cyan, x + .6, 1.6, z - d / 2 + a + .2);
      }
      for (const dx of [-.7, .7]) box(.25, .15, d - .2, COLORS.grey, x + dx, 2.48, z);
    }],
    ['vending', ({ x, z, w, d }) => {
      box(w * .8, 1, d + .02, COLORS.cyan, x, 1.3, z);
      box(.7, .15, d + .04, COLORS.dark, x, .4, z);
    }],
    ['cafe', ({ x, z, w, d, h }) => {
      box(w + .2, .15, d + .2, COLORS.dark, x, h, z);
      box(w * .85, .12, d + .02, COLORS.cyan, x, h - .5, z);
      sign([TXA.sign.cafe[0], TXA.sign.cafe[1], CTX.header], x, 3.7, z + d / 2 + .12, 0, 4);
    }],
    ['building', ({ x, z, w, d, h }) => {
      for (let y = 1.6; y < h; y += 2.4) box(w + .04, .38, d + .04, COLORS.dark, x, y, z);
      box(w * .7, .18, d * .7, COLORS.cyan, x, h + .1, z);
      for (const dx of [-1.6, 1.6]) box(.25, h * .8, .05, COLORS.grey, x + dx, h * .45, z + d / 2 + .03);
    }]
  ]);

  const buildProps = () => {
    for (const p of city.props) {
      if (p.dressing) continue;
      const custom = propBuilders.get(p.kind);
      if (custom) {
        custom(p);
        continue;
      }
      box(p.w, p.h, p.d, p.kind === 'alleywall' ? COLORS.dark : COLORS.white, p.x, p.h / 2, p.z);
      propExtras.get(p.kind)?.(p);
    }
  };

  buildElevatedFloors();
  buildStairs();
  buildRails();
  buildCurbs();
  buildSkyline();
  buildFence();
  buildZones();
  buildProps();

  for (const seat of city.seats.filter(s => s.chair && !s.stool)) chair(seat.x, seat.z, seat.h);
  sign([...CTX.rooftop, CTX.header], (city.skyway.x0 + city.skyway.x1) / 2, 7, -44, 0, 4);
  dressCity(city, sign);

  const animated = new Set([...jets, ...flickers].map(j => j.m));
  for (const r of lod) {
    r.near.traverse(o => animated.add(o));
    r.far.traverse(o => animated.add(o));
  }
  const seasonal = new Set((crowns ?? []).map(c => c.m));
  bakeCity(sceneGeo, originalChildren, o => animated.has(o) || seasonal.has(o.material));

  return {
    update(camera, t) {
      for (const r of lod) {
        const close = Math.hypot(camera.position.x - r.x, camera.position.z - r.z) < LOD_DISTANCE;
        r.near.visible = close;
        r.far.visible = !close;
      }
      for (const j of jets) j.m.scale.y = .8 + .2 * Math.sin(t * 2.2);
      for (const f of flickers) f.m.visible = !(Math.sin(t * 1.3 + f.phase) > .9 && Math.sin(t * 37) > -.2);
    }
  };
}

export function createCityBatcher(scene) {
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

  const isBatchable = o => o.isMesh && !o.userData.cityStatic && !o.isInstancedMesh && !known.has(o) && !Array.isArray(o.material) && (o.material?.isMeshBasicMaterial || o.material?.isMeshToonMaterial) && !o.material.map;

  const treeState = o => {
    let state = VISIBLE;
    for (let p = o; p; p = p.parent) {
      if (!p.visible) state = HIDDEN;
      if (p === scene) return state;
    }
    return DETACHED;
  };

  const createGroupMaterial = m => m.isMeshToonMaterial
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
      group = {
        sources: [],
        geo: isBox ? unitBox : o.geometry,
        material: createGroupMaterial(m),
        mesh: null,
        capacity: 0
      };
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