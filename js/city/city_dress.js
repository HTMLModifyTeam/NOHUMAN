import * as THREE from 'three';
import { CITY } from '../../main.js';
import { CITY_TX as CTX } from '../data/city_tx.js';
import { mat } from '../data/Materials.js';
import { AREA_TX as TXA } from '../data/TX.js';
import { secCam } from '../objects/Basics.js';
import { textTex } from '../utils/CanvasUtils.js';
import { box, cyl, sceneGeo } from '../utils/GeoUtils.js';
import { COLORS } from './city_build.js';
import { hedge, ob, plane } from './objects.js';

const GRID = 60;
const CELL = 2;
const HALF = GRID * CELL / 2;
const ACCENT = 0xAE9279;
const UP = new THREE.Vector3(0, 1, 0);
const CROSSWALKS = [[0, -25, 0], [0, 25, 0], [-25, 0, Math.PI / 2], [25, 0, Math.PI / 2]];

export function dressCity(sign) {
  const dir = new THREE.Vector3();

  const cylinder = (r, h, c, x, y, z) => cyl(r, r, h, c, x, y, z, 12);

  const line = (a, b, width, color = COLORS.dark) => {
    dir.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const mesh = box(width, dir.length(), width, color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
    return mesh;
  };

  const tileAt = (px, pz) => {
    const col = Math.floor((px + HALF) / CELL);
    const row = Math.floor((pz + HALF) / CELL);
    return col >= 0 && col < GRID && row >= 0 && row < GRID ? CITY.tiles[row * GRID + col] : undefined;
  };

  const markLive = childCount => {
    for (const child of sceneGeo.children.slice(childCount)) child.traverse(o => o.userData.cityLive = true);
  };

  const bench = (x, y, z) => {
    box(1.65, .1, .6, COLORS.white, x, y + .5, z);
    box(1.65, .5, .09, COLORS.white, x, y + .8, z - .27);
    for (const dx of [-.65, .65]) box(.12, .48, .55, COLORS.dark, x + dx, y + .24, z);
  };

  const fan = (x, y, z, r = .52) => {
    cylinder(r, .13, COLORS.dark, x, y, z);
    cylinder(r * .84, .15, COLORS.white, x, y + .13, z);
    for (let k = 0; k < 4; k++) box(r * 1.45, .04, .16, COLORS.grey, x, y + .3, z, [0, k * Math.PI / 2, 0]);
    cylinder(.12, .06, COLORS.dark, x, y + .32, z);
  };

  const rack = (x, y, z, w = 1.5, d = 1.4) => {
    box(w, 2.5, d, COLORS.white, x, y + 1.25, z);
    box(w * .83, 2.2, .04, COLORS.dark, x, y + 1.22, z + d / 2 + .025);
    for (let k = 0; k < 8; k++) {
      box(w * .7, .045, .03, COLORS.grey, x - .03, y + .28 + k * .25, z + d / 2 + .055);
      for (const dx of [-.4, -.22]) box(.065, .065, .035, COLORS.cyan, x + dx, y + .38 + k * .25, z + d / 2 + .08);
    }
    fan(x, y + 2.5, z, .42);
  };

  const container = (x, y, z, w, d, h, color) => {
    box(w, h, d, color, x, y + h / 2, z);
    for (let dz = -d / 2 + .25; dz < d / 2; dz += .45)
      for (const sx of [-1, 1]) box(.045, h - .12, .055, COLORS.grey, x + sx * (w / 2 + .02), y + h / 2, z + dz);
    for (let dx = -w / 2 + .25; dx < w / 2; dx += .45)
      for (const sz of [-1, 1]) box(.055, h - .12, .045, COLORS.grey, x + dx, y + h / 2, z + sz * (d / 2 + .02));
    for (const sx of [-1, 1]) box(.06, h - .12, .055, COLORS.white, x + sx * w * .22, y + h / 2, z + d / 2 + .06);
    box(w * .45, .25, .03, COLORS.dark, x, y + h * .72, z + d / 2 + .08);
  };

  const lamp = (x, y, z) => {
    cylinder(.065, 3.5, COLORS.grey, x, y, z);
    box(.9, .12, .42, COLORS.dark, x + .3, y + 3.5, z);
    box(.7, .05, .32, COLORS.white, x + .3, y + 3.42, z);
  };

  const planter = (x, y, z, tree = false) => {
    box(1.6, .5, 1.6, COLORS.white, x, y + .25, z);
    box(1.4, .05, 1.4, COLORS.dark, x, y + .52, z);
    if (tree) {
      cylinder(.12, 2.7, COLORS.grey, x, y + .5, z);
      hedge(x, z, 1.7, 1.7, 1.5, y + 2.5);
    } else hedge(x, z, 1.35, 1.35, .65, y + .5);
  };

  const umbrella = (x, y, z) => {
    cylinder(.055, 2.7, COLORS.grey, x, y, z);
    cylinder(.68, .08, COLORS.white, x, y + 1.03, z);
    cyl(0, 1.0, .4, COLORS.cyan, x, y + 2.4, z, 8);
    cylinder(.07, .15, COLORS.dark, x, y + 2.8, z);
  };

  const solar = (x, y, z) => {
    box(.12, .8, 1.2, COLORS.grey, x, y + .4, z);
    box(1.65, .08, 1.55, COLORS.dark, x, y + .85, z, [.32, 0, 0]);
    for (let k = -2; k <= 2; k++) box(.025, .025, 1.4, COLORS.cyan, x + k * .29, y + .9, z, [.32, 0, 0]);
  };

  const antenna = (x, y, z) => {
    const h = 2.8 + ((x + z + 200) % 3) * .55;
    box(1.4, .2, 1.4, COLORS.white, x, y + .1, z);
    cylinder(.08, h, COLORS.grey, x, y, z);
    for (const dy of [h * .55, h * .9]) {
      const dish = cyl(.55, .4, .12, COLORS.white, x, y + dy, z, 12);
      dish.rotation.x = Math.PI / 2;
      dish.position.z += .12;
      line([x, y + dy, z + .15], [x, y + dy + .2, z + .65], .055);
      box(1.4, .045, .045, COLORS.cyan, x, y + dy + .3, z);
    }
  };

  const viewer = (x, y, z) => {
    cylinder(.12, 1.2, COLORS.grey, x, y, z);
    box(.9, .36, .4, COLORS.white, x, y + 1.3, z, [.2, 0, 0]);
    box(.2, .24, .48, COLORS.dark, x + .35, y + 1.3, z);
    box(.24, .3, .02, COLORS.dark, x, y + .8, z + .14);
  };

  const windsock = (x, y, z) => {
    cylinder(.055, 3.5, COLORS.grey, x, y, z);
    line([x, y + 3.5, z], [x + .65, y + 3.5, z], .04);
    const sock = cyl(.22, .13, .85, COLORS.cyan, x + .65, y + 3, z, 12);
    sock.rotation.z = Math.PI / 2;
    sock.position.y = y + 3.45;
    box(.1, .3, .3, COLORS.white, x + 1, y + 3.45, z);
  };

  const cooler = (x, y, z, tall) => {
    const h = tall ? 1.1 : .55;
    box(1.5, h, 1.4, COLORS.grey, x, y + h / 2, z);
    fan(x, y + h, z);
    for (let k = 0; k < 5; k++) box(1.2, .035, .025, COLORS.dark, x, y + .16 + k * .16, z + .71);
  };

  const table = (x, y, z) => {
    cylinder(.065, 1.07, COLORS.grey, x, y, z);
    cylinder(.65, .08, COLORS.white, x, y + 1.07, z);
    for (const dx of [-.3, .25]) cylinder(.07, .22, COLORS.cyan, x + dx, y + 1.15, z);
  };

  const speaker = (x, y, z) => {
    box(1.2, 2.2, .8, COLORS.dark, x, y + 1.1, z);
    for (const dy of [.5, 1.4]) {
      const cone = cyl(.35, .35, .08, COLORS.grey, x, y + dy, z + .45, 12);
      cone.rotation.x = Math.PI / 2;
    }
    box(1, .15, .83, COLORS.cyan, x, y + 1.9, z);
    box(.7, .28, .04, COLORS.white, x, y + 2.07, z + .43);
  };

  const capacitors = (x, y, z) => {
    box(1.5, .55, 1.4, COLORS.grey, x, y + .275, z);
    for (const dx of [-.45, 0, .45]) {
      cylinder(.16, .75, COLORS.dark, x + dx, y + .55, z);
      cylinder(.12, .18, COLORS.cyan, x + dx, y + 1.3, z);
    }
  };

  const palletStack = (x, y, z, color) => {
    for (let k = 0; k < 4; k++) box(1.6, .12, .22, COLORS.grey, x, y + .1, z - .5 + k * .33);
    for (const dx of [-.4, .4]) {
      box(.7, .65, .85, color, x + dx, y + .5, z);
      box(.04, .67, .87, COLORS.dark, x + dx, y + .5, z);
    }
  };

  const forklift = (x, y, z) => {
    box(1.15, .65, 1.35, ACCENT, x, y + .5, z);
    box(.8, .7, .6, COLORS.white, x, y + 1.1, z - .3);
    for (const dx of [-.62, .62])
      for (const dz of [-.5, .5]) box(.16, .45, .4, COLORS.dark, x + dx, y + .25, z + dz);
    for (const dx of [-.4, .4]) {
      box(.08, 2, .08, COLORS.dark, x + dx, y + 1, z + .6);
      box(.14, .09, .7, COLORS.grey, x + dx, y + .15, z + .9);
    }
  };

  const vending = (x, y, z) => {
    box(1.4, 2.2, 1.2, COLORS.white, x, y + 1.1, z);
    box(1.1, 1.25, .06, COLORS.dark, x, y + 1.3, z + .64);
    for (let k = 0; k < 6; k++) box(.22, .32, .04, COLORS.cyan, x - .35 + k % 3 * .35, y + .95 + Math.floor(k / 3) * .5, z + .69);
    box(.7, .15, .05, COLORS.dark, x, y + .3, z + .64);
  };

  const pipes = (x, y, z) => {
    for (const dx of [-.5, 0, .5]) {
      cylinder(.1, 2.6, COLORS.grey, x + dx, y, z);
      line([x + dx, y + 2.6, z], [x + dx, y + 2.6, z - .7], .16);
    }
  };

  const bins = (x, y, z) => {
    for (const dx of [-.42, .42]) {
      box(.7, .95, .9, COLORS.grey, x + dx, y + .475, z);
      box(.76, .1, .96, COLORS.dark, x + dx, y + 1, z);
      box(.25, .12, .03, COLORS.cyan, x + dx, y + .8, z + .46);
    }
  };

  const dressers = new Map([
    ['planter', (x, y, z) => planter(x, y, z, true)],
    ['streetTree', (x, y, z) => planter(x, y, z, true)],
    ['hedge', (x, y, z) => planter(x, y, z)],
    ['lamp', lamp],
    ['streetLamp', lamp],
    ['bench', bench],
    ['umbrella', umbrella],
    ['rack', (x, y, z) => rack(x, y, z)],
    ['solar', solar],
    ['antenna', antenna],
    ['viewer', viewer],
    ['windsock', windsock],
    ['ac', (x, y, z) => cooler(x, y, z, true)],
    ['fan', (x, y, z) => cooler(x, y, z, false)],
    ['table', table],
    ['speaker', speaker],
    ['capacitors', capacitors],
    ['container', (x, y, z) => container(x, y, z, 1.6, 1.6, 2.8, ACCENT)],
    ['pallet', (x, y, z) => palletStack(x, y, z, ACCENT)],
    ['crates', (x, y, z) => palletStack(x, y, z, COLORS.white)],
    ['forklift', forklift],
    ['vending', vending],
    ['pipes', pipes],
    ['bins', bins]
  ]);

  const safeWall = (x, z, w, d, h, color = COLORS.white) => {
    const samples = [];
    for (let px = x - w / 2 + .01; px < x + w / 2; px += .4)
      for (let pz = z - d / 2 + .01; pz < z + d / 2; pz += .4) samples.push([px, pz]);
    if (samples.some(([px, pz]) => CITY.heightAt(px, pz) !== null)) return;
    box(w, h, d, color, x, h / 2, z);
    for (const [px, pz] of samples) {
      const tile = tileAt(px, pz);
      if (tile) tile.solid = Math.max(tile.solid, h);
    }
  };

  const findProp = (kind, zone) => CITY.props.find(p => p.kind === kind && p.zone === zone.id);

  const decorateBar = zone => {
    const counter = findProp('bar', zone);
    if (!counter) return;
    const { x1, x0, z0, z1 } = zone;
    const { x, z } = counter;
    const side = x < zone.x ? 1 : -1;
    box(1.8, 1.05, 7.8, COLORS.dark, x, .525, z);
    box(2.1, .12, 8, COLORS.white, x, 1.1, z);
    box(.15, 3.2, 8.3, COLORS.dark, x - side * .9, 1.6, z);
    for (const y of [1.55, 2.15, 2.75]) {
      box(.7, .08, 7.6, COLORS.grey, x - side * .65, y, z);
      for (let k = 0; k < 14; k++) {
        const bz = z - 3.4 + k * .52;
        cylinder(.105, .3, COLORS.cyan, x - side * .6, y + .04, bz);
        cylinder(.065, .09, COLORS.white, x - side * .6, y + .34, bz);
      }
    }
    for (const seat of CITY.seats.filter(s => s.zone === zone.id && s.stool)) {
      cylinder(.07, .48, COLORS.grey, seat.x, 0, seat.z);
      cylinder(.28, .09, COLORS.dark, seat.x, .48, seat.z);
      ob(seat.x, seat.z, .28);
    }
    for (const dz of [-3.8, 3.8]) box(.12, 3.55, .12, COLORS.grey, x, 1.775, z + dz);
    for (let dz = -4; dz <= 4; dz += .8) box(5.1, .08, .4, COLORS.dark, x + side * 1.1, 3.6, z + dz);
    box(.15, 3.5, 8.2, COLORS.grey, x - side * 1.01, 1.75, z);
    const endWall = box(5.1, 1.1, .12, COLORS.dark, x + side * 1.1, .55, z - 4.1);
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
    plane(neon, 5.8, .72, x - side * .78, 3.15, z, side * Math.PI / 2);
    sign([CTX.barNeon, CTX.barMenu[1], CTX.header], x + side * .1, 3.0, z + 4.15, 0, 3.6);
    sign([...CTX.barMenu, CTX.header], x, 1.9, z + 4.17, 0, 2.3);
    safeWall(zone.gateSide === 'W' ? x1 + .2 : x0 - .2, (z0 + z1) / 2, .35, z1 - z0, 3.8, COLORS.dark);
    safeWall(zone.x, z0 - .2, x1 - x0, .35, 3.8, COLORS.dark);
  };

  const decorateHarbor = zone => {
    const { x0, x1, z0 } = zone;
    const water = findProp('water', zone);
    if (water) {
      const { x, z, w, d } = water;
      for (const sx of [-1, 1]) box(.16, .22, d + .2, COLORS.white, x + sx * w / 2, .11, z);
      for (const sz of [-1, 1]) box(w, .22, .16, COLORS.white, x, .11, z + sz * d / 2);
      for (const dx of [-1.7, 1.7])
        for (const dz of [-1.7, 1.7]) {
          cylinder(.12, .48, COLORS.dark, x + dx, 0, z + dz);
          box(.42, .1, .16, COLORS.dark, x + dx, .43, z + dz);
        }
      box(1.35, .4, 2.3, COLORS.dark, x, .28, z);
      box(1.17, .12, 2.05, COLORS.grey, x, .52, z);
      box(.65, .55, .7, COLORS.white, x, .85, z - .5);
      for (const dz of [-1.45, 1.45]) {
        cylinder(.16, .36, COLORS.cyan, x + .8, .08, z + dz);
        line([x + .7, .45, z + dz], [x + w / 2, .48, z + dz], .025);
      }
    }

    const deckHeight = zone.deckHeight;
    for (let x = x0 + 2; x < x1; x += 4)
      for (let y = 0; y < deckHeight - .1; y += 1.6) {
        const h = Math.min(1.6, deckHeight - y);
        const lidLift = y + h >= deckHeight - .001 ? .03 : 0;
        container(x, y, z0 + 2, 3.9, 3.9, h + lidLift, Math.round((x - x0) / 4) % 2 ? ACCENT : COLORS.grey);
      }

    const gate = zone.gate;
    const harborSign = [...CTX.sign.harbor, CTX.header];
    if (zone.gateSide === 'S') {
      box(5, .3, .35, COLORS.dark, gate.x, 3.7, gate.z + 1);
      for (const dx of [-2.5, 2.5]) {
        const px = gate.x + dx;
        const pz = gate.z + 1;
        if (CITY.heightAt(px, pz) === null) box(.22, 3.7, .22, COLORS.grey, px, 1.85, pz);
      }
      sign(harborSign, gate.x, 3.5, gate.z + 1.2, 0, 3.4);
    } else {
      box(.35, .3, 5, COLORS.dark, gate.x, 3.7, gate.z);
      sign(harborSign, gate.x, 3.5, gate.z, Math.PI / 2, 3.4);
    }

    const crane = findProp('crane', zone);
    if (crane) {
      const { x, z } = crane;
      line([x, 3, z], [x + 5, 6.6, z], .08, COLORS.grey);
      line([x + 5, 2.7, z], [x + 5, 2.35, z], .12);
      line([x + 5, 2.35, z], [x + 4.7, 2.35, z], .12);
      line([x + 4.7, 2.35, z], [x + 4.7, 2.6, z], .1);
    }
  };

  const decorateSkydeck = zone => {
    sign([...CTX.solar, CTX.header], zone.x1 - .9, 1.8, zone.z1 - 4, -Math.PI / 2, 2.3);
  };

  const decorateServerGarden = zone => {
    const { x0, x1, z0, z1 } = zone;
    for (const p of CITY.props)
      if (p.zone === zone.id && p.kind === 'servers')
        for (let dz = -p.d / 2 + .8; dz < p.d / 2; dz += 1.7) rack(p.x, 0, p.z + dz, 1.6, 1.45);
    for (let z = z1 - 5; z > Math.max(z0 + 8, z1 - 14); z -= 4) {
      box(x1 - x0 - 2, .12, .55, COLORS.dark, zone.x, 3.45, z);
      for (let x = x0 + 1; x < x1 - 1; x += .7) box(.07, .04, .5, COLORS.cyan, x, 3.53, z);
    }
    sign([...CTX.cooling, CTX.header], x1 - .8, 2, z1 - 3, -Math.PI / 2, 2.5);
  };

  const decorateCafe = zone => {
    const { x0, x1, z1 } = zone;
    const kiosk = findProp('cafe', zone);
    if (kiosk) {
      const front = kiosk.z + kiosk.d / 2;
      box(kiosk.w + .25, .25, .6, COLORS.cyan, kiosk.x, 2.5, front);
      for (const dx of [-1.2, 1.2]) {
        box(.9, 1.4, .08, COLORS.dark, kiosk.x + dx, 1.3, front + .06);
        box(.07, 1.4, .04, COLORS.white, kiosk.x + dx, 1.3, front + .11);
      }
      sign([...TXA.sign.cafe, CTX.header], kiosk.x, 3, front + .1, 0, 3.1);
    }
    for (let x = x0 + .8; x < x1; x += 2) {
      if (Math.hypot(x - zone.gate.x, z1 - zone.gate.z) < 3) continue;
      if (CITY.heightAt(x, z1 + .1) === null) {
        box(1.6, .07, .07, COLORS.grey, x, .65, z1 + .08);
        box(.07, .8, .07, COLORS.grey, x, .4, z1 + .08);
      }
    }
  };

  const decoratePlaza = zone => {
    const fountain = findProp('fountain', zone);
    if (!fountain) return;
    const material = mat(COLORS.grey);
    for (const r of [2.4, 3, 3.6]) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + .055, 64), material);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(fountain.x, .035, fountain.z);
      sceneGeo.add(ring);
    }
  };

  const decorateAlley = zone => {
    const { x0, x1, z0, z1 } = zone;
    for (const x of [x0 - .25, x1 + .25]) {
      for (let z = z0 + 1; z < z1; z += 2) safeWall(x, z, .4, 1.96, 5.5, COLORS.white);
      for (let z = z1 - 3; z > z0; z -= 4) {
        box(.45, .7, 1.1, COLORS.grey, x, 3.1, z);
        box(.05, .5, .8, COLORS.dark, x + (x < zone.x ? .26 : -.26), 3.1, z);
        line([x, 1, z], [x, 4.6, z], .12, COLORS.grey);
      }
    }
    for (let z = z1 - 3; z > z0 + 1; z -= 4) {
      line([x0, 5, z], [zone.x, 4.4, z + .3], .035);
      line([zone.x, 4.4, z + .3], [x1, 5, z], .035);
    }
  };

  const decorators = new Map([
    ['bar', decorateBar],
    ['harbor', decorateHarbor],
    ['skydeck', decorateSkydeck],
    ['server_garden', decorateServerGarden],
    ['cafe', decorateCafe],
    ['plaza', decoratePlaza],
    ['alley', decorateAlley]
  ]);

  const inlayDeck = zone => {
    const { x0, x1, z0, z1 } = zone;
    for (let z = z0 + 1; z < z1; z += 2)
      for (let x = x0 + 1; x < x1; x += 2) {
        const h = CITY.heightAt(x, z);
        if (h === null || h < 1 || tileAt(x, z)?.type !== 'floor') continue;
        box(1.9, .012, .025, COLORS.grey, x, h + .012, z - .94);
        box(.025, .012, 1.9, COLORS.grey, x - .94, h + .012, z);
      }
  };

  for (const p of CITY.props) {
    if (!p.dressing) continue;
    dressers.get(p.kind)?.(p.x, p.y || 0, p.z);
  }

  for (const zone of CITY.zones.slice(1)) {
    decorators.get(zone.kind)?.(zone);
    inlayDeck(zone);
  }

  const stencilTexture = textTex(256, 64, (g, w) => {
    g.fillStyle = '#465760';
    g.font = 'bold 35px sans-serif';
    g.textAlign = 'center';
    g.fillText(CTX.aiOnly, w / 2, 46);
  });

  for (const [x, z, ry] of CROSSWALKS) {
    for (let k = -2; k <= 2; k++) {
      const dx = ry ? k * .42 : 0;
      const dz = ry ? 0 : k * .42;
      box(ry ? .2 : 2.8, .018, ry ? 2.8 : .2, COLORS.white, x + dx, .025, z + dz);
    }
    const stencil = plane(stencilTexture, 2, .5, x, .04, z + 3, 0);
    stencil.rotation.x = -Math.PI / 2;
  }

  for (const p of CITY.props) {
    if (p.zone !== 'street' || !p.dressing) continue;
    for (const dx of [-.7, .7]) cylinder(.09, .6, COLORS.dark, p.x + dx, 0, p.z + .75);
    if (Math.abs(p.z) % 3 === 1) {
      const before = sceneGeo.children.length;
      secCam([p.x, p.z], {
        height: 3.4,
        broken: false
      });
      markLive(before);
    }
  }
}

export function bakeCity(scene, originalChildren, keepLive = () => false) {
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
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: m.side,
      transparent: m.transparent,
      opacity: m.opacity,
      depthWrite: m.depthWrite,
      alphaTest: m.alphaTest
    }));
    mesh.userData.cityStatic = true;
    mesh.name = 'City static dressing';
    scene.add(mesh);
  }
}