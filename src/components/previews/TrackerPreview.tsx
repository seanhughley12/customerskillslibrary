import { useMemo, useState } from 'react';

interface Item { n: number; priority: 'P1' | 'P2' | 'P3'; item: string; owner: string; by: string; status: string; state: 'red' | 'amber' | 'none' }
export interface TrackerData {
  title: string;
  context: string;
  tracker: Item[];
  summary: { label: string; value: string }[];
  ask: string;
  footnote: string;
}

const DOT = { red: 'bg-risk', amber: 'bg-warn', none: 'bg-[#cbd5e1]' };

export function TrackerPreview({ data }: { data: TrackerData }) {
  const [prios, setPrios] = useState<Set<string>>(new Set(['P1', 'P2', 'P3']));
  const [done, setDone] = useState<Set<number>>(new Set());
  const rows = useMemo(() => data.tracker.filter((t) => prios.has(t.priority)), [data.tracker, prios]);
  const toggle = (p: string) =>
    setPrios((prev) => {
      const next = new Set(prev);
      if (next.has(p) && next.size > 1) next.delete(p);
      else next.add(p);
      return next;
    });
  return (
    <div data-testid="preview-tracker">
      <p className="t-meta text-muted">{data.context}</p>
      <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {data.summary.map((s) => (
          <div key={s.label} className="bg-white px-3 py-3 sm:px-4">
            <dt className="t-meta text-muted">{s.label}</dt>
            <dd className="mt-0.5 text-[15px] font-semibold tracking-tight text-ink">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-sm font-semibold text-ink">{data.title}</h4>
        <div role="group" aria-label="Priority" className="flex gap-2">
          {['P1', 'P2', 'P3'].map((p) => (
            <button key={p} type="button" aria-pressed={prios.has(p)} onClick={() => toggle(p)} className="chip min-h-9 text-[13px]">
              {p}
            </button>
          ))}
        </div>
      </div>
      <p className="t-meta mt-2 text-muted" aria-live="polite" data-testid="tracker-summary">
        {rows.length} items shown · {data.tracker.filter((t) => done.has(t.n)).length} of {data.tracker.length} ticked off
      </p>
      <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-white">
        {rows.map((t) => {
          const isDone = done.has(t.n);
          return (
            <li key={t.n}>
              <label className="flex min-h-14 cursor-pointer items-start gap-3 px-4 py-3">
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() =>
                    setDone((prev) => {
                      const next = new Set(prev);
                      if (next.has(t.n)) next.delete(t.n);
                      else next.add(t.n);
                      return next;
                    })
                  }
                  className="mt-0.5 size-4 flex-none accent-[#4F46E5]"
                  aria-label={`Mark "${t.item}" done`}
                />
                <span className="min-w-0 flex-1 text-[13px]">
                  <span className={`block ${isDone ? 'text-muted line-through' : 'text-ink'}`}>
                    <span className="mr-2 font-semibold text-subtle">{t.priority}</span>
                    {t.item}
                  </span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-muted">
                    <span>
                      {t.owner} · by {t.by}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`size-1.5 rounded-full ${isDone ? 'bg-ok' : DOT[t.state]}`} aria-hidden="true" />
                      {isDone ? 'Done' : t.status}
                    </span>
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <figure className="mt-5 border-l-2 border-accent pl-4">
        <figcaption className="t-meta text-muted">The ask for Friday</figcaption>
        <blockquote className="mt-1 text-[15px] leading-relaxed text-ink">“{data.ask}”</blockquote>
      </figure>
      <p className="t-meta mt-4 text-muted">{data.footnote}</p>
    </div>
  );
}
