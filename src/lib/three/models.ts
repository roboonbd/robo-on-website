import * as THREE from "three";
import { framed, lcdPhrases, lcdRule, linePath } from "../lcd";
import { C, add, arrivals, ball, between, block, cable, clamp, drawing, glow, group, mix, paint, pill, settle, smooth, steel, tube, type Model } from "./kit";
import { makeRobot } from "./robot";

const PI = Math.PI;
const flat = (c: CanvasRenderingContext2D, color: string, x: number, y: number, w: number, h: number, r = 0) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };

/* ---------- parts used by more than one model ---------- */

function makeLcd() {
  const g = new THREE.Group();
  add(g, block(3.3, 1.58, 0.1, 0.04), paint(C.board));
  add(g, block(2.86, 1.22, 0.16, 0.04), paint(C.black), [0.02, 0, 0.08]);
  for (const x of [-1.54, 1.54]) for (const y of [-0.68, 0.68]) add(g, tube(0.06, 0.14, 14), steel(C.gold), [x, y, 0], [PI / 2, 0, 0]);
  let shown = "";
  const screen = drawing(532, 204, () => {});
  const print = (first: string, second: string, on: boolean) => {
    const key = `${first}${second}${on}`;
    if (key === shown) return;
    shown = key;
    screen.redraw((c) => {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.fillStyle = on ? "#7ed536" : "#31451f"; c.fillRect(0, 0, 532, 204);
      if (!on) return;
      c.setTransform(2, 0, 0, 2, 28, 26); c.fillStyle = "#12260a";
      c.fill(new Path2D(linePath(lcdRule, 0) + linePath(first, 1) + linePath(second, 2) + linePath(lcdRule, 3)));
    });
  };
  print("", "", false);
  add(g, new THREE.PlaneGeometry(2.66, 1.02), new THREE.MeshBasicMaterial({ map: screen.map }), [0.02, 0, 0.165]).castShadow = false;
  return { root: g, print };
}

function makeController() {
  const g = new THREE.Group();
  add(g, block(1.25, 0.1, 2.15, 0.05), paint(C.black), [0, 0.12, 0]);
  add(g, block(0.8, 0.14, 0.94, 0.04), steel(), [0, 0.23, -0.42]);
  const label = drawing(160, 188, (c) => { c.fillStyle = "#c9d1dc"; c.fillRect(0, 0, 160, 188); flat(c, "#20262f", 0, 0, 160, 46); c.fillStyle = "#28313f"; c.font = "600 40px Oswald, Arial Narrow, sans-serif"; c.textAlign = "center"; c.fillText("ESP32", 80, 118); });
  add(g, new THREE.PlaneGeometry(0.76, 0.9), paint(C.white, { map: label.map, metalness: 0.4, roughness: 0.4 }), [0, 0.303, -0.42], [-PI / 2, 0, 0]);
  add(g, block(0.38, 0.16, 0.32, 0.04), steel(), [0, 0.24, 0.98]);
  add(g, block(0.24, 0.07, 0.24, 0.02), paint(0x2b323d), [-0.18, 0.2, 0.36]);
  const pins = new THREE.InstancedMesh(tube(0.035, 0.22, 8), steel(C.gold), 26), m = new THREE.Matrix4();
  for (let i = 0; i < 26; i++) pins.setMatrixAt(i, m.makeTranslation(i % 2 ? 0.55 : -0.55, 0.12, -0.92 + Math.floor(i / 2) * 0.153));
  g.add(pins);
  const led = glow(C.sky, 2), power = glow(C.red, 1.5);
  add(g, ball(0.055), led, [0.3, 0.2, 0.3]); add(g, ball(0.055), power, [0.3, 0.2, 0.5]);
  return { root: g, lights(on: number, t: number) { led.emissiveIntensity = on * (Math.sin(t * 6) > 0 ? 2.2 : 0.2); power.emissiveIntensity = on * 1.6; } };
}

function makeSensor() {
  const g = new THREE.Group();
  add(g, block(1.7, 0.78, 0.09, 0.05), paint(C.blue));
  for (const x of [-0.46, 0.46]) {
    add(g, tube(0.31, 0.36, 32), steel(), [x, 0, 0.2], [PI / 2, 0, 0]);
    add(g, tube(0.25, 0.02, 32), paint(0x1d2430, { roughness: 0.9 }), [x, 0, 0.385], [PI / 2, 0, 0]);
  }
  const rings = [0, 1, 2].map(() => { const r = add(g, new THREE.TorusGeometry(0.3, 0.018, 6, 40), new THREE.MeshBasicMaterial({ color: 0x7cc4ff, transparent: true }), [0, 0, 0.4]); r.castShadow = r.receiveShadow = false; return r; });
  return { root: g, ping(t: number, on: number) { rings.forEach((r, i) => { const k = (t * 0.6 + i / 3) % 1; r.position.z = 0.42 + k * 1.5; r.scale.setScalar(0.8 + k * 1.3); r.material.opacity = (1 - k) * 0.75 * on; }); } };
}

function makeServo() {
  const g = new THREE.Group();
  add(g, block(0.9, 0.86, 0.5, 0.06), paint(0x1b74ee), [0, 0.43, 0]);
  add(g, block(1.4, 0.1, 0.5, 0.03), paint(0x0f4fb3), [0, 0.66, 0]);
  add(g, tube(0.2, 0.14), paint(0x0f4fb3), [0.18, 0.93, 0]);
  const horn = group(g, [0.18, 1.04, 0]);
  add(horn, block(0.2, 0.08, 1.05, 0.04), paint(C.white), [0, 0, -0.36]); add(horn, tube(0.07, 0.12, 12), steel());
  return { root: g, horn };
}

function makeWheel(radius = 0.62) {
  const g = new THREE.Group(), k = radius / 0.62;
  add(g, new THREE.TorusGeometry(0.46 * k, 0.17 * k, 14, 40), paint(0x1a2029, { roughness: 0.85 }));
  add(g, tube(0.34 * k, 0.2 * k), paint(C.sun), [0, 0, 0], [PI / 2, 0, 0]);
  for (let i = 0; i < 3; i++) add(g, block(0.09 * k, 0.6 * k, 0.24 * k, 0.03 * k), paint(0x1a2029), [0, 0, 0], [0, 0, (i * PI) / 3]);
  add(g, tube(0.09 * k, 0.3 * k, 14), steel(), [0, 0, 0], [PI / 2, 0, 0]);
  return g;
}

