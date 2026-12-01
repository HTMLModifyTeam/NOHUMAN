// Pass 2: all coordinates come from the deterministic, collision-owned layout.
// Surface markings, ceilings and overhead services do not occupy walking space.
export function dressCity(city, H, { B, sign, C }) {
  const { THREE, cyl, sceneGeo, CTX, TXA } = H;
  const accent = 0xAE9279; // Harbor's single additional muted accent.
  const cylinder = (r, h, c, x, y, z) => cyl(r, r, h, c, x, y, z, 12);
  const line = (a, b, width, color = C.dark) => {
    const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const m = B(width, d.length(), width, color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return m;
  };
  const bench = (x, y, z) => {
    B(1.65, .1, .6, C.white, x, y + .5, z);
    B(1.65, .5, .09, C.white, x, y + .8, z - .27);
    for (const dx of [-.65, .65]) B(.12, .48, .55, C.dark, x + dx, y + .24, z);
  };
  const fan = (x, y, z, r = .52) => {
    cylinder(r, .13, C.dark, x, y, z);
    cylinder(r * .84, .15, C.white, x, y + .13, z);
    for (let k = 0; k < 4; k++) B(r * 1.45, .04, .16, C.grey, x, y + .3, z, [0, k * Math.PI / 2, 0]);
    cylinder(.12, .06, C.dark, x, y + .32, z);
  };
  const rack = (x, y, z, w = 1.5, d = 1.4) => {
    B(w, 2.5, d, C.white, x, y + 1.25, z);
    B(w * .83, 2.2, .04, C.dark, x, y + 1.22, z + d / 2 + .025);
    for (let k = 0; k < 8; k++) {
      B(w * .7, .045, .03, C.grey, x - .03, y + .28 + k * .25, z + d / 2 + .055);
      for (const dx of [-.4, -.22]) B(.065, .065, .035, C.cyan, x + dx, y + .38 + k * .25, z + d / 2 + .08);
    }
    fan(x, y + 2.5, z, .42);
  };
  const container = (x, y, z, w, d, h, color) => {
    B(w, h, d, color, x, y + h / 2, z);
    for (let dz = -d / 2 + .25; dz < d / 2; dz += .45)
      for (const sx of [-1, 1]) B(.045, h - .12, .055, C.grey, x + sx * (w / 2 + .02), y + h / 2, z + dz);
    for (let dx = -w / 2 + .25; dx < w / 2; dx += .45)
      for (const sz of [-1, 1]) B(.055, h - .12, .045, C.grey, x + dx, y + h / 2, z + sz * (d / 2 + .02));
    for (const sx of [-1, 1]) B(.06, h - .12, .055, C.white, x + sx * w * .22, y + h / 2, z + d / 2 + .06);
    B(w * .45, .25, .03, C.dark, x, y + h * .72, z + d / 2 + .08);
  };
  const lamp = (x, y, z) => {
    cylinder(.065, 3.5, C.grey, x, y, z);
    B(.9, .12, .42, C.dark, x + .3, y + 3.5, z);
    B(.7, .05, .32, C.white, x + .3, y + 3.42, z);
  };
  const planter = (x, y, z, tree = false) => {
    B(1.6, .5, 1.6, C.white, x, y + .25, z);
    B(1.4, .05, 1.4, C.dark, x, y + .52, z);
    if (tree) {
      cylinder(.12, 2.7, C.grey, x, y + .5, z);
      // Box crowns share the existing seasonal material registry.
      H.hedge(x, z, 1.7, 1.7, 1.5, y + 2.5);
    } else H.hedge(x, z, 1.35, 1.35, .65, y + .5);
  };
  const umbrella = (x, y, z) => {
    cylinder(.055, 2.7, C.grey, x, y, z);
    cylinder(.68, .08, C.white, x, y + 1.03, z);
    // Shallow faceted umbrella, not a hovering square tabletop.
    cyl(0, 1.0, .4, C.cyan, x, y + 2.4, z, 8);
    cylinder(.07, .15, C.dark, x, y + 2.8, z);
  };
  // Tile-registered furniture. Everything fits its reserved 2 m tile footprint.
  for (const p of city.props.filter(p => p.dressing)) {
    const { x, z, kind } = p, y = p.y || 0;
    if (kind === 'planter' || kind === 'streetTree') {
      planter(x, y, z, true);
      continue;
    }
    if (kind === 'hedge') {
      planter(x, y, z);
      continue;
    }
    if (kind === 'lamp' || kind === 'streetLamp') {
      lamp(x, y, z);
      continue;
    }
    if (kind === 'bench') {
      bench(x, y, z);
      continue;
    }
    if (kind === 'umbrella') {
      umbrella(x, y, z);
      continue;
    }
    if (kind === 'rack') {
      rack(x, y, z);
      continue;
    }
    if (kind === 'solar') {
      B(.12, .8, 1.2, C.grey, x, y + .4, z);
      B(1.65, .08, 1.55, C.dark, x, y + .85, z, [.32, 0, 0]);
      for (let k = -2; k <= 2; k++) B(.025, .025, 1.4, C.cyan, x + k * .29, y + .9, z, [.32, 0, 0]);
      continue;
    }
    if (kind === 'antenna') {
      const h = 2.8 + ((x + z + 200) % 3) * .55;
      B(1.4, .2, 1.4, C.white, x, y + .1, z);
      cylinder(.08, h, C.grey, x, y, z);
      for (const dy of [h * .55, h * .9]) {
        const dish = cyl(.55, .4, .12, C.white, x, y + dy, z, 12);
        dish.rotation.x = Math.PI / 2;
        dish.position.z += .12;
        line([x, y + dy, z + .15], [x, y + dy + .2, z + .65], .055);
        B(1.4, .045, .045, C.cyan, x, y + dy + .3, z);
      }
      continue;
    }
    if (kind === 'viewer') {
      cylinder(.12, 1.2, C.grey, x, y, z);
      B(.9, .36, .4, C.white, x, y + 1.3, z, [.2, 0, 0]);
      B(.2, .24, .48, C.dark, x + .35, y + 1.3, z);
      B(.24, .3, .02, C.dark, x, y + .8, z + .14);
      continue;
    }
    if (kind === 'windsock') {
      cylinder(.055, 3.5, C.grey, x, y, z);
      line([x, y + 3.5, z], [x + .65, y + 3.5, z], .04);
      const sock = cyl(.22, .13, .85, C.cyan, x + .65, y + 3, z, 12);
      sock.rotation.z = Math.PI / 2;
      sock.position.y = y + 3.45;
      B(.1, .3, .3, C.white, x + 1, y + 3.45, z);
      continue;
    }
    if (kind === 'ac' || kind === 'fan') {
      B(1.5, kind === 'ac' ? 1.1 : .55, 1.4, C.grey, x, y + (kind === 'ac' ? .55 : .275), z);
      fan(x, y + (kind === 'ac' ? 1.1 : .55), z);
      for (let k = 0; k < 5; k++) B(1.2, .035, .025, C.dark, x, y + .16 + k * .16, z + .71);
      continue;
    }
    if (kind === 'table') {
      cylinder(.065, 1.07, C.grey, x, y, z);
      cylinder(.65, .08, C.white, x, y + 1.07, z);
      for (const dx of [-.3, .25]) cylinder(.07, .22, C.cyan, x + dx, y + 1.15, z);
      continue;
    }
    if (kind === 'speaker') {
      B(1.2, 2.2, .8, C.dark, x, y + 1.1, z);
      for (const dy of [.5, 1.4]) {
        const s = cyl(.35, .35, .08, C.grey, x, y + dy, z + .45, 12);
        s.rotation.x = Math.PI / 2;
      }
      B(1, .15, .83, C.cyan, x, y + 1.9, z);
      B(.7, .28, .04, C.white, x, y + 2.07, z + .43);
      continue;
    }
    if (kind === 'capacitors') {
      B(1.5, .55, 1.4, C.grey, x, y + .275, z);
      for (const dx of [-.45, 0, .45]) {
        cylinder(.16, .75, C.dark, x + dx, y + .55, z);
        cylinder(.12, .18, C.cyan, x + dx, y + 1.3, z);
      }
      continue;
    }
    if (kind === 'container') {
      container(x, y, z, 1.6, 1.6, 2.8, accent);
      continue;
    }
    if (kind === 'pallet' || kind === 'crates') {
      for (let k = 0; k < 4; k++) B(1.6, .12, .22, C.grey, x, y + .1, z - .5 + k * .33);
      for (const dx of [-.4, .4]) {
        B(.7, .65, .85, kind === 'pallet' ? accent : C.white, x + dx, y + .5, z);
        B(.04, .67, .87, C.dark, x + dx, y + .5, z);
      }
      continue;
    }
    if (kind === 'forklift') {
      B(1.15, .65, 1.35, accent, x, y + .5, z);
      B(.8, .7, .6, C.white, x, y + 1.1, z - .3);
      for (const dx of [-.62, .62])
        for (const dz of [-.5, .5]) B(.16, .45, .4, C.dark, x + dx, y + .25, z + dz);
      for (const dx of [-.4, .4]) {
        B(.08, 2, .08, C.dark, x + dx, y + 1, z + .6);
        B(.14, .09, .7, C.grey, x + dx, y + .15, z + .9);
      }
      continue;
    }
    if (kind === 'vending') {
      B(1.4, 2.2, 1.2, C.white, x, y + 1.1, z);
      B(1.1, 1.25, .06, C.dark, x, y + 1.3, z + .64);
      for (let k = 0; k < 6; k++) B(.22, .32, .04, C.cyan, x - .35 + k % 3 * .35, y + .95 + Math.floor(k / 3) * .5, z + .69);
      B(.7, .15, .05, C.dark, x, y + .3, z + .64);
      continue;
    }
    if (kind === 'pipes') {
      for (const dx of [-.5, 0, .5]) {
        cylinder(.1, 2.6, C.grey, x + dx, y, z);
        line([x + dx, y + 2.6, z], [x + dx, y + 2.6, z - .7], .16);
      }
      continue;
    }
    if (kind === 'bins') {
      for (const dx of [-.42, .42]) {
        B(.7, .95, .9, C.grey, x + dx, y + .475, z);
        B(.76, .1, .96, C.dark, x + dx, y + 1, z);
        B(.25, .12, .03, C.cyan, x + dx, y + .8, z + .46);
      }
      continue;
    }
  }
  for (const zone of city.zones.slice(1)) {
    const { x0, x1, z0, z1 } = zone;
    const safeWall = (x, z, w, d, h, color = C.white) => {
      // Walls live beyond the zone boundary, on blocked land only.
      const samples = [];
      for (let px = x - w / 2 + .01; px < x + w / 2; px += .4)
        for (let pz = z - d / 2 + .01; pz < z + d / 2; pz += .4) samples.push([px, pz]);
      if (samples.some(([px, pz]) => city.heightAt(px, pz) !== null)) return;
      B(w, h, d, color, x, h / 2, z);
      // No new walkable floor is created; camera solids are updated as well.
      for (const [px, pz] of samples) {
        const i = Math.floor((pz + 60) / 2) * 60 + Math.floor((px + 60) / 2);
        if (city.tiles[i]) city.tiles[i].solid = Math.max(city.tiles[i].solid, h);
      }
    };
    if (zone.kind === 'bar') {
      const counter = city.props.find(p => p.kind === 'bar' && p.zone === zone.id);
      const { x, z } = counter;
      const side = x < zone.x ? 1 : -1;
      B(1.8, 1.05, 7.8, C.dark, x, .525, z);
      B(2.1, .12, 8, C.white, x, 1.1, z);
      B(.15, 3.2, 8.3, C.dark, x - side * .9, 1.6, z);
      for (const y of [1.55, 2.15, 2.75]) {
        B(.7, .08, 7.6, C.grey, x - side * .65, y, z);
        for (let k = 0; k < 14; k++) {
          const bz = z - 3.4 + k * .52;
          cylinder(.105, .3, C.cyan, x - side * .6, y + .04, bz);
          cylinder(.065, .09, C.white, x - side * .6, y + .34, bz);
        }
      }
      for (const seat of city.seats.filter(s => s.zone === zone.id && s.stool)) {
        cylinder(.07, .48, C.grey, seat.x, 0, seat.z);
        cylinder(.28, .09, C.dark, seat.x, .48, seat.z);
        H.ob(seat.x, seat.z, .28);
      }
      // Open slatted canopy, enclosed on the back and the side opposite gate.
      // Full headroom; all supports are on the already blocked counter footprint.
      for (const dz of [-3.8, 3.8]) B(.12, 3.55, .12, C.grey, x, 1.775, z + dz);
      for (let dz = -4; dz <= 4; dz += .8) B(5.1, .08, .4, C.dark, x + side * 1.1, 3.6, z + dz);
      B(.15, 3.5, 8.2, C.grey, x - side * 1.01, 1.75, z);
      B(5.1, 1.1, .12, C.dark, x + side * 1.1, .55, z - 4.1);
      // The low end wall remains entirely in a blocked counter row or outside.
      // Trim it to the reserved counter footprint to keep the aisle exact.
      const end = sceneGeo.children.at(-1);
      end.scale.x = 1.8 / 5.1;
      end.position.x = x;
      const neon = H.textTex(1024, 128, (g, w, h) => {
        g.fillStyle = '#26343d';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#8ed6e0';
        g.textAlign = 'center';
        g.font = 'bold 92px sans-serif';
        g.fillText(CTX.barNeon, w / 2, 98);
      });
      H.plane(neon, 5.8, .72, x - side * .78, 3.15, z, side * Math.PI / 2);
      sign([CTX.barNeon, CTX.barMenu[1], CTX.header], x + side * .1, 3.0, z + 4.15, 0, 3.6);
      sign([...CTX.barMenu, CTX.header], x, 1.9, z + 4.17, 0, 2.3);
      safeWall(zone.gateSide === 'W' ? x1 + .2 : x0 - .2, (z0 + z1) / 2, .35, z1 - z0, 3.8, C.dark);
      safeWall(zone.x, z0 - .2, x1 - x0, .35, 3.8, C.dark);
    }
    if (zone.kind === 'harbor') {
      const water = city.props.find(p => p.kind === 'water' && p.zone === zone.id);
      if (water) {
        const {
          x,
          z,
          w,
          d
        } = water;
        for (const sx of [-1, 1]) B(.16, .22, d + .2, C.white, x + sx * w / 2, .11, z);
        for (const sz of [-1, 1]) B(w, .22, .16, C.white, x, .11, z + sz * d / 2);
        for (const dx of [-1.7, 1.7])
          for (const dz of [-1.7, 1.7]) {
            cylinder(.12, .48, C.dark, x + dx, 0, z + dz);
            B(.42, .1, .16, C.dark, x + dx, .43, z + dz);
          }
        // Barge, mooring lines and buoys all remain inside blocked water cells.
        B(1.35, .4, 2.3, C.dark, x, .28, z);
        B(1.17, .12, 2.05, C.grey, x, .52, z);
        B(.65, .55, .7, C.white, x, .85, z - .5);
        for (const dz of [-1.45, 1.45]) {
          cylinder(.16, .36, C.cyan, x + .8, .08, z + dz);
          line([x + .7, .45, z + dz], [x + w / 2, .48, z + dz], .025);
        }
      }
      // Corrugation and stack seams on the actual walkable container platform.
      // The roof surface remains exactly the heightfield surface.
      const r = zone.stair,
        dh = zone.deckHeight;
      for (let x = x0 + 2; x < x1; x += 4) {
        for (let y = 0; y < dh - .1; y += 1.6) {
          const h = Math.min(1.6, dh - y);
          // The top crate rises 3 cm above the deck so its lid never shares a plane with the floor (that flickered).
          container(x, y, z0 + 2, 3.9, 3.9, h + (y + h >= dh - .001 ? .03 : 0), (Math.round((x - x0) / 4) % 2) ? accent : C.grey);
        }
      }
      const g = zone.gate;
      if (zone.gateSide === 'S') {
        B(5, .3, .35, C.dark, g.x, 3.7, g.z + 1); // overhead arch, posts outside gateway
        for (const dx of [-2.5, 2.5]) {
          const px = g.x + dx,
            pz = g.z + 1;
          if (city.heightAt(px, pz) === null) B(.22, 3.7, .22, C.grey, px, 1.85, pz);
        }
        sign([...CTX.sign.harbor, CTX.header], g.x, 3.5, g.z + 1.2, 0, 3.4);
      } else {
        B(.35, .3, 5, C.dark, g.x, 3.7, g.z);
        sign([...CTX.sign.harbor, CTX.header], g.x, 3.5, g.z, Math.PI / 2, 3.4);
      }
      const crane = city.props.find(p => p.kind === 'crane' && p.zone === zone.id);
      if (crane) {
        line([crane.x, 3, crane.z], [crane.x + 5, 6.6, crane.z], .08, C.grey);
        line([crane.x + 5, 2.7, crane.z], [crane.x + 5, 2.35, crane.z], .12);
        line([crane.x + 5, 2.35, crane.z], [crane.x + 4.7, 2.35, crane.z], .12);
        line([crane.x + 4.7, 2.35, crane.z], [crane.x + 4.7, 2.6, crane.z], .1);
      }
    }
    if (zone.kind === 'skydeck') {
      // A second farm at street level makes the district legible on approach.
      sign([...CTX.solar, CTX.header], x1 - .9, 1.8, z1 - 4, -Math.PI / 2, 2.3);
    }
    if (zone.kind === 'server_garden') {
      for (const p of city.props.filter(p => p.zone === zone.id && (p.kind === 'servers' || p.kind === 'rack'))) {
        if (p.kind === 'servers') {
          for (let dz = -p.d / 2 + .8; dz < p.d / 2; dz += 1.7) rack(p.x, 0, p.z + dz, 1.6, 1.45);
        }
      }
      // Cable trays span only above head height; no posts inside the aisles.
      for (let z = z1 - 5; z > Math.max(z0 + 8, z1 - 14); z -= 4) {
        B(x1 - x0 - 2, .12, .55, C.dark, zone.x, 3.45, z);
        for (let x = x0 + 1; x < x1 - 1; x += .7) B(.07, .04, .5, C.cyan, x, 3.53, z);
      }
      sign([...CTX.cooling, CTX.header], x1 - .8, 2, z1 - 3, -Math.PI / 2, 2.5);
    }
    if (zone.kind === 'cafe') {
      // A facade with a recognizable shopfront at the original reserved kiosk.
      const p = city.props.find(p => p.kind === 'cafe' && p.zone === zone.id);
      if (p) {
        B(p.w + .25, .25, .6, C.cyan, p.x, 2.5, p.z + p.d / 2);
        for (const dx of [-1.2, 1.2]) {
          B(.9, 1.4, .08, C.dark, p.x + dx, 1.3, p.z + p.d / 2 + .06);
          B(.07, 1.4, .04, C.white, p.x + dx, 1.3, p.z + p.d / 2 + .11);
        }
        sign([...TXA.sign.cafe, CTX.header], p.x, 3, p.z + p.d / 2 + .1, 0, 3.1);
      }
      // Boundary deck rail facing the street, broken around every gate.
      for (let x = x0 + .8; x < x1; x += 2) {
        if (Math.hypot(x - zone.gate.x, z1 - zone.gate.z) < 3) continue;
        if (city.heightAt(x, z1 + .1) === null) {
          B(1.6, .07, .07, C.grey, x, .65, z1 + .08);
          B(.07, .8, .07, C.grey, x, .4, z1 + .08);
        }
      }
    }
    if (zone.kind === 'plaza') {
      const f = city.props.find(p => p.kind === 'fountain' && p.zone === zone.id);
      if (f) {
        for (const r of [2.4, 3, 3.6]) {
          const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + .055, 64), H.mat(C.grey));
          ring.rotation.x = -Math.PI / 2;
          ring.position.set(f.x, .035, f.z);
          sceneGeo.add(ring);
        }
      }
    }
    if (zone.kind === 'alley') {
      for (const x of [x0 - .25, x1 + .25]) {
        // Build wall modules around, never across, the random gate opening.
        for (let z = z0 + 1; z < z1; z += 2) safeWall(x, z, .4, 1.96, 5.5, C.white);
        // Facade details are above pedestrian headroom and within the wall.
        for (let z = z1 - 3; z > z0; z -= 4) {
          B(.45, .7, 1.1, C.grey, x, 3.1, z);
          B(.05, .5, .8, C.dark, x + (x < zone.x ? .26 : -.26), 3.1, z);
          line([x, 1, z], [x, 4.6, z], .12, C.grey);
        }
      }
      // Sagging services across the alley; nothing at character height.
      for (let z = z1 - 3; z > z0 + 1; z -= 4) {
        line([x0, 5, z], [zone.x, 4.4, z + .3], .035);
        line([zone.x, 4.4, z + .3], [x1, 5, z], .035);
      }
    }
    // Surface inlays on raised decks (ground-level patterns are canvas-painted).
    for (let z = z0 + 1; z < z1; z += 2)
      for (let x = x0 + 1; x < x1; x += 2) {
        const h = city.heightAt(x, z);
        if (h === null || h < 1 || city.tiles[Math.floor((z + 60) / 2) * 60 + Math.floor((x + 60) / 2)].type !== 'floor') continue;
        B(1.9, .012, .025, C.grey, x, h + .012, z - .94);
        B(.025, .012, 1.9, C.grey, x - .94, h + .012, z);
      }
  }
  // Crosswalks, localized stencils and curb bollards stay on the existing ground.
  for (const [x, z, ry] of [
    [0, -25, 0],
    [0, 25, 0],
    [-25, 0, Math.PI / 2],
    [25, 0, Math.PI / 2]
  ]) {
    for (let k = -2; k <= 2; k++) {
      const dx = ry ? k * .42 : 0,
        dz = ry ? 0 : k * .42;
      B(ry ? .2 : 2.8, .018, ry ? 2.8 : .2, C.white, x + dx, .025, z + dz);
    }
    const tex = H.textTex(256, 64, (g, w, h) => {
      g.fillStyle = '#465760';
      g.font = 'bold 35px sans-serif';
      g.textAlign = 'center';
      g.fillText(CTX.aiOnly, w / 2, 46);
    });
    const stencil = H.plane(tex, 2, .5, x, .04, z + 3, 0);
    stencil.rotation.x = -Math.PI / 2;
  }
  for (const p of city.props.filter(p => p.zone === 'street' && p.dressing)) {
    for (const dx of [-.7, .7]) cylinder(.09, .6, C.dark, p.x + dx, 0, p.z + .75);
    if (Math.abs(p.z) % 3 === 1) {
      H.secCam(p.x, p.z, 3.4, false);
      sceneGeo.children.at(-1).traverse(o => {
        o.userData.cityLive = true;
      });
    }
  }
}
// Merge all new static geometry using vertex colors. The original park, dolls,
// seasonal materials, fountain jets, flicker lamps and LOD stairs stay live.
export function bakeCity(THREE, scene, originalChildren, keepLive) {
  scene.updateMatrixWorld(true);
  const groups = new Map(),
    sources = [];
  for (const root of [...scene.children]) {
    if (originalChildren.has(root)) continue;
    root.traverse(o => {
      if (!o.isMesh || o.userData.cityLive || keepLive(o) || o.material.map || !o.material.isMeshBasicMaterial) return;
      const m = o.material,
        key = [m.side, m.transparent, m.opacity, m.depthWrite].join('/');
      if (!groups.has(key)) groups.set(key, {
        material: m,
        positions: [],
        colors: [],
        indices: []
      });
      const g = groups.get(key),
        geo = o.geometry,
        p = geo.attributes.position,
        base = g.positions.length / 3,
        v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld);
        g.positions.push(v.x, v.y, v.z);
        g.colors.push(m.color.r, m.color.g, m.color.b);
      }
      if (geo.index)
        for (const index of geo.index.array) g.indices.push(base + index);
      else
        for (let i = 0; i < p.count; i++) g.indices.push(base + i);
      sources.push(o);
    });
  }
  for (const o of sources) o.removeFromParent();
  for (const g of groups.values()) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(g.positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(g.colors, 3));
    geo.setIndex(g.indices);
    geo.computeBoundingSphere();
    const m = g.material;
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      vertexColors: true,
      side: m.side,
      transparent: m.transparent,
      opacity: m.opacity,
      depthWrite: m.depthWrite
    }));
    mesh.userData.cityStatic = true;
    mesh.name = 'City static dressing';
    scene.add(mesh);
  }
}