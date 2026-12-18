// Role membership, shared by sync (scripts/build-catalog.mjs → catalog/roles.json) and the unit tests.
// Pure and dependency-free so it runs in Node without a build step.

export interface RoleDefinition {
  slug: string;
  label: string;
  /** One of the original role collections (EXEC, SALES, …); null for roles defined by tags only. */
  collection_id: string | null;
  /** Catalog `functions` tags that put a skill in this role (case-insensitive, whole tag). */
  tags: string[];
  icon: string;
  line: string;
  audience: string;
}

interface RoleCandidate {
  id: string;
  collection_id: string;
  functions?: string[];
  download?: unknown;
  priority_score?: number;
  order_in_collection?: number;
}

const norm = (t: string) => t.trim().toLowerCase();

export function inRole(role: Pick<RoleDefinition, 'collection_id' | 'tags'>, skill: RoleCandidate): boolean {
  if (role.collection_id && skill.collection_id === role.collection_id) return true;
  const tags = new Set(role.tags.map(norm));
  return (skill.functions ?? []).some((f) => tags.has(norm(f)));
}

/** Ready first, then by catalog priority, then collection order. */
function byReadiness(a: RoleCandidate, b: RoleCandidate) {
  return (
    Number(!!b.download) - Number(!!a.download) ||
    (b.priority_score ?? 0) - (a.priority_score ?? 0) ||
    (a.order_in_collection ?? 0) - (b.order_in_collection ?? 0)
  );
}

export function buildRoles(definitions: RoleDefinition[], skills: RoleCandidate[]) {
  return definitions.map((def) => {
    const members = skills.filter((s) => inRole(def, s)).sort(byReadiness);
    const ready = members.filter((s) => s.download).length;
    return {
      ...def,
      skill_ids: members.map((s) => s.id),
      counts: { total: members.length, ready, planned: members.length - ready },
    };
  });
}

export type Role = ReturnType<typeof buildRoles>[number];
