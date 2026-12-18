import { industries, getCollection, collectionSkills, getSkill } from './catalog.ts';
import type { SkillSummary as Skill } from './types.ts';

export function industryCounts(slug: string) {
  const ind = industries.find((i) => i.slug === slug)!;
  const col = getCollection(ind.collection_id);
  const specialized = col ? collectionSkills(col) : [];
  const universal = ind.universal.map((u) => getSkill(u)).filter((s): s is Skill => !!s);
  return {
    specializedReady: specialized.filter((s) => s.download).length,
    specializedTotal: specialized.length,
    universalReady: universal.filter((s) => s.download).length,
  };
}
