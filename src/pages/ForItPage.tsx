import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, Download, Share2, PackageCheck } from 'lucide-react';
import { Disclosure } from '../components/Disclosure.tsx';
import { Markdown } from '../components/Markdown.tsx';
import { CopyButton } from '../components/CopyButton.tsx';
import { StatusLabel } from '../components/StatusLabel.tsx';
import { DownloadButton } from '../components/DownloadButton.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { useDoc } from '../hooks/useDoc.ts';
import { useCopy } from '../hooks/useCopy.ts';
import {
  collections, skills, rank, industries, industryForCollection, bundles, site, upload, libraryVersion, collectionPath,
} from '../utilities/catalog.ts';
import { asset, shareUrl } from '../utilities/paths.ts';
import { formatBytes, formatDate } from '../utilities/format.ts';

function PathCard({ n, title, text, href, icon: Icon }: { n: string; title: string; text: string; href: string; icon: typeof Download }) {
  return (
    <a href={href} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-colors duration-200 hover:border-line-strong sm:p-8" data-testid="it-path">
      <span className="flex items-center justify-between">
        <span className="t-meta font-semibold text-muted">Path {n}</span>
        <Icon className="size-5 text-ink/60 transition-colors group-hover:text-accent" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="mt-6 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-2xl">{title}</span>
      <span className="mt-2 text-[15px] leading-relaxed text-subtle">{text}</span>
      <span className="t-meta mt-auto inline-flex items-center gap-1.5 pt-6 font-medium text-accent">
        Start <ArrowDown className="size-3.5" aria-hidden="true" />
      </span>
    </a>
  );
}

