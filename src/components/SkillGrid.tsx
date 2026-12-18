import type { SkillSummary as Skill } from '../utilities/types.ts';
import { SkillCard } from './SkillCard.tsx';

export function SkillGrid({ skills, headingLevel = 3 }: { skills: Skill[]; headingLevel?: 2 | 3 }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {skills.map((s) => (
        <li key={s.slug} className="fade-in">
          <SkillCard skill={s} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
