import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.ts';

export function NotFoundPage({ what = 'page' }: { what?: string }) {
  usePageMeta('Not found');
  return (
    <div className="container-page py-24 text-center" data-testid="not-found">
      <p className="t-eyebrow text-muted">Not found</p>
      <h1 className="t-section mt-4 text-ink">We couldn't find that {what}.</h1>
      <p className="mx-auto mt-3 max-w-md text-subtle">The link may be old, or the {what} may have moved. Everything in the library is one search away.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/skills" className="btn btn-primary">
          Explore skills
        </Link>
        <Link to="/" className="btn btn-secondary">
          Home
        </Link>
      </div>
    </div>
  );
}
