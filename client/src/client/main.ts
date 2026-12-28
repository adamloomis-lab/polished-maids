// Behaviour for the static pages. Every page is complete without this file; it adds
// the window, the phone menu, the form and the motion. One clock drives all of it.
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const store = (k: string, v?: string) => {
  try {
    if (v === undefined) return localStorage.getItem(k);
    localStorage.setItem(k, v);
  } catch { /* private mode */ }
  return null;
};

/* The clock. Each task returns true while it wants another frame. */
const tasks = new Set<(dt: number) => boolean | void>();
let raf = 0, last = 0;
const tick = (t: number) => {
  const dt = Math.min(50, t - last || 16);
  last = t;
  raf = 0;
  let again = false;
  for (const f of tasks) again = !!f(dt) || again;
  if (again) wake();
};
const wake = () => { raf ||= requestAnimationFrame(tick); };
addEventListener("scroll", wake, { passive: true });
addEventListener("resize", wake);

/* The hero window. With reduced motion the button swaps the two pictures, nothing moves. */
function stillWindow(box: Element) {
  const btn = $<HTMLButtonElement>("[data-wipe-btn]")!, note = $("[data-wipe-note]")!;
  btn.hidden = false;
  btn.addEventListener("click", () => {
    const done = box.classList.toggle("done");
    btn.textContent = done ? AGAIN : CLEAN;
    note.textContent = done ? NOTE : "";
  });
}
const CLEAN = "Clean the kitchen", AGAIN = "Make it messy again", NOTE = "That was one room. We’ll get the rest.";
function dirtyWindow() {
  const box = $("[data-window]");
  if (!box) return;
  if (calm) return stillWindow(box);
  const glass = $("[data-glass]", box)!;
  const canvas = $<HTMLCanvasElement>("[data-wipe]", box)!;
  const grime = $<HTMLImageElement>("[data-grime]", box)!;
  const tool = $<SVGElement>("[data-tool]", box)!;
  const btn = $<HTMLButtonElement>("[data-wipe-btn]")!;
  const note = $("[data-wipe-note]")!;
  const ctx = canvas.getContext("2d")!;
  const probe = document.createElement("canvas");
  probe.width = 22; probe.height = 31;
  const pctx = probe.getContext("2d", { willReadFrequently: true })!;
  const BLADE = 0.3; // of the window's height
  let w = 0, h = 0;

  // The hero stays put while the kitchen gets cleaned. A hero taller than the screen
  // (phones) sticks by its lower edge, so the whole house is in view.
  const pin = $("[data-pin]")!, hero = pin.firstElementChild as HTMLElement;
  let stick = 0;
  const hold = () => {
    stick = Math.min($(".head")!.offsetHeight, innerHeight - hero.offsetHeight);
    hero.style.top = `${stick}px`;
  };
  hold();
  addEventListener("resize", hold);

  // The path the squeegee takes on its own: four passes, turning outside the glass.
  const rows = [0.46, 0.17, 0.74, 0.93];
  const path: [number, number][] = [];
  rows.forEach((y, i) => {
    const [a, b] = i % 2 ? [1.04, -0.04] : [-0.04, 1.04];
    for (let k = 0; k <= 40; k++) path.push([a + ((b - a) * k) / 40, y + Math.sin((k / 40) * Math.PI) * -0.012]);
    const next = rows[i + 1];
    if (next !== undefined) for (let k = 1; k < 12; k++) {
      const s = k / 12;
      path.push([b + (b > 0.5 ? 1 : -1) * Math.sin(s * Math.PI) * 0.05, y + (next - y) * (s * s * (3 - 2 * s))]);
    }
  });
  // The first swipe stops part way, as an invitation.
  const FIRST = 19 / (path.length - 1);
  const at = (t: number): [number, number] => {
    const f = clamp(t) * (path.length - 1), i = Math.min(path.length - 2, Math.floor(f)), k = f - i;
    return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
  };

  type Blade = { x: number; y: number; a: number; on: boolean };
  const auto: Blade = { x: 0, y: 0, a: 0, on: false };
  const hand: Blade = { x: 0, y: 0, a: 0, on: false };
  const turn = (from: number, to: number, k: number) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * k;
  const strokes: number[][] = [];
  const paint = (s: number[]) => {
    const L = (BLADE * h) / 2;
    const [x0, y0, a0, x1, y1, a1] = s;
    const p = (x: number, y: number, a: number, d: number): [number, number] => [x * w + Math.cos(a + Math.PI / 2) * L * d, y * h + Math.sin(a + Math.PI / 2) * L * d];
    ctx.beginPath();
    ctx.moveTo(...p(x0, y0, a0, 1));
    ctx.lineTo(...p(x0, y0, a0, -1));
    ctx.lineTo(...p(x1, y1, a1, -1));
    ctx.lineTo(...p(x1, y1, a1, 1));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };
  const move = (b: Blade, x: number, y: number) => {
    if (!b.on) return void Object.assign(b, { x, y, on: true });
    const dx = (x - b.x) * w, dy = (y - b.y) * h, d = Math.hypot(dx, dy);
    if (d < 2) return;
    const a = turn(b.a, Math.atan2(dy, dx), clamp(d / 26));
    const s = [b.x, b.y, b.a, x, y, a];
    Object.assign(b, { x, y, a });
    if (strokes.length < 3000) strokes.push(s);
    paint(s);
    dirtyCheck = true;
  };
  const cover = () => {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(grime, 0, 0, w, h);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 1.5;
  };
  const size = () => {
    if (glass.clientWidth === w && glass.clientHeight === h) return;
    w = glass.clientWidth; h = glass.clientHeight;
    const dpr = Math.min(devicePixelRatio, 1.5);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    cover();
    strokes.forEach(paint);
    tool.style.width = `${BLADE * h}px`;
  };
  let t = 0, goal = 0, speed = 0, free = false, clean = false, dirtyCheck = false, sinceCheck = 0, seen = true;
  let tx = -0.2, ty = 0.46, ta = 0, handUntil = 0;
  const finish = () => {
    clean = true;
    box.classList.add("spotless");
    btn.textContent = AGAIN;
    note.textContent = NOTE;
  };
  const place = () => { tool.style.transform = `translate(${tx * w}px, ${ty * h}px) rotate(${ta}rad)`; };

  tasks.add(dt => {
    if (!w || !seen) return false;
    size();
    if (!free) {
      const p = clamp((stick - pin.getBoundingClientRect().top) / (innerHeight * 0.68));
      goal = Math.max(goal, p > 0 ? FIRST + (1 - FIRST) * p : FIRST);
    }
    const now = performance.now();
    let busy = false;
    if (t < goal - 1e-4) {
      speed = Math.min((goal - t) * 0.09, 0.0125) * (dt / 16);
      const steps = Math.ceil(speed / 0.004);
      for (let i = 1; i <= steps; i++) move(auto, ...at(t + (speed * i) / steps));
      t += speed;
      busy = true;
    }
    const byHand = now < handUntil;
    const working = byHand || goal - t > 0.012;
    const mid = t < 0.995; // still on the glass between scrolls
    const b = byHand ? hand : auto;
    // Handle trails while working. When the job is done it stands in the suds beside the house.
    const [gx, gy, ga] = working ? [b.x, b.y, b.a - Math.PI / 2] : clean ? [-0.13, 1.0, Math.PI + 0.12] : mid ? [auto.x, auto.y, auto.a - Math.PI / 2] : [1.01, 0.5, -0.42];
    const k = 1 - Math.pow(working ? 0.6 : 0.9, dt / 16);
    tx += (gx - tx) * (byHand ? Math.min(1, k * 1.6) : k);
    ty += (gy - ty) * (byHand ? Math.min(1, k * 1.6) : k);
    ta = turn(ta, ga, k * 0.7);
    place();
    box.classList.toggle("resting", !working);
    if (dirtyCheck && !clean && (sinceCheck += dt) > 180) {
      sinceCheck = 0; dirtyCheck = false;
      pctx.clearRect(0, 0, 22, 31);
      pctx.drawImage(canvas, 0, 0, 22, 31);
      const d = pctx.getImageData(0, 0, 22, 31).data;
      let left = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 70) left++;
      if (left / 682 < 0.17) finish();
    }
    return busy || byHand || (dirtyCheck && !clean) || Math.abs(gx - tx) + Math.abs(gy - ty) > 0.002 || Math.abs(Math.sin((ga - ta) / 2)) > 0.004;
  });

  const point = (e: PointerEvent) => {
    if (clean || (e.pointerType !== "mouse" && !e.isPrimary)) return;
    const r = glass.getBoundingClientRect();
    if (performance.now() > handUntil) hand.on = false;
    move(hand, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    handUntil = performance.now() + 700;
    wake();
  };
  glass.addEventListener("pointermove", point);
  glass.addEventListener("pointerdown", point);

  btn.addEventListener("click", () => {
    if (clean) {
      clean = false; free = true; t = goal = 0;
      auto.on = hand.on = false;
      strokes.length = 0;
      cover();
      box.classList.remove("spotless");
      btn.textContent = CLEAN;
      note.textContent = "";
    } else { free = true; goal = 1; }
    wake();
  });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(box);

  const start = () => {
    size();
    box.classList.add("live");
    btn.hidden = false;
    setTimeout(() => { goal = FIRST; wake(); }, 350);
  };
  (grime.complete && grime.naturalWidth ? Promise.resolve() : grime.decode()).then(start, () => {});
}

