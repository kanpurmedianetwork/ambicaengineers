import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Clock, 
  Calendar, 
  HelpCircle, 
  ChevronDown, 
  Share2, 
  MessageSquare, 
  ShieldCheck, 
  Info, 
  AlertTriangle, 
  Lightbulb,
  ShoppingBag,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { blogService } from '../../infrastructure/repositories/BlogServiceImpl';
import { SEOHead } from '../components/common/SEOHead';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { companyData } from '../../infrastructure/data/company.data';
import { productsData } from '../../infrastructure/data/products.data';
import { Product } from '../../domain/entities/Product';
import { NotFoundPage } from './NotFoundPage';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const post = slug ? blogService.getPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedPosts = blogService.getRelatedPosts(post.slug, 3);

  // Look up related product entities
  const relatedProducts: Product[] = (post.relatedProductSlugs || [])
    .map(prodSlug => productsData.find((p: Product) => p.slug === prodSlug))
    .filter((p): p is Product => Boolean(p));

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="space-y-12 pb-24 bg-[#F8FAFC]">
      <SEOHead
        title={post.metaTitle}
        description={post.metaDescription}
        canonicalPath={`/blogs/${post.slug}`}
        image={post.featuredImage}
        type="article"
      />

      {/* Structured Schema.org Data for SEO, AEO & GEO Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              '@id': `https://www.ambicaengineers.in/blogs/${post.slug}#article`,
              headline: post.title,
              description: post.metaDescription,
              image: post.featuredImage.startsWith('http')
                ? post.featuredImage
                : `https://www.ambicaengineers.in${post.featuredImage}`,
              datePublished: post.publishedAt,
              dateModified: post.updatedAt,
              author: {
                '@type': 'Organization',
                name: post.author.name,
                url: 'https://www.ambicaengineers.in',
              },
              publisher: {
                '@type': 'Organization',
                name: 'Ambica Engineers & Lubricants Ltd',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.ambicaengineers.in/images/logo.png',
                },
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': `https://www.ambicaengineers.in/blogs/${post.slug}`,
              },
              keywords: post.keywords.join(', '),
              articleSection: post.category,
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: 'https://www.ambicaengineers.in/',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Technical Guides',
                  item: 'https://www.ambicaengineers.in/blogs',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: post.title,
                  item: `https://www.ambicaengineers.in/blogs/${post.slug}`,
                },
              ],
            },
            ...(post.faqs && post.faqs.length > 0
              ? [
                  {
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: post.faqs.map((faq) => ({
                      '@type': 'Question',
                      name: faq.question,
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.answer,
                      },
                    })),
                  },
                ]
              : []),
          ]),
        }}
      />

      {/* Article Header & Breadcrumbs */}
      <section className="relative bg-[#0A0F1D] text-white border-b border-slate-800 pt-32 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient Top Glow & Engineering Precision Grid */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(239,125,1,0.22),transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_20%,#000_60%,transparent_100%)] opacity-80" />
        </div>

        <div className="max-w-4xl mx-auto space-y-5 relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 font-mono flex-wrap">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/blogs" className="hover:text-[#EF7D01] transition-colors">Technical Guides</Link>
            <span>/</span>
            <span className="text-[#EF7D01] font-semibold">{post.category}</span>
          </nav>

          {/* Metadata badges */}
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="amber" size="sm">
              {post.category}
            </Badge>
            <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#EF7D01]" />
                {post.readTime}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#EF7D01]" />
                Published {post.publishedAt}
              </span>
            </div>
          </div>

          {/* Article Title */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase font-mono leading-tight tracking-tight">
            {post.title}
          </h1>

          {/* Author Byline & Social Share */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#EF7D01]/20 border border-[#EF7D01]/40 flex items-center justify-center text-[#EF7D01] font-bold text-xs font-mono">
                {post.author.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-slate-200">{post.author.name}</div>
                <div className="text-[11px] text-slate-400">{post.author.role}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer text-xs font-mono"
                title="Copy link to clipboard"
              >
                <Share2 className="w-3.5 h-3.5" />
                {copied ? 'Link Copied!' : 'Share Article'}
              </button>

              <a
                href={`https://wa.me/${companyData.contact.whatsappNumber}?text=${encodeURIComponent(`Hello Ambica Engineers, I am reading your guide: "${post.title}" and would like to consult with an engineer.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white transition-colors text-xs font-bold"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Ask Engineer on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Body & Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content Column */}
          <main className="lg:col-span-8 space-y-8">
            {/* Featured Image */}
            <div className="rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/90 shadow-sm aspect-[16/9] relative">
              <img
                src={post.featuredImage}
                alt={post.imageAlt}
                width={800}
                height={450}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Executive Summary Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-2">
              <div className="text-xs font-bold font-mono text-[#EF7D01] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#EF7D01]" />
                Technical Executive Summary
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {post.summary}
              </p>
            </div>

            {/* Structured Sections */}
            <div className="space-y-10">
              {post.sections.map((section) => (
                <article key={section.id} id={section.id} className="space-y-4 scroll-mt-28">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 uppercase font-mono tracking-tight pb-2 border-b border-slate-200">
                    {section.title}
                  </h2>

                  {/* Paragraphs */}
                  <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {section.content.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Optional Callout Block */}
                  {section.callout && (
                    <div className={`p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm space-y-1 ${
                      section.callout.type === 'tip'
                        ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                        : section.callout.type === 'warning'
                        ? 'bg-rose-50/80 border-rose-200 text-rose-900'
                        : 'bg-sky-50/80 border-sky-200 text-sky-900'
                    }`}>
                      <div className="font-bold flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider">
                        {section.callout.type === 'tip' && <Lightbulb className="w-4 h-4 text-emerald-600" />}
                        {section.callout.type === 'warning' && <AlertTriangle className="w-4 h-4 text-rose-600" />}
                        {section.callout.type === 'info' && <Info className="w-4 h-4 text-sky-600" />}
                        <span>{section.callout.title || 'Technical Recommendation'}</span>
                      </div>
                      <p className="text-xs leading-relaxed">{section.callout.text}</p>
                    </div>
                  )}

                  {/* Optional Data Table */}
                  {section.table && (
                    <div className="my-6 rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                      {section.table.caption && (
                        <div className="bg-slate-50 px-4 py-2 text-[11px] font-mono font-bold text-slate-700 border-b border-slate-200">
                          {section.table.caption}
                        </div>
                      )}
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-slate-900 text-white font-mono uppercase text-[11px]">
                              {section.table.headers.map((hdr, hIdx) => (
                                <th key={hIdx} className="p-3 border-r border-slate-800 last:border-r-0">
                                  {hdr}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 bg-white">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="p-3 border-r border-slate-200 last:border-r-0 text-slate-700 font-mono text-[11px]">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Subsections if any */}
                  {section.subsections && section.subsections.length > 0 && (
                    <div className="space-y-4 pt-2">
                      {section.subsections.map((sub, sIdx) => (
                        <div key={sIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
                          <h3 className="text-sm font-bold text-slate-900 font-mono uppercase text-[#EF7D01]">
                            {sub.title}
                          </h3>
                          {sub.content.map((subPara, spIdx) => (
                            <p key={spIdx} className="text-xs text-slate-600 leading-relaxed">
                              {subPara}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* In-Article Related Components & Spare Parts */}
            {relatedProducts.length > 0 && (
              <div className="pt-8 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="text-[11px] font-mono text-[#EF7D01] font-bold uppercase tracking-wider">
                      Genuine Sourcing &amp; Direct Stockist
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 uppercase font-mono">
                      Referenced Components In This Technical Guide
                    </h3>
                  </div>
                  <Link to="/products" className="text-xs font-mono font-bold text-[#EF7D01] hover:underline flex items-center gap-1">
                    View Catalog <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedProducts.map((prod) => prod && (
                    <div key={prod.id} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3.5 hover:border-[#EF7D01] transition-colors">
                      <div className="w-16 h-16 rounded-xl bg-slate-100 shrink-0 overflow-hidden flex items-center justify-center p-1 border border-slate-200">
                        <img src={prod.imageUrl} alt={prod.name} width={64} height={64} className="w-full h-full object-contain" />
                      </div>
                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="text-[10px] font-mono uppercase text-[#EF7D01] font-bold">
                          {prod.brand} • {prod.series}
                        </div>
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {prod.name}
                        </div>
                        <Link
                          to={`/products/${prod.slug}`}
                          className="text-[11px] text-[#EF7D01] hover:underline font-mono inline-flex items-center gap-1 font-semibold"
                        >
                          Specs &amp; RFQ →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technical FAQ Accordion */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="pt-8 border-t border-slate-200 space-y-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-[#EF7D01] font-bold uppercase tracking-wider flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" />
                    Engineering FAQ
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 uppercase font-mono">
                    Frequently Asked Questions
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {post.faqs.map((faq, fIdx) => (
                    <div key={fIdx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                      <button
                        onClick={() => toggleFaq(fIdx)}
                        className="w-full p-4 text-left font-semibold text-xs sm:text-sm text-slate-900 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown className={`w-4 h-4 text-[#EF7D01] shrink-0 transition-transform duration-200 ${
                          activeFaq === fIdx ? 'rotate-180' : ''
                        }`} />
                      </button>
                      {activeFaq === fIdx && (
                        <div className="p-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Author Bio Box */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#EF7D01] text-lg font-bold font-mono shrink-0">
                {post.author.name.charAt(0)}
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <div className="text-xs font-mono font-bold text-[#EF7D01] uppercase tracking-wider">
                  Author &amp; Technical Desk
                </div>
                <div className="text-base font-bold text-slate-900">
                  {post.author.name}
                </div>
                <div className="text-xs font-semibold text-[#EF7D01] font-mono">
                  {post.author.role}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Authored by the engineers who build, service, and commission industrial hydraulic systems and wood panel press lines at Ambica Engineers &amp; Lubricants Ltd. With 44+ years of industrial legacy across India, our engineering desk assists manufacturing plants with OEM hydraulic sourcing, thermal cushion pad sizing, and rapid breakdown support.
                </p>
              </div>
            </div>
          </main>

          {/* Sticky Sidebar Column */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Table of Contents Sticky Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24 space-y-4">
              <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center justify-between">
                <span>In This Technical Guide</span>
                <span className="text-[10px] text-[#EF7D01] font-semibold">{post.sections.length} Sections</span>
              </div>

              <nav className="space-y-1.5">
                {post.sections.map((section, idx) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-xs text-slate-600 hover:text-[#EF7D01] hover:bg-orange-50/70 p-2 rounded-lg transition-colors leading-snug font-medium"
                  >
                    <span className="text-slate-400 font-mono mr-1.5">{idx + 1}.</span>
                    {section.title.replace(/^\d+\.\s*/, '')}
                  </a>
                ))}
              </nav>

              {/* Direct WhatsApp Consultation Widget */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="text-xs font-bold text-slate-900">
                  Discuss This Topic With an Engineer
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Have a question about part interchange or press sizing? Reach our senior engineers directly on WhatsApp.
                </p>
                <a
                  href={`https://wa.me/${companyData.contact.whatsappNumber}?text=${encodeURIComponent(`Hello Ambica Engineers, I read your article "${post.title}" and would like to discuss technical application parameters.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-xs transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Chat on WhatsApp (+91 76000 25020)
                </a>
              </div>

              {/* RFQ CTA */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-[11px] text-slate-600 space-y-2">
                <div className="font-semibold text-slate-800 flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#EF7D01]" />
                  Need Official Proforma Quotation?
                </div>
                <p className="text-[10px] text-slate-500">
                  Submit part numbers and quantities to receive same-day commercial pricing.
                </p>
                <Link to="/contact" className="block text-center text-xs font-bold text-[#EF7D01] hover:underline font-mono">
                  Submit Technical RFQ →
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Technical Articles Section */}
        {relatedPosts.length > 0 && (
          <div className="pt-16 mt-16 border-t border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-[#EF7D01] uppercase tracking-wider">
                  Recommended Reading
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-mono uppercase">
                  Related Technical Engineering Guides
                </h2>
              </div>
              <Link to="/blogs" className="text-xs font-mono font-bold text-[#EF7D01] hover:underline flex items-center gap-1">
                All Guides <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rPost) => (
                <Card
                  key={rPost.id}
                  className="bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  <div className="aspect-[16/9] w-full bg-slate-900 overflow-hidden relative">
                    <img
                      src={rPost.featuredImage}
                      alt={rPost.imageAlt}
                      width={400}
                      height={225}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <Badge variant="amber" size="xs">
                        {rPost.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#EF7D01]" />
                        {rPost.readTime}
                      </div>
                      <Link to={`/blogs/${rPost.slug}`}>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 font-mono uppercase group-hover:text-[#EF7D01] transition-colors leading-snug line-clamp-2">
                          {rPost.title}
                        </h3>
                      </Link>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-mono">{rPost.publishedAt}</span>
                      <Link
                        to={`/blogs/${rPost.slug}`}
                        className="text-[11px] font-bold text-[#EF7D01] hover:underline font-mono"
                      >
                        Read →
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
