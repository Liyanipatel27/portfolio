import { useCallback, useEffect, useMemo, useState } from 'react';
import { INTRO, RETURN } from './motion';
import { introSeen, markIntroSeen } from './session';
import type { Timeline } from '../particles/engine';

/** 0 glow · 1 name · 2 PORTFOLIO · 3 portrait · 4 hero UI · 5 done */
export type Phase = 0 | 1 | 2 | 3 | 4 | 5;
export type IntroMode = 'full' | 'return' | 'still';

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Runs the opening sequence once per browser session. A returning visitor in
 * the same session gets a short version; reduced-motion users get the final
 * state at once.
 */
export function useIntro() {
  const [mode] = useState<IntroMode>(() =>
    prefersReducedMotion() ? 'still' : introSeen() ? 'return' : 'full',
  );
  const sched = mode === 'full' ? INTRO : RETURN;
  const [phase, setPhase] = useState<Phase>(mode === 'still' ? 5 : 0);
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    if (mode === 'still') return;
    if (mode === 'full') {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }
    const marks = [sched.name, sched.portfolio, sched.portrait, sched.hero, sched.done];
    const ids = marks.map((t, i) =>
      window.setTimeout(() => setPhase((p) => Math.max(p, i + 1) as Phase), t * 1000),
    );
    return () => ids.forEach(clearTimeout);
  }, [mode, sched]);

  // Lock scrolling only while the intro is playing.
  const locked = phase < 5;
  useEffect(() => {
    const el = document.documentElement;
    el.style.overflow = locked ? 'hidden' : '';
    if (!locked) markIntroSeen();
    return () => {
      el.style.overflow = '';
    };
  }, [locked]);

  const skip = useCallback(() => {
    setSkipped(true);
    setPhase((p) => Math.max(p, 4) as Phase);
    window.setTimeout(() => setPhase(5), 500);
  }, []);

  const timeline: Timeline = useMemo(
    () => ({
      appearAt: sched.name,
      formAt: sched.portrait,
      formDur: mode === 'full' ? 1.5 : 1.1,
      starsAt: sched.portrait,
      // The photo fades in as the particles finish landing.
      photoAt: sched.portrait + (mode === 'full' ? 1.6 : 0.8),
    }),
    [mode, sched],
  );

  return { mode, phase, skip, skipped, timeline };
}