function dotted(parent: THREE.Object3D, w: number, d: number, color: number, dot: string, base: string) {
  const top = drawing(64, 64, (c) => { c.fillStyle = base; c.fillRect(0, 0, 64, 64); c.fillStyle = dot; c.beginPath(); c.arc(32, 32, 6, 0, 7); c.fill(); });
  top.map.wrapS = top.map.wrapT = THREE.RepeatWrapping;
  top.map.repeat.set(Math.round(w / 0.36), Math.round(d / 0.36));
  add(parent, block(w, 0.3, d, 0.14), paint(color), [0, -0.16, 0]);
  const face = add(parent, new THREE.PlaneGeometry(w - 0.36, d - 0.36), paint(C.white, { map: top.map, roughness: 0.7 }), [0, 0.002, 0], [-PI / 2, 0, 0]);
  face.castShadow = false;
}

/* ---------- models ---------- */

/** The robot at a working bench. The switch cuts the power. */
function bench(): Model {
  const root = new THREE.Group();
  dotted(root, 8.2, 6, 0x1c3666, "#2f4f8c", "#152c5b");

  const lcd = makeLcd(), lcdStand = group(root, [-1.95, 1.1, -1.15], [-0.16, 0.24, 0]);
  lcdStand.add(lcd.root);
  for (const x of [-1.2, 1.2]) add(lcdStand, block(0.14, 1.15, 0.14, 0.04), paint(C.sun), [x, -0.58, -0.16], [0.16, 0, 0]);
  const controller = makeController(), board = group(root, [0.05, 0, 1.15], [0, 0.12, 0]);
  board.add(controller.root);
  const sensor = makeSensor(), sensorStand = group(root, [-2.75, 0.52, 1.35], [0, 0.3, 0]);
  sensorStand.add(sensor.root); add(sensorStand, block(0.9, 0.14, 0.4, 0.05), paint(C.black), [0, -0.44, 0]);
  const servo = makeServo(), servoSpot = group(root, [3.0, 0, 0.35], [0, -0.35, 0]);
  servoSpot.add(servo.root);
  const motor = group(root, [2.35, 0.66, 2.0], [0, -0.25, 0]), wheel = makeWheel();
  wheel.position.z = 0.42; motor.add(wheel);
  add(motor, block(1.25, 0.46, 0.44, 0.08), paint(C.sun), [0.34, 0, 0]); add(motor, block(1.0, 0.44, 0.4, 0.05), paint(C.navy), [0.34, -0.44, 0]);
  const robot = makeRobot(), spot = group(root, [1.25, 0, -1.3], [0, -0.14, 0]);
  spot.add(robot.root); robot.root.scale.setScalar(0.98);

  const wires = group(root);
  const runs = [
    cable(wires, C.red, [[-2.9, 0.55, -1.25], [-2.5, 0.06, -0.3], [-1.3, 0.06, 0.1], [-0.55, 0.22, 0.5]]),
    cable(wires, C.sky, [[-2.6, 0.55, -1.3], [-2.2, 0.06, -0.1], [-1.2, 0.06, 0.4], [-0.55, 0.22, 0.8]]),
    cable(wires, C.sun, [[-2.5, 0.2, 1.1], [-1.9, 0.06, 0.8], [-1.2, 0.06, 1.2], [-0.52, 0.22, 1.3]]),
    cable(wires, C.orange, [[2.6, 0.3, 0.5], [2.0, 0.06, 0.75], [1.4, 0.06, 0.7], [0.62, 0.22, 0.95]]),
    cable(wires, 0x1fc77e, [[1.9, 0.3, 1.9], [1.6, 0.06, 1.6], [1.2, 0.06, 1.35], [0.62, 0.22, 1.35]]),
    cable(wires, C.tint, [[1.1, 0.5, -0.7], [0.9, 0.06, -0.3], [0.5, 0.06, -0.15], [0.3, 0.22, 0.2]]),
  ];
  const drop = arrivals([board, lcdStand, sensorStand, servoSpot, motor, spot], 3.4);
  let angle = 0, spin = 0;

  return {
    root, size: [8.5, 6.3], look: [0, 1.35, 0], from: [-0.12, 0.52, 1],
    update(f) {
      drop(clamp(f.enter * 1.12));
      wires.visible = f.enter > 0.86;
      root.rotation.y = f.px * 0.16;
      runs.forEach((run, i) => run((i % 2 ? 1 : -1) * f.t * 0.4 + i * 0.27, f.on * (f.enter > 0.95 ? 1 : 0)));
      controller.lights(f.on, f.t); sensor.ping(f.t, f.on);
      const aim = Math.abs(f.px) > 0.02 ? -f.px * 1.2 : Math.sin(f.t * 0.9);
      if (f.on > 0.5) angle += (aim - angle) * Math.min(1, f.dt * 6);
      servo.horn.rotation.y = angle;
      spin += f.dt * 2.4 * f.on; wheel.rotation.z = -spin;
      robot.explode(0); robot.rest(); robot.power(f.on, f.t); robot.watch(f);
      robot.wave(f.t, f.on * between(f.t % 7, 2.2, 2.8) * (1 - between(f.t % 7, 5, 5.6)));
      robot.root.position.y = Math.abs(Math.sin(f.t * 1.6)) * 0.05 * f.on;
      const step = Math.floor(f.t / 2.6) % lcdPhrases.length, phrase = lcdPhrases[step], k = f.t % 2.6;
      const chars = k < 2.1 ? Math.floor(k / 0.055) : Math.max(0, phrase.length - Math.floor((k - 2.1) / 0.025));
      lcd.print(framed("Robo ON"), framed(phrase.slice(0, chars), phrase.length), f.on > 0.5);
    },
  };
}

/** Home page: the robot up close. It turns to the pointer, or looks around by itself. */
function hero(): Model {
  const root = new THREE.Group(), robot = makeRobot();
  root.add(robot.root);
  robot.root.scale.setScalar(1.45);
  let look = 0, nod = 0;
  return {
    root, size: [5.1, 5.0], look: [0, 4.35, 0], from: [0, 0.03, 1],
    update(f) {
      const free = Math.abs(f.px) < 0.03, k = f.t % 13;
      // Looks left, ahead, right and closer, ahead
      const wander = -between(k, 2, 3.2) * (1 - between(k, 4.6, 5.8)) + between(k, 7, 8.4) * (1 - between(k, 11, 12.4));
      look += ((free ? wander * 0.85 : f.px) - look) * Math.min(1, f.dt * 3.2);
      nod += ((free ? Math.sin(f.t * 0.7) * 0.15 : f.py) - nod) * Math.min(1, f.dt * 4);
      const g = { ...f, px: look * f.on, py: nod };
      robot.explode(0.7 * (1 - smooth(f.enter * 1.25))); robot.rest(); robot.power(f.on, f.t); robot.watch(g, f.on, 0.62);
      robot.twist(look * 0.42 * f.on);
      robot.left.shoulder.rotation.x = Math.sin(f.t * 1.1) * 0.05 + look * 0.12; robot.right.shoulder.rotation.x = -Math.sin(f.t * 1.1) * 0.05 - look * 0.12;
      robot.wave(f.t, f.on * between(f.t, 2.0, 2.6) * (1 - between(f.t, 4.4, 5)) * (f.t < 6 ? 1 : 0));
      robot.root.rotation.y = look * 0.22;
      robot.root.position.set(-look * 0.25, Math.sin(f.t * 1.5) * 0.04 * f.on - (1 - f.on) * 0.12, Math.abs(look) * 1.5);
    },
  };
}

