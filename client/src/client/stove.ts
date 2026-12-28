// The oven door. It cracks open once as you reach it, to show that it can. Your click does the rest.
type Kit = { tasks: Set<(dt: number) => boolean | void>; wake: () => void; calm: boolean };
const LAST = 11;
const load = async (src: string) => { const i = new Image(); i.src = src; await i.decode(); return i; };
/** A heavy door: it falls, hits the stop and gives one small bounce. */
const fall = (t: number) => (t < 0.62 ? (t / 0.62) ** 2 : 1 - 0.13 * Math.sin(((t - 0.62) / 0.38) * Math.PI));

/** An oven timer's bell. Only ever after a click. */
let sound: AudioContext | null = null;
const ding = () => {
  if (!sound) return;
  const now = sound.currentTime + 0.01;
  for (const [hz, loud, long] of [[2093, 0.11, 1.5], [4186, 0.045, 0.9], [6271, 0.02, 0.45]]) {
    const o = sound.createOscillator(), g = sound.createGain();
    o.frequency.value = hz; g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(loud, now + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, now + long);
    o.connect(g).connect(sound.destination); o.start(now); o.stop(now + long);
  }
};

export async function stove(box: HTMLElement, { tasks, wake, calm }: Kit) {
  const $ = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const canvas = $<HTMLCanvasElement>("canvas"), pen = canvas.getContext("2d")!, btn = $("[data-stove-btn]"), pic = $("[data-stove-pic]"), say = $("[data-stove-say]"), { width: w, height: h } = canvas;
  const sheet = await load("/img/stove-door.avif").catch(() => load("/img/stove-door.webp"));
  let open = false, pose = 0, drawn = -1, run: { from: number; to: number; t: number; ms: number; ease: (t: number) => number; then?: () => void } | null = null;
  const draw = () => { const f = Math.round(pose); if (f === drawn) return; drawn = f; pen.clearRect(0, 0, w, h); if (f > 0) pen.drawImage(sheet, ((f - 1) % 4) * w, Math.floor((f - 1) / 4) * h, w, h, 0, 0, w, h); };
  const go = (to: number, ms: number, ease: (t: number) => number, then?: () => void) => { run = { from: pose, to, t: 0, ms: calm ? 1 : ms, ease, then }; wake(); };
  tasks.add(dt => {
    if (!run) return false;
    const r = run;
    r.t = Math.min(1, r.t + dt / r.ms);
    pose = r.from + (r.to - r.from) * r.ease(r.t);
    draw();
    // The bell goes as the door lands, not after it settles.
    if (r.then && r.t >= 0.6) { r.then(); r.then = undefined; }
    if (r.t >= 1 && run === r) run = null;
    return !!run;
  });
  const toggle = () => {
    open = !open;
    btn.firstElementChild!.textContent = open ? "Close it up" : "Go on, open it";
    if (open) {
      try { sound ??= new AudioContext(); void sound.resume(); } catch { sound = null; }
      go(LAST, 760, fall, () => { if (!open) return; box.classList.add("open"); say.textContent = "Now that’s a clean oven."; ding(); });
    } else { box.classList.remove("open"); say.textContent = ""; go(0, 420, t => t * t * (3 - 2 * t)); }
  };
  btn.addEventListener("click", toggle);
  pic.addEventListener("click", toggle);
  btn.hidden = false;
  box.classList.add("ready");
  if (calm) return;
  const crack = () => { if (!open && !run) go(2.4, 420, t => 1 - (1 - t) ** 3, undefined); }, shut = () => { if (!open) go(0, 360, t => t * t); };
  pic.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") crack(); });
  pic.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") shut(); });
  const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; seen.disconnect(); setTimeout(() => { if (open || run) return; go(2.6, 1000, t => Math.sin(t * Math.PI)); }, 500); }, { threshold: 0.75 });
  seen.observe(pic);
}
