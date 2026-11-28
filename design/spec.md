# Design spec: Liyani Patel portfolio

## Direction

A dark, cinematic developer portfolio. It follows the brief built from the
reference reel (`_code_and_chill_`, "Developer portfolio intro animation"):
a glowing point on black, a metallic 3D name assembling, a giant silver
PORTFOLIO, a particle portrait behind it, then a minimal hero, with an
"Intro" About section after it.

The reel itself could not be viewed (Instagram does not serve the video to a
logged-out client). Timings and effects come from the written breakdown in
the brief, not from the frames.

## Tokens (tailwind.config.js)

| Token | Value | Use |
|---|---|---|
| bg | #030303 | page |
| bg-2 | #080808 | raised panels |
| card | #111111 | About card, hover |
| text | #F5F5F5 | primary text |
| text-muted | #A0A0A0 | secondary text |
| metal hi / lo | #FFFFFF / #68717C | metallic gradient ends |
| particle / particle-blue | #DDE7F5 / #9DB7D8 | particles, accents |

Type: Sora (display, 600–800), Inter (body), Fraunces italic (the italic
"Developer" in the role line only).

## Contrast (measured with tools/design/contrast.py)

| Pair | Ratio | Result |
|---|---|---|
| #F5F5F5 on #030303 | 18.92 | AAA |
| #A0A0A0 on #030303 | 7.89 | AAA |
| #A0A0A0 on #111111 | 7.22 | AAA |
| #A0A0A0 on #080808 | 7.66 | AAA |
| #68717C on #030303 | 4.17 | large text only: used solely as the lower stop of the metal gradient on headings ≥ 40 px |

## check_design.py findings, justified

28 "tells", all deliberate:

- **Gradient text on headings (index.css `.metal`).** The brief requires it:
  "silver-white metallic gradient, light at the top into dark graphite".
- **Glow shadow (Hero.tsx, the opening point).** The brief requires a glowing
  white point and radial light at 0.0–0.8 s. It is visible for under 1.5 s.
- **Hard-coded colours.**
  - The six metal gradient stops and the extrusion shadows in `index.css` are
    one recipe. They live together in `.metal` / `.metal-depth`.
  - `particles/engine.ts` passes #DDE7F5 / #9DB7D8 to a GLSL shader. Shaders
    cannot read CSS tokens. The values match the `particle` tokens.
  - SVG strokes in the project covers and the vignette gradients use rgba
    versions of the same tokens, because Tailwind colour utilities cannot
    express alpha inside SVG attributes or arbitrary gradients.
  - `#000` in ParticlePortrait is a CSS mask colour (fully opaque), not a
    visible colour.

## Motion

- Intro: 6.4 s, once per browser session (sessionStorage). A returning
  visitor gets a ~0.6 s version. "Skip intro" is always available while it
  plays.
- `prefers-reduced-motion`: no intro, a still particle portrait, no parallax.
  Framer's `MotionConfig reducedMotion="user"` turns transforms off.
- Easing tokens in `src/lib/motion.ts`.