/* Things that get wiped into view, and things that rest when nobody is looking */
function motion() {
  const rests = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("asleep", !e.isIntersecting)));
  $$("[data-rest], .hero, .jess, .work-house").forEach(n => rests.observe(n));
  if (calm) return;

  // Position is checked directly. An observer misses items whose own clip hides them.
  const waiting = new Set($$("[data-in], [data-wipe-text], [data-house]").filter(n => n.getBoundingClientRect().top > innerHeight * 0.92));
  waiting.forEach(n => n.classList.add("wait"));
  const show = (n: Element) => { n.classList.remove("wait"); waiting.delete(n as HTMLElement); };
  tasks.add(() => {
    const line = innerHeight * 0.88, end = scrollY + innerHeight > document.documentElement.scrollHeight - 80;
    waiting.forEach(n => { if (end || n.getBoundingClientRect().top < line) show(n); });
  });
  addEventListener("focusin", e => { const n = (e.target as Element).closest?.(".wait"); if (n) show(n); });
  addEventListener("beforeprint", () => waiting.forEach(show));

  // Pointing at a service wipes its window in the logo.
  const house = $("[data-house]");
  $$("[data-lights]").forEach(a => {
    const go = () => {
      const pane = $(`[data-pane="${a.dataset.lights}"]`, house!);
      $$("[data-pane]", house!).forEach(p => p.classList.toggle("lit", p === pane));
      pane?.querySelector(".art-clean")?.animate([{ clipPath: "inset(-2% 102% -2% -2%)" }, { clipPath: "inset(-2% -2% -2% -2%)" }], { duration: 620, easing: "cubic-bezier(.3,.7,.2,1)" });
    };
    a.addEventListener("pointerenter", go);
    a.addEventListener("focus", go);
  });

  // Depth: suds, big tools and the price drift at their own speed.
  const deep = [
    ...$$<HTMLElement>(".top-art").map(n => ({ n, k: 0.16, x: 0 })),
    ...$$<HTMLElement>(".offer-art").map(n => ({ n, k: -0.14, x: 1 })),
  ].map(o => ({ ...o, box: o.n.closest("section")!, y: 0 }));
  if (deep.length) tasks.add(() => {
    for (const o of deep) {
      const r = o.box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const v = o.x ? (r.top + r.height / 2 - innerHeight / 2) * o.k : Math.max(0, -r.top) * o.k;
      if (Math.abs(v - o.y) > 0.3) { o.y = v; o.n.style.translate = `0 ${v.toFixed(1)}px`; }
    }
  });
}