/** Home page scroll story: sketch, plan, build, switched on. */
function build(): Model {
  const root = new THREE.Group(), robot = makeRobot();
  root.add(robot.root);
  const solid: THREE.MeshStandardMaterial[] = [], ink = new THREE.LineBasicMaterial({ color: C.sky, transparent: true });
  const meshes: THREE.Mesh[] = [];
  robot.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh); });
  meshes.forEach((mesh) => {
    // Rounded blocks have no hard edges, so a low angle keeps their contour lines
    const lines = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 14), ink);
    mesh.add(lines);
    const material = mesh.material as THREE.MeshStandardMaterial;
    if (!solid.includes(material)) solid.push(material);
  });
  solid.forEach((m) => { m.transparent = true; });

  const pad = group(root);
  add(pad, tube(2.1, 0.2, 64), paint(0x1c3666), [0, -0.12, 0]);
  const ringLight = glow(C.sun, 0), ring = add(pad, new THREE.TorusGeometry(1.8, 0.05, 10, 80), ringLight, [0, 0, 0], [PI / 2, 0, 0]);
  ring.castShadow = false;
  const orbit = group(root, [0, 2.3, 0]);
  const bits = Array.from({ length: 14 }, (_, i) => {
    const kind = i % 4, mesh = kind === 0 ? add(orbit, tube(0.12, 0.16, 6), steel()) : kind === 1 ? add(orbit, block(0.34, 0.1, 0.34, 0.03), paint(C.navy, { roughness: 0.3 })) : kind === 2 ? add(orbit, new THREE.TorusGeometry(0.15, 0.06, 8, 20), paint(C.sun)) : add(orbit, block(0.26, 0.18, 0.14, 0.04), paint(C.sky));
    return { mesh, a: (i / 14) * PI * 2, y: ((i * 7) % 10) / 3.4 - 1.4, s: 0.6 + (i % 3) * 0.25 };
  });

  return {
    root, size: [6.2, 6.4], look: [0, 2.35, 0], from: [0.1, 0.2, 1],
    update(f) {
      const s = f.step, body = smooth((s - 0.45) / 0.5), apart = smooth((s - 0.35) / 0.55) * (1 - smooth((s - 1.35) / 0.6)), done = smooth((s - 2.35) / 0.45);
      solid.forEach((m) => { m.opacity = mix(0.05, 1, body); m.depthWrite = body > 0.5; if (m.transparent !== body < 1) { m.transparent = body < 1; m.needsUpdate = true; } });
      meshes.forEach((m) => { m.castShadow = body > 0.5; });
      ink.opacity = mix(0.75, 0, smooth((s - 1.1) / 0.7));
      robot.explode(apart); robot.rest(); robot.power(done, f.t); robot.watch(f, done); robot.wave(f.t, done);
      robot.root.position.y = done * Math.abs(Math.sin(f.t * 2.2)) * 0.09;
      robot.root.rotation.y = mix(f.t * 0.45, f.px * 0.3, smooth((s - 0.2) / 0.6)) % (PI * 2);
      ringLight.emissiveIntensity = done * 1.4;
      bits.forEach(({ mesh, a, y, s: speed }) => {
        const r = mix(1.1, 2.7, apart);
        mesh.visible = apart > 0.02; mesh.scale.setScalar(Math.max(0.001, apart));
        mesh.position.set(Math.cos(a + f.t * 0.3 * speed) * r, y, Math.sin(a + f.t * 0.3 * speed) * r);
        mesh.rotation.set(f.t * speed, f.t * speed * 0.7, 0);
      });
      root.scale.setScalar(mix(0.6, 1, settle(f.enter)));
    },
  };
}

/** Closing band: the mascot waves. */
function cheer(): Model {
  const root = new THREE.Group(), robot = makeRobot();
  root.add(robot.root);
  return {
    root, size: [4.4, 4.9], look: [0.2, 2.35, 0], from: [-0.15, 0.08, 1],
    update(f) {
      robot.explode(0.9 * (1 - smooth(f.enter))); robot.rest(); robot.power(1, f.t); robot.watch(f, 1); robot.wave(f.t, smooth(f.enter * 2 - 1));
      robot.root.rotation.y = f.px * 0.35 - 0.15;
      robot.root.position.y = Math.abs(Math.sin(f.t * 2)) * 0.08;
    },
  };
}

