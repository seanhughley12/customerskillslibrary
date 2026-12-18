// Markdown docs are bundled (lazy chunks on the hosted build, inlined in the portable build),
// so pages render without fetching files — which file:// pages cannot do.
const loaders = import.meta.glob('../../catalog/docs/**/*.md', { query: '?raw', import: 'default' }) as Record<
  string,
  () => Promise<string>
>;

const key = (url: string) => `../../catalog/docs/${url.replace(/^\//, '')}`;

export const hasDoc = (url: string | null | undefined) => !!url && key(url) in loaders;

export function loadDoc(url: string): Promise<string> {
  const loader = loaders[key(url)];
  return loader ? loader() : Promise.reject(new Error(`No document ${url}`));
}
