import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { asset } from '../utilities/paths.ts';

/** GitHub-flavoured Markdown; relative links and images resolve against `baseDir` (an app asset folder). */
export function Markdown({ children, baseDir, className = '' }: { children: string; baseDir?: string; className?: string }) {
  const resolve = (url: string) => {
    if (!url || /^(https?:|mailto:|#|data:)/.test(url)) return url;
    if (url.startsWith('/')) return asset(url);
    return baseDir ? asset(`${baseDir.replace(/\/$/, '')}/${url}`) : url;
  };
  const components: Components = {
    table: ({ node: _n, ...props }) => (
      <div className="table-wrap" role="region" aria-label="Table" tabIndex={0}>
        <table {...props} />
      </div>
    ),
    img: ({ node: _n, alt, src, ...props }) => (
      <img {...props} alt={alt ?? ''} src={typeof src === 'string' ? resolve(src) : undefined} loading="lazy" />
    ),
    a: ({ node: _n, href, ...props }) => {
      const external = typeof href === 'string' && /^https?:/.test(href);
      return <a {...props} href={href ? resolve(href) : undefined} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} />;
    },
  };
  return (
    <div className={`md ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}

export { InlineMd } from './InlineMd.tsx';
