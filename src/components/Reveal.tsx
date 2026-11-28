import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ease } from '../lib/motion';

/** Fades and lifts its children into place the first time they scroll in. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}) {
  const C = as === 'li' ? motion.li : motion.div;
  return (
    <C
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay, duration: 0.9, ease: ease.out }}
    >
      {children}
    </C>
  );
}

/** Word rising out of its mask; `custom` is the word index. */
export const wordRise: Variants = {
  hidden: { y: '105%' },
  shown: (i: number) => ({ y: 0, transition: { delay: i * 0.08, duration: 1, ease: ease.expo } }),
};

type HeadingProps ={ id: string; index: string; label: string; title: string; className?: string };

/** Section label plus an oversized metallic heading revealed word by word. */
export function SectionHeading({ id, index, label, title, className = '' }: HeadingProps) {
  const words = title.split(' ');
  return (
    <div className={className}>
      <Reveal>
        <p className="label flex items-center gap-3">
          <span className="text-text">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-white/25" />
          {label}
        </p>
      </Reveal>
      {/* The trigger sits on the h2: the words start clipped by their masks,
          so they can never be "in view" themselves. */}
      <motion.h2
        id={id}
        className="metal-depth mt-6 font-display text-[clamp(2.5rem,11.2vw,11rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em]"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
            <motion.span
              className="metal inline-block"
              custom={i}
              variants={wordRise}
            >
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.h2>
    </div>
  );
}
