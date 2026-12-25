/** A device that can draw WebGL and has not asked to save data. */
function able() {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  try { return !!document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: false }); } catch { return false; }
}
let canDraw: boolean | undefined;

/** Loads the 3D code when `host` comes near the screen. Until then, and wherever it can't run, the drawing inside stays. */
export function lazyScene(host: HTMLElement) {
  let gone = false, stop = () => {};
  const near = new IntersectionObserver((seen) => {
    if (!seen.some((s) => s.isIntersecting)) return;
    near.disconnect();
    canDraw ??= able();
    if (!canDraw) return;
    import("./three/stage").then(({ mountScene }) => { if (!gone) stop = mountScene(host); }).catch((err) => console.error("3D scene:", err));
  }, { rootMargin: "350px" });
  near.observe(host);
  return () => { gone = true; near.disconnect(); stop(); };
}

/** Scroll story: tells the model which step is in front of the reader, as a number such as 1.4. */
export function runStory(root: HTMLElement) {
  const host = root.querySelector<HTMLElement>("[data-scene]")!, steps = [...root.querySelectorAll<HTMLElement>("[data-story-step]")];
  let queued = 0;
  const read = () => {
    queued = 0;
    const small = window.innerWidth < 1024, line = window.innerHeight * (small ? 0.72 : 0.5);
    const mids = steps.map((s) => { const b = s.getBoundingClientRect(); return b.top + b.height / 2; });
    let at = 0;
    for (let i = 0; i < mids.length - 1; i++) if (line > mids[i]) at = i + Math.min(1, (line - mids[i]) / (mids[i + 1] - mids[i]));
    host.dataset.step = at.toFixed(3);
    steps.forEach((s, i) => { s.dataset.active = String(Math.round(at) === i); });
  };
  const queue = () => { if (!queued) queued = requestAnimationFrame(read); };
  read();
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  return () => { cancelAnimationFrame(queued); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); };
}
