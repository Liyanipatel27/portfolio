import type { Silhouette } from './silhouette';

export type PortraitPoints = {
  /** x,y pairs. Height spans -0.5..0.5 (y up); width spans ±ratio/2. */
  targets: Float32Array;
  /** 0..1 brightness per point. */
  bright: Float32Array;
  count: number;
  /** width / height of the photo. */
  ratio: number;
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load portrait: ${src}`));
    img.src = src;
  });
}

/**
 * Turns a photo into particle targets by sampling it on a grid. Each cell
 * inside the silhouette becomes one point whose brightness follows the
 * photo's luminance (contrast-stretched), so the face reads as a halftone.
 */
export async function samplePortrait(
  src: string,
  { cols, silhouette }: { cols: number; silhouette: Silhouette | null },
): Promise<PortraitPoints> {
  const img = await loadImage(src);
  const ratio = img.naturalWidth / img.naturalHeight;
  const rows = Math.round(cols / ratio);

  const canvas = document.createElement('canvas');
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2D canvas unavailable');
  ctx.drawImage(img, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);

  const mask = new Float32Array(cols * rows);
  const lum = new Float32Array(cols * rows);
  const inside: number[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const m = silhouette ? silhouette((x + 0.5) / cols, (y + 0.5) / rows) : 1;
      mask[i] = m;
      const r = data[i * 4] / 255;
      const g = data[i * 4 + 1] / 255;
      const b = data[i * 4 + 2] / 255;
      lum[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      if (m > 0.5) inside.push(lum[i]);
    }
  }

  // Unsharp mask: sharpen local contrast so eyes, glasses and smile survive
  // the drop to a few thousand points.
  const sharp = new Float32Array(lum.length);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let sum = 0;
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          const yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= cols || yy >= rows) continue;
          sum += lum[yy * cols + xx];
          n++;
        }
      }
      const i = y * cols + x;
      sharp[i] = lum[i] + 1.4 * (lum[i] - sum / n);
    }
  }
  const raw = lum.slice();
  lum.set(sharp);
  inside.length = 0;
  for (let i = 0; i < lum.length; i++) if (mask[i] > 0.5) inside.push(lum[i]);

  // Stretch contrast between the 4th and 97th percentile of the subject.
  inside.sort((a, b) => a - b);
  const lo = inside[Math.floor(inside.length * 0.04)] ?? 0;
  const hi = inside[Math.floor(inside.length * 0.97)] ?? 1;
  const span = Math.max(hi - lo, 0.05);

  const targets: number[] = [];
  const bright: number[] = [];
  const jitter = 0.35 / rows;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const m = mask[i];
      if (m < 0.03) continue;
      const l = Math.min(Math.max((lum[i] - lo) / span, 0), 1);
      let b: number;
      if (silhouette) {
        // Dark areas (hair, shirt) keep a faint floor so the outline survives.
        b = (0.07 + 0.93 * Math.pow(l, 0.95)) * m;
      } else {
        // No silhouette means the photo sits on black: the black is empty
        // space, so only lit pixels become particles.
        if (raw[i] < 0.07) continue;
        b = 0.12 + 0.88 * Math.pow(l, 1.1);
      }
      if (b < 0.06) continue;
      targets.push(
        ((x + 0.5) / cols - 0.5) * ratio + (Math.random() - 0.5) * jitter,
        0.5 - (y + 0.5) / rows + (Math.random() - 0.5) * jitter,
      );
      bright.push(b);
    }
  }

  return { targets: new Float32Array(targets), bright: new Float32Array(bright), count: bright.length, ratio };
}
