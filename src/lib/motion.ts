// Shared motion tokens so every element moves with the same character.
export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.76, 0, 0.24, 1] as const,
  expo: [0.16, 1, 0.3, 1] as const,
};

/**
 * The opening sequence, in seconds, following the reference timing:
 *  0.0  black screen, a single glowing point
 *  0.8  metallic name assembles from scattered 3D letters
 *  2.4  the name breaks away; PORTFOLIO rises
 *  3.6  particles fly in and form the portrait
 *  5.4  navigation, role and actions arrive
 *  6.4  intro finished, page unlocked
 */
export const INTRO = {
  name: 0.8,
  portfolio: 2.4,
  portrait: 3.6,
  hero: 5.4,
  done: 6.4,
} as const;

/** Shorter sequence for a returning visitor in the same browser session. */
export const RETURN = {
  name: 0,
  portfolio: 0,
  portrait: 0.15,
  hero: 0.5,
  done: 0.6,
} as const;