function AddSkills() {
  const ready = skills.filter((s) => s.download).sort(rank);
  const all = bundles.find((b) => b.kind === 'library');
  return (
    <section id="add" className="scroll-mt-24 border-t border-line py-14 lg:py-20" aria-labelledby="add-title">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="t-eyebrow text-muted">Path 1</p>
          <h2 id="add-title" className="t-section mt-3 text-ink">
            Add skills for your organization
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-subtle">Download the skills your teams need. Copilot takes one skill per upload, so each skill is its own ZIP.</p>
          <div className="mt-6 rounded-xl bg-white p-5 ring-1 ring-line" data-testid="mechanism-note">
            <p className="text-[14.5px] font-semibold text-ink">How people get the skills today</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-subtle">
              Each skill is a personal skill: each person uploads each skill they want in Copilot ({upload.path}). You can hand them the ZIP or the library link.
            </p>
            <p className="mt-3 text-[14px] text-subtle">
              <span className="font-medium text-ink">Org-wide package: coming soon.</span> Deploying to everyone through a Microsoft 365 app package is not yet available or tested for this library.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          {all && (
            <div className="rounded-[var(--radius-card)] border border-line bg-white p-6" data-testid="download-all">
              <p className="t-meta font-semibold uppercase tracking-[0.1em] text-muted">For admins</p>
              <a className="btn btn-primary mt-3" href={asset(all.url)} download={all.file} data-testid="download-all-skills">
                <Download className="size-4" aria-hidden="true" />
                Download all skills
              </a>
              <p className="t-meta mt-2 text-muted">
                One ZIP with every available skill ({all.skills.length}) as separate skill ZIPs, plus a short README · {formatBytes(all.bytes)}. Unzip it, then upload each skill ZIP on its own.
              </p>
            </div>
          )}

          <h3 className="mt-10 text-[15px] font-semibold text-ink">Or download skills one at a time</h3>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-white">
            {ready.map((s) => (
              <li key={s.slug} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <Link to={`/skills/${s.slug}`} className="text-[15px] font-medium text-ink hover:text-accent-strong">
                    {s.name}
                  </Link>
                  <p className="mt-0.5">
                    <StatusLabel availability={s.availability} />
                    <span className="t-meta text-muted">
                      {s.version ? ` · v${s.version}` : ''} · {formatBytes(s.download!.bytes)}
                    </span>
                  </p>
                </div>
                <DownloadButton skill={s} showLine={false} />
              </li>
            ))}
          </ul>
          <p className="t-meta mt-3 text-muted">
            Then in Copilot: {upload.path}, and choose the file. {site.counts.planned} more skills are planned and not yet available.
          </p>

          <div className="mt-8 rounded-xl border border-line bg-white p-5" data-testid="requirements">
            <p className="text-[14px] text-subtle">
              <span className="font-medium text-ink">Requirements:</span> Microsoft Copilot (Premium) licence · not available in Copilot Chat (Basic) or tenants using Microsoft Purview Information Barriers · no connectors required
            </p>
            <details className="disclosure mt-1">
              <summary className="t-meta min-h-11 text-subtle">Compatibility and licensing details</summary>
              <CompatDoc />
            </details>
            <p className="t-meta mt-1 text-muted">
              Skills version {libraryVersion()} · catalog {formatDate(site.catalog_generated)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompatDoc() {
  const g = site.guides.find((x) => x.id === 'guides--compatibility-and-licensing');
  const doc = useDoc(g?.url);
  if (!g) return <p>Not available in this build.</p>;
  return doc.status === 'ready' ? <Markdown className="mt-2">{doc.text}</Markdown> : <p className="t-meta">Loading…</p>;
}

function ShareLibrary() {
  const targets = useMemo(
    () => [
      { id: 'library', label: 'The whole library', route: '' },
      ...collections.filter((c) => !industryForCollection(c.id)).map((c) => ({ id: c.id, label: c.name, route: collectionPath(c).slice(1) })),
      ...industries.map((i) => ({ id: i.slug, label: i.name, route: `industries/${i.slug}` })),
    ],
    [],
  );
  const [target, setTarget] = useState('library');
  const t = targets.find((x) => x.id === target)!;
  const link = shareUrl(t.route);
  const [message, setMessage] = useState<string | null>(null);
  const msg = message ?? `Ready-to-use Copilot workflows for our team: ${link}`;
  const { copied, copy } = useCopy();

  return (
    <section id="share" className="scroll-mt-24 border-t border-line py-14 lg:py-20" aria-labelledby="share-title">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="t-eyebrow text-muted">Path 2</p>
          <h2 id="share-title" className="t-section mt-3 text-ink">
            Share the library
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-subtle">
            Send one link. The page people land on explains each skill, shows its output, and has the download and the steps to add it — nothing else to send.
          </p>
        </div>
        <div className="lg:col-span-8">
          <label htmlFor="share-target" className="text-[15px] font-semibold text-ink">
            What to share
          </label>
          <select
            id="share-target"
            value={target}
            onChange={(e) => {
              setTarget(e.target.value);
              setMessage(null);
            }}
            className="mt-2 block h-12 w-full rounded-xl bg-white px-4 text-[15px] text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] outline-none focus:shadow-[inset_0_0_0_1px_var(--color-accent),0_0_0_3px_#e0e7ff]"
            data-testid="share-target"
          >
            {targets.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <input readOnly value={link} aria-label="Link" className="h-12 w-full min-w-0 rounded-xl bg-[#f4f5f8] sm:flex-1 px-4 font-mono text-[13px] text-subtle outline-none" onFocus={(e) => e.currentTarget.select()} data-testid="share-link" />
            <CopyButton text={link} label="Copy link" />
          </div>

          <label htmlFor="share-message" className="mt-8 block text-[15px] font-semibold text-ink">
            Optional message to paste
          </label>
          <textarea
            id="share-message"
            rows={2}
            value={msg}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 block w-full resize-y rounded-xl bg-white px-4 py-3 text-[15px] leading-relaxed text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] outline-none focus:shadow-[inset_0_0_0_1px_var(--color-accent),0_0_0_3px_#e0e7ff]"
          />
          <button type="button" className="btn btn-secondary mt-3" onClick={() => copy(msg)} data-testid="copy-message">
            <Share2 className="size-4" aria-hidden="true" />
            {copied === 'ok' ? 'Copied' : 'Copy message'}
            <span className="sr-only" aria-live="polite">
              {copied === 'ok' ? 'Message copied' : ''}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function ResourceDoc({ url }: { url: string }) {
  const doc = useDoc(url);
  return doc.status === 'ready' ? <Markdown>{doc.text}</Markdown> : <p className="t-meta">{doc.status === 'loading' ? 'Loading…' : 'Not available.'}</p>;
}

function Resources() {
  const kit = site.guides.filter((g) => g.group === 'it-kit' && !/README/i.test(g.url));
  if (!kit.length) return null;
  const [first, ...rest] = kit;
  return (
    <section id="resources" className="scroll-mt-24 border-t border-line py-14 lg:py-20" aria-labelledby="resources-title">
      <div className="container-page grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="resources-title" className="text-xl font-semibold tracking-tight text-ink">
            Optional resources
          </h2>
          <p className="mt-2 text-[15px] text-subtle">Not needed to roll out. Here if your security review or adoption team asks.</p>
        </div>
        <div className="border-t border-line lg:col-span-8">
          <Disclosure title={first.title} meta="For security and compliance reviewers">
            <ResourceDoc url={first.url} />
            <a className="link-quiet t-meta mt-4 inline-flex min-h-11 items-center" href={asset(first.url)} download>
              Download (.md)
            </a>
          </Disclosure>
          <Disclosure title="More for IT" meta={`${rest.length} documents`}>
            <ul className="divide-y divide-line">
              {rest.map((g) => (
                <li key={g.id}>
                  <details className="disclosure">
                    <summary className="text-[15px] text-ink">
                      <span>{g.title}</span>
                    </summary>
                    <ResourceDoc url={g.url} />
                    <a className="link-quiet t-meta mt-4 inline-flex min-h-11 items-center" href={asset(g.url)} download>
                      Download (.md)
                    </a>
                  </details>
                </li>
              ))}
            </ul>
          </Disclosure>
        </div>
      </div>
    </section>
  );
}

export function ForItPage() {
  usePageMeta('For IT', 'Equip every team with AI: download skills for your organization or share the library.');
  return (
    <div>
      <header className="container-page pb-12 pt-12 sm:pt-16 lg:pb-16">
        <p className="t-eyebrow text-muted">Enterprise Enablement Center</p>
        <h1 className="t-hero mt-4 max-w-4xl text-ink !text-[clamp(2.25rem,1.4rem+3.4vw,4rem)]">Equip every team with AI.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-subtle">Ready-to-distribute workflows that help employees get more value from Copilot without another integration project.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <PathCard n="1" title="Add skills for your organization" text="Download skills one at a time, or all of them in one ZIP for admins. Each skill is uploaded on its own." href="#add" icon={PackageCheck} />
          <PathCard n="2" title="Share the library" text="Copy a link to the whole library, a collection or an industry page — with a one-line message if you want." href="#share" icon={Share2} />
        </div>
        <p className="t-meta mt-4 text-muted">
          Employees need nothing else: every <Link to="/skills" className="link-quiet">skill page</Link> explains what it does, shows example output, and has the download and the steps to add it.
        </p>
      </header>
      <AddSkills />
      <ShareLibrary />
      <Resources />
    </div>
  );
}
