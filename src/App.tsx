import React, { Suspense, lazy } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { AppShell, AppRoutesView, AppPageComponents } from './presentation/components/layout/AppShell';
import { HomePage } from './presentation/pages/HomePage';

const clientPages: AppPageComponents = {
  HomePage,
  AboutPage: lazy(() => import('./presentation/pages/AboutPage').then((m) => ({ default: m.AboutPage }))),
  ProductsPage: lazy(() => import('./presentation/pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))),
  CategoryLandingPage: lazy(() =>
    import('./presentation/pages/CategoryLandingPage').then((m) => ({ default: m.CategoryLandingPage }))
  ),
  ProductDetailPage: lazy(() =>
    import('./presentation/pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
  ),
  BrandsPage: lazy(() => import('./presentation/pages/BrandsPage').then((m) => ({ default: m.BrandsPage }))),
  BrandPage: lazy(() => import('./presentation/pages/BrandPage').then((m) => ({ default: m.BrandPage }))),
  WoodPanelSolutionsPage: lazy(() =>
    import('./presentation/pages/WoodPanelSolutionsPage').then((m) => ({ default: m.WoodPanelSolutionsPage }))
  ),
  EventsPage: lazy(() => import('./presentation/pages/EventsPage').then((m) => ({ default: m.EventsPage }))),
  BlogListPage: lazy(() => import('./presentation/pages/BlogListPage').then((m) => ({ default: m.BlogListPage }))),
  BlogPostPage: lazy(() => import('./presentation/pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage }))),
  ContactPage: lazy(() => import('./presentation/pages/ContactPage').then((m) => ({ default: m.ContactPage }))),
  PrivacyPolicyPage: lazy(() =>
    import('./presentation/pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
  ),
  NotFoundPage: lazy(() => import('./presentation/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))),
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppShell>
        <Suspense fallback={null}>
          <AppRoutesView pages={clientPages} />
        </Suspense>
      </AppShell>
      <Analytics />
    </BrowserRouter>
  );
};

export default App;
