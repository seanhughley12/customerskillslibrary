import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { SkillSummary as Skill } from '../utilities/types.ts';
import { StatusLabel } from './StatusLabel.tsx';
import { DownloadButton } from './DownloadButton.tsx';

/** Name, one-line outcome, one action. Planned skills show their status and no download. */
export function SkillCard({ skill, headingLevel = 3 }: { skill: Skill; headingLevel?: 2 | 3 }) {
  const H = `h${headingLevel}` as 'h2' | 'h3';
  const available = !!skill.download;
  return (
    <article
      className={`group relative flex h-full flex-col rounded-[var(--radius-card)] border p-6 transition-colors duration-200 ${
        available ? 'border-line bg-surface hover:border-line-strong' : 'border-line/70 bg-surface/50 hover:border-line-strong'
      }`}
      data-testid="skill-card"
      data-available={available}
    >
      <StatusLabel availability={skill.availability} />
      <H className="t-card mt-3 text-ink">
        <Link to={`/skills/${skill.slug}`} className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] focus-visible:outline-none">
          {skill.name}
        </Link>
      </H>
      <p className={`mt-2 text-[15px] leading-relaxed ${available ? 'text-subtle' : 'text-muted'}`}>{skill.description}</p>
      <div className="mt-auto pt-6">
        {available ? (
          <div className="relative z-10">
            <DownloadButton skill={skill} />
          </div>
        ) : (
          <span className="t-meta inline-flex items-center gap-1.5 text-muted transition-colors group-hover:text-ink">
            See what it will do <ArrowRight className="size-3.5" aria-hidden="true" />
          </span>
        )}
      </div>
    </article>
  );
}
