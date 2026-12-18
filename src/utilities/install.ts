// Upload wording, taken from the install guide (catalog/site.json → install.steps) so the site never
// drifts from it. Runs in the browser and in Node, so it has no imports.

export interface UploadHelp {
  /** e.g. "Plugins → Add → Upload" */
  path: string;
  /** The guide's own sentence, e.g. "In Microsoft 365 Copilot, select **Plugins** → **Add** → **Upload**." */
  sentence: string;
  /** The newer Home-layout variant, for collapsed help only. */
  homeLayout: string | null;
}

const FALLBACK: UploadHelp = {
  path: 'Plugins → Add → Upload',
  sentence: 'In Microsoft 365 Copilot, select **Plugins** → **Add** → **Upload**.',
  homeLayout:
    'If your Copilot shows the newer Home layout instead: open **Home**, right-click **Agents**, choose **More agents**, then **Add** → **Upload skill**.',
};

export function uploadHelp(installSteps: string[] | undefined | null): UploadHelp {
  const step = (installSteps ?? []).find((s) => /Plugins/.test(s));
  if (!step) return FALLBACK;
  const sentenceMatch = step.match(/^(.+?\.)(\s+|$)/);
  const sentence = sentenceMatch ? sentenceMatch[1] : step;
  const chain = sentence.match(/\*\*Plugins\*\*(?:\s*→\s*\*\*[^*]+\*\*)+/);
  const path = chain ? chain[0].replace(/\*\*/g, '') : FALLBACK.path;
  const rest = step.slice(sentence.length).trim();
  return { path, sentence, homeLayout: rest || null };
}

/** The one line under every Download button. */
export function afterDownloadLine(help: UploadHelp): string {
  return `Then in Copilot: ${help.path}, and choose this file.`;
}
