import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '../components/ResponsiveImage.tsx';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { SkillGrid } from '../components/SkillGrid.tsx';
import { SectionHeader } from '../components/SectionHeader.tsx';
import { StatusLabel } from '../components/StatusLabel.tsx';
import { CopyButton } from '../components/CopyButton.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { getIndustry, getCollection, collectionSkills, getSkill, rank, industries } from '../utilities/catalog.ts';
import { shareUrl } from '../utilities/paths.ts';
import type { SkillSummary as Skill } from '../utilities/types.ts';

export function IndustryPage() {
  const { slug } = useParams();
  const ind = getIndustry(slug);
  usePageMeta(ind?.name ?? 'Industry', ind?.intro);
  if (!ind) return <NotFoundPage what="industry" />;
  const col = getCollection(ind.collection_id);
  const specialized = col ? collectionSkills(col).sort(rank) : [];
  const universal = ind.universal.map((u) => getSkill(u)).filter((s): s is Skill => !!s).sort(rank);
  const readySpecial = specialized.filter((s) => s.download).length;
  const readyUniversal = universal.filter((s) => s.download).length;

  return (
    <div>
      <section className="container-page pt-2 sm:pt-4" aria-labelledby="industry-title">
        <div className="on-dark relative isolate overflow-hidden rounded-[var(--radius-image)] bg-navy text-white">
          <div className="absolute inset-0 -z-10">
            <ResponsiveImage name={ind.image} sizes="(min-width: 1280px) 1216px, 100vw" priority className="h-full w-full" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,18,32,0.92)_0%,rgba(11,18,32,0.7)_40%,rgba(11,18,32,0.15)_100%)] max-md:bg-[linear-gradient(180deg,rgba(11,18,32,0.35)_0%,rgba(11,18,32,0.9)_60%)]" />
          </div>
          <div className="px-6 pb-10 pt-24 sm:px-10 md:px-14 md:pb-14 md:pt-32">
            <Breadcrumbs tone="onDark" items={[{ label: 'Industries', to: '/industries' }, { label: ind.short_name }]} />
            <p className="t-eyebrow mt-6 text-white/65">{ind.name}</p>
            <h1 id="industry-title" className="t-hero mt-4 max-w-3xl text-balance !text-[clamp(2.25rem,1.4rem+3.4vw,4rem)]">
              {ind.headline}
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">{ind.intro}</p>
            <div className="mt-8 flex flex-wrap items-start gap-x-6 gap-y-3">
              <CopyButton text={shareUrl(`industries/${ind.slug}`)} label="Copy link to this page" variant="quiet" className="-ml-3 !text-white/80 hover:!text-white" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="outcomes-title">
        <div className="container-page">
          <SectionHeader id="outcomes-title" eyebrow="Business outcomes" title={`What changes for ${ind.short_name} teams`} />
          <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {ind.outcomes.map((o) => (
              <li key={o.title} className="border-t border-line pt-5">
                <h3 className="text-[18px] font-semibold tracking-tight text-ink">{o.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-subtle">{o.text}</p>
                <ul className="mt-4 space-y-1">
                  {o.skills.map((sl) => {
                    const s = getSkill(sl);
                    return s ? (
                      <li key={sl}>
                        <Link to={`/skills/${s.slug}`} className="group flex min-h-10 flex-wrap items-center gap-x-3 text-[14.5px]">
                          <span className="font-medium text-ink group-hover:text-accent-strong">{s.name}</span>
                          <StatusLabel availability={s.availability} />
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pt-0 lg:pt-0" aria-labelledby="specialized-title">
        <div className="container-page">
          <SectionHeader
            id="specialized-title"
            eyebrow="Specialized skills"
            title={`Built for ${ind.short_name}`}
            intro={readySpecial ? `${readySpecial} of ${specialized.length} available to download.` : `All ${specialized.length} are coming soon. They are listed here so you can see what is coming; none can be downloaded yet.`}
          />
          <SkillGrid skills={specialized} />
        </div>
      </section>

      <section className="section pt-0 lg:pt-0" aria-labelledby="universal-title">
        <div className="container-page">
          <SectionHeader id="universal-title" eyebrow="Cross-industry skills" title="Useful here today" intro={`${readyUniversal} of ${universal.length} available to download — they work on ${ind.short_name} data as they are.`} />
          <SkillGrid skills={universal} />
        </div>
      </section>

      <section className="container-page pb-20" aria-labelledby="setup-title">
        <div className="grid gap-6 rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="setup-title" className="text-xl font-semibold tracking-tight text-ink">
              Minimum setup
            </h2>
          </div>
          <ul className="grid gap-3 text-[15px] text-subtle sm:grid-cols-2 lg:col-span-8">
            <li>Microsoft 365 Copilot Chat with a Copilot (Premium) licence</li>
            <li>No connectors or integration project</li>
            <li>About 2 minutes to add each skill</li>
            <li>A fictional sample in every skill, so the first run needs no data</li>
          </ul>
        </div>
        <nav aria-label="Other industries" className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
          {industries
            .filter((i) => i.slug !== ind.slug)
            .map((i) => (
              <Link key={i.slug} to={`/industries/${i.slug}`} className="link inline-flex min-h-11 items-center gap-1.5">
                {i.name} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ))}
        </nav>
      </section>
    </div>
  );
}
