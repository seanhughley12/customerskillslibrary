// Real-time, outcome-oriented search across names, outcomes, descriptions, work activities,
// industry terms, example invocations and keywords. Pure and dependency-free (tested in Node).
import type { SkillSummary as Skill } from './types.ts';

const STOP = new Set(
  'a an the to for of and or my our me i with on in at by from what how do does can could would like help want need is are it this that be your you we us get make about into any some show give find'.split(' '),
);

// A few business synonyms so plain-language goals land on the right workflow.
const SYNONYMS: Record<string, string[]> = {
  budget: ['variance', 'plan', 'forecast'],
  variance: ['budget'],
  margin: ['profit', 'profitable', 'gross'],
  profit: ['margin'],
  defect: ['quality', 'scrap'],
  supplier: ['vendor', 'procurement', 'sourcing'],
  vendor: ['supplier'],
  cost: ['spend', 'saving', 'reduction'],
  reduce: ['reduction', 'saving', 'optimization'],
  executive: ['leadership', 'leader', 'exec'],
  meeting: ['transcript', 'notes'],
  deal: ['opportunity'],
  late: ['risk', 'slip', 'exception'],
  delay: ['risk', 'slip', 'exception', 'disruption'],
  shipment: ['shipping', 'freight', 'load'],
  ship: ['ocean', 'vessel', 'shipping'],
  truck: ['freight', 'load', 'carrier'],
  hire: ['onboarding', 'recruit'],
  outage: ['incident'],
  bl: ['bill', 'lading'],
};

export function stem(w: string): string {
  if (w.length <= 3) return w;
  if (w.endsWith('ies') && w.length > 4) return w.slice(0, -3) + 'y';
  if (w.endsWith('ing') && w.length > 5) return w.slice(0, -3);
  if (w.endsWith('ed') && w.length > 4) return w.slice(0, -2);
  if (w.endsWith('es') && w.length > 4 && !w.endsWith('ses')) return w.slice(0, -1);
  if (w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .split(/[^a-z0-9]+/)
    .filter((t) => t && !STOP.has(t))
    .map(stem);
}

interface Indexed {
  skill: Skill;
  fields: { tokens: Set<string>; weight: number }[];
  name: string;
  all: string;
}

const FIELD_WEIGHTS: [keyof Skill | ((s: Skill) => string), number][] = [
  ['name', 9],
  ['keywords', 6],
  ['description', 4],
  ['business_outcome', 3],
  ['example_invocations', 3],
  ['expected_outputs', 2.5],
  ['industries', 3],
  ['functions', 3],
  ['roles', 2],
  ['role_names', 3],
  ['collection', 2.5],
  ['min_information', 1],
];

const asText = (v: unknown) => (Array.isArray(v) ? v.join(' ') : typeof v === 'string' ? v : '');

export function buildIndex(skills: Skill[]): Indexed[] {
  return skills.map((skill) => {
    const fields = FIELD_WEIGHTS.map(([key, weight]) => {
      const text = typeof key === 'function' ? key(skill) : asText(skill[key]);
      return { tokens: new Set(tokenize(text)), weight };
    });
    const all = FIELD_WEIGHTS.map(([k]) => (typeof k === 'function' ? k(skill) : asText(skill[k]))).join(' ').toLowerCase();
    return { skill, fields, name: skill.name.toLowerCase(), all };
  });
}

function termScore(term: string, idx: Indexed): number {
  let best = 0;
  for (const f of idx.fields) {
    if (f.tokens.has(term)) best = Math.max(best, f.weight);
    else if (term.length >= 4) {
      for (const t of f.tokens) {
        if (t.length >= 4 && (t.startsWith(term) || term.startsWith(t))) {
          best = Math.max(best, f.weight * 0.6);
          break;
        }
      }
    }
  }
  return best;
}

export interface SearchHit {
  skill: Skill;
  score: number;
}

export function search(index: Indexed[], query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  const terms = [...new Set(tokenize(q))];
  if (!terms.length) return index.map((i) => ({ skill: i.skill, score: 0 }));
  const hits: SearchHit[] = [];
  for (const idx of index) {
    let score = 0;
    let matched = 0;
    for (const term of terms) {
      let s = termScore(term, idx);
      if (!s) {
        for (const syn of SYNONYMS[term] ?? []) s = Math.max(s, termScore(stem(syn), idx) * 0.7);
      }
      if (s) matched++;
      score += s;
    }
    if (!matched) continue;
    const coverage = matched / terms.length;
    if (terms.length > 1 && coverage < 0.5) continue;
    score += coverage * coverage * 10;
    if (idx.name.includes(q)) score += 20;
    else if (q.length > 3 && idx.all.includes(q)) score += 6;
    hits.push({ skill: idx.skill, score });
  }
  return hits.sort((a, b) => b.score - a.score || Number(!!b.skill.download) - Number(!!a.skill.download));
}
