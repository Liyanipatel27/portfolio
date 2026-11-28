import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Award, Maximize2, X } from 'lucide-react';
import { Reveal, SectionHeading } from '../Reveal';
import { certificates, type Certificate } from '../../content';

/** Full-size view of a certificate. Uses <dialog> for Escape, focus trap and backdrop. */
function Viewer({ cert, onClose }: { cert: Certificate | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (cert && !d.open) d.showModal();
    if (!cert && d.open) d.close();
  }, [cert]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={cert ? `${cert.title} certificate` : undefined}
      className="m-auto max-h-[92vh] w-[min(64rem,94vw)] rounded-[1.25rem] border border-white/15 bg-bg-2 p-0 text-text backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      {cert?.image && (
        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-4 px-1">
            <p className="truncate text-sm">
              <span className="font-medium">{cert.title}</span>
              <span className="text-text-muted"> · {cert.issuer}</span>
            </p>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 transition-colors hover:bg-white hover:text-bg"
            >
              <X aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </button>
          </div>
          <img
            src={cert.image}
            alt={`${cert.title} certificate issued by ${cert.issuer}`}
            className="max-h-[78vh] w-full rounded-lg bg-white object-contain"
          />
        </div>
      )}
    </dialog>
  );
}

export function Certificates() {
  const [open, setOpen] = useState<Certificate | null>(null);

  return (
    <section id="certificates" aria-labelledby="certificates-title" className="section">
      <SectionHeading id="certificates-title" index="06" label="Courses & awards" title="Certificates" />
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {certificates.map((c, i) => (
          <Reveal
            as="li"
            key={c.title}
            delay={i * 0.08}
            className="flex flex-col gap-8 rounded-[1.5rem] border border-white/10 bg-bg-2 p-5 transition-colors duration-500 hover:border-white/30 hover:bg-card sm:p-6"
          >
            {c.image ? (
              <button
                type="button"
                onClick={() => setOpen(c)}
                className="group relative block aspect-[1.414/1] overflow-hidden rounded-xl bg-white"
              >
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/0 transition-colors duration-300 group-hover:bg-black/45 group-focus-visible:bg-black/45">
                  <span className="flex items-center gap-2 rounded-full bg-bg/85 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" /> View
                  </span>
                </span>
                <span className="sr-only">View {c.title} certificate</span>
              </button>
            ) : (
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-particle">
                <Award aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} />
              </span>
            )}
            <div className="px-2">
              <p className="label">{c.date}</p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">{c.title}</h3>
              <p className="mt-2 font-medium text-text">{c.issuer}</p>
              <p className="mt-1 leading-relaxed text-text-muted">{c.detail}</p>
              {c.verifyUrl && (
                <a
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-particle underline-offset-4 hover:underline"
                >
                  Verify <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
      <Viewer cert={open} onClose={() => setOpen(null)} />
    </section>
  );
}
