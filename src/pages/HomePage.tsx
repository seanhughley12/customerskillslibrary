import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SearchBox } from '../components/SearchBox.tsx';
import { ResponsiveImage } from '../components/ResponsiveImage.tsx';
import { SectionHeader } from '../components/SectionHeader.tsx';
import { StatusLabel } from '../components/StatusLabel.tsx';
import { DownloadButton } from '../components/DownloadButton.tsx';
import { InlineMd } from '../components/InlineMd.tsx';
import { RoleIcon } from '../components/Icon.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import {
  site, industries, roles, featuredSlugs, exampleSearches, getSkill, collectionSkills, upload,
} from '../utilities/catalog.ts';
import type { SkillSummary as Skill } from '../utilities/types.ts';
import { plural } from '../utilities/format.ts';
import { industryCounts } from '../utilities/industry.ts';

function Hero() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const go = (query: string) => navigate(query.trim() ? `/skills?q=${encodeURIComponent(query.trim())}` : '/skills');
  return (
    <section className="container-page pt-2 sm:pt-4" aria-labelledby="hero-title">
      <div className="on-dark relative isolate overflow-hidden rounded-[var(--radius-image)] bg-navy text-white">
        <div className="absolute inset-0 -z-10">
          <ResponsiveImage name="hero" sizes="(min-width: 1280px) 1216px, 100vw" priority decorative position="70% 50%" className="h-full w-full opacity-90" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1220_0%,rgba(11,18,32,0.92)_34%,rgba(11,18,32,0.35)_70%,rgba(11,18,32,0.15)_100%)] max-md:bg-[linear-gradient(180deg,rgba(11,18,32,0.55)_0%,rgba(11,18,32,0.92)_55%,#0b1220_100%)]" />
        </div>
        <div className="grid px-5 pb-10 pt-14 sm:px-10 sm:pt-20 md:px-14 lg:grid-cols-12 lg:pb-16 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="t-eyebrow text-white/70">Built for the way you work</p>
            <h1 id="hero-title" className="t-hero mt-5 text-balance">
              Less prompting.
              <br />
              More doing.
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80 sm:text-lg">{site.supporting}</p>
            <div className="mt-8 max-w-xl">
              <SearchBox value={q} onChange={setQ} onSubmit={() => go(q)} tone="onDark" label="What would you like to accomplish?" />
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] text-white/65">
                <span className="sr-only">Try:</span>
                {exampleSearches.slice(0, 3).map((s) => (
                  <button key={s} type="button" onClick={() => go(s)} className="min-h-9 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white/70">
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/skills" className="btn btn-light">
                Explore Skills
              </Link>
              <Link to="/how-it-works" className="btn btn-ghost-light">
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowStrip() {
  const steps = [
    { n: '1', title: 'Find', text: 'Search by the outcome you want, your role or your industry.' },
    { n: '2', title: 'Download', text: 'One file per skill. Each one carries a fictional sample, so you can try it before using your own work.' },
    { n: '3', title: 'Upload once in Copilot, then just ask', text: `${upload.path}. After that, ask for the outcome in one sentence.` },
  ];
  return (
    <section aria-labelledby="how-title" className="container-page pb-4 pt-10 sm:pt-14">
      <h2 id="how-title" className="sr-only">
        How it works
      </h2>
      <ol className="grid gap-6 border-b border-line pb-10 sm:gap-8 md:grid-cols-3 md:pb-14">
        {steps.map((s) => (
          <li key={s.n} className="flex gap-4">
            <span className="tabular grid size-8 flex-none place-items-center rounded-full border border-line-strong text-[13px] font-semibold text-ink" aria-hidden="true">
              {s.n}
            </span>
            <div>
              <h3 className="text-[16px] font-semibold tracking-tight text-ink">
                <span className="sr-only">Step {s.n}: </span>
                {s.title}
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-subtle">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="t-meta mt-4 text-muted">No enterprise integration is needed to get started. Connecting your own systems is optional.</p>
    </section>
  );
}

function FeaturedRow({ skill }: { skill: Skill }) {
  const need = skill.min_information[0];
  return (
    <article className="grid gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12" data-testid="featured-skill">
      <div className="lg:col-span-5">
        <StatusLabel availability={skill.availability} />
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-[28px]">
          <Link to={`/skills/${skill.slug}`} className="hover:text-accent-strong">
            {skill.name}
          </Link>
        </h3>
        <p className="mt-3 text-base leading-relaxed text-subtle">{skill.description}</p>
        <dl className="t-meta mt-5 space-y-1.5 text-subtle">
          {need && (
            <div className="flex gap-2">
              <dt className="w-20 flex-none text-muted">You need</dt>
              <dd>{need}</dd>
            </div>
          )}
          <div className="flex gap-2">
            <dt className="w-20 flex-none text-muted">Runs in</dt>
            <dd>Microsoft 365 Copilot Chat · Copilot (Premium) licence · {!skill.connectors || skill.connectors === 'None' ? 'no connectors' : skill.connectors}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap items-start gap-x-6 gap-y-3">
          <DownloadButton skill={skill} />
          <Link to={`/skills/${skill.slug}`} className="link inline-flex min-h-11 items-center gap-1.5 text-[15px]">
            See what it produces <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      {skill.bottom_line && (
        <Link to={`/skills/${skill.slug}#example`} className="group block lg:col-span-7" aria-label={`Example output from ${skill.name}`}>
          <div className="h-full rounded-[var(--radius-card)] border border-line bg-white p-6 transition-colors duration-200 group-hover:border-line-strong sm:p-8">
            <p className="t-meta text-muted">From the example answer · fictional sample data</p>
            {skill.preview_prompt && (
              <p className="mt-4 ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-accent-soft px-4 py-2 text-[14px] text-ink">{skill.preview_prompt}</p>
            )}
            <p className="mt-5 text-[15.5px] leading-relaxed text-ink">
              <InlineMd text={`**Bottom line:** ${skill.bottom_line}`} />
            </p>
            <p className="t-meta mt-5 inline-flex items-center gap-1 text-accent">
              Open the full example <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </p>
          </div>
        </Link>
      )}
    </article>
  );
}

function Featured() {
  const featured = featuredSlugs.map((s) => getSkill(s)).filter((s): s is Skill => !!s);
  const ready = featured.filter((s) => s.download);
  const next = featured.filter((s) => !s.download);
  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container-page">
        <SectionHeader
          id="featured-title"
          eyebrow="Featured workflows"
          title="See the work before you download it."
          intro="Each skill ends in a finished piece of work — a decision brief, a tracker, a bridge that ties. Here is what they produce on fictional sample data."
          action={
            <Link to="/skills" className="link inline-flex min-h-11 items-center gap-1.5">
              All {site.counts.skills} skills <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        <div>
          {ready.map((s) => (
            <FeaturedRow key={s.slug} skill={s} />
          ))}
        </div>
        {next.length > 0 && (
          <div className="mt-6 rounded-[var(--radius-card)] bg-white/60 p-6 ring-1 ring-line sm:p-8">
            <h3 className="text-[15px] font-semibold text-ink">Coming next</h3>
            <ul className="mt-3 grid gap-x-10 gap-y-2 md:grid-cols-2">
              {next.map((s) => (
                <li key={s.slug}>
                  <Link to={`/skills/${s.slug}`} className="group flex min-h-11 flex-col justify-center py-1">
                    <span className="font-medium text-ink group-hover:text-accent-strong">{s.name}</span>
                    <span className="t-meta text-muted">{s.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="section pt-0 lg:pt-0" aria-labelledby="industries-title">
      <div className="container-page">
        <SectionHeader id="industries-title" eyebrow="Industry collections" title="Workflows that speak your industry." />
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {industries.map((ind) => {
            const c = industryCounts(ind.slug);
            return (
              <li key={ind.slug}>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="on-dark group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] bg-navy text-white md:aspect-[4/5]"
                  data-testid="industry-card"
                >
                  <ResponsiveImage name={ind.image} sizes="(min-width: 768px) 33vw, 100vw" decorative className="absolute inset-0 h-full w-full transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,18,32,0.05)_30%,rgba(11,18,32,0.88)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.02em]">{ind.name}</h3>
                    <p className="mt-1.5 text-[14.5px] text-white/80">{ind.card_line}</p>
                    <p className="t-meta mt-4 text-white/70">
                      {c.specializedReady ? `${plural(c.specializedReady, 'specialized skill')} ready` : `${c.specializedTotal} specialized skills planned`}
                      {' · '}
                      {plural(c.universalReady, 'cross-industry skill')} ready
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section className="section pb-0 lg:pb-0" aria-labelledby="functions-title">
      <div className="container-page">
        <SectionHeader
          id="functions-title"
          eyebrow="Business functions"
          title="Start from your role."
          action={
            <Link to="/roles" className="link inline-flex min-h-11 items-center gap-1.5" data-testid="see-all-roles">
              See all roles <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line min-[420px]:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <li key={r.slug} className="bg-white">
              <Link to={`/roles/${r.slug}`} className="group flex h-full min-h-[132px] flex-col p-5 transition-colors duration-200 hover:bg-[#fafbfc] sm:p-6" data-testid="function-tile">
                <RoleIcon name={r.icon} className="size-5 text-ink/70 transition-colors group-hover:text-accent" />
                <h3 className="mt-4 text-[16px] font-semibold tracking-tight text-ink">{r.label}</h3>
                <p className="t-meta mt-1 text-subtle">{r.line}</p>
                <p className="t-meta mt-auto pt-3 text-muted">
                  {r.counts.ready ? `${r.counts.ready} ready · ` : ''}
                  {r.counts.planned} planned
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ForIt() {
  return (
    <section className="container-page pb-16 lg:pb-24" aria-labelledby="forit-title">
      <div className="on-dark grid gap-8 rounded-[var(--radius-image)] bg-navy px-6 py-12 text-white sm:px-10 md:px-14 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-7">
          <p className="t-eyebrow text-white/60">For IT and AI adoption leaders</p>
          <h2 id="forit-title" className="t-section mt-4 text-balance">
            Equip your organization with ready-to-use AI capabilities.
          </h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/75">
            Download the skills your teams need, or share the library link. Every page here explains what a skill does, shows its output and how to add it — no integration project, no documents to write.
          </p>
        </div>
        <div className="flex items-end lg:col-span-5 lg:justify-end">
          <Link to="/for-it" className="btn btn-light">
            Open the Enablement Center <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  usePageMeta('', site.supporting);
  return (
    <>
      <Hero />
      <HowStrip />
      <Roles />
      <Featured />
      <Industries />
      <ForIt />
    </>
  );
}
