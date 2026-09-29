import * as THREE from "three";

export const ACID = 0x53ffa8;
export const AMBER = 0xffb454;

export interface HumanoidParts {
  group: THREE.Group;
  head: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  foreL: THREE.Group;
  foreR: THREE.Group;
  core: THREE.Mesh;
  visor: THREE.Mesh;
  handR: THREE.Object3D;
}

function box(
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  edgeOpacity = 0.65
) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      color: 0x0d1b15,
      metalness: 0.55,
      roughness: 0.38,
      flatShading: true,
      emissive: 0x04150d,
      emissiveIntensity: 1,
    })
  );
  mesh.position.set(x, y, z);
  mesh.add(
    new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({
        color: ACID,
        transparent: true,
        opacity: edgeOpacity,
      })
    )
  );
  return mesh;
}

function basic(
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  color: number
) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 })
  );
  mesh.position.set(x, y, z);
  return mesh;
}

export function buildHumanoid(): HumanoidParts {
  const group = new THREE.Group();

  /* pelvis + torso + core */
  group.add(box(0.84, 0.34, 0.46, 0, 1.76, 0));
  group.add(box(1.08, 1.14, 0.52, 0, 2.52, 0, 0.9));
  const core = basic(0.26, 0.26, 0.08, 0, 2.72, 0.28, ACID);
  group.add(core);

  /* neck + head */
  group.add(box(0.24, 0.18, 0.24, 0, 3.17, 0));
  const head = new THREE.Group();
  head.position.set(0, 3.3, 0);
  head.add(box(0.56, 0.62, 0.56, 0, 0.36, 0, 0.95));
  const visor = basic(0.4, 0.12, 0.05, 0, 0.4, 0.31, AMBER);
  head.add(visor);
  group.add(head);

  /* arms — pivot at shoulder */
  function arm(side: 1 | -1) {
    const g = new THREE.Group();
    g.position.set(0.71 * side, 3.0, 0);
    g.add(box(0.28, 0.28, 0.28, 0, 0, 0, 0.9));
    g.add(box(0.25, 0.6, 0.25, 0, -0.42, 0));
    const fore = new THREE.Group();
    fore.position.set(0, -0.74, 0);
    fore.add(box(0.21, 0.56, 0.21, 0, -0.28, 0));
    fore.add(box(0.2, 0.17, 0.22, 0, -0.64, 0.02, 0.8));
    g.add(fore);
    group.add(g);
    return { g, fore };
  }
  const aL = arm(-1);
  const aR = arm(1);
  aL.g.rotation.z = 0.18;
  aR.g.rotation.z = -0.18;
  const handR = new THREE.Object3D();
  handR.position.set(0, -0.66, 0.02);
  aR.fore.add(handR);

  /* legs — pivot at hip (for walk cycle) */
  function leg(side: 1 | -1) {
    const g = new THREE.Group();
    g.position.set(0.27 * side, 1.62, 0);
    g.add(box(0.34, 0.76, 0.33, 0, -0.4, 0));
    g.add(box(0.27, 0.7, 0.29, 0, -1.1, 0));
    g.add(box(0.3, 0.14, 0.5, 0, -1.52, 0.06, 0.8));
    group.add(g);
    return g;
  }
  const legL = leg(-1);
  const legR = leg(1);

  return {
    group,
    head,
    armL: aL.g,
    armR: aR.g,
    legL,
    legR,
    foreL: aL.fore,
    foreR: aR.fore,
    core,
    visor,
    handR,
  };
}
