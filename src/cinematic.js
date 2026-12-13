// Scroll effects for the first screen (hero) and the background change.
// - Sets --p and --e (0 to 1) on #hero-scroll for the hero move (looks are in polish.css).
// - Adds html.hero-clean while you are at the very top (header and buttons hide).
// - Adds html.tone-dark while a dark section is on screen (the background fades to dark).
// The hero move is off with prefers-reduced-motion. The background change still works.
// Exports: startCinematic, stopCinematic

const DARK_IDS = ['intro', 'about', 'stack', 'now']; // sections that sit on the dark background
const TONE_LINE = 0.7; // a section turns the background when it reaches 70% down the screen

let started = false;
let abort = null;
let raf = 0;
let wrap = null;
let moving = false; // false when the visitor wants reduced motion
let darkEls = [];

const root = document.documentElement;
const reduced = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

function updateTone() {
  const y = window.innerHeight * TONE_LINE;
  const dark = darkEls.some((el) => {
    const r = el.getBoundingClientRect();
    return r.top <= y && r.bottom > y;
  });
  root.classList.toggle('tone-dark', dark);
}

function update() {
  raf = 0;
  // Clean top: only the name, photo and lines are on the screen.
  root.classList.toggle('hero-clean', window.scrollY < window.innerHeight * 0.12);
  updateTone();

  if (!moving || !wrap) return;
  const r = wrap.getBoundingClientRect();
  const total = r.height - window.innerHeight; // how far the hero stays pinned
  const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
  const e = p * p * (3 - 2 * p); // smoothstep
  wrap.style.setProperty('--p', p.toFixed(4));
  wrap.style.setProperty('--e', e.toFixed(4));
}

function request() {
  if (!raf) raf = requestAnimationFrame(update);
}

export function stopCinematic() {
  if (!started) return;
  started = false;
  abort?.abort();
  abort = null;
  cancelAnimationFrame(raf);
  raf = 0;
  root.classList.remove('cine-on', 'hero-clean', 'tone-dark');
  wrap?.style.removeProperty('--p');
  wrap?.style.removeProperty('--e');
  wrap = null;
  darkEls = [];
  moving = false;
}

export function startCinematic() {
  if (started) return stopCinematic;
  wrap = document.getElementById('hero-scroll');
  if (!wrap) return () => {};

  started = true;
  moving = !reduced();
  darkEls = DARK_IDS.map((id) => document.getElementById(id)).filter(Boolean);
  abort = new AbortController();
  const o = { signal: abort.signal, passive: true };
  if (moving) root.classList.add('cine-on');
  window.addEventListener('scroll', request, o);
  window.addEventListener('resize', request, o);
  window.addEventListener('load', request, o);
  update();
  return stopCinematic;
}