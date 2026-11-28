import { useMemo } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ParticlePortrait } from './ParticlePortrait';
import { portraitConfig, profile } from '../content';
import { ease } from '../lib/motion';
import type { IntroMode, Phase } from '../lib/useIntro';
import type { Timeline } from '../particles/engine';

type Props = { phase: Phase; mode: IntroMode; skipped: boolean; timeline: Timeline; onSkip: () => void };

/** Small deterministic random so the scatter is the same on every render. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const NAME = profile.name.toUpperCase();
const WORD = 'PORTFOLIO';

type Scatter = { x: number; y: number; z: number; rx: number; ry: number; rz: number };

/* ---------- Phase 0: the glowing point ---------- */
function Glow({ phase }: { phase: Phase }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0"
      initial={{ opacity: 0, scale: 0.2 }}
      animate={
        phase === 0
          ? { opacity: 1, scale: 1, transition: { duration: 0.8, ease: ease.out } }
          : { opacity: 0, scale: 2.6, transition: { duration: 0.7, ease: ease.out } }
      }
    >
      <span className="absolute -left-[9rem] -top-[9rem] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(221,231,245,0.22)_0%,rgba(157,183,216,0.07)_35%,transparent_70%)]" />
      <span className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] rounded-full bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.9),0_0_40px_12px_rgba(221,231,245,0.45)]" />
    </motion.div>
  );
}

/* ---------- Phase 1: metallic name assembles in 3D ---------- */
const nameVariants: Variants = {
  hidden: (s: Scatter) => ({
    opacity: 0,
    x: s.x,
    y: s.y,
    z: s.z,
    rotateX: s.rx,
    rotateY: s.ry,
    rotateZ: s.rz,
    scale: 0.35,
    filter: 'blur(10px)',
  }),
  assembled: (s: Scatter & { i: number }) => ({
    opacity: 1,
    x: 0,
    y: 0,
    z: 0,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { delay: 0.1 + s.i * 0.055, duration: 1.05, ease: ease.expo },
  }),
  gone: (s: Scatter & { i: number }) => ({
    opacity: 0,
    z: 420,
    y: -12,
    scale: 1.5,
    filter: 'blur(14px)',
    transition: { delay: Math.abs(s.i - NAME.length / 2) * 0.025, duration: 0.6, ease: ease.inOut },
  }),
};

function IntroName({ phase }: { phase: Phase }) {
  const scatter = useMemo(() => {
    const r = seeded(7);
    return NAME.split('').map((_, i) => ({
      i,
      x: (r() - 0.5) * 900,
      y: (r() - 0.5) * 420,
      z: -700 + r() * 500,
      rx: (r() - 0.5) * 220,
      ry: (r() - 0.5) * 260,
      rz: (r() - 0.5) * 90,
    }));
  }, []);
  const state = phase < 1 ? 'hidden' : phase < 2 ? 'assembled' : 'gone';

  if (phase >= 3) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      style={{ perspective: 900 }}
    >
      <div
        className="metal-depth flex max-w-full flex-wrap justify-center font-display text-[clamp(2.6rem,15vw,4.5rem)] font-bold leading-[1.05] tracking-[0.04em] md:text-[clamp(3rem,7.5vw,7rem)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {NAME.split('').map((ch, i) =>
          ch === ' ' ? (
            <span key={i} className="basis-full md:basis-auto md:w-[0.35em]" />
          ) : (
            <motion.span
              key={i}
              custom={scatter[i]}
              variants={nameVariants}
              initial="hidden"
              animate={state}
              className="metal inline-block will-change-transform"
            >
              {ch}
            </motion.span>
          ),
        )}
      </div>
    </div>
  );
}

/* ---------- Phase 2: PORTFOLIO ---------- */
const wordVariants: Variants = {
  hidden: { opacity: 0, y: '0.45em', rotateX: -80, filter: 'blur(14px)' },
  shown: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: { delay: 0.25 + i * 0.065, duration: 1.1, ease: ease.expo },
  }),
};

function PortfolioWord({ phase, instant }: { phase: Phase; instant: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="metal-depth flex flex-wrap justify-center whitespace-nowrap font-display text-[29cqw] font-extrabold leading-[0.84] tracking-[-0.045em] md:flex-nowrap md:text-[16.9cqw]"
      style={{ perspective: 1200 }}
    >
      {WORD.split('').map((ch, i) => (
        <span key={i} className="contents">
          <motion.span
            custom={i}
            variants={wordVariants}
            initial={instant ? 'shown' : 'hidden'}
            animate={phase >= 2 ? 'shown' : 'hidden'}
            className="metal inline-block origin-bottom"
          >
            {ch}
          </motion.span>
          {i === 3 && <span className="h-0 basis-full md:hidden" />}
        </span>
      ))}
    </span>
  );
}

/* ---------- The hero ---------- */
export function Hero({ phase, mode, skipped, timeline, onSkip }: Props) {
  const still = mode === 'still';
  const ui = phase >= 4;
  const rise = (delay: number) => ({
    initial: still ? false : { opacity: 0, y: 18 },
    animate: ui ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { delay, duration: 0.9, ease: ease.out },
  });

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-bg"
    >
      <ParticlePortrait
        src={portraitConfig.src}
        alt={portraitConfig.alt}
        silhouette={portraitConfig.silhouette}
        photo={portraitConfig.photo}
        timeline={timeline}
        skip={skipped}
        still={still}
      />
      {/* Cinematic vignette and a floor fade into the next section. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_45%,rgba(0,0,0,0)_0%,rgba(0,0,0,0.12)_45%,rgba(0,0,0,0.45)_75%,rgba(0,0,0,0.8)_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="relative z-10 mx-auto flex w-full max-w-page flex-1 flex-col justify-end px-4 pb-8 pt-nav sm:px-8 md:pb-12 lg:px-12">
        <div className="relative mb-auto mt-[34svh] md:mt-[40svh]">
          <Glow phase={phase} />
          <IntroName phase={phase} />
          <h1 id="hero-title" className="relative [container-type:inline-size]">
            <span className="sr-only">
              {profile.name}, {profile.roleBold} {profile.roleItalic}.{' '}
            </span>
            <PortfolioWord phase={phase} instant={still} />
          </h1>
        </div>

        <motion.div
          className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between"
          {...rise(0.1)}
        >
          <p className="font-display text-[1.75rem] leading-tight tracking-tight md:text-4xl lg:text-5xl">
            <span className="font-bold">{profile.roleBold}</span>{' '}
            <span className="font-serif font-light italic text-text-muted">{profile.roleItalic}</span>
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#about"
              aria-label="Scroll to About"
              className="group grid h-12 w-12 place-items-center rounded-full border border-white/25 transition-colors duration-300 hover:border-white hover:bg-white"
            >
              <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-bg" />
            </a>
            <a href="#contact" className="btn-outline group">
              Contact
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </div>

      {phase < 4 && (
        <button
          type="button"
          onClick={onSkip}
          className="label absolute bottom-6 right-4 z-20 rounded-full px-3 py-2 transition-colors hover:text-text sm:right-8 lg:right-12"
        >
          Skip intro
        </button>
      )}
    </section>
  );
}
