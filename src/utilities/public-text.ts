// Customer-facing wording rules, shared by sync (scripts/build-catalog.mjs) and the tests.
// The public site has exactly two statuses — "Available" and "Coming soon" — and never shows
// release-process, testing or internal wording. Pure and dependency-free.

/** Release-process and internal wording that must never reach a customer. */
export const BANNED_PUBLIC =
  /\bcowork\b|\bpreview release\b|\bpre-?release\b|\bbeta\b|\bpilots?\b|\bpiloting\b|\brelease[- ]candidates?\b|\bRCs?\b|verification pending|not yet verified|verified in (?:Copilot )?Chat|formally verified|formal verification|chat-verified|\bsimulat(?:ed|ion|ions)\b|\bT-S1\b|\bphase [1-3]\b|\bwaves? \d\b|\blibrary owner\b|pending approval|draft library|\bplaceholders?\b|not released|approved for (?:external )?(?:release|distribution)|\bpreview\b|\binternal(?:ly)?\b|\bour tests?\b|\btested by us\b|\btest(?:s)? pending\b|\bformal (?:install|execution|tests?)\b|answer[- ]key|success-criteria|08-validation|\bgraders?\b|\bgraded\b|\bT-[NS]\d\b|\btest IDs?\b/i;

/**
 * Example outputs and sample files tell a fictional customer story. There, ordinary business uses of a
 * few words are allowed ("a one-site pilot", "internal tie", "the evening pick wave", a design change
 * "Pending approval", "the approver is not the grader", a returned item that was "Graded"); everything else in BANNED_PUBLIC is still banned.
 */
export const STORY_ALLOWED = /\bpilots?\b|\bpiloting\b|\binternal(?:ly)?\b|\bwaves?\b|pending approval|\bgraders?\b|\bgraded\b/i;

/** Finds banned wording; `story` relaxes it for fictional example content. */
export function bannedIn(text: string, { story = false } = {}): string[] {
  const out: string[] = [];
  const re = new RegExp(BANNED_PUBLIC.source, 'gi');
  for (const m of text.matchAll(re)) {
    if (story && STORY_ALLOWED.test(m[0])) continue;
    out.push(m[0]);
  }
  return out;
}

// Rewrites that keep a useful sentence instead of dropping it.
const REWRITES: [RegExp, string][] = [
  [/\s*·\s*version \d+(?:\.\d+)+(?:\s*\([^)]*\))?/gi, ''],
  [/\s*\((?:pilot|release candidate|RC)\)/gi, ''],
  [/\bpilot group\b/g, 'first group'],
  [/\bPilot group\b/g, 'First group'],
  [/\bpilot users\b/g, 'first users'],
  [/\bPilot users\b/g, 'First users'],
  [/\bis piloting\b/g, 'is introducing'],
  [/\bPlaceholders to fill in\b/g, 'Fields to fill in'],
];

// Whole sections that only describe build or test status.
const STATUS_SECTION = /^#{2,3}\s+(?:the skills\b|status of\b|versions and status\b|evidence so far\b)/i;

function dropSentences(text: string, bad: (s: string) => boolean): string {
  return text
    .split(/(?<=[.;!?])\s+/)
    .filter((sentence) => !bad(sentence))
    .join(' ')
    .trim();
}

/**
 * Makes markdown or plain text customer-safe: applies the rewrites, removes status-only sections and
 * "Status" table columns, then drops any sentence, list item or table row that still matches `re`.
 */
export function publicText(md: string, re: RegExp = BANNED_PUBLIC, { story = false, extra }: { story?: boolean; extra?: RegExp } = {}): string {
  if (typeof md !== 'string') return md;
  const test = (s: string) => (story ? bannedIn(s, { story: true }).length > 0 : re.test(s)) || (!!extra && extra.test(s));
  let text = md;
  if (!story) for (const [from, to] of REWRITES) text = text.replace(from, to);
  const lines = text.split('\n');
  const out: string[] = [];
  let skipLevel = 0;
  let dropCol = -1;
  for (const line of lines) {
    const h = line.match(/^(#{1,6})\s/);
    if (h) {
      if (skipLevel && h[1].length <= skipLevel) skipLevel = 0;
      if (!skipLevel && !story && STATUS_SECTION.test(line)) { skipLevel = h[1].length; continue; }
    }
    if (skipLevel) continue;
    if (/^\s*\|/.test(line)) {
      const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      if (cells.some((c) => /^status$/i.test(c))) dropCol = cells.findIndex((c) => /^status$/i.test(c));
      const kept = dropCol >= 0 ? cells.filter((_, i) => i !== dropCol) : cells;
      if (test(kept[0] ?? '')) continue;
      out.push('| ' + kept.map((c) => (test(c) ? dropSentences(c, test) || '—' : c)).join(' | ') + ' |');
      continue;
    }
    dropCol = -1;
    if (!story && /^\s*\**Status(?: key)?:?\**:/i.test(line)) continue;
    if (!test(line)) { out.push(line); continue; }
    if (h) continue;
    const m = line.match(/^(\s*(?:[-*]|\d+\.)?\s*(?:\[[ x]\]\s*)?)(.*)$/)!;
    const rest = dropSentences(m[2], test);
    if (rest && !/^[:\-–—\s*]*$/.test(rest)) out.push(m[1] + rest);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n');
}
