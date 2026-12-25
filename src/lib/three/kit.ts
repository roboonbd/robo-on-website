import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Brand colours, the same as in globals.css, plus the greens and metals of real parts. */
export const C = {
  navy: 0x0c1e42, blue: 0x1262dc, sky: 0x1aa3ff, sun: 0xffc62b, tint: 0xd9e6fa, white: 0xffffff,
  black: 0x171c25, metal: 0xc9d1dc, gold: 0xe2c26a, green: 0x1fae72, red: 0xff6457, orange: 0xff9d2e, board: 0x0b8f4a,
};

/** What a model gets on every frame. */
export type Frame = {
  /** Seconds since the model appeared */
  t: number;
  /** Seconds since the last frame */
  dt: number;
  /** 0 to 1 while the parts arrive, then stays at 1 */
  enter: number;
  /** Pointer, -1 to 1, eased */
  px: number;
  py: number;
  /** Power switch, eased between 0 and 1 */
  on: number;
  /** Position in a scroll story, eased. Counts steps, so 0 to 3 for four steps */
  step: number;
};

export type Model = {
  root: THREE.Object3D;
  /** Space that has to stay in view, width and height */
  size: [number, number];
  /** Point the camera looks at, and the direction it looks from */
  look: [number, number, number];
  from: [number, number, number];
  /** Named points that HTML labels can follow */
  anchors?: Record<string, THREE.Object3D>;
  update: (f: Frame) => void;
};

type Look = THREE.MeshStandardMaterialParameters;
export const paint = (color: number, look: Look = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.42, ...look });
export const steel = (color = C.metal) => paint(color, { metalness: 0.75, roughness: 0.32 });
export const glow = (color: number, strength = 1) => paint(color, { emissive: color, emissiveIntensity: strength, roughness: 0.6 });

/** Joins the meshes that sit in the same group and share a material, so a phone has far fewer pieces to draw. */
export function fuse(root: THREE.Object3D) {
  [...root.children].forEach((child) => { if (!(child as THREE.Mesh).isMesh) fuse(child); });
  const sets = new Map<string, THREE.Mesh[]>();
  root.children.forEach((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh || (mesh as THREE.InstancedMesh).isInstancedMesh || mesh.children.length) return;
    const key = `${(mesh.material as THREE.Material).uuid}${mesh.castShadow}`;
    sets.set(key, [...(sets.get(key) ?? []), mesh]);
  });
  sets.forEach((meshes) => {
    if (meshes.length < 2) return;
    const pieces = meshes.map((mesh) => {
      mesh.updateMatrix();
      const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      return g.applyMatrix4(mesh.matrix);
    });
    const joined = new THREE.Mesh(mergeGeometries(pieces), meshes[0].material);
    joined.castShadow = meshes[0].castShadow; joined.receiveShadow = true;
    meshes.forEach((mesh) => { mesh.geometry.dispose(); root.remove(mesh); });
    pieces.forEach((g) => g.dispose());
    root.add(joined);
  });
}

type At = [number, number, number];
export function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, at: At = [0, 0, 0], turn: At = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...at);
  mesh.rotation.set(...turn);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
export function group(parent: THREE.Object3D, at: At = [0, 0, 0], turn: At = [0, 0, 0]) {
  const g = new THREE.Group();
  g.position.set(...at);
  g.rotation.set(...turn);
  parent.add(g);
  return g;
}
export const block = (w: number, h: number, d: number, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.02, h / 2.02, d / 2.02));
export const tube = (r: number, h: number, sides = 28, top = r) => new THREE.CylinderGeometry(top, r, h, sides);
export const ball = (r: number) => new THREE.SphereGeometry(r, 24, 18);
export const pill = (r: number, h: number) => new THREE.CapsuleGeometry(r, h, 8, 20);

export const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const x = clamp(t); return x * x * (3 - 2 * x); };
/** Ease out with a small overshoot */
export const settle = (t: number) => { const x = clamp(t) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x; };
/** 0 to 1 between two moments of a repeating cycle */
export const between = (t: number, a: number, b: number) => smooth((t - a) / (b - a));

/** Lets parts drop into place one after the other while `enter` runs. */
export function arrivals(parts: THREE.Object3D[], drop = 2.4) {
  const homes = parts.map((p) => p.position.y);
  return (enter: number) => parts.forEach((part, i) => {
    const span = 0.45, start = (i / Math.max(1, parts.length)) * (1 - span), k = clamp((enter - start) / span);
    part.position.y = homes[i] + (1 - settle(k)) * drop;
    part.scale.setScalar(Math.max(0.001, smooth(k * 1.6)));
  });
}

/** A drawing used as a surface. Call `redraw` to change it. */
export function drawing(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  draw(context);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return { map, redraw: (next: (c: CanvasRenderingContext2D) => void) => { next(context); map.needsUpdate = true; } };
}

/** A cable with signals running along it. */
export function cable(parent: THREE.Object3D, color: number, points: At[], radius = 0.035) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.35);
  add(parent, new THREE.TubeGeometry(curve, 40, radius, 8), paint(color, { roughness: 0.55 }));
  const spark = add(parent, ball(radius * 2), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  spark.castShadow = false;
  return (t: number, on = 1) => {
    spark.visible = on > 0.5;
    curve.getPointAt(((t % 1) + 1) % 1, spark.position);
  };
}
