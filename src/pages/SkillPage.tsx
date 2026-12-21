import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CornerDownRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { StatusLabel } from '../components/StatusLabel.tsx';
import { DownloadButton } from '../components/DownloadButton.tsx';
import { OutputPreview } from '../components/OutputPreview.tsx';
import { Disclosure } from '../components/Disclosure.tsx';
import { Markdown } from '../components/Markdown.tsx';
import { InlineMd } from '../components/InlineMd.tsx';
import { SkillGrid } from '../components/SkillGrid.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { useDoc } from '../hooks/useDoc.ts';
import { getSkill, getCollection, collectionSkills, collectionPath, site, upload, rank, loadSkillDetail, roleNamesFor } from '../utilities/catalog.ts';
import { asset } from '../utilities/paths.ts';
import { formatBytes, sentenceCase } from '../utilities/format.ts';
import type { Skill } from '../utilities/types.ts';

function Glance({ skill }: { skill: Skill }) {
  const rows: [string, string | undefined][] = [
    ['You need', skill.min_information.join('; ')],
    ['Runs in', skill.runtime?.primary ?? 'Microsoft 365 Copilot Chat'],
    ['Licence', skill.runtime?.licence],
    ['Connectors', skill.runtime?.connectors_required === 'None' ? 'None required' : skill.runtime?.connectors_required],
    ['Schedule', skill.schedule?.schedulable ? (/^yes/i.test(skill.schedule.schedulable) ? 'Can run on a schedule' : skill.schedule.schedulable === 'Optional' ? 'Optional' : 'On demand') : undefined],
  ];
  return (
    <aside aria-label="At a glance" className="rounded-[var(--radius-card)] border border-line bg-white p-6">
      <h2 className="t-meta font-semibold text-ink">At a glance</h2>
      <dl className="mt-3 divide-y divide-line">
        {rows
          .filter(([, v]) => v)
          .map(([k, v]) => (
            <div key={k} className="grid grid-cols-[96px_1fr] gap-3 py-2.5 text-[14px]">
              <dt className="text-muted">{k}</dt>
              <dd className="text-ink/90">{v}</dd>
            </div>
          ))}
      </dl>
    </aside>
  );
}

function QuickStartDoc({ url }: { url: string }) {
  const doc = useDoc(url);
  if (doc.status !== 'ready') return <p>{doc.status === 'loading' ? 'Loading…' : 'Not available in this build.'}</p>;
  return <Markdown>{doc.text}</Markdown>;
}

function Levels({ skill }: { skill: Skill }) {
  const levels = [
    { n: 1, title: 'Start now', text: skill.data_levels?.level_1 ?? 'Describe the situation or use the built-in sample.' },
    { n: 2, title: 'Bring your data', text: skill.data_levels?.level_2 ?? 'Add spreadsheets, documents or meeting transcripts.' },
    { n: 3, title: 'Connect your systems', text: skill.data_levels?.level_3 ?? 'Optionally enrich with authorized enterprise information.' },
  ];
  return (
    <ol className="grid gap-4 sm:grid-cols-3">
      {levels.map((l) => (
        <li key={l.n} className="rounded-xl border border-line bg-white p-4">
          <p className="t-meta text-muted">Level {l.n}{l.n === 3 ? ' · optional' : ''}</p>
          <p className="mt-1 font-semibold text-ink">{l.title}</p>
          <p className="mt-1 text-[14px] leading-relaxed text-subtle">{l.text.replace(/^[^:]+:\s*/, '')}</p>
        </li>
      ))}
    </ol>
  );
}

