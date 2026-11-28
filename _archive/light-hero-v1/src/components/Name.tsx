import { motion } from 'framer-motion';
import { duration, ease } from '../lib/motion';

type LineProps = { word: string; ready: boolean; delay: number; italic?: boolean };

function Line({ word, ready, delay, italic = false }: LineProps) {
  return (
    <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
      {word.split('').map((letter, i) => (
        <motion.span
          key={i}
          className={italic ? 'name-letter name-letter--italic' : 'name-letter'}
          initial={{ y: '105%' }}
          animate={ready ? { y: 0 } : undefined}
          transition={{ delay: delay + i * 0.045, duration: duration.letter, ease: ease.out }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

/** The h1. Screen readers get the plain name; sighted users get split letters. */
export function Name({ ready }: { ready: boolean }) {
  return (
    <h1 id="hero-name" className="font-display text-name lg:text-name-lg">
      <span className="sr-only">Liyani Patel</span>
      <Line word="Liyani" ready={ready} delay={0.1} />
      <span className="block pl-[0.55em] italic text-rose">
        <Line word="Patel" ready={ready} delay={0.3} italic />
      </span>
    </h1>
  );
}
