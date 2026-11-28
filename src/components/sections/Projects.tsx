import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { Reveal, SectionHeading } from '../Reveal';
import { projects, type Project } from '../../content';

/**
 * Drawn covers used until real screenshots are added. They show the shape of
 * each product and are not presented as screenshots.
 */
function Cover({ kind }: { kind: Project['cover'] }) {
  const stroke = 'rgba(221,231,245,0.55)';
  const faint = 'rgba(221,231,245,0.14)';
  if (kind === 'lms') {
    // Course outline (chapters and modules) beside a coding-lab terminal.
    const modules = [0, 1, 2, 3, 4];
    return (
      <svg viewBox="0 0 400 250" className="h-full w-full" aria-hidden="true">
        <rect x="40" y="44" width="132" height="168" rx="10" fill="none" stroke={faint} />
        <line x1="56" y1="66" x2="128" y2="66" stroke={stroke} strokeWidth="2" />
        {modules.map((m) => (
          <g key={m}>
            <circle cx="62" cy={94 + m * 24} r="5" fill={m < 3 ? 'rgba(221,231,245,0.6)' : 'none'} stroke={m < 3 ? stroke : faint} />
            <line x1="76" y1={94 + m * 24} x2={m % 2 ? 140 : 152} y2={94 + m * 24} stroke={m < 3 ? stroke : faint} />
          </g>
        ))}
        <rect x="192" y="44" width="168" height="168" rx="10" fill="rgba(221,231,245,0.03)" stroke={stroke} />
        <line x1="192" y1="68" x2="360" y2="68" stroke={faint} />
        {[0, 1, 2].map((d) => (
          <circle key={d} cx={206 + d * 12} cy="56" r="3" fill="none" stroke={faint} />
        ))}
        <path d="M208 92 l10 8 l-10 8" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="226" y1="108" x2="300" y2="108" stroke={stroke} />
        <line x1="208" y1="128" x2="330" y2="128" stroke={faint} />
        <line x1="208" y1="146" x2="286" y2="146" stroke={faint} />
        <line x1="208" y1="164" x2="316" y2="164" stroke={faint} />
        <rect x="208" y="184" width="8" height="12" fill="#DDE7F5" />
      </svg>
    );
  }
  return null;
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const flip = i % 2 === 1;
  const shots = p.screenshots ?? [];
  const [shot, setShot] = useState(0);
  const current = shots[shot];

  return (
    <li className="grid items-center gap-8 border-t border-white/10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
      <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div
          ref={ref}
          className="group relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-white/10 bg-bg-2"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(157,183,216,0.12),transparent_60%)]" />
          {current ? (
            <div className="absolute inset-0 flex items-center justify-center p-[7%] pt-[12%]">
              <motion.img
                key={current.src}
                src={current.src}
                alt={current.alt}
                loading="lazy"
                initial={shot === 0 ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="max-h-full max-w-full rounded-lg object-contain shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)] ring-1 ring-white/10"
              />
            </div>
          ) : (
          <motion.div style={{ y }} className="absolute inset-[-8%] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            {p.image ? (
              <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              p.cover && <Cover kind={p.cover} />
            )}
          </motion.div>
          )}
          <span className="label absolute left-4 top-4 z-10 rounded-full border border-white/10 bg-bg/85 px-3 py-1.5">{p.kind}</span>
          {!current && (
            <span className="metal absolute bottom-4 right-6 font-display text-6xl font-extrabold tracking-tight opacity-80 md:text-7xl">
              0{i + 1}
            </span>
          )}
        </div>
        {shots.length > 1 && (
          <div role="group" aria-label={`${p.name} screenshots`} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {shots.map((s, k) => (
              <button
                key={s.src}
                type="button"
                aria-pressed={k === shot}
                onClick={() => setShot(k)}
                className={`group/t overflow-hidden rounded-xl border text-left transition-colors duration-300 ${
                  k === shot ? 'border-white/50 bg-card' : 'border-white/10 bg-bg-2 hover:border-white/30'
                }`}
              >
                <span className="block aspect-[16/9] overflow-hidden">
                  <img
                    src={s.src}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
                      k === shot ? 'opacity-100' : 'opacity-50 group-hover/t:opacity-80'
                    }`}
                  />
                </span>
                <span className={`block truncate px-3 py-2 text-xs ${k === shot ? 'text-text' : 'text-text-muted'}`}>
                  {s.label}
                </span>
              </button>
            ))}
          </div>
        )}
      </Reveal>

      <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <h3 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{p.name}</h3>
        <p className="mt-5 text-lg leading-relaxed text-text-muted">{p.description}</p>

        <ul aria-label={`${p.name} scope`} className="mt-6 flex flex-wrap gap-2">
          {p.scope.map((s) => (
            <li key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs text-text-muted">
              {s}
            </li>
          ))}
        </ul>

        {p.stack && p.stack.length > 0 && (
          <p className="mt-6 text-sm text-text">
            <span className="label mr-3">Stack</span>
            {p.stack.join(' · ')}
          </p>
        )}
        {p.contribution && (
          <div className="mt-6">
            <h4 className="label">My contribution</h4>
            <p className="mt-2 leading-relaxed text-text">{p.contribution}</p>
          </div>
        )}
        {p.challenges && p.challenges.length > 0 && (
          <div className="mt-6">
            <h4 className="label">Key challenges</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-text">
              {p.challenges.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        )}
        {(p.liveUrl || p.githubUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-outline">
                Live project <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn-outline">
                <Github aria-hidden="true" className="h-4 w-4" /> GitHub
              </a>
            )}
          </div>
        )}
      </Reveal>
    </li>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <SectionHeading id="projects-title" index="04" label="Selected work" title="Projects" />
      <ol className="mt-12">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} p={p} i={i} />
        ))}
      </ol>
    </section>
  );
}
