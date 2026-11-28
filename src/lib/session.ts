const KEY = 'lp-intro-seen';

/** True when the full intro already played in this browser session. */
export function introSeen(): boolean {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch {
    // Storage blocked (private mode): the intro just plays again next time.
  }
}
