import { Reveal, SectionHeading } from '../Reveal';
import { education, experience } from '../../content';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <SectionHeading id="experience-title" index="05" label="Work & education" title="Experience" />

      <h3 className="label mt-12">Work</h3>
      <ol className="mt-4">
        {experience.map((e) => (
          <Reveal as="li" key={e.role + e.company} className="grid gap-6 border-t border-white/10 py-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-3xl font-bold tracking-tight md:text-4xl">{e.company}</p>
              <p className="mt-2 font-serif text-xl italic text-text-muted">{e.role}</p>
              {e.period && <p className="label mt-4">{e.period}</p>}
            </div>
            <ul className="space-y-4 md:col-span-7">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-4 text-lg leading-relaxed text-text">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-particle-blue" />
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>

      <h3 className="label mt-10">Education</h3>
      <ol className="mt-4">
        {education.map((ed) => (
          <Reveal as="li" key={ed.degree + ed.institution} className="grid gap-6 border-y border-white/10 py-10 md:grid-cols-12">
            <div className="md:col-span-12">
              <p className="flex flex-wrap items-baseline gap-x-4 gap-y-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
                {ed.institution}
                {ed.result && (
                  <span className="rounded-full border border-white/20 px-3 py-1 font-sans text-sm font-medium tracking-normal text-particle">
                    {ed.result}
                  </span>
                )}
              </p>
              <p className="mt-2 font-serif text-xl italic text-text-muted">{ed.degree}</p>
            </div>
            {ed.period && <p className="label md:col-span-12">{ed.period}</p>}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
