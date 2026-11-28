import { useEffect, useRef, useState } from 'react';
import { ParticleEngine, portraitLayout, type Timeline } from '../particles/engine';
import { samplePortrait } from '../particles/sampler';
import type { Silhouette } from '../particles/silhouette';

type Props = {
  src: string;
  alt: string;
  silhouette: Silhouette | null;
  /**
   * Fade the photo itself in under the particles once they have formed, so
   * the face reads at full detail while the particles stay as sparkle.
   */
  photo: boolean;
  /** Sequence to play once the engine is ready (seconds from mount). */
  timeline: Timeline;
  /** Set true to bring the portrait in immediately (intro skipped). */
  skip: boolean;
  /** Reduced motion: render one finished frame, no animation. */
  still: boolean;
};

type Box = { top: string; height: string };

/** CSS box for the photo, matching the particle layout in the shader. */
function photoBox(width: number, height: number, ratio: number): Box {
  const { scale, offsetY } = portraitLayout(width / height, ratio);
  const h = scale * 50; // % of the canvas height
  const centre = (1 - offsetY) * 50; // % from the top
  return { top: `${centre - h / 2}%`, height: `${h}%` };
}

/**
 * Canvas that fills its (relative) parent. Pauses when the tab is hidden or
 * the hero is off screen; falls back to a dimmed photo when WebGL is not
 * available.
 */
export function ParticlePortrait({ src, alt, silhouette, photo, timeline, skip, still }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const mountedAt = useRef(performance.now());
  const [fallback, setFallback] = useState(false);
  const [box, setBox] = useState<Box | null>(null);
  const [photoOn, setPhotoOn] = useState(still);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    const small = window.matchMedia('(max-width: 767px)').matches;
    samplePortrait(src, { cols: small ? 200 : 300, silhouette })
      .then((points) => {
        if (disposed) return;
        const engine = ParticleEngine.create(canvas, points, small ? 260 : 650);
        if (!engine) {
          setFallback(true);
          return;
        }
        engineRef.current = engine;
        engine.still = still;
        engine.photo = photo;

        const fit = () => {
          const r = canvas.getBoundingClientRect();
          if (!r.width || !r.height) return;
          engine.resize(r.width, r.height);
          setBox(photoBox(r.width, r.height, points.ratio));
        };
        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(canvas);

        // Keep the original schedule even though sampling took a moment.
        const lag = (performance.now() - mountedAt.current) / 1000;
        engine.play({
          appearAt: timeline.appearAt - lag,
          formAt: timeline.formAt - lag,
          formDur: timeline.formDur,
          starsAt: timeline.starsAt - lag,
          photoAt: timeline.photoAt - lag,
        });
        const photoTimer = window.setTimeout(() => setPhotoOn(true), Math.max(0, timeline.photoAt - lag) * 1000);

        let onScreen = true;
        const sync = () => (onScreen && !document.hidden ? engine.start() : engine.stop());
        const io = new IntersectionObserver(([e]) => {
          onScreen = e.isIntersecting;
          sync();
        });
        io.observe(canvas);
        document.addEventListener('visibilitychange', sync);

        const fine = window.matchMedia('(pointer: fine)').matches;
        const onMove = (e: PointerEvent) => engine.pointer(e.clientX, e.clientY, canvas.getBoundingClientRect());
        const onLeave = () => engine.pointerLeave();
        const parent = canvas.parentElement;
        if (fine && !still && parent) {
          parent.addEventListener('pointermove', onMove, { passive: true });
          parent.addEventListener('pointerleave', onLeave);
        }

        // Scroll: the portrait lags behind the page and dims as the hero
        // leaves. The photo layer gets the same offset and fade.
        const onScroll = () => {
          const h = canvas.clientHeight || 1;
          const p = Math.min(window.scrollY / h, 1);
          engine.scroll = still ? 0 : -p * 0.7;
          engine.fade = 1 - p * 0.65;
          const layer = photoRef.current;
          if (layer) {
            layer.style.transform = `translate3d(0, ${(-engine.scroll * h) / 2}px, 0)`;
            layer.style.setProperty('--scroll-fade', String(engine.fade));
          }
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        sync();
        cleanup = () => {
          window.clearTimeout(photoTimer);
          ro.disconnect();
          io.disconnect();
          document.removeEventListener('visibilitychange', sync);
          window.removeEventListener('scroll', onScroll);
          parent?.removeEventListener('pointermove', onMove);
          parent?.removeEventListener('pointerleave', onLeave);
          engine.dispose();
          engineRef.current = null;
        };
      })
      .catch(() => !disposed && setFallback(true));

    return () => {
      disposed = true;
      cleanup();
    };
    // The engine is built once per photo; timeline changes go through `skip`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, silhouette, still, photo]);

  useEffect(() => {
    if (!skip) return;
    engineRef.current?.formNow(0.9);
    const t = window.setTimeout(() => setPhotoOn(true), 700);
    return () => window.clearTimeout(t);
  }, [skip]);

  if (fallback) {
    return (
      <img
        src={src}
        alt={alt}
        className="absolute left-1/2 top-1/2 h-[85%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-60"
        style={{ maskImage: 'radial-gradient(ellipse at center, #000 45%, transparent 75%)' }}
      />
    );
  }

  return (
    <>
      {photo && box && (
        <div ref={photoRef} aria-hidden="true" className="pointer-events-none absolute inset-0 will-change-transform">
          <img
            src={src}
            alt=""
            decoding="async"
            className="absolute left-1/2 w-auto max-w-none -translate-x-1/2 transition-opacity duration-[1400ms] ease-out"
            style={{
              top: box.top,
              height: box.height,
              opacity: photoOn ? 'var(--scroll-fade, 1)' : 0,
              // Soft edges so the photo dissolves into the black like the reference.
              maskImage: 'radial-gradient(ellipse 66% 52% at 50% 48%, #000 70%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 66% 52% at 50% 48%, #000 70%, transparent 100%)',
            }}
          />
        </div>
      )}
      <canvas ref={canvasRef} role="img" aria-label={alt} className="absolute inset-0 h-full w-full" />
    </>
  );
}
