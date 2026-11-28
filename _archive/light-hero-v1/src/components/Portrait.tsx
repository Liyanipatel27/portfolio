import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import photo from '../assets/liyani.jpg';
import { duration, ease } from '../lib/motion';

// Native size of the source photo. It is shown at or below this width so it
// is never upscaled or stretched.
const PHOTO_W = 371;
const PHOTO_H = 455;

/** Slowly turning ring of text that sits on the frame's edge. */
function Badge({ still }: { still: boolean }) {
  const text = 'Full Stack · Backend · Developer · ';
  return (
    <div className="absolute -bottom-8 -left-6 h-28 w-28 sm:-left-10 sm:h-32 sm:w-32" aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-ink" />
      <motion.svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full"
        animate={still ? undefined : { rotate: 360 }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
      >
        <defs>
          <path id="ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-paper font-sans text-[10.5px] uppercase tracking-[0.22em]">
          <textPath href="#ring">{text}</textPath>
        </text>
      </motion.svg>
      <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-soft" />
    </div>
  );
}

/**
 * A hairline staircase climbing behind the frame, echoing the stone steps in
 * the photo. Filled treads in paper-deep with an ink edge so it reads as
 * steps, not as a box.
 */
function Steps() {
  const treads = 6;
  const w = 480;
  const h = 300;
  const sx = w / treads;
  const sy = h / treads;
  let d = `M0 ${h}`;
  for (let i = 0; i < treads; i++) {
    d += ` V${h - (i + 1) * sy} H${(i + 1) * sx}`;
  }
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className="pointer-events-none absolute -bottom-10 -right-6 w-[135%] sm:-right-12"
    >
      <path d={`${d} V${h} Z`} className="fill-paper-deep" />
      <path d={d} fill="none" className="stroke-ink/25" strokeWidth={1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Portrait({ ready }: { ready: boolean }) {
  const reduce = useReducedMotion() ?? false;

  // Gentle pointer parallax: the photo drifts a few pixels inside its frame.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const imgX = useTransform(sx, (v) => v * -10);
  const imgY = useTransform(sy, (v) => v * -10);
  const frameX = useTransform(sx, (v) => v * 6);
  const frameY = useTransform(sy, (v) => v * 6);

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduce, px, py]);

  return (
    <div className="relative w-[min(72vw,18rem)] sm:w-[19rem] xl:w-[21rem]">
      <Steps />
      <motion.figure className="relative" style={{ x: frameX, y: frameY }}>
        <motion.div
          className="relative overflow-hidden rounded-b-[1.25rem] rounded-t-full bg-paper-deep"
          style={{ aspectRatio: `${PHOTO_W} / ${PHOTO_H}` }}
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={ready ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
          transition={{ delay: 0.25, duration: duration.reveal, ease: ease.inOut }}
        >
          <motion.img
            src={photo}
            width={PHOTO_W}
            height={PHOTO_H}
            alt="Liyani Patel smiling, wearing glasses and a black floral shirt, standing in front of stone steps"
            className="absolute left-[-4%] top-[-4%] h-[108%] w-[108%] max-w-none object-cover object-[50%_30%]"
            style={{ x: imgX, y: imgY }}
            initial={{ scale: 1.18 }}
            animate={ready ? { scale: 1 } : undefined}
            transition={{ delay: 0.25, duration: duration.reveal + 0.4, ease: ease.out }}
            decoding="async"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={ready ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: 1.1, duration: 0.8, ease: ease.out }}
        >
          <Badge still={reduce} />
        </motion.div>
      </motion.figure>
    </div>
  );
}
