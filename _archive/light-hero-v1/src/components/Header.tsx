import { motion } from 'framer-motion';
import { ease } from '../lib/motion';

export function Header({ ready }: { ready: boolean }) {
  return (
    <motion.header
      className="mx-auto flex w-full max-w-page items-center justify-between gap-6 border-b border-ink/15 px-4 py-5 sm:px-8 lg:px-12"
      initial={{ opacity: 0, y: -8 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: 0.5, duration: 0.8, ease: ease.out }}
    >
      <p className="font-display text-lg italic leading-none">Liyani Patel</p>
      <p className="hidden text-eyebrow uppercase text-ink-soft md:block">
        Full Stack Developer at Yiion Systems
      </p>
      <p className="text-eyebrow uppercase text-ink-soft">Portfolio</p>
    </motion.header>
  );
}
