import { motion } from 'framer-motion';
import { duration, ease, INTRO_HOLD } from '../lib/motion';

type Props = { onDone: () => void };

/**
 * Opening curtain: the name rises on ink, a hairline draws across, then the
 * curtain lifts to uncover the page. Purely decorative, so hidden from
 * assistive tech; the real h1 lives in the hero.
 */
export function Intro({ onDone }: Props) {
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-ink px-4 py-6 text-paper sm:px-8 lg:px-12 lg:py-10"
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ delay: INTRO_HOLD, duration: duration.curtain, ease: ease.inOut }}
      onAnimationComplete={onDone}
    >
      <div className="flex justify-between text-eyebrow uppercase text-stone-muted">
        <span>Portfolio</span>
        <span>Full Stack Developer</span>
      </div>

      <div className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] tracking-[-0.03em]">
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.15, duration: duration.letter, ease: ease.out }}
          >
            Liyani
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span
            className="block italic text-rose-soft"
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3, duration: duration.letter, ease: ease.out }}
          >
            Patel
          </motion.span>
        </span>
      </div>

      <motion.div
        className="h-px origin-left bg-stone"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.2, duration: INTRO_HOLD - 0.2, ease: ease.inOut }}
      />
    </motion.div>
  );
}
