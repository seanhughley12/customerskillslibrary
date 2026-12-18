import { Link } from 'react-router-dom';
import { Wordmark } from '../components/Wordmark.tsx';
import { site, libraryVersion } from '../utilities/catalog.ts';
import { asset } from '../utilities/paths.ts';
import { formatDate } from '../utilities/format.ts';

export function SiteFooter() {
  const guide = (id: string) => site.guides.find((g) => g.id === id);
  const install = guide('guides--install-guide');
  const compat = guide('guides--compatibility-and-licensing');
  const cols = [
    {
      title: 'Library',
      links: [
        { label: 'Explore skills', to: '/skills' },
        { label: 'Industries', to: '/industries' },
        { label: 'How it works', to: '/how-it-works' },
      ],
    },
    {
      title: 'Get started',
      links: [
        { label: 'Quick start', to: '/quick-start' },
        ...(install ? [{ label: 'Install guide (.md)', href: asset(install.url) }] : []),
        ...(compat ? [{ label: 'Compatibility and licensing', to: '/quick-start#compatibility' }] : []),
      ],
    },
    {
      title: 'For IT',
      links: [
        { label: 'Enterprise Enablement Center', to: '/for-it' },
        { label: 'Data and security', to: '/for-it#resources' },
      ],
    },
  ];
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <Wordmark />
          <p className="mt-3 max-w-xs text-[15px] text-subtle">{site.tagline}</p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title} className="md:col-span-2">
            <h2 className="t-meta font-semibold text-ink">{c.title}</h2>
            <ul className="mt-3 space-y-1">
              {c.links.map((l) => (
                <li key={l.label}>
                  {'to' in l && l.to ? (
                    <Link to={l.to} className="inline-flex min-h-10 items-center text-[14px] text-subtle hover:text-ink">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={(l as { href: string }).href} download className="inline-flex min-h-10 items-center text-[14px] text-subtle hover:text-ink">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="md:col-span-2">
          <h2 className="t-meta font-semibold text-ink">Version</h2>
          <dl className="t-meta mt-3 space-y-2 text-subtle">
            <div>
              <dt className="inline">Skills </dt>
              <dd className="inline">{libraryVersion()}</dd>
            </div>
            <div>
              <dt className="inline">Catalog </dt>
              <dd className="inline">{formatDate(site.catalog_generated)}</dd>
            </div>
            <div>
              <dt className="inline">Repository </dt>
              <dd className="inline">
                {site.repository_url ? (
                  <a className="link-quiet" href={site.repository_url}>
                    source
                  </a>
                ) : (
                  'link pending approval'
                )}
              </dd>
            </div>
            <div>{site.license_note}</div>
          </dl>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-[12.5px] leading-relaxed text-muted md:flex-row md:justify-between">
          <p data-testid="affiliation">{site.affiliation}</p>
          <p>
            {site.preview_notice}
            {site.image_credits && (
              <>
                {' · '}
                <a className="link-quiet" href={asset(site.image_credits)}>
                  Image credits
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
