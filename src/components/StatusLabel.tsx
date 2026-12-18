import { STATUS } from '../config/status.ts';
import type { Availability } from '../utilities/types.ts';

const DOT: Record<string, string> = {
  pilot: 'bg-accent',
  rc: 'bg-[#0e7490]',
  verified: 'bg-ok',
  planned: 'bg-transparent ring-1 ring-inset ring-[#94a3b8]',
};

export function StatusLabel({ availability, detailed = false, className = '' }: { availability: Availability; detailed?: boolean; className?: string }) {
  const s = STATUS[availability];
  return (
    <span className={`t-meta inline-flex items-center gap-2 text-subtle ${className}`}>
      <span className={`size-1.5 flex-none rounded-full ${DOT[s.tone]}`} aria-hidden="true" />
      <span>
        <span className="font-medium text-ink/80">{s.label}</span>
        {detailed && <span> · {s.detail}</span>}
      </span>
    </span>
  );
}