/** Project services: the mascot presents. The board flips to the next slide. */
function present(): Model {
  const root = new THREE.Group();
  const slides: ((c: CanvasRenderingContext2D) => void)[] = [
    (c) => { flat(c, "#0c1e42", 60, 60, 300, 26, 13); flat(c, "#c4d3ec", 60, 120, 210, 16, 8); flat(c, "#c4d3ec", 60, 158, 250, 16, 8); flat(c, "#a9c5f3", 330, 262, 380, 10); flat(c, "#a9c5f3", 512, 120, 10, 300); flat(c, "#0c1e42", 410, 160, 214, 214, 22); flat(c, "#1262dc", 455, 205, 124, 124, 14); c.strokeStyle = "#fff"; c.lineWidth = 10; c.beginPath(); c.moveTo(470, 267); c.lineTo(495, 267); c.lineTo(508, 236); c.lineTo(528, 298); c.lineTo(540, 267); c.lineTo(565, 267); c.stroke(); c.fillStyle = "#ffc62b"; c.beginPath(); c.arc(120, 330, 38, 0, 7); c.fill(); },
    (c) => { flat(c, "#0c1e42", 60, 60, 250, 26, 13); flat(c, "#c4d3ec", 60, 440, 660, 8); ["#a9c5f3", "#1aa3ff", "#1262dc", "#ffc62b"].forEach((color, i) => { const h = 110 + i * 62; flat(c, color, 110 + i * 155, 436 - h, 96, h, 10); }); },
    (c) => { flat(c, "#0c1e42", 60, 60, 280, 26, 13); [130, 200, 270, 340].forEach((y, i) => { flat(c, i < 3 ? "#1fae72" : "#d9e6fa", 60, y, 44, 44, 12); flat(c, "#c4d3ec", 130, y + 14, 250 - i * 24, 16, 8); }); c.fillStyle = "#1262dc"; c.beginPath(); c.arc(580, 270, 130, 0, 7); c.fill(); c.fillStyle = "#ffc62b"; c.beginPath(); c.moveTo(580, 270); c.arc(580, 270, 130, -1.57, 0.6); c.fill(); },
  ];
  const paper = drawing(780, 500, () => {});
  let shown = -1;
  const show = (i: number) => { if (i === shown) return; shown = i; paper.redraw((c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 780, 500); slides[i](c); }); };
  show(0);
  add(root, tube(4.6, 0.3, 80), paint(0x0f4fb3), [0, -0.16, 0]);
  const stand = group(root, [-1.25, 0, -0.5], [0, 0.2, 0]), navy = paint(C.navy);
  for (const [x, z, tilt] of [[-0.9, 0.2, 0.2], [0.9, 0.2, -0.2], [0, -0.7, 0]]) add(stand, tube(0.07, 2.2, 12), navy, [x, 1.0, z], [z < 0 ? 0.35 : 0, 0, tilt]);
  const board = group(stand, [0, 3.1, 0]);
  add(board, block(4.5, 2.96, 0.14, 0.08), navy); add(board, new THREE.PlaneGeometry(4.24, 2.7), paint(C.white, { map: paper.map, roughness: 0.6 }), [0, 0, 0.075]);
  const robot = makeRobot(), spot = group(root, [2.35, 0, 0.75], [0, -0.35, 0]);
  spot.add(robot.root); robot.root.scale.setScalar(0.92);
  const drop = arrivals([stand, spot], 3);
  return {
    root, size: [7.7, 5.7], look: [0.05, 2.25, 0], from: [0.02, 0.16, 1],
    update(f) {
      drop(f.enter);
      root.rotation.y = f.px * 0.14;
      const k = f.t % 4, i = Math.floor(f.t / 4) % slides.length, turn = between(k, 3.4, 4);
      show(turn > 0.5 ? (i + 1) % slides.length : i);
      board.rotation.x = turn < 0.5 ? turn * PI : (turn - 1) * PI;
      robot.explode(0); robot.rest(); robot.power(1, f.t); robot.watch(f, 1);
      robot.head.rotation.y -= 0.25 * (Math.sin(f.t * 0.8) > 0 ? 1 : 0.2);
      robot.left.shoulder.rotation.z = -1.75 - Math.sin(f.t * 1.6) * 0.12; robot.left.elbow.rotation.set(0, 0, -0.2);
      robot.root.position.y = Math.abs(Math.sin(f.t * 1.8)) * 0.05;
    },
  };
}

/** Course: the line follower a student ends up with. */
function rover(): Model {
  const root = new THREE.Group(), car = group(root, [0, 0, 0], [0, -0.5, 0]);
  const road = drawing(256, 64, (c) => { c.fillStyle = "#b9d0f5"; c.fillRect(0, 0, 256, 64); flat(c, "#0c1e42", 0, 24, 256, 16); flat(c, "#ffffff", 0, 4, 90, 5); flat(c, "#ffffff", 0, 55, 90, 5); });
  road.map.wrapS = THREE.RepeatWrapping; road.map.repeat.x = 7;
  add(car, new THREE.PlaneGeometry(26, 3), paint(C.white, { map: road.map, roughness: 0.9 }), [0, 0, 0], [-PI / 2, 0, 0]).castShadow = false;
  const frame = group(car, [0, 0.95, 0]);
  add(frame, block(4.3, 0.34, 1.9, 0.12), paint(C.blue)); add(frame, block(3.9, 0.06, 1.6, 0.03), paint(0x0f4fb3), [0, 0.19, 0]);
  const wheels = [[-1.35, 1.12], [1.35, 1.12], [-1.35, -1.12], [1.35, -1.12]].map(([x, z]) => { const spot = group(car, [x, 0.72, z]), w = makeWheel(0.72); spot.add(w); return { spot, w }; });
  const battery = group(car, [-1.2, 1.5, 0]);
  add(battery, block(1.35, 0.7, 1.2, 0.1), paint(C.sun)); for (const x of [-0.4, 0.4]) add(battery, block(0.12, 0.74, 1.24, 0.04), paint(C.navy), [x, 0, 0]);
  const board = group(car, [0.35, 1.32, 0]);
  add(board, block(1.4, 0.1, 1.3, 0.04), paint(C.green), [0, 0.1, 0]); add(board, block(0.6, 0.16, 0.6, 0.04), steel(), [-0.1, 0.22, 0]); add(board, block(0.3, 0.12, 0.3, 0.03), paint(C.navy), [0.46, 0.2, 0.3]);
  const led = glow(C.red, 1); add(board, ball(0.07), led, [0.5, 0.2, -0.35]);
  const head = group(car, [1.75, 1.2, 0]);
  add(head, tube(0.09, 1.1, 12), paint(C.navy), [0, 0.5, 0]);
  const face = group(head, [0, 1.35, 0]);
  add(face, block(0.7, 0.85, 1.7, 0.26), paint(C.white, { roughness: 0.3 }));
  const eyeLight = glow(C.sky, 1.4);
  for (const z of [-0.42, 0.42]) { add(face, tube(0.29, 0.14, 28), paint(C.navy), [0.34, 0, z], [0, 0, PI / 2]); const e = add(face, ball(0.17), eyeLight, [0.4, 0, z]); e.scale.x = 0.4; }
  const waves = [0, 1, 2].map(() => { const r = add(face, new THREE.TorusGeometry(0.5, 0.025, 6, 30, PI * 0.8), new THREE.MeshBasicMaterial({ color: C.blue, transparent: true }), [0.5, 0, 0], [PI / 2, 0, -PI * 0.4]); r.castShadow = false; return r; });
  const mast = group(car, [-1.75, 1.3, -0.6]);
  add(mast, tube(0.035, 1.5, 8), paint(C.navy), [0, 0.6, 0]); const lamp = add(mast, ball(0.13), glow(C.red, 1), [0, 1.4, 0]);
  const wires = group(car);
  const runs = [cable(wires, C.red, [[-0.6, 1.7, 0.3], [-0.35, 2.05, 0.35], [-0.05, 1.6, 0.35]], 0.04), cable(wires, C.sky, [[0.8, 1.55, 0.2], [1.3, 1.75, 0.3], [1.7, 2.1, 0.1]], 0.04)];
  const drop = arrivals([frame, ...wheels.map((w) => w.spot), battery, board, head, mast], 3);
  return {
    root, size: [7.3, 4.9], look: [0.15, 1.55, 0], from: [0.25, 0.32, 1],
    anchors: { battery, controller: board, sensor: face },
    update(f) {
      drop(f.enter); wires.visible = f.enter > 0.95;
      const speed = smooth(f.enter * 4 - 3) * 1.6;
      wheels.forEach(({ w }) => { w.rotation.z -= f.dt * speed * 1.9; });
      road.map.offset.x = (road.map.offset.x + f.dt * speed * 0.27) % 1;
      car.rotation.y = -0.5 + f.px * 0.25;
      if (f.enter === 1) frame.position.y = 0.95 + Math.sin(f.t * 9) * 0.012;
      face.rotation.y = Math.sin(f.t * 0.9) * 0.3 + f.px * 0.2;
      led.emissiveIntensity = Math.sin(f.t * 7) > 0 ? 2 : 0.1; lamp.scale.setScalar(1 + Math.sin(f.t * 5) * 0.12);
      runs.forEach((run, i) => run(f.t * 0.8 + i * 0.4));
      waves.forEach((r, i) => { const k = (f.t * 0.7 + i / 3) % 1; r.position.x = 0.4 + k * 1.2; r.scale.setScalar(0.6 + k); r.material.opacity = 1 - k; });
    },
  };
}

