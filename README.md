# Liyani Patel · Portfolio

A dark, cinematic developer portfolio: a glowing point, a metallic 3D name,
a giant silver PORTFOLIO and a portrait formed from particles of light,
followed by About, Skills, Services, Projects, Experience, Components and
Contact.

React 18 · TypeScript · Vite 7 · Tailwind CSS 3 · Framer Motion 11 · WebGL
(hand-written, no Three.js) · Lucide icons.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ on http://localhost:4173
```

The intro plays once per browser session. To see it again, open a new tab
or window, or clear `lp-intro-seen` from session storage.

## Customise the content

Everything personal is in **`src/content.ts`**:

| What | Field |
|---|---|
| Name, role line, intro paragraph | `profile` |
| Email / GitHub / LinkedIn (Contact buttons) | `profile.email`, `profile.github`, `profile.linkedin` |
| Skills | `skills` |
| Services | `services` |
| Projects | `projects` (each has optional `stack`, `contribution`, `challenges`, `image`, `liveUrl`, `githubUrl`) |
| Experience | `experience` (optional `period`, e.g. `'Jan 2025 – Present'`) |
| Education | `education` |
| Certificates | `certificates` |
| "Components" cards | `components` |
| Navigation labels | `nav` |

Empty optional fields are not rendered, so you never ship a placeholder.

**Contact:** GitHub and LinkedIn are set. Add `profile.email` to show an
Email button too.

## Replace the portrait

The hero uses `src/assets/liyani-portrait.jpg`, a particle-styled portrait on
black. Particles are sampled from it and fly in to form it; then the image
itself fades in underneath (`photo: true`) and the particles settle into a
light sparkle on top.

To use a different image:

1. Put it in `src/assets/`.
2. In `src/content.ts`, change the import at the top:
   `import portrait from './assets/your-image.jpg';`
3. Set `portraitConfig.silhouette`:
   - `null` if the image is on a black background (like the current one);
   - `softOval` (import it from `./particles/silhouette`) for an ordinary photo;
   - or a hand-fitted function like `liyaniSilhouette`, which matches the
     original photo `src/assets/liyani.jpg`.
4. Set `photo: false` if you want particles only, with no photo underneath.

Nothing else needs to change. The particles and the photo share one layout
(`portraitLayout` in `src/particles/engine.ts`), so they always line up.

## How the intro works

| Time | Phase | Where |
|---|---|---|
| 0.0 s | Glowing point on black | `Hero.tsx` › `Glow` |
| 0.8 s | Metallic name assembles from scattered 3D letters | `Hero.tsx` › `IntroName` |
| 2.4 s | Name breaks away, PORTFOLIO rises | `Hero.tsx` › `PortfolioWord` |
| 3.6 s | Particles fly in and form the portrait; starfield and bokeh fade in | `particles/engine.ts` |
| 5.2 s | The photo fades in under the particles; particles settle to a sparkle | `ParticlePortrait.tsx` |
| 5.4 s | Navigation, role line, buttons | `Nav.tsx`, `Hero.tsx` |
| 6.4 s | Page unlocked | `lib/useIntro.ts` |

Timings live in `src/lib/motion.ts` (`INTRO`).

### Particle engine (`src/particles/`)

- `sampler.ts` samples the image on a grid (300 columns on desktop, 200 on
  phones), sharpens it, drops the background (silhouette mask, or black when
  there is no silhouette), and turns brightness into particle brightness.
- `engine.ts` uploads all particles once. Movement (fly-in, breathing,
  pointer repulsion, scroll parallax, twinkle) runs in the vertex shader, so
  each frame is one draw call.
- It pauses when the tab is hidden or the hero is off screen, frees GPU
  resources on unmount, and falls back to a dimmed monochrome photo when
  WebGL is unavailable.

## Accessibility

- Real text everywhere: one `h1`, `h2` per section, `nav` with
  `aria-current`, and a skip link.
- The intro is decorative (`aria-hidden`). The page content is in the DOM
  from the start, and "Skip intro" is a real button.
- `prefers-reduced-motion`: no intro, a still portrait, no parallax.
- Contrast: all body text passes WCAG AA, most at AAA (see `design/spec.md`).
- Mobile menu: focus moves into it, Escape closes it, and focus returns to
  the button.

## Project layout

```
src/
  content.ts              all personal content
  App.tsx                 page composition
  components/
    Hero.tsx              intro + hero
    Nav.tsx               fixed nav, active section, mobile menu
    ParticlePortrait.tsx  canvas lifecycle
    Reveal.tsx            scroll reveals + section heading
    sections/             About, Skills, Services, Projects, Experience, Certificates, Expertise (Components), Contact
  particles/              sampler, silhouette masks, WebGL engine
  lib/                    motion tokens, intro state, session flag
design/spec.md            tokens, contrast, design-check justifications
docs/decisions.md         decision log
_archive/light-hero-v1/   earlier light design (not built)
```
# portfolio
