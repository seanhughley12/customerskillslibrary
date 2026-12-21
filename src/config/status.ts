import type { Availability } from '../utilities/types.ts';

// The only two public statuses. Release stage and test status stay in the content catalog.
export const STATUS: Record<Availability, { label: string; detail: string }> = {
  available: { label: 'Available', detail: 'Ready to download' },
  planned: { label: 'Coming soon', detail: 'Not yet available to download' },
};

export const isAvailable = (a: Availability) => a === 'available';