/* ---------- one model per engineering service ---------- */

function embedded(): Model {
  const root = new THREE.Group(), plate = group(root);
  add(plate, block(6.2, 0.24, 4.6, 0.12), paint(C.blue), [0, -0.14, 0]);
  const track = paint(0x7fb4ff), runs: ((t: number, on?: number) => void)[] = [];
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    const z = -1.0 + i * 0.5, out = (i - 2) * 0.28;
    runs.push(cable(plate, 0x8dbdff, [[side * 1.05, 0.03, z], [side * 1.7, 0.03, z], [side * 2.1, 0.03, z + out], [side * 2.75, 0.03, z + out]], 0.045));
    add(plate, tube(0.12, 0.06, 20), steel(C.gold), [side * 2.8, 0.02, z + out]);
    add(plate, block(0.34, 0.07, 0.16, 0.02), steel(), [side * 1.14, 0.12, z]);
  }
  for (const x of [-0.6, 0, 0.6]) for (const z of [-1.75, 1.75]) add(plate, block(0.26, 0.2, 0.42, 0.04), x ? paint(0x8a6a3b) : track, [x, 0.08, z]);
  const chip = group(root, [0, 0.3, 0]); add(chip, block(2.1, 0.4, 2.5, 0.08), paint(C.navy, { roughness: 0.3 }));
  const core = group(root, [0, 0.62, 0]), coreLight = glow(C.sky, 0.5);
  add(core, block(1.3, 0.16, 1.5, 0.05), paint(C.white)); add(core, block(1.0, 0.08, 1.2, 0.03), coreLight, [0, 0.1, 0]);
  const lid = group(root, [0, 0.85, 0]); add(lid, block(1.7, 0.14, 2.0, 0.06), steel());
  const mark = drawing(256, 300, (c) => { c.fillStyle = "#c9d1dc"; c.fillRect(0, 0, 256, 300); c.fillStyle = "#28313f"; c.textAlign = "center"; c.font = "600 58px Oswald, Arial Narrow, sans-serif"; c.fillText("Robo ON", 128, 140); flat(c, "#8d98a8", 56, 180, 144, 10, 5); flat(c, "#8d98a8", 82, 208, 92, 10, 5); });
  add(lid, new THREE.PlaneGeometry(1.56, 1.84), paint(C.white, { map: mark.map, metalness: 0.4, roughness: 0.4 }), [0, 0.073, 0], [-PI / 2, 0, 0]);
  return {
    root, size: [6.8, 4.9], look: [0, 0.55, 0], from: [0.35, 0.85, 1],
    update(f) {
      const k = f.t % 7, open = between(k, 1, 2.2) * (1 - between(k, 5, 6));
      core.position.y = 0.62 + open * 0.7; lid.position.y = 0.72 + open * 1.75; lid.rotation.y = open * 0.35;
      coreLight.emissiveIntensity = 0.5 + open * (1 + Math.sin(f.t * 6) * 0.4);
      root.rotation.y = Math.sin(f.t * 0.35) * 0.22 + f.px * 0.3; root.scale.setScalar(settle(f.enter));
      runs.forEach((run, i) => run((i % 2 ? 1 : -1) * f.t * 0.7 + i * 0.31));
    },
  };
}

