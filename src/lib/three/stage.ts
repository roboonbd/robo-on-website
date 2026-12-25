import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { clamp, type Frame, type Model } from "./kit";
import { models } from "./models";

/**
 * Draws every 3D model on the site with one WebGL renderer. Each model is copied onto its own
 * 2D canvas, so a page can hold many of them, and only those on screen are drawn.
 */
type Item = {
  host: HTMLElement; canvas: HTMLCanvasElement; paint: CanvasRenderingContext2D;
  scene: THREE.Scene; camera: THREE.PerspectiveCamera; model: Model; labels: HTMLElement[];
  width: number; height: number; visible: boolean; drawn: boolean; frame: Frame; drag: number; watch: IntersectionObserver;
};

let renderer: THREE.WebGLRenderer | null = null;
let light: THREE.Texture;
let sharpness = 1;
let ticking = 0, last = 0, slow = 0;
const items = new Set<Item>();
const pointer = { x: 0, y: 0, at: -1e9 };
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const small = () => window.matchMedia("(max-width: 700px)").matches;

function start() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  sharpness = Math.min(window.devicePixelRatio || 1, small() ? 1.6 : 2);
  const room = new RoomEnvironment(), bake = new THREE.PMREMGenerator(renderer);
  light = bake.fromScene(room, 0.04).texture;
  room.dispose(); bake.dispose();
  // After a lost context the drawings underneath take over again
  renderer.domElement.addEventListener("webglcontextlost", () => [...items].forEach((item) => { delete item.host.dataset.ready; }));
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.at = performance.now();
  }, { passive: true });
  return renderer;
}

function resize(item: Item) {
  const width = Math.round(item.host.clientWidth * sharpness), height = Math.round(item.host.clientHeight * sharpness);
  if (!width || !height) return false;
  if (width === item.width && height === item.height) return true;
  item.width = item.canvas.width = width;
  item.height = item.canvas.height = height;
  item.drawn = false;
  const { camera, model } = item, half = Math.tan((camera.fov * Math.PI) / 360);
  camera.aspect = width / height;
  const away = Math.max(model.size[1] / 2 / half, model.size[0] / 2 / (half * camera.aspect));
  const look = new THREE.Vector3(...model.look);
  camera.position.set(...model.from).normalize().multiplyScalar(away * 1.12).add(look);
  camera.lookAt(look);
  camera.updateProjectionMatrix();
  return true;
}

const spot = new THREE.Vector3();
function draw(item: Item, dt: number, calm: boolean) {
  if (!resize(item)) return;
  const { host, frame: f, model, canvas } = item, ease = 1 - Math.exp(-dt * 7);
  if (calm) {
    // Reduced motion: one finished picture, redrawn only when something was changed
    const key = `${host.dataset.on}|${host.dataset.step ?? ""}`;
    if (item.drawn && canvas.dataset.key === key) return;
    canvas.dataset.key = key;
    f.t = 1.1; f.enter = 1; f.dt = 0; f.px = f.py = 0;
    f.on = host.dataset.on === "false" ? 0 : 1; f.step = Math.round(Number(host.dataset.step ?? 3));
  } else {
    f.dt = dt; f.t += dt; f.enter = clamp(f.enter + dt / 1.7);
    let x = item.drag, y = 0;
    if (!x && performance.now() - pointer.at < 3000) {
      const box = host.getBoundingClientRect();
      x = clamp((pointer.x - box.left - box.width / 2) / Math.max(420, box.width), -1, 1);
      y = clamp((box.top + box.height / 2 - pointer.y) / Math.max(420, box.height), -1, 1);
    }
    f.px += (x - f.px) * ease; f.py += (y - f.py) * ease;
    f.on += ((host.dataset.on === "false" ? 0 : 1) - f.on) * ease;
    f.step += (Number(host.dataset.step ?? 3) - f.step) * ease;
  }
  model.update(f);
  const gl = renderer!, w = item.width, h = item.height, full = gl.domElement;
  if (full.width < w || full.height < h) gl.setSize(Math.max(full.width, w), Math.max(full.height, h), false);
  gl.setViewport(0, 0, w, h); gl.setScissor(0, 0, w, h); gl.setScissorTest(true);
  gl.render(item.scene, item.camera);
  item.paint.clearRect(0, 0, w, h);
  item.paint.drawImage(full, 0, full.height - h, w, h, 0, 0, w, h);
  item.labels.forEach((label) => {
    const anchor = model.anchors?.[label.dataset.anchor!];
    if (!anchor) return;
    anchor.getWorldPosition(spot).project(item.camera);
    label.style.transform = `translate(${(((spot.x + 1) / 2) * host.clientWidth).toFixed(1)}px, ${(((1 - spot.y) / 2) * host.clientHeight).toFixed(1)}px)`;
    label.dataset.shown = String(f.enter === 1);
  });
  if (!item.drawn) { item.drawn = true; host.dataset.ready = "true"; }
}

