import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { ease } from '../lib/motion';
import { projects } from '../content';

export function SelectedWork({ ready }: { ready: boolean }) {
  return (
    <section aria-labelledby="work-heading" className="border-t border-ink/15 py-10 lg:py-12">
      <h2 id="work-heading" className="flex items-center gap-2 text-eyebrow uppercase text-ink-soft">
        <ArrowDownRight aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
        Selected work
      </h2>
      <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
        {projects.map((p, i) => (
          <motion.li
            key={p.name}
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1 + i * 0.12, duration: 0.9, ease: ease.out }}
          >
            <div className="flex items-baseline gap-4 border-b border-ink/15 pb-4">
              <span className="font-display text-sm italic text-rose">0{i + 1}</span>
              <h3 className="font-display text-2xl tracking-tight lg:text-[1.75rem]">{p.name}</h3>
            </div>
            <p className="mt-4 max-w-[26rem] leading-relaxed text-ink-soft">{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${p.name} scope`}>
              {p.scope.map((s) => (
                <li key={s} className="rounded-full border border-ink/20 px-3 py-1 text-xs text-ink-soft">
                  {s}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
