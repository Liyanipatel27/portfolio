/**
 * A silhouette tells the sampler how much of each point of the photo belongs
 * to the person (1) rather than the background (0). u and v run 0..1 from the
 * photo's top-left corner.
 */
export type Silhouette = (u: number, v: number) => number;

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Soft-edged ellipse: 1 inside, fading to 0 across `feather`. */
function ellipse(u: number, v: number, cx: number, cy: number, rx: number, ry: number, feather = 0.18) {
  const d = Math.hypot((u - cx) / rx, (v - cy) / ry);
  return clamp01((1 - d) / feather);
}

/** Generic fallback for any head-and-shoulders photo. */
export const softOval: Silhouette = (u, v) => ellipse(u, v, 0.5, 0.55, 0.46, 0.6, 0.35);

/**
 * Hand-fitted to src/assets/liyani.jpg (371 x 455): head, ponytail on her
 * left shoulder, neck, and shoulders widening into the torso. If the photo is
 * replaced, switch to `softOval` or write a new one.
 */
export const liyaniSilhouette: Silhouette = (u, v) => {
  const head = ellipse(u, v, 0.52, 0.205, 0.158, 0.175, 0.12);
  const ponytail = ellipse(u, v, 0.655, 0.6, 0.058, 0.34, 0.25);
  const neck = ellipse(u, v, 0.5, 0.4, 0.085, 0.07, 0.3);

  // Torso: half-width grows through the shoulders, then holds.
  let torso = 0;
  if (v > 0.37) {
    const t = clamp01((v - 0.39) / 0.1);
    const halfWidth = 0.12 + t * 0.245;
    const edge = clamp01((halfWidth - Math.abs(u - 0.505)) / 0.03);
    const top = clamp01((v - 0.37) / 0.03);
    torso = edge * top;
  }
  return Math.max(head, ponytail, neck, torso);
};