function robotics(): Model {
  const root = new THREE.Group(), white = paint(C.white, { roughness: 0.3 }), navy = paint(C.navy), sky = paint(C.sky);
  const UPPER = 2.1, FORE = 1.9;
  add(root, block(8.4, 0.2, 4, 0.1), paint(0x0f4fb3), [0, -0.12, 0]);
  const belt = drawing(256, 64, (c) => { c.fillStyle = "#1a2029"; c.fillRect(0, 0, 256, 64); flat(c, "#33405c", 20, 0, 10, 64); flat(c, "#33405c", 148, 0, 10, 64); });
  belt.map.wrapS = THREE.RepeatWrapping; belt.map.repeat.x = 2;
  const line = group(root, [-2.55, 0, 0.75]); add(line, block(2.8, 0.5, 1.2, 0.1), navy, [0, 0.27, 0]);
  add(line, new THREE.PlaneGeometry(2.6, 0.9), paint(C.white, { map: belt.map }), [0, 0.525, 0], [-PI / 2, 0, 0]);
  const table = group(root, [2.6, 0, 0.75]); add(table, block(1.7, 0.5, 1.5, 0.1), white, [0, 0.27, 0]);
  const base = group(root, [0, 0, -0.3]); add(base, tube(0.85, 0.36, 40), navy, [0, 0.18, 0]);
  const turret = group(base, [0, 0.36, 0]); add(turret, tube(0.55, 0.5, 32, 0.48), white, [0, 0.25, 0]);
  const shoulder = group(turret, [0, 0.72, 0]); add(shoulder, tube(0.36, 0.78, 28), sky, [0, 0, 0], [PI / 2, 0, 0]); add(shoulder, pill(0.24, UPPER - 0.3), white, [0, UPPER / 2, 0]);
  const elbow = group(shoulder, [0, UPPER, 0]); add(elbow, tube(0.3, 0.66, 28), sky, [0, 0, 0], [PI / 2, 0, 0]); add(elbow, pill(0.19, FORE - 0.3), white, [0, FORE / 2, 0]);
  const wrist = group(elbow, [0, FORE, 0]); add(wrist, tube(0.22, 0.5, 24), sky, [0, 0, 0], [PI / 2, 0, 0]);
  add(wrist, tube(0.1, 0.35, 14), navy, [0, -0.22, 0]); add(wrist, block(0.7, 0.12, 0.26, 0.04), navy, [0, -0.42, 0]);
  const fingers = [-1, 1].map((s) => add(wrist, block(0.1, 0.46, 0.24, 0.03), navy, [s * 0.3, -0.68, 0]));
  const box = group(root); add(box, block(0.52, 0.52, 0.52, 0.06), paint(C.sun)); add(box, block(0.14, 0.53, 0.53, 0.02), navy);
  // Keyframes: time, hand x, y, z, grip
  const A: [number, number, number] = [-1.75, 0.79, 0.75], B: [number, number, number] = [2.6, 0.79, 0.75], over = 1.55;
  const keys: [number, number, number, number, number][] = [
    [0, A[0], A[1] + over, A[2], 0], [0.9, A[0], A[1], A[2], 0], [1.2, A[0], A[1], A[2], 1], [2, A[0], A[1] + over, A[2], 1],
    [2.9, 0.3, 2.9, 1.9, 1], [3.8, B[0], B[1] + over, B[2], 1], [4.5, B[0], B[1], B[2], 1], [4.8, B[0], B[1], B[2], 0], [5.5, B[0], B[1] + over, B[2], 0], [6.4, 0.3, 2.9, 1.9, 0], [7.4, A[0], A[1] + over, A[2], 0]];
  const reach = 0.72;
  return {
    root, size: [8.6, 5.2], look: [0, 1.65, 0], from: [0.12, 0.42, 1],
    update(f) {
      const t = f.t % 7.4; let i = keys.findIndex((k) => k[0] > t); if (i < 1) i = keys.length - 1;
      const a = keys[i - 1], b = keys[i], k = smooth((t - a[0]) / (b[0] - a[0]));
      const x = mix(a[1], b[1], k), y = mix(a[2], b[2], k), z = mix(a[3], b[3], k), grip = mix(a[4], b[4], k);
      const dx = x, dz = z + 0.3, r = Math.hypot(dx, dz), h = y + reach - 1.08;
      const d = Math.min(Math.hypot(r, h), UPPER + FORE - 0.02), inner = Math.acos(clamp((UPPER ** 2 + FORE ** 2 - d ** 2) / (2 * UPPER * FORE), -1, 1));
      const lift = Math.atan2(h, r) + Math.acos(clamp((UPPER ** 2 + d ** 2 - FORE ** 2) / (2 * UPPER * d), -1, 1));
      turret.rotation.y = Math.atan2(-dz, dx);
      shoulder.rotation.z = lift - PI / 2; elbow.rotation.z = -(PI - inner); wrist.rotation.z = -(shoulder.rotation.z + elbow.rotation.z);
      fingers.forEach((m, n) => { m.position.x = (n ? 1 : -1) * mix(0.42, 0.31, grip); });
      const carried = t > 1.05 && t < 4.65, ride = clamp((t - 5.6) / 1.8);
      if (carried) box.position.set(x, y, z);
      else if (t >= 4.65 && t < 5.6) box.position.set(...B);
      else box.position.set(mix(-3.7, A[0], t < 1.05 ? 1 : ride), A[1], A[2]);
      box.scale.setScalar(t >= 5.3 && t < 5.6 ? Math.max(0.001, 1 - (t - 5.3) / 0.3) : t >= 5.6 && ride < 0.15 ? Math.max(0.001, ride / 0.15) : 1);
      box.rotation.y = carried ? turret.rotation.y : 0;
      if (t > 5.6) belt.map.offset.x -= f.dt * 0.55;
      root.rotation.y = f.px * 0.25; root.scale.setScalar(settle(f.enter));
    },
  };
}

function pcb(): Model {
  const root = new THREE.Group(), W = 6, D = 4;
  const print = (base: string, copper: string) => drawing(768, 512, (c) => {
    c.fillStyle = base; c.fillRect(0, 0, 768, 512); c.strokeStyle = copper; c.lineWidth = 11; c.lineJoin = "round";
    ["M60 110H230L300 180", "M60 170H200L270 240", "M60 390H190L270 320", "M708 110L590 190H500", "M708 290H500", "M470 100H330V170", "M190 450H350V340", "M708 420H600L500 330", "M420 450V340", "M560 70V190"].forEach((d) => c.stroke(new Path2D(d)));
    c.fillStyle = copper; [[60, 110], [60, 170], [60, 390], [708, 110], [708, 290], [708, 420], [470, 100], [190, 450], [420, 450], [560, 70]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 16, 0, 7); c.fill(); });
  });
  const layer = (color: number, base: string, copper: string) => { const g = group(root); add(g, block(W, 0.12, D, 0.05), paint(color)); add(g, new THREE.PlaneGeometry(W - 0.2, D - 0.2), paint(C.white, { map: print(base, copper).map, roughness: 0.5 }), [0, 0.063, 0], [-PI / 2, 0, 0]); return g; };
  const layers = [layer(0x8a6a3b, "#b98a45", "#e2c26a"), layer(0x0a47a3, "#0a47a3", "#e2c26a"), layer(0x1b74ee, "#1b74ee", "#a9d0ff")];
  const top = group(root), silver = steel();
  const chip = group(top); add(chip, block(1.7, 0.3, 1.3, 0.05), paint(0x14181f, { roughness: 0.35 }), [0, 0.16, 0]); add(chip, ball(0.05), paint(C.white), [-0.65, 0.31, -0.45]);
  const legs = new THREE.InstancedMesh(block(0.12, 0.08, 0.2, 0.02), silver, 16), m = new THREE.Matrix4();
  for (let i = 0; i < 16; i++) legs.setMatrixAt(i, m.makeTranslation(-0.7 + (i % 8) * 0.2, 0.05, i < 8 ? -0.72 : 0.72)); chip.add(legs);
  const small = [[-2.1, -1.2], [2.1, -1.35], [1.5, 1.4], [-1.6, 1.35]].map(([x, z], i) => { const g = group(top, [x, 0, z]); if (i % 2) { add(g, tube(0.26, 0.5), paint(C.navy), [0, 0.26, 0]); add(g, tube(0.24, 0.04), silver, [0, 0.52, 0]); } else { add(g, block(0.5, 0.18, 0.3, 0.03), paint(0x8a6a3b), [0, 0.1, 0]); add(g, block(0.12, 0.2, 0.32, 0.02), silver, [-0.22, 0.1, 0]); add(g, block(0.12, 0.2, 0.32, 0.02), silver, [0.22, 0.1, 0]); } return g; });
  const leds = [C.sun, 0x1fc77e, C.red].map((color, i) => { const light = glow(color, 1); add(top, ball(0.1), light, [2.2 + i * 0.26 - 0.3, 0.08, 0.5]); return light; });
  return {
    root, size: [7, 4.9], look: [0, 0.75, 0], from: [-0.4, 0.75, 1],
    update(f) {
      const k = f.t % 8, open = (1 - between(k, 0.6, 2.4)) + between(k, 6.4, 7.8), gap = mix(0.13, 0.95, open);
      layers.forEach((l, i) => { l.position.y = i * gap; });
      top.position.y = 2 * gap + 0.07 + open * 0.75; small.forEach((s, i) => { s.position.y = open * (0.35 + i * 0.14); }); chip.position.y = open * 0.2;
      leds.forEach((l, i) => { l.emissiveIntensity = open < 0.05 ? (Math.sin(f.t * 5 - i) > 0 ? 2.4 : 0.2) : 0; });
      root.rotation.y = f.t * 0.16 + f.px * 0.3; root.position.y = -open * 0.35; root.scale.setScalar(settle(f.enter));
    },
  };
}

