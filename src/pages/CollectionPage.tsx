import { Link, Navigate, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { SkillGrid } from '../components/SkillGrid.tsx';
import { CopyButton } from '../components/CopyButton.tsx';
import { RoleIcon } from '../components/Icon.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { getCollection, collectionSkills, industryForCollection, functionForCollection, rank, roles } from '../utilities/catalog.ts';
import { availabilityLine } from '../utilities/format.ts';
import { shareUrl } from '../utilities/paths.ts';

export function CollectionPage() {
  const { slug } = useParams();
  const col = getCollection(slug);
  usePageMeta(col?.name ?? 'Collection', col?.description);
  if (!col) return <NotFoundPage what="collection" />;
  const ind = industryForCollection(col.id);
  if (ind) return <Navigate to={`/industries/${ind.slug}`} replace />;
  const fn = functionForCollection(col.id);
  const list = collectionSkills(col).sort(rank);

  return (
    <div className="container-page pb-20 pt-8 sm:pt-10">
      <Breadcrumbs items={[{ label: 'Explore', to: '/skills' }, { label: col.name }]} />
      <header className="mt-8 grid gap-8 border-b border-line pb-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {fn && <RoleIcon name={fn.icon} className="size-6 text-ink/70" />}
          <p className="t-eyebrow mt-4 text-muted">{fn ? 'Function' : 'Collection'}</p>
          <h1 className="t-detail mt-3 text-ink">{col.name}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-subtle">{col.description}</p>
          <p className="t-meta mt-4 text-muted" data-testid="collection-counts">
            {availabilityLine(col.counts.available, col.counts.planned)}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:justify-end">
          <CopyButton text={shareUrl(`collections/${col.slug}`)} label="Copy link to this collection" variant="quiet" className="-ml-3 lg:ml-0 lg:-mr-3" />
        </div>
      </header>
      <div className="mt-10">
        <SkillGrid skills={list} headingLevel={2} />
      </div>
      <nav aria-label="Other functions" className="mt-16 border-t border-line pt-8">
        <h2 className="t-meta font-semibold text-ink">Other functions</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {roles
            .filter((f) => f.collection_id && f.collection_id !== col.id)
            .map((f) => {
              const c = getCollection(f.collection_id ?? undefined);
              return c ? (
                <li key={f.slug}>
                  <FunctionLink slug={c.slug} label={f.label} />
                </li>
              ) : null;
            })}
        </ul>
      </nav>
    </div>
  );
}

function FunctionLink({ slug, label }: { slug: string; label: string }) {
  return (
    <Link to={`/collections/${slug}`} className="chip">
      {label}
    </Link>
  );
}