function tick(now: number) {
  ticking = requestAnimationFrame(tick);
  const gap = Math.max(0, now - last); // the first frame can carry a time from before the start
  last = now;
  const calm = still(), dt = Math.min(gap / 1000, 0.05);
  let busy = 0;
  items.forEach((item) => { if (item.visible) { busy++; draw(item, dt, calm); } });
  // Weak phone: give up sharpness before smoothness
  if (busy && !calm && gap < 500) {
    slow = gap > 34 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && sharpness > 0.8) { sharpness = Math.max(0.8, sharpness * 0.75); slow = 0; }
  }
}

const wake = () => {
  const any = !document.hidden && [...items].some((item) => item.visible);
  if (any && !ticking) { last = performance.now(); ticking = requestAnimationFrame(tick); }
  if (!any && ticking) { cancelAnimationFrame(ticking); ticking = 0; }
};

/** Puts the model named in `data-scene` onto the canvas inside `host`. Returns the clean-up. */
export function mountScene(host: HTMLElement): () => void {
  const make = models[host.dataset.scene ?? ""], canvas = host.querySelector<HTMLCanvasElement>("canvas"), paint = canvas?.getContext("2d");
  if (!make || !canvas || !paint) return () => {};
  start();
  const scene = new THREE.Scene(), model = make();
  scene.environment = light; scene.environmentIntensity = 0.45;
  scene.environmentRotation.set(0, 0.9, 0); // keeps the room's bright panel off surfaces that face the reader
  scene.add(model.root);
  const reach = Math.max(...model.size) * 0.75, sun = new THREE.DirectionalLight(0xfff6e8, 2.0), rim = new THREE.DirectionalLight(0x8fc4ff, 1.5);
  rim.position.set(model.look[0] + reach, model.look[1] + reach * 0.8, model.look[2] - reach * 1.2); rim.target.position.set(...model.look);
  sun.position.set(model.look[0] - reach * 0.95, model.look[1] + reach * 1.4, model.look[2] + reach * 0.95);
  sun.target.position.set(...model.look);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(small() ? 512 : 1024); sun.shadow.radius = 3; sun.shadow.normalBias = 0.03; sun.shadow.bias = -0.0006;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.1, far: reach * 5 });
  scene.add(sun, sun.target, rim, rim.target);

  const item: Item = {
    host, canvas, paint, scene, model, camera: new THREE.PerspectiveCamera(26, 1, 0.1, 120), labels: [...host.querySelectorAll<HTMLElement>("[data-anchor]")],
    width: 0, height: 0, visible: false, drawn: false, drag: 0,
    frame: { t: 0, dt: 0, enter: 0, px: 0, py: 0, on: 1, step: Number(host.dataset.step ?? 3) },
    watch: new IntersectionObserver((seen) => { item.visible = seen[seen.length - 1].isIntersecting; wake(); }),
  };
  // Drag sideways to turn the model; up and down still scrolls the page
  let from: number | null = null;
  const down = (e: PointerEvent) => { from = e.clientX; };
  const move = (e: PointerEvent) => { if (from !== null) item.drag = clamp(((e.clientX - from) / host.clientWidth) * 3.2, -2.4, 2.4) || 0.001; };
  const up = () => { from = null; item.drag = 0; };
  canvas.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  document.addEventListener("visibilitychange", wake);
  items.add(item);
  item.watch.observe(host);

  return () => {
    items.delete(item); item.watch.disconnect(); wake();
    canvas.removeEventListener("pointerdown", down);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    document.removeEventListener("visibilitychange", wake);
    delete host.dataset.ready;
    sun.shadow.map?.dispose();
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      [mesh.material].flat().forEach((m) => { (m as THREE.MeshStandardMaterial)?.map?.dispose(); m?.dispose(); });
    });
  };
}
