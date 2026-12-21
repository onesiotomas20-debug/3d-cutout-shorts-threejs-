import * as THREE from 'three';
import { addDaylight } from './sets.js';
import { makeSandFloor } from './ground.js';
import { makeSky, makeClouds } from './sky.js';
import { PALETTE } from './palette.js';

const mesh = (g, color, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color }));
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m;
};

export function buildCoastSite(world, { haze = 0.0022, clouds = true } = {}) {
  const s = world.scene;
  s.add(makeSky());
  s.fog = new THREE.FogExp2(PALETTE.haze, haze);
  const { sun } = addDaylight(s);
  world.sun = sun;
  const land = makeSandFloor({ size: 170 }); land.position.x = 25; s.add(land);
  const sea = mesh(new THREE.PlaneGeometry(3000, 3000).rotateX(-Math.PI / 2), PALETTE.sea, 0, -0.4, 0);
  sea.castShadow = false; s.add(sea);
  if (clouds) s.add(makeClouds([-220, -90, 40, 180].map((x, i) => ({ pos: [x, 70 + i * 12, -320], size: 10, seed: i + 3 }))));
  return { sun };
}

export function shed({ w = 7, d = 5, roof = '#1f4fd8' } = {}) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(w, 3, d), '#f4f0e6', 0, 1.5));
  g.add(mesh(new THREE.BoxGeometry(w + 0.6, 0.5, d + 0.6), roof, 0, 3.25));
  return g;
}

export function fuelSphere({ r = 3 } = {}) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.SphereGeometry(r, 32, 20), '#f4f4f0', 0, r * 1.5));
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]])
    g.add(mesh(new THREE.CylinderGeometry(r * 0.08, r * 0.08, r * 1.3, 8), '#8a8f99', x * r * 0.5, r * 0.65, z * r * 0.5));
  return g;
}

export function lightPole({ h = 8 } = {}) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.1, 0.15, h, 8), '#8a8f99', 0, h / 2));
  g.add(mesh(new THREE.BoxGeometry(1.2, 0.35, 0.5), '#ffd23f', 0, h));
  return g;
}
