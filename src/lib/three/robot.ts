import * as THREE from "three";
import { C, add, ball, block, clamp, drawing, fuse, glow, group, mix, paint, pill, smooth, steel, tube, type Frame } from "./kit";

type Part = { object: THREE.Object3D; home: THREE.Vector3; away: THREE.Vector3; turn: number };
const PI = Math.PI;

/** A plate cut from a flat outline, with chamfered edges. */
function plate(points: [number, number][], depth: number, bevel = 0.05) {
  const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: depth - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2 });
  g.translate(0, 0, -(depth - bevel * 2) / 2);
  return g;
}
/** A box that is wider at one end, corners cut off. */
const taper = (top: number, bottom: number, h: number, d: number, cut = 0.1, bevel = 0.05) =>
  plate([[-top / 2 + cut, h / 2], [top / 2 - cut, h / 2], [top / 2, h / 2 - cut], [bottom / 2, -h / 2 + cut], [bottom / 2 - cut, -h / 2], [-bottom / 2 + cut, -h / 2], [-bottom / 2, -h / 2 + cut], [-top / 2, h / 2 - cut]], d, bevel);
/** One piece of an armoured ring. */
function arc(inner: number, outer: number, from: number, to: number, depth: number) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, from, to, false); shape.absarc(0, 0, inner, to, from, true); shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2, curveSegments: 8 });
}

