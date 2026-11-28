import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Intro } from './components/Intro';
import { Header } from './components/Header';
import { Name } from './components/Name';
import { Portrait } from './components/Portrait';
import { SelectedWork } from './components/SelectedWork';
import { intro, stack } from './content';
import { ease, INTRO_HOLD } from './lib/motion';

export default function App() {
  const reduce = useReducedMotion() ?? false;
  // `ready` starts the hero entrance as the curtain lifts; with reduced
  // motion there is no curtain and everything is shown at once.
  const [ready, setReady] = useState(reduce);
  const [introDone, setIntroDone] = useState(reduce);

  useEffect(() => {
    if (reduce) {
      setReady(true);
      setIntroDone(true);
      return;
    }
    const t = window.setTimeout(() => setReady(true), INTRO_HOLD * 1000);
    return () => window.clearTimeout(t);
  }, [reduce]);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { delay, duration: 0.9, ease: ease.out },
  });

  return (
    <>
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}

      <div className="flex min-h-svh flex-col">
        <Header ready={ready} />

        <main className="mx-auto w-full max-w-page flex-1 overflow-x-clip px-4 sm:px-8 lg:px-12">
          <section
            aria-labelledby="hero-name"
            className="grid gap-x-10 pb-16 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-14"
          >
            {/* Mobile order: name, portrait, text. Desktop: text left, portrait right. */}
            <div className="lg:col-span-8">
              <motion.p className="flex items-center gap-3 text-eyebrow uppercase text-ink-soft" {...fadeUp(0.2)}>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sage" />
                Full Stack Developer · Backend Developer
              </motion.p>

              <div className="mt-6 lg:mt-8">
                <Name ready={ready} />
              </div>
            </div>

            <div className="mt-14 flex justify-center pb-12 lg:col-span-4 lg:row-span-2 lg:mt-0 lg:justify-end lg:pt-10">
              <Portrait ready={ready} />
            </div>

            <div className="lg:col-span-8">
              <motion.p
                className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-soft lg:mt-12 lg:text-xl"
                {...fadeUp(0.7)}
              >
                {intro}
              </motion.p>

              <motion.dl
                className="mt-10 grid max-w-[40rem] grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4"
                {...fadeUp(0.85)}
              >
                {stack.map(({ group, items }) => (
                  <div key={group}>
                    <dt className="text-eyebrow uppercase text-rose">{group}</dt>
                    <dd className="mt-2 text-sm leading-6 text-ink">
                      <ul>
                        {items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>
          </section>

          <SelectedWork ready={ready} />
        </main>
      </div>
    </>
  );
}
