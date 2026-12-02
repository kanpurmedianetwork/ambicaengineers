import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RFQProvider, useRFQ } from '../../context/RFQContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingRFQButton } from '../rfq/FloatingRFQButton';

const LazyRFQDrawer = lazy(() =>
  import('../rfq/RFQDrawer').then((m) => ({ default: m.RFQDrawer }))
);

const RFQDrawerSlot: React.FC = () => {
  const { isDrawerOpen } = useRFQ();
  if (!isDrawerOpen) return null;
  return (
    <Suspense fallback={null}>
      <LazyRFQDrawer />
    </Suspense>
  );
};

export interface AppPageComponents {
  HomePage: React.ComponentType;
  AboutPage: React.ComponentType;
  ProductsPage: React.ComponentType;
  CategoryLandingPage: React.ComponentType<{
    categoryId: 'hydraulic-pumps' | 'hydraulic-motors' | 'hydraulic-valves' | 'cushion-pads' | 'lubrication-systems';
  }>;
  ProductDetailPage: React.ComponentType;
  BrandsPage: React.ComponentType;
  BrandPage: React.ComponentType;
  WoodPanelSolutionsPage: React.ComponentType;
  EventsPage: React.ComponentType;
  BlogListPage: React.ComponentType;
  BlogPostPage: React.ComponentType;
  ContactPage: React.ComponentType;
  PrivacyPolicyPage: React.ComponentType;
  NotFoundPage: React.ComponentType;
}

export const AppRoutesView: React.FC<{ pages: AppPageComponents }> = ({ pages }) => {
  const {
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
  } = pages;

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about-us" element={<AboutPage />} />
      <Route path="/about" element={<Navigate to="/about-us" replace />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/hydraulic-pumps" element={<CategoryLandingPage categoryId="hydraulic-pumps" />} />
      <Route path="/hydraulic-motors" element={<CategoryLandingPage categoryId="hydraulic-motors" />} />
      <Route path="/hydraulic-valves" element={<CategoryLandingPage categoryId="hydraulic-valves" />} />
      <Route path="/cushion-pads" element={<CategoryLandingPage categoryId="cushion-pads" />} />
      <Route path="/lubrication-systems" element={<CategoryLandingPage categoryId="lubrication-systems" />} />
      <Route path="/products/:slug" element={<ProductDetailPage />} />
      <Route path="/product-page/:slug" element={<ProductDetailPage />} />
      <Route path="/items/:slug" element={<ProductDetailPage />} />
      <Route path="/brands" element={<BrandsPage />} />
      <Route path="/brands/:brandId" element={<BrandPage />} />
      <Route path="/solutions/wood-panel" element={<WoodPanelSolutionsPage />} />
      <Route path="/wood-panel-solutions" element={<Navigate to="/solutions/wood-panel" replace />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/blogs" element={<BlogListPage />} />
      <Route path="/blogs/:slug" element={<BlogPostPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <RFQProvider>
      <div className="min-h-screen flex flex-col bg-[#0A0F1D] text-slate-900 selection:bg-[#EF7D01] selection:text-white font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <RFQDrawerSlot />
        <FloatingRFQButton />
      </div>
    </RFQProvider>
  );
};
