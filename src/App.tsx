import { MotionConfig } from 'framer-motion';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Services } from './components/sections/Services';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Certificates } from './components/sections/Certificates';
import { Expertise } from './components/sections/Expertise';
import { Contact } from './components/sections/Contact';
import { profile } from './content';
import { useIntro } from './lib/useIntro';

export default function App() {
  const { mode, phase, skip, skipped, timeline } = useIntro();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only z-50 rounded bg-text px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav visible={phase >= 4} />
      <main>
        <Hero phase={phase} mode={mode} skipped={skipped} timeline={timeline} onSkip={skip} />
        <div className="relative bg-bg">
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Certificates />
          <Expertise />
          <Contact />
        </div>
      </main>
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-page flex-col gap-4 px-4 py-10 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>Built with React, TypeScript and WebGL</p>
          <a href="#home" className="label hover:text-text">
            Back to top
          </a>
        </div>
      </footer>
    </MotionConfig>
  );
}
