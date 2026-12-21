export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;

/** Removes markdown emphasis for places that render plain text. */
export const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');

export const sentenceCase = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** "12 available · 3 coming soon", leaving out a part that is zero. */
export function availabilityLine(available: number, comingSoon: number): string {
  const parts = [];
  if (available || !comingSoon) parts.push(`${available} available`);
  if (comingSoon) parts.push(`${comingSoon} coming soon`);
  return parts.join(' · ');
}
