import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHeading } from '../Reveal';
import { contactLinks, profile } from '../../content';

export function Contact() {
  const links = contactLinks();
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <SectionHeading id="contact-title" index="08" label="Contact" title="Let's talk" />
      <Reveal delay={0.1} className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-12">
        <p className="max-w-xl text-lg leading-relaxed text-text-muted md:col-span-6 md:text-xl">
          Have a role or a project that needs a solid backend and a clean interface on top? I'd be glad to hear about it.
        </p>
        <div className="flex flex-wrap items-start gap-3 md:col-span-6 md:justify-end">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="btn-outline group"
              {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {l.label}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
          {links.length === 0 && import.meta.env.DEV && (
            <p className="rounded-xl border border-dashed border-white/25 p-4 text-sm text-text-muted">
              Development note (not shown in production): add <code>email</code>, <code>github</code> or{' '}
              <code>linkedin</code> for {profile.firstName} in <code>src/content.ts</code> to show contact buttons here.
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
