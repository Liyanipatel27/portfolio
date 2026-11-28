import { Reveal, SectionHeading } from '../Reveal';
import { services } from '../../content';

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section">
      <SectionHeading id="services-title" index="03" label="What I do" title="Services" />
      <ul className="mt-16 grid gap-4 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal
            key={s.title}
            as="li"
            delay={(i % 2) * 0.1}
            className="flex flex-col justify-between gap-12 rounded-[1.5rem] border border-white/10 bg-bg-2 p-7 transition-colors duration-500 hover:border-white/30 hover:bg-card sm:p-9"
          >
            <span className="font-display text-sm font-semibold text-text-muted">0{i + 1}</span>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{s.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-text-muted">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
