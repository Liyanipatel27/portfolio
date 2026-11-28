import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { nav, profile } from '../content';
import { ease } from '../lib/motion';

/** Which section is in the middle of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = nav.map((n) => n.id);

export function Nav({ visible }: { visible: boolean }) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, focus the first link, close on Escape.
  useEffect(() => {
    if (!open) return;
    const el = document.documentElement;
    el.style.overflow = 'hidden';
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      el.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      menuButton.current?.focus();
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[opacity,visibility,background-color,border-color] duration-700 ${
        visible ? 'visible opacity-100' : 'invisible opacity-0'
      } ${scrolled ? 'border-b border-white/10 bg-bg/90' : 'border-b border-transparent'}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-nav max-w-page items-center justify-between px-4 sm:px-8 lg:px-12">
        <a href="#home" className="font-display text-sm font-semibold uppercase tracking-[0.2em]">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={`relative text-label font-medium uppercase transition-colors duration-300 hover:text-text ${
                  active === n.id ? 'text-text' : 'text-text-muted'
                }`}
              >
                {n.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-text transition-transform duration-500 ${
                    active === n.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={menuButton}
          type="button"
          className="label -mr-2 px-2 py-2 text-text md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-nav z-40 border-t border-white/10 bg-bg px-4 pt-10 sm:px-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col gap-2">
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: ease.out }}
                >
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === n.id ? 'true' : undefined}
                    className={`block py-2 font-display text-4xl font-bold uppercase tracking-tight ${
                      active === n.id ? 'text-text' : 'text-text-muted'
                    }`}
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