function printer(): Model {
  const root = new THREE.Group(), navy = paint(C.navy), white = paint(C.white);
  add(root, block(5, 0.4, 3.6, 0.14), navy, [0, -0.05, 0]); add(root, block(3.5, 0.1, 2.8, 0.05), white, [0, 0.21, 0]);
  for (const x of [-2.2, 2.2]) add(root, block(0.26, 4.4, 0.26, 0.06), navy, [x, 2.2, -0.9]);
  add(root, block(4.9, 0.28, 0.32, 0.08), navy, [0, 4.4, -0.9]);
  const gantry = group(root); add(gantry, block(4.3, 0.16, 0.16, 0.04), steel(), [0, 0, -0.9]);
  const head = group(gantry); add(head, block(0.66, 0.66, 0.5, 0.1), white, [0, 0, -0.55]); add(head, tube(0.16, 0.3, 20), paint(C.red), [0, 0, -0.27], [PI / 2, 0, 0]);
  const arm = group(head); add(arm, block(0.36, 0.2, 0.9, 0.05), navy, [0, -0.35, -0.2]); const tip = add(arm, tube(0.03, 0.3, 14, 0.13), paint(C.sun, { metalness: 0.4 }), [0, -0.55, 0.1]);
  const shape = new THREE.Shape(), teeth = 10;
  for (let i = 0; i < teeth * 4; i++) { const a = (i / (teeth * 4)) * PI * 2, r = i % 4 < 2 ? 1.12 : 0.88; shape[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
  shape.closePath(); const hole = new THREE.Path(); hole.absarc(0, 0, 0.4, 0, PI * 2, true); shape.holes.push(hole);
  const LAYERS = 26, H = 0.075, slab = new THREE.ExtrudeGeometry(shape, { depth: H * 0.92, bevelEnabled: false, curveSegments: 24 });
  const gear = new THREE.InstancedMesh(slab, paint(C.white, { roughness: 0.5 }), LAYERS), o = new THREE.Object3D(), tone = new THREE.Color();
  for (let i = 0; i < LAYERS; i++) { o.position.set(0, 0.26 + i * H, 0); o.rotation.set(-PI / 2, 0, i * 0.028); o.updateMatrix(); gear.setMatrixAt(i, o.matrix); gear.setColorAt(i, tone.setHex(C.blue).lerp(new THREE.Color(C.sky), i / LAYERS)); }
  gear.castShadow = gear.receiveShadow = true; root.add(gear);
  return {
    root, size: [6.4, 5.4], look: [0, 2.1, 0], from: [0.45, 0.32, 1],
    update(f) {
      const k = (f.t % 11) / 11, made = clamp(k / 0.78), layer = made * LAYERS, away = between(k, 0.8, 0.88) * (1 - between(k, 0.96, 1));
      gear.count = Math.max(1, Math.min(LAYERS, Math.ceil(layer)));
      gear.scale.y = k > 0.96 ? 1 - between(k, 0.96, 1) * 0.95 : 1;
      const top = 0.26 + gear.count * H, printing = made < 1;
      gantry.position.y = top + 0.72 + away * 1.2 - (k > 0.96 ? between(k, 0.96, 1) * (LAYERS - 1) * H : 0);
      const a = f.t * 5.5, r = 0.86;
      head.position.x += ((printing ? Math.cos(a) * r : 0) - head.position.x) * Math.min(1, f.dt * 14);
      arm.position.z = printing ? Math.sin(a) * r * 0.5 + 0.2 : 0.2; tip.visible = true;
      root.rotation.y = Math.sin(f.t * 0.3) * 0.25 + f.px * 0.3; root.scale.setScalar(settle(f.enter));
    },
  };
}

function software(): Model {
  const root = new THREE.Group(), navy = paint(C.navy, { roughness: 0.25 });
  const page = drawing(800, 540, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 800, 540); flat(c, "#e8eef9", 0, 0, 800, 64); ["#1262dc", "#ffc62b", "#1aa3ff"].forEach((color, i) => { c.fillStyle = color; c.beginPath(); c.arc(40 + i * 40, 32, 12, 0, 7); c.fill(); }); flat(c, "#0c1e42", 48, 110, 260, 26, 13); flat(c, "#c4d3ec", 48, 160, 200, 16, 8); flat(c, "#c4d3ec", 48, 192, 230, 16, 8); for (let y = 270; y < 500; y += 55) flat(c, "#e6edf8", 48, y, 460, 5); });
  const win = group(root, [-0.75, 0, 0]); add(win, block(4.9, 3.36, 0.18, 0.12), navy); add(win, new THREE.PlaneGeometry(4.68, 3.14), paint(C.white, { map: page.map, roughness: 0.5 }), [0, 0, 0.095]);
  const bars = [C.tint, C.sky, C.blue, C.sun, C.sky].map((color, i) => { const g = group(win, [-1.85 + i * 0.56, -1.22, 0.1]); add(g, block(0.36, 1, 0.3, 0.05), paint(color), [0, 0.5, 0.15]); return g; });
  const phoneUi = drawing(260, 500, (c) => { c.fillStyle = "#f8f4ec"; c.fillRect(0, 0, 260, 500); flat(c, "#1262dc", 20, 30, 220, 130, 18); flat(c, "#ffffff", 40, 60, 110, 16, 8); flat(c, "#a9c5f3", 40, 92, 150, 12, 6); [190, 250, 310].forEach((y) => { flat(c, "#ffffff", 20, y, 220, 46, 12); flat(c, "#c4d3ec", 36, y + 17, 100, 12, 6); }); flat(c, "#ffc62b", 20, 400, 220, 56, 28); });
  const phone = group(root, [2.35, -0.25, 1.0]); add(phone, block(1.55, 2.9, 0.2, 0.18), navy); add(phone, new THREE.PlaneGeometry(1.36, 2.62), paint(C.white, { map: phoneUi.map, roughness: 0.5 }), [0, 0, 0.105]);
  const toggles = [0, 1, 2].map((i) => { const y = 0.18 - i * 0.315, track = paint(0x9fb3d6), g = group(phone, [0.42, y, 0.13]); add(g, block(0.34, 0.17, 0.08, 0.08), track); return { track, knob: add(g, ball(0.075), paint(C.white), [0, 0, 0.05]) }; });
  const card = group(root, [0.95, 1.35, 1.25]); add(card, block(1.5, 0.86, 0.12, 0.12), paint(C.blue)); add(card, new THREE.TorusGeometry(0.2, 0.06, 10, 30, PI * 1.5), paint(C.sun), [-0.4, 0, 0.09]); for (const [y, w] of [[0.13, 0.55], [-0.12, 0.38]]) add(card, block(w, 0.09, 0.05, 0.02), paint(C.white), [0.05 + w / 2, y, 0.07]);
  const off = new THREE.Color(0x9fb3d6), good = new THREE.Color(0x1fc77e);
  return {
    root, size: [7.1, 4.6], look: [0.2, 0.05, 0], from: [0.32, 0.14, 1],
    update(f) {
      const e = settle(f.enter);
      win.position.z = (1 - e) * -3; phone.position.z = 1 + (1 - e) * 3; root.scale.setScalar(Math.max(0.001, smooth(f.enter * 1.5)));
      bars.forEach((b, i) => { b.scale.y = 0.35 + (Math.sin(f.t * 1.3 + i * 1.1) * 0.5 + 0.5) * 1.05; });
      toggles.forEach((s, i) => { const k = smooth(Math.sin(f.t * 1.1 + i * 1.9) * 3 + 0.5); s.knob.position.x = mix(-0.08, 0.08, k); s.track.color.copy(off).lerp(good, k); });
      win.position.y = Math.sin(f.t * 0.9) * 0.07; phone.position.y = -0.25 + Math.sin(f.t * 0.9 + 1.4) * 0.1; card.position.y = 1.35 + Math.sin(f.t * 1.2 + 2.5) * 0.12;
      phone.rotation.y = -0.2; root.rotation.y = Math.sin(f.t * 0.4) * 0.16 + f.px * 0.35; root.rotation.x = -f.py * 0.12;
    },
  };
}

