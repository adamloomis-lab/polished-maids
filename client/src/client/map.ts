import map from "../data/roads.json";

// The town map. It arrives filthy, a vacuum leaves Seville and cleans every town along the real roads,
// and picking a town sends it there next. Loaded only on pages with a map, once you get near it.
type P = [number, number];
type Kit = { tasks: Set<(dt: number) => boolean | void>; wake: () => void; calm: boolean };
const TOUR = ["wadsworth", "akron", "copley", "fairlawn", "medina", "brunswick", "strongsville", "cleveland", "north-royalton", "broadview-heights", "brecksville", "bath", "seville"];
const legs = map.legs as P[][], ways = map.ways as Record<string, number[]>;
const HOME = legs[0][0], same = (a?: P, b?: P) => !!a && !!b && a[0] === b[0] && a[1] === b[1];
/** Points one after another. Going somewhere and straight back again is left out. */
const tidy = (list: P[]) => { const out: P[] = []; for (const p of list) { if (same(out.at(-1), p)) continue; if (same(out.at(-2), p)) out.pop(); else out.push(p); } return out; };
const from = (town: string): P[] => [HOME, ...ways[town].flatMap(i => legs[i])];
const load = async (src: string) => { const i = new Image(); i.src = src; await i.decode(); return i; };

