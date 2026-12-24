import { framed, lcdPhrases, linePath } from "./lcd";

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Home page bench: the ultrasonic sensor "measures" the pointer, the servo turns towards it
 * and the display prints both. Without a pointer the display types the services.
 */
export function runBench(root: HTMLElement) {
  const row = (i: number) => root.querySelector<SVGPathElement>(`[data-row="${i}"]`)!;
  const horn = root.querySelector<SVGGElement>("[data-horn]")!;
  const reduced = still();
  let frame = 0, visible = true, seenAt = -1e9, angle = 90, target = 90, cm = 0;
  const shown = ["", ""];
  const print = (i: number, text: string) => {
    if (shown[i] === text) return;
    shown[i] = text;
    row(i).setAttribute("d", linePath(text, i + 1));
  };

  const move = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const box = root.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 640, y = ((e.clientY - box.top) / box.height) * 620;
    if (x < 0 || y < 0 || x > 640 || y > 620) return;
    seenAt = performance.now();
    cm = clamp(Math.round(Math.hypot(x - 122, y - 392) / 5), 2, 99);
    target = clamp(Math.round(90 + (Math.atan2(x - 520, 400 - y) * 180) / Math.PI), 0, 180);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (!visible || root.dataset.on !== "true") return;
    const live = now - seenAt < 2500;
    if (!live) target = reduced ? 90 : 90 + Math.sin(now / 1100) * 60;
    angle += (target - angle) * 0.12;
    horn.setAttribute("transform", `rotate(${(angle - 90).toFixed(1)} 520 385)`);
    if (live) {
      print(0, framed(`Distance   ${String(cm).padStart(2)} cm`));
      print(1, framed(`Servo     ${String(Math.round(angle)).padStart(3)}°`, 16));
      return;
    }
    print(0, framed("Robo ON"));
    const step = Math.floor(now / 2600) % lcdPhrases.length, phrase = lcdPhrases[step];
    const t = now % 2600;
    const chars = reduced ? 99 : t < 2100 ? Math.floor(t / 55) : Math.max(0, phrase.length - Math.floor((t - 2100) / 25));
    print(1, framed(phrase.slice(0, chars), phrase.length));
  };

  const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  watcher.observe(root);
  window.addEventListener("pointermove", move);
  frame = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(frame);
    watcher.disconnect();
    window.removeEventListener("pointermove", move);
  };
}

/** Course page: a line follower drives down the track as the page scrolls, past one stop per module. */
export function runTrack(root: HTMLElement) {
  const svg = root.querySelector<SVGSVGElement>("[data-track]")!;
  const lines = [...root.querySelectorAll<SVGPathElement>("[data-line]")];
  const done = root.querySelector<SVGPathElement>("[data-done]")!;
  const rover = root.querySelector<SVGGElement>("[data-rover]")!;
  const stops = [...root.querySelectorAll<HTMLElement>("[data-stop]")];
  let length = 0, frame = 0, ys: number[] = [];

  const draw = () => {
    frame = 0;
    if (!length) return;
    const box = root.getBoundingClientRect();
    const y = clamp(window.innerHeight * 0.55 - box.top, 0, box.height);
    let lo = 0, hi = length;
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      if (done.getPointAtLength(mid).y < y) lo = mid; else hi = mid;
    }
    const at = done.getPointAtLength(lo), ahead = done.getPointAtLength(Math.min(length, lo + 4)), back = done.getPointAtLength(Math.max(0, lo - 4));
    const turn = (Math.atan2(ahead.y - back.y, ahead.x - back.x) * 180) / Math.PI - 90;
    rover.setAttribute("transform", `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)}) rotate(${turn.toFixed(1)})`);
    done.style.strokeDasharray = `${lo} ${length}`;
    stops.forEach((stop, i) => { stop.dataset.reached = String(ys[i] <= y + 30); });
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };

  const layout = () => {
    const w = root.clientWidth, h = root.clientHeight;
    if (!w || !h) return;
    const wide = w >= 900;
    ys = stops.map((stop) => stop.offsetTop + stop.offsetHeight / 2);
    const x = (i: number) => wide ? w / 2 + (i % 2 ? 1 : -1) * 62 : 30 + (i % 2 ? 9 : -9);
    const middle = wide ? w / 2 : 30, end = ys[ys.length - 1] + 104;
    let d = `M${middle} 40`, px = middle, py = 40;
    [...ys, end].forEach((y, i) => {
      const nx = i === ys.length ? middle : x(i), my = (py + y) / 2;
      d += `C${px} ${my} ${nx} ${my} ${nx} ${y}`;
      px = nx; py = y;
    });
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    lines.forEach((line) => line.setAttribute("d", d));
    length = done.getTotalLength();
    const finish = root.querySelector<SVGGElement>("[data-finish]")!;
    finish.setAttribute("transform", `translate(${middle} ${end})`);
    finish.style.visibility = rover.style.visibility = "visible";
    draw();
  };

  const sizes = new ResizeObserver(layout);
  sizes.observe(root);
  layout();
  window.addEventListener("scroll", queue, { passive: true });
  return () => {
    sizes.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", queue);
  };
}
