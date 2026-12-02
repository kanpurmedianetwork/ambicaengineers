import { Suspense } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell, AppRoutesView, AppPageComponents } from './presentation/components/layout/AppShell';
import { HomePage } from './presentation/pages/HomePage';
import { AboutPage } from './presentation/pages/AboutPage';
import { ProductsPage } from './presentation/pages/ProductsPage';
import { ProductDetailPage } from './presentation/pages/ProductDetailPage';
import { BrandPage } from './presentation/pages/BrandPage';
import { BrandsPage } from './presentation/pages/BrandsPage';
import { WoodPanelSolutionsPage } from './presentation/pages/WoodPanelSolutionsPage';
import { EventsPage } from './presentation/pages/EventsPage';
import { BlogListPage } from './presentation/pages/BlogListPage';
import { BlogPostPage } from './presentation/pages/BlogPostPage';
import { ContactPage } from './presentation/pages/ContactPage';
import { PrivacyPolicyPage } from './presentation/pages/PrivacyPolicyPage';
import { CategoryLandingPage } from './presentation/pages/CategoryLandingPage';
import { NotFoundPage } from './presentation/pages/NotFoundPage';

const ssrPages: AppPageComponents = {
  HomePage,
  AboutPage,
  ProductsPage,
  CategoryLandingPage,
  ProductDetailPage,
  BrandsPage,
  BrandPage,
  WoodPanelSolutionsPage,
  EventsPage,
  BlogListPage,
  BlogPostPage,
  ContactPage,
  PrivacyPolicyPage,
  NotFoundPage,
};

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppShell>
        <Suspense fallback={null}>
          <AppRoutesView pages={ssrPages} />
        </Suspense>
      </AppShell>
    </StaticRouter>
  );
}