/** The Robo On robot: feet on the ground, about 4.4 units tall, looking along +z. */
export function makeRobot() {
  const root = new THREE.Group(), rig = group(root);
  rig.scale.setScalar(0.69);
  const coat = (color: number, roughness = 0.34) => new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: 0.7, clearcoatRoughness: 0.25 });
  const white = coat(0xf6f8fc), blue = coat(C.blue), sun = coat(C.sun), dark = paint(0x1a2130, { roughness: 0.38, metalness: 0.45 }), navy = paint(C.navy, { roughness: 0.3, envMapIntensity: 0.35 }), metal = steel(0xaeb8c8);
  const eyeLight = new THREE.MeshBasicMaterial({ color: C.sky, toneMapped: false }), lampLight = glow(C.sun, 1.2);

  /* legs */
  const leg = (s: number) => {
    const g = group(rig, [s * 0.46, 2.3, 0]);
    add(g, ball(0.25), dark);
    add(g, taper(0.56, 0.46, 0.92, 0.6, 0.1), white, [0, -0.56, 0]); add(g, taper(0.3, 0.24, 0.6, 0.1, 0.06, 0.03), blue, [0, -0.52, 0.31]);
    add(g, tube(0.21, 0.56, 24), dark, [0, -1.12, 0], [0, 0, PI / 2]); add(g, tube(0.13, 0.62, 20), sun, [0, -1.12, 0], [0, 0, PI / 2]);
    add(g, taper(0.5, 0.62, 0.86, 0.62, 0.12), white, [0, -1.62, 0.02]); add(g, taper(0.34, 0.4, 0.62, 0.1, 0.08, 0.03), blue, [0, -1.58, 0.34]);
    add(g, tube(0.15, 0.2, 16), dark, [0, -2.02, 0]);
    add(g, block(0.66, 0.22, 1.02, 0.09), dark, [0, -2.18, 0.14]); add(g, block(0.6, 0.18, 0.5, 0.08), white, [0, -2.03, 0.34]);
    return g;
  };
  const legs = [leg(-1), leg(1)];

  /* hips and torso */
  const hips = group(rig, [0, 2.5, 0]);
  add(hips, taper(1.12, 0.66, 0.5, 0.66, 0.12), white, [0, -0.02, 0]); add(hips, taper(0.42, 0.3, 0.36, 0.12, 0.08, 0.03), sun, [0, 0, 0.34]);
  const body = group(rig, [0, 2.86, 0]);
  add(body, ball(0.36), dark); for (const y of [0.16, 0.3]) add(body, new THREE.TorusGeometry(0.36, 0.05, 10, 32), metal, [0, y - 0.1, 0], [PI / 2, 0, 0]);
  add(body, taper(1.95, 1.18, 1.36, 0.98, 0.2, 0.08), white, [0, 0.98, 0]);
  add(body, taper(1.14, 0.84, 0.8, 0.14, 0.12, 0.04), navy, [0, 1.06, 0.5]);
  const beat = drawing(256, 128, (c) => {
    c.fillStyle = "#0a1836"; c.fillRect(0, 0, 256, 128);
    c.strokeStyle = "#1aa3ff"; c.lineWidth = 8; c.lineJoin = "round";
    c.beginPath(); c.moveTo(0, 64); c.lineTo(76, 64); c.lineTo(98, 24); c.lineTo(130, 104); c.lineTo(152, 64); c.lineTo(256, 64); c.stroke();
  });
  beat.map.wrapS = THREE.RepeatWrapping;
  const beatLight = new THREE.MeshBasicMaterial({ map: beat.map });
  add(body, new THREE.PlaneGeometry(0.72, 0.4), beatLight, [0, 1.1, 0.575]).castShadow = false;
  add(body, block(0.36, 0.05, 0.04, 0.02), sun, [-0.14, 0.8, 0.57]); add(body, ball(0.045), glow(0x1fc77e, 1), [0.28, 0.8, 0.57]);
  for (const s of [-1, 1]) {
    add(body, taper(0.36, 0.3, 0.42, 0.12, 0.08, 0.03), blue, [s * 0.66, 0.62, 0.47], [0, 0, s * 0.28]);
    for (const y of [0.92, 1.04, 1.16]) add(body, block(0.05, 0.06, 0.56, 0.02), dark, [s * 0.87, y, 0], [0, 0, -s * 0.28]);
  }
  add(body, taper(1.05, 0.8, 0.95, 0.36, 0.12), blue, [0, 1.02, -0.6]); for (const x of [-0.24, 0.24]) add(body, tube(0.13, 0.3, 18), dark, [x, 0.48, -0.66]);
  add(body, taper(0.9, 1.16, 0.2, 0.74, 0.06), blue, [0, 1.72, 0]);

  /* head */
  const neck = group(rig, [0, 4.6, 0]);
  for (let i = 0; i < 4; i++) add(neck, tube(i % 2 ? 0.2 : 0.25, 0.1, 28), i % 2 ? metal : dark, [0, 0.02 + i * 0.095, 0]);
  for (const s of [-1, 1]) add(neck, tube(0.045, 0.5, 10), metal, [s * 0.32, 0.14, -0.06], [0, 0, s * 0.18]);
  const head = group(rig, [0, 5.02, 0]);
  add(head, block(2.05, 1.18, 1.2, 0.34), white, [0, 0.58, -0.12]);
  add(head, block(1.86, 0.9, 0.22, 0.3), navy, [0, 0.56, 0.46]);
  add(head, taper(1.5, 1.9, 0.2, 0.5, 0.08), blue, [0, 1.12, 0.32], [-0.28, 0, 0]);
  add(head, taper(0.86, 0.6, 0.34, 0.5, 0.1), white, [0, -0.02, 0.3]); add(head, taper(0.6, 0.42, 0.2, 0.06, 0.06, 0.02), navy, [0, 0.0, 0.55]); add(head, new THREE.TorusGeometry(0.17, 0.022, 8, 24, PI * 0.6), eyeLight, [0, 0.13, 0.585], [0, 0, PI * 1.2]).castShadow = false;
  add(head, taper(0.5, 0.36, 0.72, 0.3, 0.1), blue, [0, 0.66, -0.74]);
  const eyes: THREE.Object3D[] = [], lids: THREE.Object3D[] = [];
  for (const s of [-1, 1]) {
    const eye = group(head, [s * 0.47, 0.56, 0.5]);
    add(eye, tube(0.34, 0.42, 40), dark, [0, 0, 0.1], [PI / 2, 0, 0]);
    for (let i = 0; i < 6; i++) { const a = (i * PI) / 3 + 0.12; add(eye, arc(0.335, 0.445, a, a + 0.82, 0.3), i % 3 === 1 ? blue : white, [0, 0, 0.03]); }
    const lens = group(eye, [0, 0, 0.32]); eyes.push(lens);
    add(lens, tube(0.29, 0.03, 40), paint(0x050a16, { roughness: 0.6, envMapIntensity: 0.1 }), [0, 0, 0], [PI / 2, 0, 0]);
    const lit = group(lens, [0, 0, 0.03]); lids.push(lit);
    add(lit, new THREE.TorusGeometry(0.195, 0.034, 12, 44), eyeLight).castShadow = false;
    const pupil = add(lit, ball(0.095), eyeLight); pupil.scale.z = 0.35; pupil.castShadow = false;
    add(head, tube(0.31, 0.22, 32), blue, [s * 1.1, 0.56, -0.12], [0, 0, PI / 2]); add(head, tube(0.19, 0.28, 28), sun, [s * 1.12, 0.56, -0.12], [0, 0, PI / 2]); add(head, tube(0.08, 0.32, 18), dark, [s * 1.13, 0.56, -0.12], [0, 0, PI / 2]);
  }
  add(head, tube(0.1, 0.12, 18), dark, [0.62, 1.2, -0.3]); add(head, tube(0.03, 0.56, 10), metal, [0.62, 1.48, -0.3]);
  add(head, ball(0.1), lampLight, [0.62, 1.8, -0.3]);

  /* arms */
  const arm = (s: number) => {
    const shoulder = group(rig, [s * 1.3, 4.18, 0]);
    add(shoulder, tube(0.13, 0.5, 18), metal, [-s * 0.28, 0, 0], [0, 0, PI / 2]);
    add(shoulder, ball(0.3), dark);
    const cap = group(shoulder, [s * 0.03, 0.25, 0], [0, 0, -s * 0.3]);
    add(cap, taper(0.86, 1.02, 0.3, 1.02, 0.12, 0.06), white); add(cap, taper(0.5, 0.6, 0.12, 0.62, 0.05, 0.03), blue, [0, 0.17, 0]);
    add(shoulder, pill(0.13, 0.5), dark, [0, -0.5, 0]); add(shoulder, taper(0.42, 0.36, 0.42, 0.44, 0.08), white, [0, -0.54, 0]); add(shoulder, taper(0.22, 0.18, 0.26, 0.08, 0.05, 0.02), blue, [0, -0.54, 0.23]);
    const elbow = group(shoulder, [0, -0.98, 0]);
    add(elbow, ball(0.2), dark); add(elbow, tube(0.1, 0.46, 16), sun, [0, 0, 0], [0, 0, PI / 2]);
    add(elbow, taper(0.4, 0.5, 0.74, 0.5, 0.1), white, [0, -0.5, 0]); add(elbow, taper(0.26, 0.32, 0.46, 0.08, 0.06, 0.03), blue, [0, -0.5, 0.26]);
    add(elbow, tube(0.13, 0.18, 16), dark, [0, -0.93, 0]);
    const hand = group(elbow, [0, -1.12, 0]);
    add(hand, block(0.36, 0.3, 0.26, 0.07), white);
    for (const x of [-0.12, 0, 0.12]) { add(hand, pill(0.052, 0.13), dark, [x, -0.23, 0.02]); add(hand, pill(0.047, 0.1), metal, [x, -0.38, 0.05], [-0.3, 0, 0]); }
    add(hand, pill(0.055, 0.16), dark, [-s * 0.22, -0.1, 0.06], [0, 0, -s * 0.6]);
    return { shoulder, elbow, hand };
  };
  const left = arm(-1), right = arm(1);

  const part = (object: THREE.Object3D, x: number, y: number, z: number, turn = 0): Part => ({ object, home: object.position.clone(), away: new THREE.Vector3(x, y, z), turn });
  const parts = [part(legs[0], -0.5, -0.5, 0.2, -0.4), part(legs[1], 0.5, -0.5, 0.2, 0.4), part(hips, 0, -0.2, 0, 0.3), part(body, 0, 0.2, 0, -0.35), part(neck, 0, 0.62, 0), part(head, 0, 1.15, 0, 0.5), part(left.shoulder, -0.95, 0.3, 0.3, 0.6), part(right.shoulder, 0.95, 0.3, 0.3, -0.6)];
  const upper = [body, neck, head, left.shoulder, right.shoulder];

  fuse(rig);

  return {
    root, head, body, left, right,
    /** 1 pulls the parts away from each other, 0 puts them together */
    explode(amount: number) {
      parts.forEach((p) => { p.object.position.copy(p.home).addScaledVector(p.away, amount); p.object.rotation.y = p.turn * amount; });
    },
    /** Eyes, chest and lamp */
    power(on: number, t: number) {
      const dim = clamp(on);
      eyeLight.color.setHex(0x3fc0ff).multiplyScalar(mix(0.15, 1, dim));
      lampLight.emissiveIntensity = dim * (0.9 + Math.sin(t * 4) * 0.5);
      beatLight.color.setScalar(mix(0.12, 1, dim));
      beat.map.offset.x = -(t * 0.45 * (dim > 0.5 ? 1 : 0)) % 1;
      const blink = dim > 0.5 && t % 4.2 < 0.13 ? 0.12 : 1;
      lids.forEach((m) => { m.scale.y = blink; });
    },
    /** Head, then chest, follow the pointer */
    watch(f: Frame, on = f.on, far = 0.6) {
      head.rotation.y += f.px * far * on;
      head.rotation.x = -f.py * 0.3 * on + (1 - on) * 0.3;
      eyes.forEach((e) => { e.position.x = f.px * 0.025 * on; e.position.y = f.py * 0.025 * on; });
    },
    /** Turns everything above the hips */
    twist(angle: number) {
      upper.forEach((o) => { const { x, z } = o.position; o.position.x = x * Math.cos(angle) + z * Math.sin(angle); o.position.z = z * Math.cos(angle) - x * Math.sin(angle); o.rotation.y += angle; });
    },
    rest() {
      left.shoulder.rotation.x = right.shoulder.rotation.x = 0;
      left.shoulder.rotation.z = -0.13; right.shoulder.rotation.z = 0.13;
      left.elbow.rotation.set(-0.22, 0, 0.06); right.elbow.rotation.set(-0.22, 0, -0.06);
      left.hand.rotation.z = right.hand.rotation.z = 0;
    },
    wave(t: number, amount = 1) {
      const up = smooth(amount);
      right.shoulder.rotation.z = mix(0.13, 1.85, up);
      right.elbow.rotation.set(mix(-0.22, 0, up), 0, up * (0.95 + Math.sin(t * 5.5) * 0.34));
    },
  };
}
