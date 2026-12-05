/** The Tempo mark: a rounded square with one wave through it. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path d="M7.5 16 C 10.5 8.5, 13.5 8.5, 16 16 S 21.5 23.5, 24.5 16" fill="none" stroke="var(--mark-ink, #111)" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

/** Mark and wordmark in white, for the footer and the phone menu. */
export function LightLogo() {
  return (
    <span className="logo logo-light">
      <Mark />
      <span className="word">TEMPO</span>
    </span>
  );
}
