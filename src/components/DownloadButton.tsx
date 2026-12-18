import { Download } from 'lucide-react';
import { asset } from '../utilities/paths.ts';
import { formatBytes } from '../utilities/format.ts';
import { afterDownloadLine } from '../utilities/install.ts';
import { upload } from '../utilities/catalog.ts';
import type { SkillSummary as Skill } from '../utilities/types.ts';

/**
 * The one primary action for a skill: download its ZIP. It does nothing else (no new tab,
 * no overlay, no stored state). The plain line underneath says what to do with the file.
 */
export function DownloadButton({ skill, size = 'md', showLine = true }: { skill: Skill; size?: 'md' | 'lg'; showLine?: boolean }) {
  if (!skill.download) return null;
  return (
    <div className="flex flex-col items-start gap-2">
      <a
        href={asset(skill.download.url)}
        download={skill.download.file}
        className={`btn btn-primary ${size === 'lg' ? 'min-h-12 px-6 text-base' : ''}`}
        aria-label={`Download ${skill.name} (${skill.download.file}, ${formatBytes(skill.download.bytes)})`}
        data-testid="download-skill"
      >
        <Download className="size-4" strokeWidth={2} aria-hidden="true" />
        Download
      </a>
      {showLine && <p className="t-meta text-muted">{afterDownloadLine(upload)}</p>}
    </div>
  );
}
