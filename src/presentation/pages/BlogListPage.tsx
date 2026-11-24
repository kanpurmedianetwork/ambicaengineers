import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Calendar, ArrowRight, Search, ShieldCheck, ChevronRight, Layers, MessageSquare } from 'lucide-react';
import { blogService } from '../../infrastructure/repositories/BlogServiceImpl';
import { SEOHead } from '../components/common/SEOHead';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { companyData } from '../../infrastructure/data/company.data';

export const BlogListPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const allPosts = blogService.getAllPosts();

  const categories = [
    'All',
    'Hydraulics & Pumps',
    'Hot Press Technology',
    'Filtration & Reliability',
    'Valves & Control',
    'Wood Panel Solutions'
  ];

  const filteredPosts = allPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesQuery = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  const featuredPost = allPosts[0];

  return (
    <div className="space-y-12 pb-20 bg-[#F8FAFC]">
      <SEOHead
        title="Technical Blogs & Hydraulic Guides | Ambica Engineers"
        description="Technical knowledge hub for hydraulic axial piston pumps, hot press cushion pads, ISO 4406 filtration, and wood panel plant maintenance guides."
        canonicalPath="/blogs"
        image="/images/og-image.jpg"
      />

      {/* Dark Header Banner for Transparent Nav */}
      <section className="relative bg-[#0A0F1D] text-white border-b border-slate-800 pt-32 pb-16 lg:pt-36 lg:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient Top Glow & Engineering Precision Grid */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1100px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(239,125,1,0.22),transparent_70%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_20%,#000_60%,transparent_100%)] opacity-80" />
        </div>

        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#EF7D01]/10 border border-[#EF7D01]/30 px-3.5 py-1 rounded-full text-xs font-semibold text-[#EF7D01]">
            <BookOpen className="w-3.5 h-3.5" />
            Engineering Insights &amp; Industrial Knowledge Hub
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white uppercase font-mono tracking-tight">
            TECHNICAL GUIDES &amp; BLOGS
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            In-depth fluid power engineering articles, cushion pad selection guides, pump sizing formulas, and preventive maintenance protocols curated by Ambica Engineers.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Search & Category Filter Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#EF7D01] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search technical guides..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#EF7D01] focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Featured Post Card (When no active search and 'All' category selected) */}
        {selectedCategory === 'All' && !searchQuery && featuredPost && (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              <div className="lg:col-span-5 bg-slate-900 relative min-h-[260px] sm:min-h-[320px] overflow-hidden">
                <img
                  src={featuredPost.featuredImage}
                  alt={featuredPost.imageAlt}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover object-center opacity-90 hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="amber" size="sm">
                    Featured Master Guide
                  </Badge>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
                    <span className="text-[#EF7D01] font-bold uppercase">{featuredPost.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredPost.publishedAt}
                    </span>
                  </div>

                  <Link to={`/blogs/${featuredPost.slug}`} className="group block">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-mono uppercase group-hover:text-[#EF7D01] transition-colors leading-snug">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {featuredPost.summary}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                  <div className="text-xs text-slate-500">
                    By <strong className="text-slate-800">{featuredPost.author.name}</strong> ({featuredPost.author.role})
                  </div>

                  <Link to={`/blogs/${featuredPost.slug}`}>
                    <Button variant="primary" size="sm" icon={<ArrowRight className="w-4 h-4" />}>
                      Read Complete Guide
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog Posts Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 uppercase font-mono tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#EF7D01]" />
              <span>Articles &amp; Field Engineering Reports</span>
            </h2>
            <span className="text-xs text-slate-500 font-mono">
              Showing {filteredPosts.length} article{filteredPosts.length === 1 ? '' : 's'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
              <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">No matching technical guides found</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try modifying your search query or reset the category filter to explore all available industrial insights.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  className="bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="aspect-[16/9] w-full bg-slate-900 relative overflow-hidden">
                      <img
                        src={post.featuredImage}
                        alt={post.imageAlt}
                        width={400}
                        height={225}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant="amber" size="xs">
                          {post.category}
                        </Badge>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#EF7D01]" />
                          {post.readTime}
                        </span>
                        <span>•</span>
                        <span>{post.publishedAt}</span>
                      </div>

                      <Link to={`/blogs/${post.slug}`}>
                        <h3 className="text-base font-bold text-slate-900 font-mono uppercase group-hover:text-[#EF7D01] transition-colors leading-snug line-clamp-2">
                          {post.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-[11px] text-slate-500 font-medium truncate max-w-[170px]">
                      {post.author.name}
                    </span>

                    <Link
                      to={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#EF7D01] hover:text-[#D66D00] transition-colors font-mono"
                    >
                      Read Guide <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Engineering Assistance CTA Banner */}
        <div className="bg-gradient-to-br from-[#0A0F1D] to-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-6">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-mono font-bold text-[#EF7D01] uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#EF7D01]" />
              Engineering Support &amp; Technical Sizing
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-mono uppercase text-white">
              Need Hydraulic Circuit Sizing or Cushion Pad Calculations?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Our application engineers provide instant part cross-referencing, displacement sizing, and custom cushion pad proposals for plywood, MDF, particle board, and laminate plants across India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`https://wa.me/${companyData.contact.whatsappNumber}?text=${encodeURIComponent('Hello Ambica Engineers, I read your technical guides and would like to consult an engineer regarding hydraulic circuit sizing.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold px-5 py-3 rounded-xl shadow-md transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Chat with Application Engineer (+91 76000 25020)
            </a>

            <Link to="/contact">
              <Button variant="outline" size="md">
                Contact Noida Headquarters
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