function drawer() {
  const btn = $("[data-toggle]")!, box = $("[data-drawer]")!;
  const others = [$("#main")!, $("#foot")!];
  const set = (open: boolean) => {
    box.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    $(".sr", btn)!.textContent = open ? "Close the menu" : "Open the menu";
    document.documentElement.classList.toggle("locked", open);
    others.forEach(o => (o.inert = open));
  };
  const flip = (e: Event) => { e.preventDefault(); set(box.hidden); };
  btn.addEventListener("click", flip);
  btn.addEventListener("keydown", e => { if (e.key === " ") flip(e); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !box.hidden) { set(false); btn.focus(); } });
  matchMedia("(min-width: 960px)").addEventListener("change", () => set(false));
  addEventListener("pagehide", () => set(false));
}

function forms() {
  const want = new URLSearchParams(location.search).get("for");
  for (const form of $$<HTMLFormElement>("[data-form]")) {
    if (want) $$<HTMLInputElement>('input[name="service"]', form).forEach(i => { if (i.value === want) i.checked = true; });
    form.noValidate = true;
    const oops = $("[data-oops]", form)!;
    const button = $<HTMLButtonElement>("button[type=submit]", form)!;
    const label = button.firstElementChild!;
    const check = (i: HTMLInputElement) => {
      const ok = i.name === "phone" ? i.value.replace(/\D/g, "").length >= 10 : i.value.trim() !== "";
      const say = $("small", i.parentElement!)!;
      say.textContent = ok ? "" : say.dataset.err!;
      i.setAttribute("aria-invalid", String(!ok));
      return ok;
    };
    const must = $$<HTMLInputElement>("input[required]", form);
    must.forEach(i => i.addEventListener("input", () => { if (i.getAttribute("aria-invalid") === "true") check(i); }));
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const bad = must.filter(i => !check(i));
      if (bad[0]) return bad[0].focus();
      if (button.disabled) return;
      const was = label.textContent;
      button.disabled = true;
      label.textContent = "Sending";
      oops.hidden = true;
      try {
        const body = new URLSearchParams([...new FormData(form)].map(([k, v]) => [k, String(v)]));
        const res = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
        if (!res.ok) throw new Error(String(res.status));
        location.href = "/thanks/";
      } catch {
        oops.hidden = false;
        button.disabled = false;
        label.textContent = was;
      }
    });
  }
}

