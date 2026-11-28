// Shared motion tokens so every element moves with the same character.
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.76, 0, 0.24, 1] as const,
};

export const duration = {
  letter: 0.9,
  reveal: 1.2,
  curtain: 0.9,
};

/** Seconds the intro stays on screen before the curtain lifts. */
export const INTRO_HOLD = 1.6;
