import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { categoryLandingData } from '../../infrastructure/data/categories.data';
import { productsData } from '../../infrastructure/data/products.data';
import { blogsData } from '../../infrastructure/data/blogs.data';
import seoConfig from '../../infrastructure/data/seoConfig.json';
import { SEOHead } from '../components/common/SEOHead';
import { BreadcrumbSchema, ItemListSchema } from '../components/common/StructuredData';
import { FAQSection } from '../components/common/FAQSection';
import { ProductCard } from '../components/catalog/ProductCard';
import { Button } from '../components/ui/Button';

export interface CategoryLandingPageProps {
  categoryId: 'hydraulic-pumps' | 'hydraulic-motors' | 'hydraulic-valves' | 'cushion-pads' | 'lubrication-systems';
}

export const CategoryLandingPage: React.FC<CategoryLandingPageProps> = ({ categoryId }) => {
  const content = categoryLandingData[categoryId];
  const seoMeta = seoConfig.categories.find((c) => c.id === categoryId);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [categoryId]);

  const categoryProducts = productsData.filter((p) => p.category === categoryId);
  const relatedBlogs = content.relatedBlogSlugs
    .map((slug) => blogsData.find((b) => b.slug === slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const title = seoMeta?.title || `${content.h1} | Ambica Engineers`.slice(0, 60);
  const description = seoMeta?.description || content.intro.slice(0, 155);

  return (
    <div className="space-y-14 pb-24 bg-[#F8FAFC]">
      <SEOHead
        title={title}
        description={description}
        canonicalPath={content.path}
        image={seoMeta?.image || '/images/og-image.jpg'}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: seoMeta?.name || categoryId, path: content.path },
        ]}
      />
      <ItemListSchema
        title={title}
        description={description}
        path={content.path}
        products={categoryProducts}
      />

      {/* Dark Header Banner */}
      <section className="relative bg-[#0A0F1D] text-white border-b border-slate-800 pt-32 pb-16 lg:pt-36 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(239,125,1,0.22),transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_20%,#000_60%,transparent_100%)] opacity-80" />
        </div>

        <div className="max-w-7xl mx-auto space-y-5 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-white transition-colors">Products</Link>
            <span>/</span>
            <span className="text-[#EF7D01] font-semibold">{seoMeta?.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 bg-[#EF7D01]/15 border border-[#EF7D01]/30 px-3.5 py-1 rounded-full text-xs font-semibold text-[#EF7D01]">
            <ShieldCheck className="w-3.5 h-3.5" />
            {content.badge}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white uppercase font-display tracking-tight max-w-4xl">
            {content.h1}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {content.intro}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
            {content.highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-200 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#EF7D01] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="text-xs font-mono font-semibold text-[#EF7D01] uppercase tracking-widest">
              Ex-Stock Inventory ({categoryProducts.length} Units)
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 uppercase font-display mt-1">
              In-Stock {seoMeta?.name} Portfolio
            </h2>
          </div>
          <Link to="/products">
            <Button variant="outline" size="sm" icon={<ArrowRight className="w-4 h-4" />}>
              View Complete Catalog
            </Button>
          </Link>
        </div>

        <div className={`grid gap-6 ${
          categoryProducts.length <= 2
            ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl'
            : categoryProducts.length === 4
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}>
          {categoryProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Engineering Selection Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#EF7D01] uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            Engineering Specification Matrix
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 uppercase font-display">
            {content.comparisonCaption}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white font-mono uppercase text-[11px]">
                  {content.comparisonHeaders.map((hdr, idx) => (
                    <th key={idx} className="p-3.5 border-r border-slate-800 last:border-r-0">
                      {hdr}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {content.comparisonRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-orange-50/40 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`p-3.5 border-r border-slate-200 last:border-r-0 font-mono text-[11px] ${
                          cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Related Technical Guides (Topic Cluster Internal Links) */}
      {relatedBlogs.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-mono font-semibold text-[#EF7D01] uppercase tracking-widest flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                Engineering Documentation
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 uppercase font-display mt-1">
                Related Technical Sizing &amp; Maintenance Guides
              </h2>
            </div>
            <Link to="/blogs" className="text-xs font-mono font-bold text-[#EF7D01] hover:underline">
              All Technical Guides →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedBlogs.map((blog) => (
              <Link
                key={blog.id}
                to={`/blogs/${blog.slug}`}
                className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs hover:border-[#EF7D01] hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2">
                  <div className="text-[10px] font-mono font-bold text-[#EF7D01] uppercase tracking-wider">
                    {blog.category} • {blog.readTime}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#EF7D01] transition-colors leading-snug">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {blog.summary}
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-[#EF7D01] inline-flex items-center gap-1">
                  Read Technical Guide <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Category FAQs with FAQPage JSON-LD */}
      <FAQSection
        faqs={content.faqs}
        title={`${seoMeta?.name || ''} Engineering FAQ`}
        subtitle={`Technical sourcing, interchangeability, and dispatch specifications for ${seoMeta?.name?.toLowerCase() || 'industrial fluid power systems'}.`}
        badge="Category Technical FAQ"
      />
    </div>
  );
};
