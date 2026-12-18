import type { ReactNode } from 'react';

export function SectionHeader({ eyebrow, title, intro, action, id }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; action?: ReactNode; id?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && <p className="t-eyebrow mb-3 text-muted">{eyebrow}</p>}
        <h2 id={id} className="t-section text-ink">
          {title}
        </h2>
        {intro && <p className="mt-3 text-base leading-relaxed text-subtle">{intro}</p>}
      </div>
      {action && <div className="flex-none">{action}</div>}
    </div>
  );
}
