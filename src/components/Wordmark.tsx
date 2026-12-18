import { Link } from 'react-router-dom';

/** Original, understated text wordmark with a small two-square mark. */
export function Wordmark({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const ink = tone === 'dark' ? 'text-ink' : 'text-white';
  return (
    <Link to="/" className={`inline-flex min-h-11 items-center gap-2.5 ${ink}`} aria-label="The Skills Exchange — home">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" className="flex-none">
        <rect x="1.5" y="1.5" width="11" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <rect x="9.5" y="9.5" width="11" height="11" rx="3" fill="#4F46E5" />
      </svg>
      <span className="text-[15px] font-semibold tracking-[-0.015em]">
        <span className={tone === 'dark' ? 'text-muted font-medium' : 'text-white/70 font-medium'}>The </span>
        Skills Exchange
      </span>
    </Link>
  );
}
