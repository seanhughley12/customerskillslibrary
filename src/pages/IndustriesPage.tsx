import { Link } from 'react-router-dom';
import { ResponsiveImage } from '../components/ResponsiveImage.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { industries } from '../utilities/catalog.ts';
import { industryCounts } from '../utilities/industry.ts';
import { plural } from '../utilities/format.ts';

export function IndustriesPage() {
  usePageMeta('Industries', 'Copilot workflows for freight and 3PL, manufacturing and engineering, and ocean shipping.');
  return (
    <div className="container-page pb-20 pt-10 sm:pt-14">
      <header className="max-w-3xl">
        <h1 className="t-section text-ink sm:text-[40px]">Industries</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-subtle">Specialized workflows in the language of your operation, plus the cross-industry skills that fit it.</p>
      </header>
      <ul className="mt-10 space-y-5">
        {industries.map((ind) => {
          const c = industryCounts(ind.slug);
          return (
            <li key={ind.slug}>
              <Link to={`/industries/${ind.slug}`} className="on-dark group relative grid min-h-[300px] overflow-hidden rounded-[var(--radius-image)] bg-navy text-white md:min-h-[360px]">
                <ResponsiveImage name={ind.image} sizes="(min-width: 1280px) 1216px, 100vw" decorative className="absolute inset-0 h-full w-full transition-transform duration-[600ms] group-hover:scale-[1.02] motion-reduce:transition-none" />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,18,32,0.9)_0%,rgba(11,18,32,0.55)_45%,rgba(11,18,32,0.1)_100%)]" />
                <div className="relative flex max-w-xl flex-col justify-end p-6 sm:p-10">
                  <p className="t-eyebrow text-white/65">{ind.eyebrow}</p>
                  <h2 className="t-section mt-3">{ind.name}</h2>
                  <p className="mt-2 text-white/80">{ind.headline}</p>
                  <p className="t-meta mt-5 text-white/70">
                    {c.specializedReady ? `${plural(c.specializedReady, 'specialized skill')} available` : `${c.specializedTotal} specialized skills coming soon`} · {plural(c.universalReady, 'cross-industry skill')} available
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
