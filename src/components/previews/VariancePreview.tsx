import { useMemo, useState } from 'react';

interface Lever { id: string; label: string; detail: string; delta_k: number; scenario: 'downside' | 'upside' }
export interface VarianceData {
  title: string;
  context: string;
  base_k: number;
  base_formula: string;
  budget_k: number;
  forecast_k: number;
  base_levers: { label: string; assumption: string; fy_k: number }[];
  levers: Lever[];
  footnote: string;
}

const m = (k: number) => `$${(k / 1000).toFixed(2)}M`;
const signedK = (k: number) => `${k < 0 ? '−' : '+'}$${Math.abs(k).toFixed(1)}K`;

export function VariancePreview({ data }: { data: VarianceData }) {
  const [on, setOn] = useState<Set<string>>(new Set());
  const total = useMemo(() => data.base_k + data.levers.filter((l) => on.has(l.id)).reduce((s, l) => s + l.delta_k, 0), [on, data]);
  const preset = (which: 'base' | 'downside' | 'upside') => setOn(new Set(which === 'base' ? [] : data.levers.filter((l) => l.scenario === which).map((l) => l.id)));
  const current = (() => {
    const ids = [...on].sort().join();
    if (!ids) return 'base';
    for (const s of ['downside', 'upside'] as const) if (data.levers.filter((l) => l.scenario === s).map((l) => l.id).sort().join() === ids) return s;
    return 'custom';
  })();
  const lo = Math.min(total, data.base_k, data.budget_k, data.forecast_k) - 400;
  const hi = Math.max(total, data.budget_k, data.forecast_k) + 100;
  const pct = (k: number) => `${((k - lo) / (hi - lo)) * 100}%`;

  return (
    <div data-testid="preview-variance">
      <p className="t-meta text-muted">{data.context}</p>
      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <div>
          <div role="group" aria-label="Scenario" className="inline-flex flex-wrap rounded-lg bg-[#f1f3f6] p-0.5">
            {(['base', 'downside', 'upside'] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={current === s}
                onClick={() => preset(s)}
                className={`min-h-9 rounded-md px-3 text-[13px] capitalize transition-colors ${current === s ? 'bg-white font-medium text-ink shadow-[0_1px_2px_rgba(15,23,42,0.08)]' : 'text-subtle hover:text-ink'}`}
              >
                {s}
              </button>
            ))}
          </div>
          <fieldset className="mt-4">
            <legend className="text-sm font-semibold text-ink">Change a lever (Nov–Dec)</legend>
            <ul className="mt-2 space-y-1">
              {data.levers.map((l) => {
                const checked = on.has(l.id);
                return (
                  <li key={l.id}>
                    <label className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-lg px-3 py-2.5 transition-colors ${checked ? 'bg-accent-soft' : 'hover:bg-[#f3f4f7]'}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setOn((prev) => {
                            const next = new Set(prev);
                            if (next.has(l.id)) next.delete(l.id);
                            else next.add(l.id);
                            return next;
                          })
                        }
                        className="mt-0.5 size-4 flex-none accent-[#4F46E5]"
                      />
                      <span className="min-w-0 flex-1 text-[13px]">
                        <span className="block font-medium text-ink">{l.label}</span>
                        <span className="block text-muted">{l.detail}</span>
                      </span>
                      <span className={`tabular flex-none text-[13px] font-medium ${l.delta_k < 0 ? 'text-risk' : 'text-ok'}`}>{signedK(l.delta_k)}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        </div>

        <div className="rounded-xl border border-line bg-white p-5">
          <p className="t-meta text-muted">Full-year operating income · {current === 'custom' ? 'custom' : current} scenario</p>
          <p className="tabular mt-1 text-4xl font-semibold tracking-tight text-ink" aria-live="polite" data-testid="variance-total">
            {m(total)}
          </p>
          <p className="t-meta mt-1 text-subtle tabular">
            {signedK(total - data.budget_k)} vs budget · {signedK(total - data.forecast_k)} vs latest forecast
          </p>
          <div className="mt-5 space-y-3" aria-hidden="true">
            {[
              ['Budget', data.budget_k, 'bg-[#cbd5e1]'],
              ['Latest forecast', data.forecast_k, 'bg-[#94a3b8]'],
              ['This scenario', total, 'bg-accent'],
            ].map(([label, v, c]) => (
              <div key={label as string}>
                <div className="t-meta flex justify-between text-muted">
                  <span>{label as string}</span>
                  <span className="tabular">{m(v as number)}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-[#f1f3f6]">
                  <div className={`h-full rounded-full ${c as string} transition-[width] duration-200`} style={{ width: pct(v as number) }} />
                </div>
              </div>
            ))}
          </div>
          <details className="disclosure mt-4 border-t border-line">
            <summary className="t-meta min-h-11 text-subtle">How the base is built</summary>
            <p className="t-meta text-muted">{data.base_formula}</p>
            <ul className="mt-2 divide-y divide-line text-[13px]">
              {data.base_levers.map((b) => (
                <li key={b.label} className="flex justify-between gap-3 py-1.5">
                  <span className="text-subtle">
                    {b.label} <span className="text-muted">· {b.assumption}</span>
                  </span>
                  <span className="tabular flex-none text-ink">{b.fy_k > 0 ? '+' : '−'}{Math.abs(b.fy_k).toFixed(1)}</span>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
      <p className="t-meta mt-4 text-muted">{data.footnote}</p>
    </div>
  );
}
