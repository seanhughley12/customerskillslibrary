import { Link } from 'react-router-dom';
import { Disclosure } from '../components/Disclosure.tsx';
import { Markdown } from '../components/Markdown.tsx';
import { InlineMd } from '../components/InlineMd.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { useDoc } from '../hooks/useDoc.ts';
import { site, skills, upload } from '../utilities/catalog.ts';
import { asset } from '../utilities/paths.ts';

function Doc({ id }: { id: string }) {
  const g = site.guides.find((x) => x.id === id);
  const doc = useDoc(g?.url);
  if (!g) return <p>Not available in this build.</p>;
  if (doc.status !== 'ready') return <p className="t-meta">Loading…</p>;
  return (
    <>
      <Markdown>{doc.text}</Markdown>
      <a className="link-quiet t-meta mt-4 inline-flex min-h-11 items-center" href={asset(g.url)} download>
        Download (.md)
      </a>
    </>
  );
}

export function QuickStartPage() {
  usePageMeta('Quick start', 'Add a skill to Microsoft 365 Copilot Chat in about two minutes.');
  const ready = skills.filter((s) => s.download);
  const ins = site.install;
  return (
    <div className="container-page pb-20 pt-12 sm:pt-16">
      <header className="max-w-3xl">
        <p className="t-eyebrow text-muted">Quick start</p>
        <h1 className="t-hero mt-4 text-ink !text-[clamp(2.25rem,1.4rem+3.4vw,4rem)]">Your first skill in about two minutes.</h1>
        <p className="mt-5 text-lg leading-relaxed text-subtle">Download a skill, upload it once in Copilot ({upload.path}), then ask for the outcome. Start with the fictional sample — no data needed.</p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="steps-title">
          <h2 id="steps-title" className="text-xl font-semibold tracking-tight text-ink">
            Add a skill
          </h2>
          <ol className="mt-5 space-y-5" data-testid="install-steps">
            {ins.steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="tabular grid size-8 flex-none place-items-center rounded-full border border-line-strong text-[13px] font-semibold text-ink" aria-hidden="true">
                  {i + 1}
                </span>
                <p className="pt-1 text-[15.5px] leading-relaxed text-subtle">
                  <InlineMd text={s} />
                </p>
              </li>
            ))}
          </ol>
          {ins.status_note && <p className="t-meta mt-6 text-muted">Status of these steps: {ins.status_note}</p>}
        </section>

        <aside className="lg:col-span-5" aria-labelledby="before-title">
          <div className="rounded-[var(--radius-card)] border border-line bg-white p-6">
            <h2 id="before-title" className="text-[15px] font-semibold text-ink">
              Before you start
            </h2>
            <ul className="mt-3 divide-y divide-line">
              {ins.before_you_start.map((b) => (
                <li key={b.need} className="py-3 text-[14px]">
                  <p className="font-medium text-ink">{b.need}</p>
                  <p className="mt-0.5 text-subtle">{b.why}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-16 border-t border-line pt-12" aria-labelledby="first-title">
        <h2 id="first-title" className="text-xl font-semibold tracking-tight text-ink">
          First run: just ask
        </h2>
        <p className="mt-2 text-[15px] text-subtle">Start a new chat and say this. The sample is fictional, so it is safe to try.</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ready.map((s) => (
            <li key={s.slug} className="rounded-[var(--radius-card)] border border-line bg-white p-5">
              <Link to={`/skills/${s.slug}`} className="font-semibold text-ink hover:text-accent-strong">
                {s.name}
              </Link>
              <p className="mt-2 text-[15px] leading-relaxed text-subtle">“{s.first_run ?? s.sample_invocation}”</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-t border-line" aria-label="More help">
        {upload.homeLayout && (
          <Disclosure title="My Copilot looks different">
            <InlineMd text={upload.homeLayout} />
          </Disclosure>
        )}
        <Disclosure title="Full install guide" meta="Schedules, updates, troubleshooting">
          <Doc id="guides--install-guide" />
        </Disclosure>
        <Disclosure title="Compatibility and licensing" id="compatibility">
          <Doc id="guides--compatibility-and-licensing" />
        </Disclosure>
      </section>
    </div>
  );
}
