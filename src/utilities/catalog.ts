import skillsDoc from '../../catalog/skills.index.json';
import collectionsDoc from '../../catalog/collections.json';
import siteDoc from '../../catalog/site.json';
import bundlesDoc from '../../catalog/bundles.json';
import industriesDoc from '../../content/industries.json';
import rolesDoc from '../../catalog/roles.json';
import featuredDoc from '../../content/featured.json';
import type { Bundle, Collection, Industry, Site, Skill, SkillSummary } from './types.ts';
import type { Role } from './roles.ts';
import { uploadHelp } from './install.ts';

export const skills = skillsDoc.skills as unknown as SkillSummary[];

const details = import.meta.glob('../../catalog/skill-details/*.json', { import: 'default' }) as Record<string, () => Promise<unknown>>;
export function loadSkillDetail(slug: string): Promise<Skill | null> {
  const loader = details[`../../catalog/skill-details/${slug}.json`];
  return loader ? (loader() as Promise<Skill>) : Promise.resolve(null);
}
export const collections = (collectionsDoc.collections as unknown as Collection[]).slice().sort((a, b) => a.order - b.order);
export const site = siteDoc as unknown as Site;
export const bundles = (bundlesDoc as unknown as { bundles: Bundle[] }).bundles;
export const industries = industriesDoc.industries as Industry[];
/** Roles with membership computed at sync time (src/utilities/roles.ts → catalog/roles.json). */
export const roles = rolesDoc.roles as unknown as Role[];
export const featuredSlugs = featuredDoc.featured as string[];
export const exampleSearches = featuredDoc.example_searches as string[];
export const upload = uploadHelp(site.install.steps);

const bySlug = new Map(skills.map((s) => [s.slug, s]));
const byId = new Map(skills.map((s) => [s.id, s]));

export const getSkill = (slug: string | undefined) => (slug ? bySlug.get(slug) : undefined);
export const getSkillById = (id: string) => byId.get(id);
export const getCollection = (idOrSlug: string | undefined) =>
  collections.find((c) => c.id === idOrSlug || c.slug === idOrSlug);
export const getIndustry = (slug: string | undefined) => industries.find((i) => i.slug === slug);
export const industryForCollection = (id: string) => industries.find((i) => i.collection_id === id);
export const functionForCollection = (id: string) => roles.find((r) => r.collection_id === id);
export const getRole = (slug: string | undefined) => roles.find((r) => r.slug === slug);
export const roleSkills = (r: Role) => r.skill_ids.map((id) => byId.get(id)).filter((s): s is SkillSummary => !!s);
const roleNamesById = new Map<string, string[]>();
for (const r of roles) for (const id of r.skill_ids) roleNamesById.set(id, [...(roleNamesById.get(id) ?? []), r.label]);
export const roleNamesFor = (id: string) => roleNamesById.get(id) ?? [];
export const bundleFor = (id: string) => bundles.find((b) => b.id === id);

export const roleCollections = collections.filter((c) => !industryForCollection(c.id));

export const collectionSkills = (c: Collection) => c.skill_ids.map((id) => byId.get(id)).filter((s): s is SkillSummary => !!s);

/** Available first, then by catalog priority, then collection order. */
export function rank(a: SkillSummary, b: SkillSummary) {
  const av = Number(!!b.download) - Number(!!a.download);
  if (av) return av;
  return (b.priority_score ?? 0) - (a.priority_score ?? 0) || a.order_in_collection - b.order_in_collection;
}

export const availableSkills = skills.filter((s) => s.download).sort(rank);

export const collectionPath = (c: Collection) => {
  const ind = industryForCollection(c.id);
  return ind ? `/industries/${ind.slug}` : `/collections/${c.slug}`;
};

export const libraryVersion = () => site.library_versions.join(', ') || '—';
