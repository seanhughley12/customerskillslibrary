import { useMemo, useState } from 'react';

interface Cause { key: string; label: string; orders: number; value: number; cumulative: number }
interface Row { order: string; customer: string; tier: string; due: string; late: boolean; value: number; cause: string; blocker: string; score: number; priority: string; action: string }
export interface ControlTowerData {
  title: string;
  context: string;
  kpis: { label: string; value: string; state: 'off' | 'watch' | 'ok' }[];
  causes: Cause[];
  queue: Row[];
  footnote: string;
}

const STATE: Record<string, string> = { off: 'bg-risk', watch: 'bg-warn', ok: 'bg-ok' };
const usd = (n: number) => '$' + n.toLocaleString('en-US');

export function ControlTowerPreview({ data }: { data: ControlTowerData }) {
  const [cause, setCause] = useState<string | null>(null);
  const [tier, setTier] = useState<'all' | 'A' | 'B'>('all');
  const [p1, setP1] = useState(false);
  const max = Math.max(...data.causes.map((c) => c.value));
  const rows = useMemo(
    () => data.queue.filter((r) => (!cause || r.cause === cause) && (tier === 'all' || r.tier === tier) && (!p1 || r.priority === 'P1')),
    [data.queue, cause, tier, p1],
  );
  const total = rows.reduce((s, r) => s + r.value, 0);
  const tiers = [...new Set(data.queue.map((r) => r.tier))].sort();

  return (
    <div data-testid="preview-control-tower">
      <p className="t-meta text-muted">{data.context}</p>
      <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        {data.kpis.map((k) => (
          <div key={k.label} className="bg-white px-4 py-3">
            <dt className="t-meta flex items-center gap-1.5 text-muted">
              <span className={`size-1.5 rounded-full ${STATE[k.state]}`} aria-hidden="true" />
              {k.label}
            </dt>
            <dd className="tabular mt-1 text-lg font-semibold tracking-tight text-ink">{k.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h4 className="text-sm font-semibold text-ink">What's driving the risk</h4>
          <p className="t-meta text-muted">Select a cause to filter the queue.</p>
          <ul className="mt-3 space-y-1.5">
            {data.causes.map((c) => {
              const on = cause === c.key;
              const hasRows = data.queue.some((r) => r.cause === c.key);
              return (
                <li key={c.key}>
                  <button
                    type="button"
                    aria-pressed={on}
                    disabled={!hasRows}
                    onClick={() => setCause(on ? null : c.key)}
                    className={`w-full rounded-lg px-3 py-2 text-left transition-colors duration-150 disabled:cursor-default ${on ? 'bg-accent-soft' : 'hover:bg-[#f3f4f7]'} min-h-11`}
                  >
                    <span className="flex items-baseline justify-between gap-3 text-[13px]">
                      <span className={on ? 'font-medium text-accent-strong' : 'text-ink'}>{c.label}</span>
                      <span className="tabular flex-none text-subtle">${c.value.toFixed(1)}K · {c.orders}</span>
                    </span>
                    <span className="mt-1.5 block h-1.5 rounded-full bg-[#eceef2]" aria-hidden="true">
                      <span className={`block h-full rounded-full ${on ? 'bg-accent' : 'bg-navy/80'}`} style={{ width: `${(c.value / max) * 100}%` }} />
                    </span>
                    <span className="t-meta mt-0.5 block text-muted">Cumulative {c.cumulative.toFixed(1)}%</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="text-sm font-semibold text-ink">Priority queue</h4>
            <div className="flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Customer tier" className="inline-flex rounded-lg bg-[#f1f3f6] p-0.5">
                {(['all', ...tiers] as ('all' | 'A' | 'B')[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={tier === t}
                    onClick={() => setTier(t)}
                    className={`min-h-9 rounded-md px-3 text-[13px] transition-colors ${tier === t ? 'bg-white font-medium text-ink shadow-[0_1px_2px_rgba(15,23,42,0.08)]' : 'text-subtle hover:text-ink'}`}
                  >
                    {t === 'all' ? 'All tiers' : `Tier ${t}`}
                  </button>
                ))}
              </div>
              <button type="button" aria-pressed={p1} onClick={() => setP1(!p1)} className="chip min-h-9 text-[13px]">
                P1 only
              </button>
            </div>
          </div>
          <p className="t-meta mt-2 text-muted" aria-live="polite" data-testid="ct-summary">
            {rows.length} of {data.queue.length} orders · {usd(total)}
            {(cause || tier !== 'all' || p1) && (
              <>
                {' · '}
                <button type="button" className="link-quiet" onClick={() => { setCause(null); setTier('all'); setP1(false); }}>
                  Clear filters
                </button>
              </>
            )}
          </p>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-white">
            {rows.map((r) => (
              <li key={r.order} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-4 py-3 text-[13px]">
                <span className="font-medium text-ink">
                  {r.order}
                  <span className={`ml-2 rounded px-1.5 py-0.5 text-[11px] font-semibold ${r.priority === 'P1' ? 'bg-[#fef2f2] text-risk' : 'bg-[#fff7ed] text-warn'}`}>{r.priority}</span>
                </span>
                <span className="tabular text-right font-medium text-ink">{usd(r.value)}</span>
                <span className="text-subtle">
                  {r.customer} ({r.tier}) · due {r.due}
                  {r.late && <span className="text-risk"> · late</span>}
                </span>
                <span className="t-meta text-right text-muted">score {r.score}</span>
                <span className="col-span-2 text-subtle">
                  <span className="text-muted">{r.blocker} → </span>
                  {r.action}
                </span>
              </li>
            ))}
            {!rows.length && <li className="px-4 py-6 text-center text-[13px] text-muted">No orders in the top 10 match these filters.</li>}
          </ul>
        </div>
      </div>
      <p className="t-meta mt-4 text-muted">{data.footnote}</p>
    </div>
  );
}
