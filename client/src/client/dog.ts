// The dog on the reviews page. Point at him: he barks twice, then sits there wagging. A click makes him bark out loud.
import data from "../data/dog.json";
type Kit = { tasks: Set<(dt: number) => boolean | void>; wake: () => void; calm: boolean };
/** Frames 0 to 11 are one bark, 12 to 19 are the panting and wagging. Matches scripts/kitchen/props.js. */
const BARK = 12, HAPPY = 8, BARK_MS = 34, HAPPY_MS = 68, SHOUT = 3;
const load = async (src: string) => { const i = new Image(); i.src = src; await i.decode(); return i; };

/** A small dog's bark: a rough voice that jumps up and drops, through a mouth that opens and shuts. Only ever after a click. */
let sound: AudioContext | null = null, grit: AudioBuffer | undefined;
export function woof(ac: BaseAudioContext, at: number, pitch = 1) {
  const out = ac.createGain(), long = 0.25;
  out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(0.5, at + 0.014); out.gain.setValueAtTime(0.5, at + 0.12); out.gain.exponentialRampToValueAtTime(0.0008, at + long); out.connect(ac.destination);
  const formant = (from: number, to: number, end: number, q: number, loud: number) => {
    const f = ac.createBiquadFilter(), g = ac.createGain(); f.type = "bandpass"; f.Q.value = q; g.gain.value = loud;
    f.frequency.setValueAtTime(from * pitch, at); f.frequency.linearRampToValueAtTime(to * pitch, at + 0.05); f.frequency.linearRampToValueAtTime(end * pitch, at + long); f.connect(g).connect(out); return f;
  };
  const mouth = [formant(420, 880, 430, 2.4, 1.7), formant(950, 1650, 900, 3.5, 0.9), formant(2500, 2900, 2300, 4, 0.3)];
  for (const [detune, loud] of [[0, 0.55], [23, 0.4]]) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = "sawtooth"; o.detune.value = detune; g.gain.value = loud;
    o.frequency.setValueAtTime(250 * pitch, at); o.frequency.exponentialRampToValueAtTime(470 * pitch, at + 0.045); o.frequency.exponentialRampToValueAtTime(190 * pitch, at + long);
    o.connect(g); mouth.forEach(f => g.connect(f)); o.start(at); o.stop(at + long);
  }
  if (!grit) { grit = ac.createBuffer(1, Math.round(ac.sampleRate * 0.25), ac.sampleRate); const d = grit.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = grit; g.gain.setValueAtTime(0.5, at); g.gain.exponentialRampToValueAtTime(0.12, at + long); n.connect(g); mouth.forEach(f => g.connect(f)); n.start(at); n.stop(at + long);
}

export async function dog(box: HTMLElement, { tasks, wake, calm }: Kit) {
  // His frames wait until the page itself is done.
  if (document.readyState !== "complete") await new Promise(r => addEventListener("load", r, { once: true }));
  const $ = <T extends HTMLElement>(s: string) => box.querySelector<T>(s)!;
  const canvas = $<HTMLCanvasElement>("canvas"), pen = canvas.getContext("2d")!, btn = $<HTMLButtonElement>("button"), say = $("[role=status]"), pic = $<HTMLImageElement>("img");
  const [sheet] = await Promise.all([load("/img/dog-bark.avif").catch(() => load("/img/dog-bark.webp")), pic.decode()]);
  const [w, h] = data.size, [x, y, cw, ch] = data.part;
  let drawn = 0, barks = 0, t = 0, happy = 0, near = false, loud = false, said = false, on = false;
  const draw = (f: number) => {
    if (f === drawn) return;
    drawn = f;
    if (f) {
      const i = f - 1;
      pen.clearRect(0, 0, w, h + data.pad); pen.drawImage(pic, 0, 0, w, h);
      pen.clearRect(x, y, cw, ch); pen.drawImage(sheet, (i % data.cols) * cw, Math.floor(i / data.cols) * ch, cw, ch, x, y, cw, ch);
    }
    box.classList.toggle("up", f > 0);
  };
  const add = (cls: string, css: Record<string, string>, ms: number, text = "") => {
    const n = document.createElement(text ? "b" : "i");
    n.className = cls; n.textContent = text; n.ariaHidden = "true";
    for (const k in css) n.style.setProperty(k, css[k]);
    box.append(n); setTimeout(() => n.remove(), ms);
  };
  const shout = () => {
    add("woof", {}, 950, "Woof!");
    if (loud && sound) woof(sound, sound.currentTime + 0.005, barks > 1 ? 1 : 1.1);
    if (calm) return;
    for (let i = 0; i < 4; i++) add("blown", { "--s": `${(3 + Math.random() * 5).toFixed(1)}%`, "--x": `${-(2 + Math.random() * 6.5).toFixed(1)}rem`, "--y": `${(1.5 - Math.random() * 6).toFixed(1)}rem`, "--t": `${900 + i * 160}ms` }, 900 + i * 160);
  };
  const bark = (times: number, out = false) => {
    loud = out; barks = times; t = 0; said = false; happy = 1100;
    if (calm) { draw(5); shout(); barks = 0; clearTimeout(still); still = window.setTimeout(() => draw(0), 950); return; }
    on = true; wake();
  };
  let still = 0;
  tasks.add(dt => {
    if (!on) return false;
    t += Math.min(dt, 60);
    if (barks) {
      const f = Math.floor(t / BARK_MS);
      if (f >= SHOUT && !said) { said = true; shout(); }
      if (f < BARK) draw(f);
      else { barks--; t = 0; said = false; if (!barks) loud = false; }
    } else {
      const f = Math.floor(t / HAPPY_MS);
      draw(BARK + (f % HAPPY));
      if (near && t > 3000) { barks = 1; t = 0; said = false; }
      else if (!near && t > happy) { on = false; draw(0); }
    }
    return on;
  });
  btn.addEventListener("click", () => {
    try { sound ??= new AudioContext(); void sound.resume(); } catch { sound = null; }
    say.textContent = ""; requestAnimationFrame(() => (say.textContent = "Woof!"));
    bark(2, true);
  });
  btn.addEventListener("pointerenter", e => { if (e.pointerType !== "mouse") return; near = true; if (!barks) bark(2); });
  btn.addEventListener("pointerleave", () => { near = false; happy = Math.min(1100, t + 300); });
  btn.hidden = false;
  box.classList.add("ready");
  if (!calm && matchMedia("(hover: none)").matches) setTimeout(() => { if (!on && scrollY < 200) bark(1); }, 900);
}
