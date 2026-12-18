import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

/** Collapsed-by-default section for technical detail (progressive disclosure). */
export function Disclosure({ title, meta, children, defaultOpen = false, id }: { title: ReactNode; meta?: ReactNode; children: ReactNode; defaultOpen?: boolean; id?: string }) {
  const { hash } = useLocation();
  const targeted = !!id && hash === `#${id}`;
  return (
    <details className="disclosure border-b border-line" open={defaultOpen || targeted || undefined} id={id}>
      <summary className="text-[15px] text-ink sm:text-base">
        <span className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
          <span>{title}</span>
          {meta && <span className="t-meta font-normal text-muted">{meta}</span>}
        </span>
        <ChevronDown className="chev size-4" aria-hidden="true" />
      </summary>
      <div className="pb-6 pt-1 text-[15px] leading-relaxed text-subtle">{children}</div>
    </details>
  );
}