export function SkillPage() {
  const { slug } = useParams();
  const summary = getSkill(slug);
  const [skill, setSkill] = useState<Skill | null>(null);
  usePageMeta(summary?.name ?? 'Skill not found', summary?.description);
  useEffect(() => {
    let live = true;
    setSkill(null);
    if (slug) loadSkillDetail(slug).then((d) => live && setSkill(d));
    return () => {
      live = false;
    };
  }, [slug]);
  if (!summary) return <NotFoundPage what="skill" />;
  if (!skill || skill.slug !== slug) return <div className="container-page min-h-[70vh] py-16" aria-busy="true" />;

  const col = getCollection(skill.collection_id);
  const available = !!skill.download;
  const ask = skill.first_run ?? skill.sample_invocation ?? skill.example_invocations[0];
  const related = col ? collectionSkills(col).filter((s) => s.slug !== skill.slug).sort(rank).slice(0, 3) : [];
  const nba = skill.preview?.next_best_actions ?? [];
  const qs = skill.quick_start;

  const crumbs = (
    <div className="container-page pt-8 sm:pt-10">
      <Breadcrumbs items={[{ label: 'Explore', to: '/skills' }, ...(col ? [{ label: col.name, to: collectionPath(col) }] : []), { label: skill.name }]} />
    </div>
  );

  // Coming soon: name, one-line description, roles and industries only.
  if (!available) {
    const roleNames = roleNamesFor(skill.id);
    return (
      <article>
        {crumbs}
        <header className="container-page pb-16 pt-8 lg:pb-20 lg:pt-10">
          <div className="max-w-3xl">
            <StatusLabel availability={skill.availability} />
            <h1 className="t-detail mt-4 text-ink">{skill.name}</h1>
            <p className="mt-5 text-[17px] leading-relaxed text-subtle sm:text-lg">{skill.description}</p>
            <dl className="mt-8 space-y-3 text-[15px]">
              {(roleNames.length > 0 || skill.roles.length > 0) && (
                <div>
                  <dt className="t-meta font-semibold text-ink">For</dt>
                  <dd className="mt-1 text-subtle">{(roleNames.length ? roleNames : skill.roles).join(' · ')}</dd>
                </div>
              )}
              {skill.industries.length > 0 && (
                <div>
                  <dt className="t-meta font-semibold text-ink">Industries</dt>
                  <dd className="mt-1 text-subtle">{skill.industries.join(' · ')}</dd>
                </div>
              )}
            </dl>
            <div className="mt-8 rounded-xl border border-dashed border-line-strong bg-white/60 p-5" data-testid="planned-notice">
              <p className="font-medium text-ink">Coming soon — not yet available to download.</p>
              <Link to="/skills?availability=ready" className="link mt-2 inline-flex min-h-11 items-center gap-1.5">
                See skills you can use today <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </header>
        {related.length > 0 && col && (
          <section className="border-t border-line py-12 lg:py-16" aria-labelledby="related-title">
            <div className="container-page">
              <h2 id="related-title" className="mb-6 text-xl font-semibold tracking-tight text-ink">
                More in {col.name}
              </h2>
              <SkillGrid skills={related} />
            </div>
          </section>
        )}
      </article>
    );
  }

  return (
    <article>
      {crumbs}

      <header className="container-page grid gap-10 pb-12 pt-8 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-10">
        <div className="lg:col-span-7">
          <StatusLabel availability={skill.availability} />
          <h1 className="t-detail mt-4 text-ink">{skill.name}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-subtle sm:text-lg">{skill.business_outcome}</p>

          <div className="mt-8" data-testid="skill-actions">
            <DownloadButton skill={summary} size="lg" />
            {ask && (
              <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-ink" data-testid="then-just-ask">
                <span className="font-semibold">Then just ask:</span> “{ask}”
              </p>
            )}
            <p className="t-meta mt-2 text-muted">No files needed to start — the skill carries a fictional sample. Add your own notes, exports or files whenever you're ready.</p>
          </div>
        </div>
        <div className="lg:col-span-5 lg:pt-10">
          <Glance skill={skill} />
        </div>
      </header>

      <section id="example" className="border-t border-line bg-white/50 py-12 lg:py-16" aria-labelledby="example-title">
        <div className="container-page">
          <div className="mb-8 max-w-3xl">
            <h2 id="example-title" className="t-section text-ink">
              What you get
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-subtle">{sentenceCase(skill.expected_outputs.join(' · '))}.</p>
          </div>
          {skill.preview ? (
            <OutputPreview skill={skill} />
          ) : (
            <p className="text-subtle">An example output will be published with this skill.</p>
          )}
        </div>
      </section>

      {nba.length > 0 && (
        <section className="py-12 lg:py-16" aria-labelledby="next-title" data-testid="next-best-actions">
          <div className="container-page grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="next-title" className="t-section text-ink">
                What you can do next
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-subtle">
                Every answer ends with three next best actions. Select one in Copilot, or paste it into the same chat. Everything is a draft — nothing is sent.
              </p>
            </div>
            <ol className="divide-y divide-line border-y border-line lg:col-span-8">
              {nba.map((a, i) => (
                <li key={i} className="flex items-start gap-4 py-5">
                  <CornerDownRight className="mt-1 size-4 flex-none text-accent" aria-hidden="true" />
                  <span className="text-[17px] leading-snug tracking-[-0.01em] text-ink">{a}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="container-page pb-16 pt-4 lg:pb-24" aria-labelledby="details-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="details-title" className="t-meta font-semibold uppercase tracking-[0.12em] text-muted lg:col-span-4">
            Details
          </h2>
          <div className="border-t border-line lg:col-span-8">
            {(qs?.what_it_does || qs?.when_to_use || skill.audience) && (
              <Disclosure title="What it does and when to use it">
                {qs?.what_it_does && (
                  <p>
                    <InlineMd text={qs.what_it_does} />
                  </p>
                )}
                {qs?.when_to_use && (
                  <p className="mt-3">
                    <span className="font-medium text-ink">When to use it: </span>
                    <InlineMd text={qs.when_to_use} />
                  </p>
                )}
                {skill.audience && (
                  <p className="mt-3">
                    <span className="font-medium text-ink">For: </span>
                    {skill.audience}
                  </p>
                )}
                {skill.example_invocations.length > 0 && (
                  <>
                    <p className="mt-4 font-medium text-ink">Other ways to ask</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {skill.example_invocations.map((e) => (
                        <li key={e}>“{e}”</li>
                      ))}
                    </ul>
                  </>
                )}
              </Disclosure>
            )}

            <Disclosure title="What you need" meta="Nothing to start; more data sharpens it">
              <Levels skill={skill} />
              <p className="mt-4">
                <span className="font-medium text-ink">Minimum: </span>
                {skill.min_information.join('; ')}
              </p>
              {skill.optional_enrichment.length > 0 && (
                <p className="mt-2">
                  <span className="font-medium text-ink">Optional enrichment: </span>
                  {skill.optional_enrichment.join(', ')}
                </p>
              )}
            </Disclosure>

            {qs && qs.advantages.length > 0 && (
              <Disclosure title="Why this is a skill, not a prompt">
                <ul className="space-y-3">
                  {qs.advantages.map((a) => (
                    <li key={a.title + a.text}>
                      {a.title && <span className="font-medium text-ink">{a.title}. </span>}
                      <InlineMd text={a.text} />
                    </li>
                  ))}
                </ul>
              </Disclosure>
            )}

            {available && (
              <Disclosure title="How to add it to Copilot" meta="About 2 minutes" id="install">
                <ol className="list-decimal space-y-2 pl-5">
                  {site.install.steps.map((s) => (
                    <li key={s}>
                      <InlineMd text={s} />
                    </li>
                  ))}
                </ol>
                {upload.homeLayout && (
                  <p className="mt-4 rounded-lg bg-[#f4f5f8] px-4 py-3 text-[14px]">
                    <InlineMd text={upload.homeLayout} />
                  </p>
                )}
                {site.install.troubleshooting && site.install.troubleshooting.length > 0 && (
                  <>
                    <p className="mt-5 font-medium text-ink">If the skill doesn't appear</p>
                    <ul className="mt-2 space-y-2">
                      {site.install.troubleshooting.map((t) => (
                        <li key={t.see}>
                          <span className="text-ink">{t.see}:</span> <InlineMd text={t.fix} />
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </Disclosure>
            )}

            {skill.schedule && (
              <Disclosure title="Run it on a schedule" meta={skill.schedule.schedulable}>
                {skill.schedule.recommended && <p>{skill.schedule.recommended}</p>}
                {skill.schedule.data_source && (
                  <p className="mt-2">
                    <span className="font-medium text-ink">Reads from: </span>
                    {skill.schedule.data_source}
                  </p>
                )}
                {/^(yes|optional)/i.test(skill.schedule.schedulable ?? '') && (
                  <p className="mt-2">You can schedule this in Copilot. Check the output of the first scheduled run before you rely on it.</p>
                )}
                {skill.runtime?.scheduling && <p className="t-meta mt-3 text-muted">{skill.runtime.scheduling}</p>}
              </Disclosure>
            )}

            <Disclosure title="Requirements and compatibility">
              <dl className="space-y-2">
                {skill.runtime?.licence && (
                  <div>
                    <dt className="inline font-medium text-ink">Licence: </dt>
                    <dd className="inline">{skill.runtime.licence}</dd>
                  </div>
                )}
                {skill.runtime?.not_supported?.length ? (
                  <div>
                    <dt className="inline font-medium text-ink">Not supported: </dt>
                    <dd className="inline">{skill.runtime.not_supported.join('; ')}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="inline font-medium text-ink">Connectors: </dt>
                  <dd className="inline">{skill.runtime?.connectors_required ?? '—'}</dd>
                </div>
                {skill.runtime?.code_execution && (
                  <div>
                    <dt className="inline font-medium text-ink">Code execution: </dt>
                    <dd className="inline">{skill.runtime.code_execution}</dd>
                  </div>
                )}
              </dl>
            </Disclosure>

            {available && skill.download && (
              <Disclosure title="Version and package" meta={skill.version ? `Version ${skill.version}` : undefined}>
                <dl className="space-y-1.5">
                  <div>
                    <dt className="inline font-medium text-ink">File: </dt>
                    <dd className="inline">
                      {skill.download.file} · {formatBytes(skill.download.bytes)} · {skill.download.files.length || '—'} files
                    </dd>
                  </div>
                  <div className="break-all">
                    <dt className="inline font-medium text-ink">SHA-256: </dt>
                    <dd className="inline font-mono text-[12.5px]">{skill.download.sha256}</dd>
                  </div>
                </dl>
                {skill.samples && (
                  <p className="mt-4">
                    The fictional sample files are inside the skill. To look at them on their own:{' '}
                    <a className="link-quiet" href={asset(skill.samples.zip.url)} download={skill.samples.zip.file} data-testid="samples-download">
                      sample files ({formatBytes(skill.samples.zip.bytes)} ZIP)
                    </a>
                  </p>
                )}
              </Disclosure>
            )}

            {skill.known_limitations.length > 0 && (
              <Disclosure title="Known limitations">
                <ul className="list-disc space-y-1.5 pl-5">
                  {skill.known_limitations.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </Disclosure>
            )}

            {qs && (
              <Disclosure title="Full quick-start guide">
                <QuickStartDoc url={qs.url} />
                <a className="link-quiet t-meta mt-4 inline-flex min-h-11 items-center" href={asset(qs.url)} download>
                  Download quick-start (.md)
                </a>
              </Disclosure>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && col && (
        <section className="border-t border-line py-12 lg:py-16" aria-labelledby="related-title">
          <div className="container-page">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 id="related-title" className="text-xl font-semibold tracking-tight text-ink">
                More in {col.name}
              </h2>
              <Link to={collectionPath(col)} className="link inline-flex min-h-11 items-center gap-1.5 text-[15px]">
                View collection <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <SkillGrid skills={related} />
          </div>
        </section>
      )}
    </article>
  );
}
