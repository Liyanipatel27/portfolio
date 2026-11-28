import { Award } from 'lucide-react';
import { Reveal, SectionHeading } from '../Reveal';
import { certificates } from '../../content';

export function Certificates() {
  return (
    <section id="certificates" aria-labelledby="certificates-title" className="section">
      <SectionHeading id="certificates-title" index="06" label="Courses & awards" title="Certificates" />
      <ul className="mt-16 grid gap-4 md:grid-cols-3">
        {certificates.map((c, i) => (
          <Reveal
            as="li"
            key={c.title}
            delay={i * 0.08}
            className="flex flex-col justify-between gap-10 rounded-[1.5rem] border border-white/10 bg-bg-2 p-7 transition-colors duration-500 hover:border-white/30 hover:bg-card sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-particle">
                <Award aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
              </span>
              <span className="label">{c.date}</span>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-2 font-medium text-text">{c.issuer}</p>
              <p className="mt-1 leading-relaxed text-text-muted">{c.detail}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
