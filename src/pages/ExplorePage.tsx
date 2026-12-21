import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { SearchBox } from '../components/SearchBox.tsx';
import { SkillGrid } from '../components/SkillGrid.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { skills, roleCollections, industries, exampleSearches, rank, getCollection, site, roleNamesFor } from '../utilities/catalog.ts';
import { buildIndex, search } from '../utilities/search.ts';
import type { SkillSummary as Skill } from '../utilities/types.ts';
import { plural } from '../utilities/format.ts';

const INDEX = buildIndex(skills.map((s) => ({ ...s, role_names: roleNamesFor(s.id) })));

const INPUT_TYPES: { id: string; label: string }[] = [
  { id: 'description', label: 'A short description' },
  { id: 'notes', label: 'Notes, transcripts or email' },
  { id: 'figures', label: 'Figures or exports' },
  { id: 'documents', label: 'Documents' },
];

const AVAIL = [
  { id: '', label: 'All' },
  { id: 'ready', label: 'Available' },
  { id: 'planned', label: 'Coming soon' },
];

function inIndustry(s: Skill, slug: string) {
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return false;
  return s.collection_id === ind.collection_id || ind.universal.includes(s.slug);
}

function Chip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className="chip">
      {children}
    </button>
  );
}

export function ExplorePage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const fn = params.get('fn') ?? '';
  const ind = params.get('industry') ?? '';
  const avail = params.get('availability') ?? '';
  const input = params.get('input') ?? '';
  const sched = params.get('schedule') === '1';
  const [showFilters, setShowFilters] = useState(!!(fn || ind || input || sched));
  usePageMeta('Explore skills', 'Search ready-to-use Copilot Chat skills by outcome, role or industry.');

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const clearAll = () => setParams(q ? { q } : {}, { replace: true });

  const results = useMemo(() => {
    const base = q.trim() ? search(INDEX, q).map((h) => h.skill) : [...skills].sort(rank);
    return base.filter(
      (s) =>
        (!fn || getCollection(fn)?.id === s.collection_id) &&
        (!ind || inIndustry(s, ind)) &&
        (!avail || (avail === 'ready' ? !!s.download : !s.download)) &&
        (!input || s.input_types.includes(input)) &&
        (!sched || s.schedulable),
    );
  }, [q, fn, ind, avail, input, sched]);

  const activeFilters = [fn, ind, input, sched ? '1' : ''].filter(Boolean).length;
  const ready = results.filter((s) => s.download).length;

  return (
    <div className="container-page pb-20 pt-10 sm:pt-14">
      <header className="max-w-3xl">
        <h1 className="t-section text-ink sm:text-[40px]">Explore skills</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-subtle">
          Describe what you want to get done. {site.counts.available} skills are available to download today{site.counts.planned ? `; ${site.counts.planned} more are coming soon` : ''}.
        </p>
      </header>

      <div className="sticky top-16 z-30 -mx-5 mt-8 bg-canvas/95 px-5 pb-4 pt-2 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
        <SearchBox value={q} onChange={(v) => set('q', v)} autoFocus={false} />
      </div>

      {!q && (
        <div className="mt-1 flex flex-wrap gap-2" aria-label="Example searches">
          {exampleSearches.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => set('q', s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div role="group" aria-label="Availability" className="inline-flex rounded-lg bg-[#eceef2] p-0.5">
          {AVAIL.filter((a) => a.id !== 'planned' || site.counts.planned > 0).map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={avail === a.id}
              onClick={() => set('availability', a.id)}
              className={`min-h-10 rounded-md px-3 text-[14px] transition-colors duration-150 ${avail === a.id ? 'bg-white font-medium text-ink shadow-[0_1px_2px_rgba(15,23,42,0.08)]' : 'text-subtle hover:text-ink'}`}
            >
              {a.label}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-secondary" aria-expanded={showFilters} aria-controls="filters" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          Filters{activeFilters ? ` (${activeFilters})` : ''}
        </button>
      </div>

      {showFilters && (
        <div id="filters" className="fade-in grid gap-6 border-b border-line py-6 md:grid-cols-2 lg:grid-cols-4">
          <fieldset>
            <legend className="t-meta mb-2 font-semibold text-ink">Function</legend>
            <div className="flex flex-wrap gap-2">
              {roleCollections.map((c) => (
                <Chip key={c.id} pressed={fn === c.slug} onClick={() => set('fn', fn === c.slug ? '' : c.slug)}>
                  {c.name}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="t-meta mb-2 font-semibold text-ink">Industry</legend>
            <div className="flex flex-wrap gap-2">
              {industries.map((i) => (
                <Chip key={i.slug} pressed={ind === i.slug} onClick={() => set('industry', ind === i.slug ? '' : i.slug)}>
                  {i.short_name}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="t-meta mb-2 font-semibold text-ink">What you start with</legend>
            <div className="flex flex-wrap gap-2">
              {INPUT_TYPES.map((t) => (
                <Chip key={t.id} pressed={input === t.id} onClick={() => set('input', input === t.id ? '' : t.id)}>
                  {t.label}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="t-meta mb-2 font-semibold text-ink">Compatibility</legend>
            <div className="flex flex-wrap gap-2">
              <Chip pressed={sched} onClick={() => set('schedule', sched ? '' : '1')}>
                Runs on a schedule
              </Chip>
            </div>
            <p className="t-meta mt-3 text-muted">Every skill runs in Microsoft 365 Copilot Chat with a Copilot (Premium) licence and needs no connectors.</p>
          </fieldset>
          {activeFilters > 0 && (
            <div className="md:col-span-2 lg:col-span-4">
              <button type="button" className="link-quiet t-meta min-h-11" onClick={clearAll}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      )}

      <p className="t-meta mt-6 text-muted" aria-live="polite" data-testid="result-count">
        {plural(results.length, 'skill')}
        {results.length > 0 && ` · ${ready} available`}
        {q && ` for “${q}”`}
      </p>

      <div className="mt-4">
        {results.length ? (
          <div className="space-y-12">
            {ready > 0 && (
              <section aria-labelledby="ready-title">
                <h2 id="ready-title" className="mb-4 text-[15px] font-semibold text-ink">
                  Available <span className="font-normal text-muted">· {ready}</span>
                </h2>
                <SkillGrid skills={results.filter((s) => s.download)} />
              </section>
            )}
            {results.length > ready && (
              <section aria-labelledby="planned-title">
                <h2 id="planned-title" className="mb-1 text-[15px] font-semibold text-ink">
                  Coming soon <span className="font-normal text-muted">· {results.length - ready}</span>
                </h2>
                <p className="t-meta mb-4 text-muted">Not yet available to download.</p>
                <SkillGrid skills={results.filter((s) => !s.download)} />
              </section>
            )}
          </div>
        ) : (
          <div className="rounded-[var(--radius-card)] border border-dashed border-line-strong bg-white/60 px-6 py-12 text-center" data-testid="empty-state">
            <h2 className="text-xl font-semibold tracking-tight text-ink">No skills match{q ? ` “${q}”` : ' these filters'}.</h2>
            <p className="mx-auto mt-2 max-w-md text-subtle">Try describing the outcome in plain words, or start from one of these:</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {exampleSearches.slice(0, 4).map((s) => (
                <button key={s} type="button" className="chip" onClick={() => setParams({ q: s }, { replace: true })}>
                  {s}
                </button>
              ))}
            </div>
            <p className="t-meta mt-6 text-muted">
              Or browse by function:{' '}
              {roleCollections.slice(0, 4).map((c, i) => (
                <span key={c.id}>
                  {i > 0 && ' · '}
                  <Link className="link-quiet" to={`/collections/${c.slug}`}>
                    {c.name}
                  </Link>
                </span>
              ))}
              {(activeFilters > 0 || avail) && (
                <>
                  {' · '}
                  <button type="button" className="link-quiet" onClick={() => setParams({}, { replace: true })}>
                    Clear search and filters
                  </button>
                </>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
