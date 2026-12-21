import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RoleIcon } from '../components/Icon.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { availabilityLine } from '../utilities/format.ts';
import { roles } from '../utilities/catalog.ts';

export function RolesPage() {
  usePageMeta('Roles', 'Copilot Chat skills grouped by the people who use them: executive, sales, finance, HR, operations, IT and more.');
  return (
    <div className="container-page pb-20 pt-10 sm:pt-14">
      <header className="max-w-3xl">
        <h1 className="t-section text-ink sm:text-[40px]">Roles</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-subtle">Start from the work you do. A skill can serve several roles, so you may see it in more than one place.</p>
      </header>
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {roles.map((r) => (
          <li key={r.slug}>
            <Link
              to={`/roles/${r.slug}`}
              className="group flex h-full min-h-[200px] flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-colors duration-200 hover:border-line-strong sm:p-7"
              data-testid="role-card"
            >
              <RoleIcon name={r.icon} className="size-6 text-ink/70 transition-colors group-hover:text-accent" />
              <h2 className="mt-5 text-[19px] font-semibold tracking-tight text-ink group-hover:text-accent-strong">{r.label}</h2>
              <p className="mt-1.5 text-[15px] leading-relaxed text-subtle">{r.audience}</p>
              <p className="t-meta mt-auto flex items-center justify-between gap-3 pt-5 text-muted">
                <span data-testid="role-counts">{availabilityLine(r.counts.ready, r.counts.planned)}</span>
                <ArrowRight className="size-4 text-ink/40 transition-colors group-hover:text-accent" aria-hidden="true" />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
