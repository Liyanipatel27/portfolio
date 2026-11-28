import { Braces, Database, KeyRound, LayoutTemplate, ShieldCheck, Workflow } from 'lucide-react';
import { Reveal, SectionHeading } from '../Reveal';
import { components } from '../../content';

const icons = {
  api: Braces,
  key: KeyRound,
  shield: ShieldCheck,
  db: Database,
  flow: Workflow,
  ui: LayoutTemplate,
};

/** "Components": the building blocks of the systems Liyani works on. */
export function Expertise() {
  return (
    <section id="components" aria-labelledby="components-title" className="section">
      <SectionHeading id="components-title" index="07" label="Technical expertise" title="Components" />
      <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
        {components.map((c, i) => {
          const Icon = icons[c.icon];
          return (
            <Reveal
              as="li"
              key={c.title}
              delay={(i % 3) * 0.08}
              className="group bg-bg-2 p-7 transition-colors duration-500 hover:bg-card sm:p-9"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-particle transition-colors duration-500 group-hover:border-white/40">
                <Icon aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
              </span>
              <h3 className="mt-10 font-display text-xl font-bold tracking-tight md:text-2xl">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-text-muted">{c.body}</p>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
