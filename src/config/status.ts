import type { Availability } from '../utilities/types.ts';

// Status language. Never "Released" or "Approved" until the library owner approves external release.
export const STATUS: Record<Availability, { label: string; detail: string; tone: 'pilot' | 'rc' | 'verified' | 'planned' }> = {
  pilot: {
    label: 'Pilot',
    detail: 'Run in Copilot Chat by the library owner – formal verification pending',
    tone: 'pilot',
  },
  'release-candidate': { label: 'Release candidate', detail: 'Chat verification pending', tone: 'rc' },
  'chat-verified': { label: 'Verified in Copilot Chat', detail: 'Verified in Copilot Chat', tone: 'verified' },
  planned: { label: 'Planned', detail: 'In the library roadmap; not yet available to download', tone: 'planned' },
};

export const isAvailable = (a: Availability) => a !== 'planned';
