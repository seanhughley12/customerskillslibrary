import { useId, useState } from 'react';
import type { Skill } from '../utilities/types.ts';
import { useDoc } from '../hooks/useDoc.ts';
import { previewData } from '../utilities/previews.ts';
import { Markdown } from './Markdown.tsx';
import { ControlTowerPreview } from './previews/ControlTowerPreview.tsx';
import type { ControlTowerData } from './previews/ControlTowerPreview.tsx';
import { VariancePreview } from './previews/VariancePreview.tsx';
import type { VarianceData } from './previews/VariancePreview.tsx';
import { TrackerPreview } from './previews/TrackerPreview.tsx';
import type { TrackerData } from './previews/TrackerPreview.tsx';

export const ILLUSTRATIVE = 'Illustrative output from a validated test run with fictional data — not a Copilot Chat screenshot.';

type Tab = 'interactive' | 'answer' | 'scheduled';

function Interactive({ path }: { path: string }) {
  const data = previewData<{ kind: string }>(path);
  if (!data) return null;
  if (data.kind === 'control-tower') return <ControlTowerPreview data={data as unknown as ControlTowerData} />;
  if (data.kind === 'variance-scenario') return <VariancePreview data={data as unknown as VarianceData} />;
  if (data.kind === 'action-tracker') return <TrackerPreview data={data as unknown as TrackerData} />;
  return null;
}

function Answer({ url, prompt, baseDir }: { url: string; prompt: string | null; baseDir: string }) {
  const doc = useDoc(url);
  const [expanded, setExpanded] = useState(false);
  return (
    <div>
      {prompt && (
        <div className="mb-5 flex justify-end">
          <p className="max-w-[85%] rounded-2xl rounded-br-md bg-accent-soft px-4 py-2.5 text-[14px] leading-relaxed text-ink">{prompt}</p>
        </div>
      )}
      {doc.status === 'loading' && <div className="h-64 animate-pulse rounded-xl bg-[#f1f3f6]" aria-label="Loading example output" />}
      {doc.status === 'missing' && <p className="text-subtle">The example output is not available in this build.</p>}
      {doc.status === 'ready' && (
        <div className={`relative ${expanded ? '' : 'max-h-[640px] overflow-hidden'}`}>
          <Markdown baseDir={baseDir}>{doc.text}</Markdown>
          {!expanded && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />}
        </div>
      )}
      {doc.status === 'ready' && (
        <button type="button" className="btn btn-secondary mt-4" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
          {expanded ? 'Show less' : 'Show the full answer'}
        </button>
      )}
    </div>
  );
}

export function OutputPreview({ skill }: { skill: Skill }) {
  const pv = skill.preview;
  const id = useId();
  const tabs: { key: Tab; label: string }[] = [];
  if (skill.interactive) tabs.push({ key: 'interactive', label: 'Explore it' });
  if (pv?.main) tabs.push({ key: 'answer', label: 'Full answer' });
  if (pv?.scheduled) tabs.push({ key: 'scheduled', label: 'Scheduled run' });
  const [tab, setTab] = useState<Tab>(tabs[0]?.key ?? 'answer');
  if (!pv || !tabs.length) return null;
  const baseDir = `assets/previews/${skill.slug}`;

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white" data-testid="output-preview">
      <div className="flex flex-col gap-3 border-b border-line px-4 pt-3 sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div role="tablist" aria-label="Example output" className="-mb-px flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              id={`${id}-${t.key}`}
              aria-selected={tab === t.key}
              aria-controls={`${id}-panel`}
              onClick={() => setTab(t.key)}
              className={`min-h-11 whitespace-nowrap border-b-2 px-3 text-[14px] transition-colors ${
                tab === t.key ? 'border-ink font-medium text-ink' : 'border-transparent text-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="t-meta pb-3 text-muted">Fictional sample data</p>
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${tab}`} className="px-4 py-6 sm:px-6">
        {tab === 'interactive' && skill.interactive && <Interactive path={skill.interactive} />}
        {tab === 'answer' && pv.main && <Answer url={pv.main} prompt={pv.sample_invocation} baseDir={baseDir} />}
        {tab === 'scheduled' && pv.scheduled && <Answer url={pv.scheduled} prompt={pv.scheduled_invocation} baseDir={baseDir} />}
      </div>
      <p className="border-t border-line bg-[#fafbfc] px-4 py-3 text-[12.5px] leading-snug text-muted sm:px-6" data-testid="illustrative-label">
        {ILLUSTRATIVE}
      </p>
    </div>
  );
}
