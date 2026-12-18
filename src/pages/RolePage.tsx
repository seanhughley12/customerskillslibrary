import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { SkillGrid } from '../components/SkillGrid.tsx';
import { CopyButton } from '../components/CopyButton.tsx';
import { RoleIcon } from '../components/Icon.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { getRole, roleSkills, roles } from '../utilities/catalog.ts';
import { shareUrl } from '../utilities/paths.ts';

export function RolePage() {
  const { slug } = useParams();
  const role = getRole(slug);
  usePageMeta(role?.label ?? 'Role', role ? `${role.line} ${role.audience}` : undefined);
  if (!role) return <NotFoundPage what="role" />;
  const list = roleSkills(role);
  const ready = list.filter((s) => s.download);
  const planned = list.filter((s) => !s.download);

  return (
    <div className="container-page pb-20 pt-8 sm:pt-10">
      <Breadcrumbs items={[{ label: 'Roles', to: '/roles' }, { label: role.label }]} />
      <header className="mt-8 grid gap-8 border-b border-line pb-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RoleIcon name={role.icon} className="size-6 text-ink/70" />
          <p className="t-eyebrow mt-4 text-muted">Role</p>
          <h1 className="t-detail mt-3 text-ink">{role.label}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-subtle">
            {role.line} For {role.audience.charAt(0).toLowerCase() + role.audience.slice(1)}
          </p>
          <p className="t-meta mt-4 text-muted" data-testid="role-page-counts">
            {ready.length} ready to download · {planned.length} planned
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:justify-end">
          <CopyButton text={shareUrl(`roles/${role.slug}`)} label="Copy link to this role" variant="quiet" className="-ml-3 lg:ml-0 lg:-mr-3" />
        </div>
      </header>
      <div className="mt-10 space-y-12">
        {ready.length > 0 && (
          <section aria-labelledby="ready-title">
            <h2 id="ready-title" className="mb-4 text-[15px] font-semibold text-ink">
              Ready to download <span className="font-normal text-muted">· {ready.length}</span>
            </h2>
            <SkillGrid skills={ready} />
          </section>
        )}
        {planned.length > 0 && (
          <section aria-labelledby="planned-title">
            <h2 id="planned-title" className="mb-1 text-[15px] font-semibold text-ink">
              Planned <span className="font-normal text-muted">· {planned.length}</span>
            </h2>
            <p className="t-meta mb-4 text-muted">On the library roadmap. You can see what each will do; none can be downloaded yet.</p>
            <SkillGrid skills={planned} />
          </section>
        )}
      </div>
      <nav aria-label="Other roles" className="mt-16 border-t border-line pt-8">
        <h2 className="t-meta font-semibold text-ink">Other roles</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {roles
            .filter((r) => r.slug !== role.slug)
            .map((r) => (
              <li key={r.slug}>
                <Link to={`/roles/${r.slug}`} className="chip">
                  {r.label}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </div>
  );
}
