// Plays the ident on the home page: once per browser session, skippable, with fallbacks.
//   /?intro=1        replay
//   /?introAt=2.4    freeze one moment, for adjusting timeline.js
import { CUES, DURATION, HANDOFF } from './timeline.js';

const KEY = 'ksoft-intro-seen'; // holds "1" in this tab only; no visitor data
const root = document.documentElement;
const overlay = document.getElementById('intro');
const params = new URLSearchParams(location.search);
const headerLink = document.querySelector('header > a[href="/"]');
let playing = false;

const seen = () => {
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
};
const remember = () => {
  try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode: it just plays again */ }
};

function logoWidth() {
  return Math.round(Math.min(innerWidth * (innerWidth < 640 ? 0.82 : 0.62), 900, innerHeight * 2.4));
}

async function play() {
  if (playing || !overlay) return;
  playing = true;
  remember();

  const canvas = document.createElement('canvas'); // fresh each time: a disposed context cannot be reused
  canvas.setAttribute('aria-hidden', 'true');
  const final = overlay.querySelector('.intro-final');
  const skip = overlay.querySelector('.intro-skip');
  const studio = overlay.querySelector('.intro-studio');
  const headerImage = headerLink?.querySelector('img');
  const behind = [...document.body.children].filter((el) => el !== overlay && el.tagName !== 'SCRIPT');

  scrollTo({ top: 0, behavior: 'instant' });
  overlay.classList.remove('is-leaving', 'is-simple', 'is-final');
  final.removeAttribute('style');
  final.style.width = `${logoWidth()}px`;
  overlay.prepend(studio, canvas);
  overlay.hidden = false;
  root.classList.add('intro-playing');
  root.classList.remove('intro-pending');
  behind.forEach((el) => (el.inert = true));
  skip.focus({ preventScroll: true });

  let scene;
  let raf = 0;
  let done = false;
  const timers = [];
  const controller = new AbortController();

  const finish = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    controller.abort();
    overlay.hidden = true;
    root.classList.remove('intro-playing');
    behind.forEach((el) => (el.inert = false));
    scene?.dispose();
    canvas.remove();
    playing = false;
  };

  // Fade or fly the finished logo into the header, revealing the page behind.
  const leave = (fly) => {
    cancelAnimationFrame(raf);
    overlay.classList.add('is-final', 'is-leaving');
    const target = headerImage?.getBoundingClientRect();
    if (fly && target?.width) {
      const from = final.getBoundingClientRect();
      const x = target.left + target.width / 2 - (from.left + from.width / 2);
      const y = target.top + target.height / 2 - (from.top + from.height / 2);
      final.animate(
        [{ transform: 'none' }, { transform: `translate(${x}px, ${y}px) scale(${target.width / from.width})` }],
        { duration: HANDOFF * 1000, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'forwards' },
      );
    }
    timers.push(setTimeout(finish, HANDOFF * 1000));
  };

  skip.addEventListener('click', finish, { signal: controller.signal });
  addEventListener('keydown', (e) => e.key === 'Escape' && finish(), { signal: controller.signal });

  // Reduced motion, or no WebGL: the logo simply fades in, then the page appears.
  const simple = () => {
    overlay.classList.add('is-simple', 'is-final');
    canvas.remove();
    timers.push(setTimeout(() => leave(false), 1100));
  };

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return simple();

  try {
    const { createScene } = await import('./scene.js'); // Three.js loads only when the ident plays
    if (done) return;
    scene = await createScene(canvas);
    await final.decode().catch(() => {});
    if (done) return scene.dispose();
  } catch {
    return done ? undefined : simple();
  }

  const resize = () => {
    final.style.width = `${logoWidth()}px`;
    scene.resize(overlay.clientWidth, overlay.clientHeight, logoWidth());
  };
  resize();
  addEventListener('resize', resize, { signal: controller.signal });
  canvas.addEventListener('webglcontextlost', () => done || simple(), { signal: controller.signal });

  const freeze = Number.parseFloat(params.get('introAt'));
  if (Number.isFinite(freeze)) {
    const draw = () => {
      scene.render(freeze);
      studio.style.opacity = '1';
    };
    draw();
    addEventListener('resize', draw, { signal: controller.signal });
    if (freeze >= DURATION) overlay.classList.add('is-final');
    return;
  }

  let time = 0;
  let last = performance.now();
  let cue = 0;
  const tick = (now) => {
    if (done) return;
    time += Math.min((now - last) / 1000, 0.05); // a hidden tab pauses instead of jumping ahead
    last = now;
    studio.style.opacity = String(Math.min(1, time / 0.9));
    while (cue < CUES.length && time >= CUES[cue][0]) {
      dispatchEvent(new CustomEvent('ksoft-intro:cue', { detail: CUES[cue++][1] }));
    }
    scene.render(Math.min(time, DURATION));
    overlay.classList.toggle('is-final', time >= DURATION - 0.3);
    if (time < DURATION + 0.35) raf = requestAnimationFrame(tick);
    else leave(true);
  };
  raf = requestAnimationFrame(function start(now) {
    last = now;
    tick(now);
  });
}

// Clicking the logo on the home page replays the ident.
headerLink?.addEventListener('click', (e) => {
  if (location.pathname !== '/' || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  play();
});

if (params.has('intro') || params.has('introAt') || !seen()) play();
else root.classList.remove('intro-pending');
