import { Reveal, SectionHeading } from '../Reveal';
import { skills } from '../../content';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <SectionHeading id="skills-title" index="02" label="Skills & technologies" title="Stack" />
      <div className="mt-12 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal
            key={g.group}
            delay={i * 0.08}
            className="border-b border-white/10 py-8 sm:px-6 sm:[&:nth-child(odd)]:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:[&:not(:first-child)]:pl-6 lg:first:pl-0"
          >
            <h3 className="label">{g.group}</h3>
            <ul className="mt-5 space-y-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="font-display text-xl font-semibold tracking-tight text-text-muted transition-colors duration-300 hover:text-text md:text-2xl"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
