// Every timing and movement of the K-Soft ident, in seconds and CSS pixels.
// Change the numbers here; scene.js only draws what this describes.

export const DURATION = 6;
export const HANDOFF = 0.9; // the logo's flight into the header

// Sound hook: nothing plays today. intro.js fires these as "ksoft-intro:cue" events.
export const CUES = [
  [0.7, 'mark-arrives'],
  [1.8, 'comma-signature'],
  [4.9, 'final-accent'],
];

const clamp = (x) => Math.min(1, Math.max(0, x));
const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const out = (x) => 1 - (1 - x) ** 3;
const outLong = (x) => 1 - (1 - x) ** 5;
const linear = (x) => x;

const at = (t, from, to, ease = inOut) => ease(clamp((t - from) / (to - from)));
const mix = (a, b, k) => a + (b - a) * k;

// How far the camera has pulled back from the "k" (0) to the whole lockup (1).
const reveal = (t) => at(t, 2.6, 4.7);

export function frame(t, narrow) {
  const amount = narrow ? 0.6 : 1; // calmer movement on small screens
  const k = at(t, 0.7, 1.9, out);
  const comma = at(t, 1.8, 2.85, outLong);
  const soft = at(t, 3.5, 4.7);
  const flat = 1 - at(t, 4.7, 5.5); // extrusion closes so the last frame is the flat artwork

  return {
    studio: at(t, 0, 0.9, out),
    shadow: at(t, 0.3, 1.5, out),
    // Framing: 0 keeps the mark centred, 1 centres the whole logo.
    pan: reveal(t),
    zoom: mix(1 + 0.45 * amount, 1, reveal(t)) * mix(1.035, 1, at(t, 4.8, DURATION, out)),
    yaw: amount * (mix(0.34, -0.2, at(t, 0.7, 2.2)) * (1 - at(t, 2.6, 4.8))),
    pitch: amount * 0.09 * (1 - at(t, 2.2, 4.8)),
    layers: {
      k: {
        opacity: at(t, 0.7, 1.15, linear),
        z: mix(-420, 0, k) * amount,
        y: 0,
        turn: mix(0.75, 0, k) * amount,
        roll: 0,
        depth: 38 * flat,
        wipe: 1.2,
        up: false,
      },
      comma: {
        opacity: at(t, 1.8, 2.05, linear),
        z: mix(190, 0, comma) * amount,
        y: mix(-90, 0, comma) * amount,
        turn: mix(-0.9, 0, comma) * amount,
        roll: mix(0.32, 0, comma) * amount,
        depth: 38 * flat,
        wipe: mix(-0.2, 1.2, at(t, 1.8, 2.7)),
        up: true,
      },
      soft: {
        opacity: at(t, 3.45, 3.7, linear),
        z: mix(-90, 0, out(soft)),
        y: 0,
        turn: 0,
        roll: 0,
        depth: 30 * flat * at(t, 3.5, 4.4),
        wipe: mix(-0.2, 1.2, soft),
        up: false,
      },
      tagline: {
        opacity: at(t, 4.35, 5.15),
        z: 0,
        y: mix(-8, 0, at(t, 4.35, 5.2, out)),
        turn: 0,
        roll: 0,
        depth: 0,
        wipe: mix(-0.2, 1.2, at(t, 4.35, 5.2)),
        up: false,
      },
    },
    // Studio highlights: position across the logo (0 to 1) and strength.
    sweeps: [
      { x: mix(-0.1, 0.34, at(t, 2.75, 3.6)), strength: 0.55 * Math.sin(Math.PI * at(t, 2.75, 3.6, linear)) },
      { x: mix(-0.1, 1.1, at(t, 4.9, 5.9)), strength: 0.45 * Math.sin(Math.PI * at(t, 4.9, 5.9, linear)) },
    ],
  };
}