function extrasOnPage() {
  const crumbs = $("[data-crumbs]")!;
  if (!store("cookie-consent")) setTimeout(() => (crumbs.hidden = false), calm ? 0 : 2600);
  const answer = (v: string) => {
    store("cookie-consent", v);
    if (v === "declined") store("umami.disabled", "1");
    crumbs.hidden = true;
  };
  $("[data-ok]")!.addEventListener("click", () => answer("accepted"));
  $("[data-no]")!.addEventListener("click", () => answer("declined"));

  const bar = $("[data-bar]");
  if (bar) {
    const quote = $(".ask"), pin = $("[data-pin]");
    tasks.add(() => {
      const q = quote?.getBoundingClientRect();
      const past = pin ? pin.getBoundingClientRect().bottom < innerHeight * 0.85 : scrollY > innerHeight * 0.6;
      bar.classList.toggle("on", past && !(q && q.top < innerHeight * 0.8 && q.bottom > innerHeight * 0.3));
    });
  }
  // Newer Google numbers, when the function has them.
  if ($("[data-rating]")) (window.requestIdleCallback ?? setTimeout)(() => {
    fetch("/api/google-reviews").then(r => (r.ok ? r.json() : null)).then(d => {
      if (d?.source !== "google" || !d.rating || !d.count) return;
      $$("[data-rating]").forEach(n => (n.textContent = Number(d.rating).toFixed(1)));
      $$("[data-count]").forEach(n => (n.textContent = String(d.count)));
    }).catch(() => {});
  });
}

// Jump links glide for the mouse. Keyboard moves stay instant.
if (!calm) addEventListener("click", e => {
  if (!e.detail || !(e.target as Element).closest?.('a[href^="#"]')) return;
  const root = document.documentElement;
  root.classList.add("gliding");
  setTimeout(() => root.classList.remove("gliding"), 1500);
});

// The long wall of reviews opens nine at a time on request. Without this script all of them show.
const more = $("[data-more]"), rest = $$("[data-wall] figure").slice(9);
if (more && rest.length) {
  rest.forEach(n => (n.hidden = true));
  more.hidden = false;
  more.addEventListener("click", () => {
    rest.forEach(n => (n.hidden = false));
    more.hidden = true;
    rest[0].tabIndex = -1;
    rest[0].focus({ preventScroll: true });
    wake();
  });
}

drawer();
forms();
extrasOnPage();
motion();
dirtyWindow();
wake();
