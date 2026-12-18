import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs({ items, tone = 'light' }: { items: { label: string; to?: string }[]; tone?: 'light' | 'onDark' }) {
  const dark = tone === 'onDark';
  return (
    <nav aria-label="Breadcrumb" className={`t-meta ${dark ? 'text-white/70' : 'text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((it, i) => (
          <li key={i} className="inline-flex items-center gap-1.5">
            {i > 0 && <ChevronRight className={`size-3.5 ${dark ? 'text-white/40' : 'text-line-strong'}`} aria-hidden="true" />}
            {it.to ? (
              <Link to={it.to} className={`inline-flex min-h-8 items-center ${dark ? 'hover:text-white' : 'hover:text-ink'}`}>
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? 'text-white' : 'text-subtle'}>
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
