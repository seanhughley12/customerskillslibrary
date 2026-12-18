// Collection / rollout ZIP planning and assembly. Shared by the browser (custom rollout ZIP)
// and Node (scripts/build-collections.mjs, tests), so it only imports fflate and local types.
import { zipSync, strToU8 } from 'fflate';
import type { Skill } from './types.ts';

export interface BundleEntrySource {
  path: string;
  url?: string;
  text?: string;
}

export interface BundlePlan {
  name: string;
  entries: BundleEntrySource[];
}

export interface PlanOptions {
  title: string;
  skills: Skill[];
  installSteps: string[];
  libraryUrl: string | null;
  generated: string;
  includeSamples?: boolean;
}

export const STATUS_TEXT: Record<string, string> = {
  pilot: 'Pilot – run in Copilot Chat by the library owner – formal verification pending',
  'release-candidate': 'Release candidate – Chat verification pending',
  'chat-verified': 'Verified in Copilot Chat',
  planned: 'Planned',
};

const stripMd = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');

export function readmeFor(opts: PlanOptions): string {
  const ready = opts.skills.filter((s) => s.download);
  const lines: string[] = [];
  lines.push(`# ${opts.title}`, '');
  lines.push('From The Skills Exchange — ready-to-use workflows for Microsoft 365 Copilot Chat. Less prompting. More doing.', '');
  lines.push('## What is in this download', '');
  for (const s of ready) {
    lines.push(`- **${s.name}** ${s.version ? `${s.version} ` : ''}— ${s.description}`);
    lines.push(`  - File: \`skills/${s.slug}.zip\` · ${STATUS_TEXT[s.availability] ?? s.availability}`);
  }
  lines.push('');
  lines.push('## Add a skill to Copilot (about 2 minutes each)', '');
  lines.push('Copilot takes one skill per upload. Unzip this download, then upload each file in `skills/` on its own — keep each skill ZIP zipped:', '');
  const steps = opts.installSteps.length ? opts.installSteps : ['Upload the skill ZIP in Microsoft 365 Copilot (Plugins → Add → Upload).'];
  steps.forEach((step, i) => lines.push(`${i + 1}. ${stripMd(step)}`));
  lines.push('');
  lines.push('## Then just ask', '');
  for (const s of ready) {
    const ask = s.first_run ?? s.sample_invocation ?? s.example_invocations[0];
    if (ask) lines.push(`- ${s.name}: "${ask}"`);
  }
  lines.push('', 'Every skill carries a fictional sample, so the first run needs no data of your own.');
  if (opts.includeSamples !== false && ready.some((s) => s.samples)) {
    lines.push('The same sample files are in `samples/` if you want to look at them or attach them yourself.');
  }
  lines.push('');
  lines.push('## Good to know', '');
  lines.push('- Needs a Microsoft Copilot (Premium) licence. Not available in Copilot Chat (Basic) or in tenants that use Microsoft Purview Information Barriers.');
  lines.push('- No connectors are required. Skills draft; they never send, post, book or update anything.');
  lines.push('- Each person adds each skill they want. Organization-wide deployment (a Microsoft 365 app package): coming soon — not yet available or tested for this library.');
  lines.push('- Preview release — not yet approved for external distribution.');
  lines.push('');
  if (opts.libraryUrl) lines.push(`Browse every skill, see example outputs and full instructions: ${opts.libraryUrl}`, '');
  lines.push(`Generated ${opts.generated}. Independent library of workflows for Microsoft 365 Copilot. Not an official Microsoft product.`, '');
  return lines.join('\n');
}

export function planBundle(opts: PlanOptions): BundlePlan {
  const entries: BundleEntrySource[] = [{ path: 'README.md', text: readmeFor(opts) }];
  for (const s of opts.skills) {
    if (!s.download) continue;
    entries.push({ path: `skills/${s.slug}.zip`, url: s.download.url });
    if (opts.includeSamples !== false && s.samples) {
      for (const f of s.samples.files) entries.push({ path: `samples/${s.slug}/${f.name}`, url: f.url });
    }
  }
  return { name: opts.title, entries };
}

export async function assembleZip(
  plan: BundlePlan,
  fetchBytes: (url: string) => Promise<Uint8Array>,
  mtime: Date = new Date('2026-01-01T00:00:00Z'),
): Promise<Uint8Array> {
  const files: Record<string, [Uint8Array, { level: 0 | 9; mtime: Date }]> = {};
  for (const e of plan.entries) {
    const data = e.text != null ? strToU8(e.text) : await fetchBytes(e.url as string);
    const isZip = e.path.endsWith('.zip');
    files[e.path] = [data, { level: isZip ? 0 : 9, mtime }];
  }
  return zipSync(files, { mtime });
}