function iot(): Model {
  const root = new THREE.Group(), white = paint(C.white, { roughness: 0.35 }), navy = paint(C.navy);
  add(root, tube(3.3, 0.24, 72), paint(0x0f4fb3), [0, -0.12, 0]); add(root, new THREE.TorusGeometry(2.3, 0.03, 8, 90), paint(0x5fa4f7), [0, 0.02, 0], [PI / 2, 0, 0]);
  const cloud = group(root, [0, 3.35, 0]);
  for (const [x, y, z, r] of [[0, 0.18, 0, 0.82], [-0.85, -0.08, 0, 0.58], [0.85, -0.06, 0, 0.62], [-0.35, -0.14, 0.4, 0.55], [0.4, -0.16, 0.4, 0.55], [1.35, -0.28, 0, 0.36], [-1.32, -0.28, 0, 0.36]]) add(cloud, ball(r), white, [x, y, z]);
  const tick = group(cloud, [0, 0.12, 1.02], [0, 0, -0.75]); add(tick, block(0.44, 0.12, 0.1, 0.04), paint(C.blue), [0.02, 0, 0]); add(tick, block(0.12, 0.8, 0.1, 0.04), paint(C.blue), [0.2, 0.34, 0]);
  const spots = [0, 1, 2, 3].map((i) => { const a = 0.5 + (i * PI) / 2; return group(root, [Math.cos(a) * 2.3, 0, Math.sin(a) * 2.3]); });
  add(spots[0], block(0.9, 0.55, 0.7, 0.1), navy, [0, 0.28, 0]); const led = glow(0x1fc77e, 1.5); add(spots[0], ball(0.08), led, [0.25, 0.58, 0.15]); add(spots[0], tube(0.03, 0.7, 8), navy, [-0.3, 0.8, 0]);
  add(spots[1], tube(0.5, 0.12), white, [0, 0.06, 0]); add(spots[1], tube(0.08, 0.6, 10), navy, [0, 0.35, 0]); const fan = group(spots[1], [0, 0.95, 0.12]); for (let i = 0; i < 3; i++) { const b = group(fan, [0, 0, 0], [0, 0, (i * PI * 2) / 3]); const m = add(b, ball(0.2), paint(C.sun), [0, 0.28, 0]); m.scale.set(0.7, 1.4, 0.25); } add(fan, ball(0.11), navy);
  add(spots[2], block(1, 0.7, 0.9, 0.06), white, [0, 0.36, 0]); add(spots[2], new THREE.ConeGeometry(0.86, 0.55, 4), paint(C.sun), [0, 0.98, 0], [0, PI / 4, 0]); add(spots[2], block(0.24, 0.42, 0.06, 0.02), navy, [0, 0.24, 0.45]);
  add(spots[3], block(0.75, 1.3, 0.12, 0.1), navy, [0, 0.72, 0], [-0.15, 0, 0]); const gauge = glow(C.sky, 0.7); add(spots[3], block(0.6, 1.05, 0.05, 0.06), gauge, [0, 0.73, 0.06], [-0.15, 0, 0]);
  const links = spots.map((s) => { const p = s.position; return cable(root, 0x7fb8ff, [[p.x, 0.9, p.z], [p.x * 0.86, 1.9, p.z * 0.86], [p.x * 0.35, 2.75, p.z * 0.35], [0, 2.95, 0]], 0.028); });
  return {
    root, size: [7, 5], look: [0, 1.95, 0], from: [0, 0.38, 1],
    update(f) {
      const e = settle(f.enter); root.scale.setScalar(e);
      root.rotation.y = f.t * 0.22 + f.px * 0.4; cloud.rotation.y = -root.rotation.y + f.px * 0.2; cloud.position.y = 3.35 + Math.sin(f.t * 1.2) * 0.1;
      fan.rotation.z = f.t * 5; led.emissiveIntensity = Math.sin(f.t * 6) > 0 ? 2.2 : 0.2; gauge.emissiveIntensity = 0.7 + Math.sin(f.t * 2) * 0.3;
      links.forEach((run, i) => run((i === 3 ? -1 : 1) * f.t * 0.55 + i * 0.25));
    },
  };
}

export const models: Record<string, () => Model> = { hero, bench, build, cheer, present, rover, embedded, robotics, pcb, "3d": printer, software, iot };
