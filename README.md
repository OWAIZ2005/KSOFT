# K-Soft website redesign (unofficial concept)

This is **not** K-Soft's website. It is an unofficial design concept, not made or approved by K-Soft.

Logos, photos and text belong to K-Soft, its partners or their stock sources. They are not licensed for reuse.

Built with Astro and Tailwind CSS.

```
npm install
npm run build
npm run preview
```

## Home page intro (brand ident)

Plays once per browser session on the home page, about 7 seconds, with a Skip button (or Esc).

- Replay: open `/?intro=1`, or click the header logo while on the home page.
- Freeze one moment: `/?introAt=2.4`
- Timing and movement: `src/intro/timeline.js`
- Drawing (depth, light, shadow): `src/intro/scene.js`
- Logo layers: `src/assets/intro/`, cut from `logo/K-Soft_Brandmark_White.png` and coloured from the header logo.
- Sound: none. `intro.js` sends `ksoft-intro:cue` events that a sound handler can use after a user click.

It uses Three.js, so the Content-Security-Policy allows scripts from this site only (`script-src 'self'`).
Reduced-motion users and browsers without WebGL get a short logo fade instead.