export function townMap(box: HTMLElement, { tasks, wake, calm }: Kit) {
  const section = box.closest("section")!, $ = <T extends HTMLElement>(s: string) => section.querySelector<T>(s)!;
  const flags = new Map([...box.querySelectorAll<HTMLAnchorElement>("[data-town]")].map(a => [a.dataset.town!, a]));
  const tiles = new Map([...box.querySelectorAll<SVGPathElement>("[data-tile]")].map(p => [p.dataset.tile!, p]));
  const car = $("[data-car]"), face = car.firstElementChild as HTMLElement, tour = $("[data-tour]"), canvas = $<HTMLCanvasElement>("canvas");
  const go = $<HTMLAnchorElement>("[data-stop-go]"), more = $<HTMLAnchorElement>("[data-stop-more]");
  const pen = canvas.getContext("2d")!, K = canvas.width / map.W;
  let grime: HTMLImageElement | null = null, seen = false, on = false, touring = false, picked = "", left = [...TOUR];
  let path: P[] = [HOME], sums = [0], at = 0, to = "seville", wait = 0, turn = 0, shine = 0;
  const washes: { p: P; r: number; big: number; speed: number }[] = [];

  /* Drawing */
  const spot = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d")!, f = g.createRadialGradient(64, 64, 0, 64, 64, 64); f.addColorStop(0, "#000"); f.addColorStop(0.7, "#000"); f.addColorStop(1, "transparent"); g.fillStyle = f; g.fillRect(0, 0, 128, 128); return c; })();
  const wipe = ([x, y]: P, r: number) => pen.drawImage(spot, (x - r) * K, (y - r) * K, r * 2 * K, r * 2 * K);
  const dirty = () => { if (!grime) return; pen.globalCompositeOperation = "source-over"; pen.clearRect(0, 0, canvas.width, canvas.height); pen.drawImage(grime, 0, 0, canvas.width, canvas.height); pen.globalCompositeOperation = "destination-out"; };
  const pop = ([x, y]: P) => {
    const s = document.createElement("span"); s.className = "pop"; s.style.cssText = `left:${(x / map.W) * 100}%;top:${(y / map.H) * 100}%`;
    for (let i = 0; i < 9; i++) { const b = document.createElement("i"), a = i * 0.698 + 0.3; b.style.cssText = `--x:${(Math.cos(a) * (2.2 + (i % 3))).toFixed(2)}rem;--y:${(Math.sin(a) * (1.6 + (i % 2)) - 1.6).toFixed(2)}rem;--b:${(0.5 + (i % 4) * 0.24).toFixed(2)}rem;animation-delay:${i * 28}ms`; s.append(b); }
    box.append(s); setTimeout(() => s.remove(), 1500);
  };
  const place = () => {
    const i = Math.max(1, sums.findIndex(s => s >= at)), a = path[i - 1], b = path[i] ?? a, f = (at - sums[i - 1]) / (sums[i] - sums[i - 1] || 1);
    const p: P = path.length > 1 ? [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] : path[0];
    return { p, i };
  };
  const show = (p: P) => {
    car.style.transform = `translate(${((p[0] / map.W) * box.clientWidth).toFixed(1)}px, ${((p[1] / map.H) * box.clientHeight).toFixed(1)}px)`;
    face.style.backgroundPositionX = `${((((Math.round(turn * 16) % 16) + 16) % 16) / 15) * 100}%`;
  };

  /* Going places */
  const drive = (town: string) => {
    const { p, i } = place(), ahead = path[i], way = tidy([path[i - 1] ?? HOME, ...path.slice(i), ...from(to).reverse(), ...from(town)]);
    path = tidy([p, ...(ahead && same(way[1], ahead) ? way.slice(1) : way)]);
    sums = [0]; for (let n = 1; n < path.length; n++) sums.push(sums[n - 1] + Math.hypot(path[n][0] - path[n - 1][0], path[n][1] - path[n - 1][1]));
    at = 0; to = town; on = true; wait = 0;
    flags.forEach((f, s) => f.classList.toggle("next", s === town));
    wake();
  };
  const label = () => { tour.textContent = touring ? "Pause the vacuum" : left.length ? "Clean every town" : "Mess it all up again"; };
  const next = () => { if (!touring) return; const t = left.shift(); if (t) drive(t); else { touring = false; shine = 1; washes.push({ p: HOME, r: 60, big: 1350, speed: 1.5 }); } label(); };
  const arrive = () => {
    on = false;
    const f = flags.get(to)!;
    f.classList.remove("next"); f.classList.add("done");
    left = left.filter(t => t !== to);
    const p = path.at(-1)!;
    washes.push({ p, r: 40, big: to === "cleveland" || to === "akron" ? 130 : 92, speed: 0.34 }); pop(p);
    wait = to === picked ? 1500 : 160;
  };
  const step = (dt: number) => {
    if (!seen || !grime) return false;
    if (on) {
      const end = sums.at(-1)!, pace = Math.min(1, 0.25 + at / 60, 0.25 + (end - at) / 50), was = at;
      at = Math.min(end, at + dt * 0.7 * pace);
      for (let s = was; s < at; s += 9) { const now = at; at = s; wipe(place().p, 40); at = now; }
      const { p, i } = place(), a = path[i - 1], b = path[i] ?? a;
      wipe(p, 40);
      // Face the way we're going, the short way round. Up the map is a half turn.
      if (!same(a, b)) { const want = Math.atan2(b[0] - a[0], b[1] - a[1]) / (Math.PI * 2); let d = (want - turn) % 1; if (d > 0.5) d -= 1; if (d < -0.5) d += 1; turn += d * Math.min(1, dt / 55); }
      show(p);
      if (at >= end) arrive();
    } else if (wait > 0) { wait -= dt; if (wait <= 0) next(); }
    for (let n = washes.length - 1; n >= 0; n--) { const w = washes[n]; w.r = Math.min(w.big, w.r + dt * w.speed); wipe(w.p, w.r); if (w.r >= w.big) washes.splice(n, 1); }
    if (shine && !washes.length) { shine = 0; pen.clearRect(0, 0, canvas.width, canvas.height); }
    return on || wait > 0 || washes.length > 0;
  };

  /* Picking a town */
  const pick = (town: string) => {
    if (picked === town) return;
    const f = flags.get(town)!, name = f.textContent!;
    flags.forEach((a, s) => a.classList.toggle("on", s === town)); tiles.forEach((p, s) => p.classList.toggle("on", s === town));
    picked = town;
    $("[data-stop-name]").textContent = name; $("[data-stop-far]").textContent = f.dataset.far!;
    go.href = `${f.getAttribute("href")}#quote`; go.firstElementChild!.textContent = `Get a quote in ${name}`;
    more.href = f.href; more.hidden = false; more.textContent = `More about ${name}`;
    $("[data-stop-say]").textContent = `${name}. ${f.dataset.far}`;
    if (calm || !grime) { path = [from(town).at(-1)!]; sums = [0]; at = 0; to = town; show(path[0]); } else drive(town);
  };
  let touch = false, hover = 0;
  box.addEventListener("pointerdown", e => { touch = e.pointerType !== "mouse"; }, true);
  const wire = (el: Element, town: string) => {
    el.addEventListener("pointerenter", e => { if ((e as PointerEvent).pointerType === "mouse") { clearTimeout(hover); hover = window.setTimeout(() => pick(town), 130); } });
    el.addEventListener("pointerleave", () => clearTimeout(hover));
    // A tap picks the town. A second tap opens its page. A mouse has already picked it by pointing.
    el.addEventListener("click", e => { if (touch && picked !== town) { e.preventDefault(); pick(town); go.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" }); } else if (!(el instanceof HTMLAnchorElement)) location.assign(flags.get(town)!.href); });
  };
  flags.forEach((f, t) => { wire(f, t); f.addEventListener("focus", () => { if (f.matches(":focus-visible")) pick(t); }); });
  tiles.forEach((p, t) => wire(p, t));

  show(HOME);
  addEventListener("resize", () => show(place().p));
  if (calm) return void box.classList.add("ready");

  tour.addEventListener("click", () => {
    if (touring) touring = false;
    else { if (!left.length) { left = [...TOUR]; dirty(); flags.forEach(f => f.classList.remove("done")); } touring = true; if (!on) next(); }
    label(); wake();
  });
  tasks.add(step);
  let begun = false;
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && !begun && grime) { begun = true; touring = true; wait = 700; label(); }
    wake();
  }, { threshold: 0.35 }).observe(box);
  Promise.all([load("/img/map-dirty.avif").catch(() => load("/img/map-dirty.webp")), load("/img/map-car.webp")]).then(([d]) => {
    grime = d; dirty(); box.classList.add("ready", "live"); tour.hidden = false; label();
    if (seen && !begun) { begun = true; touring = true; wait = 700; label(); }
    wake();
  }, () => box.classList.add("ready"));
}
