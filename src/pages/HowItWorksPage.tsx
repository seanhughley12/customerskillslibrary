import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Disclosure } from '../components/Disclosure.tsx';
import { usePageMeta } from '../hooks/usePageMeta.ts';
import { site, upload } from '../utilities/catalog.ts';
import { STATUS } from '../config/status.ts';
import type { Availability } from '../utilities/types.ts';

const STEPS = [
  { title: 'Find a workflow', text: 'Search for the outcome you want — "explain budget variance", "review a bill of lading" — or browse by role or industry. Every skill shows the finished work it produces, on fictional data, before you download.' },
  { title: 'Download', text: 'One ZIP per skill. Keep it zipped. It carries the method, the checks and a fictional sample.' },
  { title: 'Upload once in Copilot, then just ask', text: `In Microsoft 365 Copilot: ${upload.path}, choose the ZIP, then Save. Start a new chat and ask for the outcome in one sentence — try the sample first.` },
];

const WHY = [
  { title: 'The method is built in', text: 'Formulas, rules and checks live in the skill, so two people get the same answer from the same information.' },
  { title: 'It ends in finished work', text: 'A decision brief, a tracker, a bridge that ties — plus three next best actions that turn it into a deck, email or spreadsheet.' },
  { title: 'Evidence over guesswork', text: 'It cites where each point came from and marks what it could not find, instead of filling gaps.' },
  { title: 'Drafts only', text: 'Skills never send, post, book or update anything. You review and decide.' },
];

const LEVELS = [
  { n: 1, title: 'Start now', text: 'Describe the situation in a sentence, paste notes, or use the built-in fictional sample.' },
  { n: 2, title: 'Bring your data', text: 'Attach spreadsheets, exports, documents or meeting transcripts for a full, cited result.' },
  { n: 3, title: 'Connect your systems', text: 'Optional: let Copilot use files, meetings and mail it can already reach, or connectors your admin has enabled.' },
];

export function HowItWorksPage() {
  usePageMeta('How it works', 'Find a workflow, download it, upload it once in Copilot, then ask in one sentence.');
  return (
    <div>
      <header className="container-page pb-10 pt-12 sm:pt-16">
        <p className="t-eyebrow text-muted">How it works</p>
        <h1 className="t-hero mt-4 max-w-4xl text-ink !text-[clamp(2.25rem,1.4rem+3.4vw,4rem)]">Ask for the outcome. The skill does the work.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-subtle">
          A skill is a ready-made workflow you add to Microsoft 365 Copilot Chat once. It carries its own method, checks and a fictional sample — so you never write an elaborate prompt.
        </p>
      </header>

      <section className="container-page pb-16" aria-labelledby="steps-title">
        <h2 id="steps-title" className="sr-only">
          Three steps
        </h2>
        <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="bg-white p-6 sm:p-8">
              <span className="tabular text-[40px] font-semibold leading-none tracking-tight text-line-strong" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-subtle">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="t-meta mt-4 text-muted">No enterprise integration is required to start. Every skill works from what you type, paste or attach.</p>
      </section>

      <section className="border-t border-line py-14 lg:py-20" aria-labelledby="levels-title">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="levels-title" className="t-section text-ink">
              Three ways to get value
            </h2>
            <p className="mt-3 text-[15.5px] text-subtle">More information sharpens the answer. It is never required to start.</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {LEVELS.map((l) => (
              <li key={l.n} className="border-t-2 border-ink pt-4 first:border-accent">
                <p className="t-meta text-muted">Level {l.n}{l.n === 3 ? ' · optional' : ''}</p>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-ink">{l.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-subtle">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-14 lg:py-20" aria-labelledby="why-title">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="why-title" className="t-section text-ink">
              Why a skill, not a prompt
            </h2>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {WHY.map((w) => (
              <li key={w.title}>
                <h3 className="text-[17px] font-semibold tracking-tight text-ink">{w.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-subtle">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line py-14 lg:py-20" aria-labelledby="status-title">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="status-title" className="text-xl font-semibold tracking-tight text-ink">
              What the labels mean
            </h2>
            <p className="mt-2 text-[15px] text-subtle">
              {site.counts.available} of {site.counts.skills} skills can be downloaded today.
            </p>
          </div>
          <div className="border-t border-line lg:col-span-8">
            {(['available', 'planned'] as Availability[]).map((a) => (
              <Disclosure key={a} title={STATUS[a].label} defaultOpen>
                {a === 'available'
                  ? 'Ready to download. Upload it once in Copilot and try it on the built-in fictional sample.'
                  : 'On the way. You can see what the skill will do; it cannot be downloaded yet.'}
              </Disclosure>
            ))}
            <Disclosure title="Is anything I type on this site uploaded?">No. This site has no sign-in, no forms and no tracking. Skills run inside your own Copilot; this site only hosts the files.</Disclosure>
            <Disclosure title="Is this an official Microsoft product?">{site.affiliation}</Disclosure>
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <Link to="/skills" className="btn btn-dark">
          Find a skill <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
