import { motion } from 'framer-motion';
import { Reveal, wordRise } from '../Reveal';
import { profile } from '../../content';

export function About() {
  const facts = [
    { k: 'Role', v: profile.roleLong },
    { k: 'Company', v: profile.company },
    { k: 'Focus', v: 'APIs, auth, data and workflows' },
  ];
  return (
    <section id="about" aria-labelledby="about-title" className="section grid gap-14 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-6">
        <Reveal>
          <p className="label">About me</p>
        </Reveal>
        <motion.h2
          id="about-title"
          className="metal-depth mt-6 overflow-hidden pb-[0.08em] font-display text-[clamp(5rem,22vw,17rem)] font-extrabold leading-[0.82] tracking-[-0.055em]"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.span className="metal inline-block" custom={0} variants={wordRise}>
            Intro
          </motion.span>
        </motion.h2>
      </div>

      <Reveal delay={0.15} className="lg:col-span-6">
        <div className="rounded-[1.75rem] border border-white/10 bg-card p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-10">
          <p className="text-lg leading-relaxed text-text md:text-xl">{profile.intro}</p>
          <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="label">{f.k}</dt>
                <dd className="mt-2 text-sm leading-6 text-text">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
