const modules = import.meta.glob('../../content/previews/*.json', { eager: true, import: 'default' }) as Record<string, unknown>;

export function previewData<T = unknown>(path: string | null | undefined): T | null {
  if (!path) return null;
  const file = path.split('/').pop();
  const hit = Object.entries(modules).find(([k]) => k.endsWith('/' + file));
  return (hit?.[1] as T) ?? null;
}
