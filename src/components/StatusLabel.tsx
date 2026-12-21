import { STATUS } from '../config/status.ts';
import type { Availability } from '../utilities/types.ts';

const DOT: Record<Availability, string> = {
  available: 'bg-accent',
  planned: 'bg-transparent ring-1 ring-inset ring-[#94a3b8]',
};

export function StatusLabel({ availability, className = '' }: { availability: Availability; className?: string }) {
  const s = STATUS[availability];
  return (
    <span className={`t-meta inline-flex items-center gap-2 text-subtle ${className}`} data-testid="status-label">
      <span className={`size-1.5 flex-none rounded-full ${DOT[availability]}`} aria-hidden="true" />
      <span className="font-medium text-ink/80">{s.label}</span>
    </span>
  );
}
