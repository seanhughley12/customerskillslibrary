import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Wordmark } from '../components/Wordmark.tsx';
import { SiteFooter } from './SiteFooter.tsx';
import { site } from '../utilities/catalog.ts';

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/skills', label: 'Explore Skills' },
  { to: '/roles', label: 'Roles' },
  { to: '/industries', label: 'Industries' },
  { to: '/for-it', label: 'For IT' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/quick-start', label: 'Quick Start' },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export function SiteLayout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only z-50 rounded-lg bg-white px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <ScrollManager />
      <p className="bg-canvas py-1.5 text-center text-[12px] leading-snug text-muted" data-testid="preview-notice">
        {site.preview_notice}
      </p>
      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200 ${
          scrolled || open ? 'border-line bg-white/90 backdrop-blur-md' : 'border-transparent bg-canvas'
        }`}
      >
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <Wordmark />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.end}
                    className={({ isActive }) =>
                      `inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 text-[14.5px] xl:px-3 transition-colors duration-150 ${
                        isActive ? 'font-medium text-ink' : 'text-subtle hover:text-ink'
                      }`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <button
            ref={btn}
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-lg text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" aria-label="Main" className="fade-in h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-white lg:hidden">
            <ul className="container-page py-4">
              {NAV.map((n) => (
                <li key={n.to} className="border-b border-line last:border-0">
                  <NavLink
                    to={n.to}
                    end={n.end}
                    className={({ isActive }) => `flex min-h-14 items-center text-xl tracking-tight ${isActive ? 'font-semibold text-ink' : 'text-ink/85'}`}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="container-page pb-8">
              <Link to="/skills" className="btn btn-dark w-full">
                Find a skill
              </Link>
            </div>
          </nav>
        )}
      </header>
      <main id="main" className="flex-1" tabIndex={-1}>
        <Suspense fallback={<div className="container-page min-h-[60vh] py-16" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
