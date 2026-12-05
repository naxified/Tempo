const PREFIX = "tempo1:";

/** Read a saved value. Returns null when nothing is saved or storage is blocked. */
export function load<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** Save a value. Fails quietly in private windows where storage is blocked. */
export function save<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // storage blocked, the value simply won't survive a reload
  }
}
