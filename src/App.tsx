import { lazy } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { SiteLayout } from './layouts/SiteLayout.tsx';
import { HomePage } from './pages/HomePage.tsx';
const ExplorePage = lazy(() => import('./pages/ExplorePage.tsx').then((m) => ({ default: m.ExplorePage })));
const SkillPage = lazy(() => import('./pages/SkillPage.tsx').then((m) => ({ default: m.SkillPage })));
const CollectionPage = lazy(() => import('./pages/CollectionPage.tsx').then((m) => ({ default: m.CollectionPage })));
const RolesPage = lazy(() => import('./pages/RolesPage.tsx').then((m) => ({ default: m.RolesPage })));
const RolePage = lazy(() => import('./pages/RolePage.tsx').then((m) => ({ default: m.RolePage })));
const IndustriesPage = lazy(() => import('./pages/IndustriesPage.tsx').then((m) => ({ default: m.IndustriesPage })));
const IndustryPage = lazy(() => import('./pages/IndustryPage.tsx').then((m) => ({ default: m.IndustryPage })));
const ForItPage = lazy(() => import('./pages/ForItPage.tsx').then((m) => ({ default: m.ForItPage })));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage.tsx').then((m) => ({ default: m.HowItWorksPage })));
const QuickStartPage = lazy(() => import('./pages/QuickStartPage.tsx').then((m) => ({ default: m.QuickStartPage })));
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { roles, getCollection } from './utilities/catalog.ts';
import { isHashRouter } from './utilities/paths.ts';

/** Old /functions/:fn links (role slug, or the role's collection slug) now land on /roles/:slug. */
function FunctionRedirect() {
  const { fn } = useParams();
  const r = roles.find((x) => x.slug === fn || (x.collection_id && getCollection(x.collection_id)?.slug === fn));
  return r ? <Navigate to={`/roles/${r.slug}`} replace /> : <NotFoundPage what="role" />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="skills" element={<ExplorePage />} />
        <Route path="skills/:slug" element={<SkillPage />} />
        <Route path="collections/:slug" element={<CollectionPage />} />
        <Route path="functions/:fn" element={<FunctionRedirect />} />
        <Route path="roles" element={<RolesPage />} />
        <Route path="roles/:slug" element={<RolePage />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="industries/:slug" element={<IndustryPage />} />
        <Route path="for-it" element={<ForItPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="quick-start" element={<QuickStartPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export function App() {
  if (isHashRouter) {
    return (
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    );
  }
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <AppRoutes />
    </BrowserRouter>
  );
}
