import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { blogPosts, industryNewsPosts } from '@/mocks/blogData';

const categories = ['All', 'Industry News', 'Compliance Basics', 'Audit Prep', 'Case Studies', 'Cost Analysis', 'DataQ', 'Technology'];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const nonNewsPosts = blogPosts.filter((p) => !p.isIndustryNews);
  const featured = nonNewsPosts[0];

  const filtered = activeCategory === 'All'
    ? nonNewsPosts
    : activeCategory === 'Industry News'
    ? industryNewsPosts
    : blogPosts.filter((p) => p.category === activeCategory);

  const rest = activeCategory === 'All'
    ? filtered.filter((p) => p.slug !== featured.slug)
    : filtered;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-[#0F172A] pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Sentry Logistics Insights</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Compliance Knowledge for Fleet Owners
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Practical guides on CSA scores, DOT audits, HOS violations, DataQ disputes, and the latest FMCSA regulation changes affecting your fleet.
          </p>
        </div>
      </section>

      {/* Category filter */}
      <section className="border-b border-slate-200 px-6 py-4 sticky top-16 bg-white/95 backdrop-blur-sm z-40">
        <div className="max-w-5xl mx-auto flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? cat === 'Industry News'
                    ? 'bg-red-600 text-white'
                    : 'bg-[#F97316] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'Industry News' && (
                <span className="inline-block w-1.5 h-1.5 bg-red-400 rounded-full mr-1.5 animate-pulse" />
              )}
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Industry News Section — shown when All or Industry News is selected */}
      {(activeCategory === 'All' || activeCategory === 'Industry News') && (
        <section className="py-10 px-6 bg-slate-50 border-b border-slate-200">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="flex items-center gap-1.5 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                Breaking News
              </span>
              <h2 className="text-lg font-black text-[#0F172A]" style={{ fontFamily: "'Inter', sans-serif" }}>
                FMCSA Regulation Updates
              </h2>
              <span className="text-slate-400 text-xs ml-auto">April 2026</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {industryNewsPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-red-300 hover:shadow-md transition-all cursor-pointer flex flex-col"
                >
                  <div className="h-36 overflow-hidden relative">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2">
                      <span className="text-[9px] font-black uppercase tracking-wider bg-red-600 text-white px-2 py-0.5 rounded-full">
                        New Rule
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-[10px] text-slate-400 mb-1.5">{formatDate(post.publishedAt)} · {post.readTime}</p>
                    <h3 className="text-xs font-bold text-[#0F172A] group-hover:text-red-600 transition-colors leading-snug mb-2 flex-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {post.title}
                    </h3>
                    <span className="text-red-600 text-[11px] font-semibold flex items-center gap-1 mt-auto">
                      Read Update <i className="ri-arrow-right-line text-xs" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured post — only shown when All is selected */}
      {activeCategory === 'All' && featured && (
        <section className="py-12 px-6">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Featured Article</p>
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden hover:border-[#F97316]/40 transition-all cursor-pointer"
            >
              <div className="h-64 lg:h-auto overflow-hidden">
                <img
                  src={featured.imageUrl}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-[#F97316]/10 text-[#F97316] px-2.5 py-1 rounded-full">{featured.category}</span>
                  <span className="text-slate-400 text-xs">{featured.readTime}</span>
                </div>
                <h2 className="text-2xl font-black text-[#0F172A] mb-3 group-hover:text-[#F97316] transition-colors" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {featured.title}
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{featured.excerpt}</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                    <i className="ri-user-line text-slate-500 text-sm" />
                  </div>
                  <div>
                    <p className="text-[#0F172A] text-xs font-semibold">{featured.author}</p>
                    <p className="text-slate-400 text-[10px]">{featured.authorRole}</p>
                  </div>
                  <span className="ml-auto text-[#F97316] text-sm font-semibold flex items-center gap-1">
                    Read Article <i className="ri-arrow-right-line" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Post grid */}
      {rest.length > 0 && (
        <section className="py-12 px-6">
          <div className="max-w-5xl mx-auto">
            {activeCategory !== 'All' && (
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
                {filtered.length} article{filtered.length !== 1 ? 's' : ''} in {activeCategory}
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className={`group bg-white border rounded-2xl overflow-hidden transition-all cursor-pointer flex flex-col ${
                    post.isIndustryNews
                      ? 'border-slate-200 hover:border-red-300 hover:shadow-lg'
                      : 'border-slate-200 hover:border-[#F97316]/40 hover:shadow-lg'
                  }`}
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {post.isIndustryNews && (
                      <div className="absolute top-2 left-2">
                        <span className="text-[9px] font-black uppercase tracking-wider bg-red-600 text-white px-2 py-0.5 rounded-full">
                          Regulation Update
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        post.isIndustryNews
                          ? 'bg-red-50 text-red-600'
                          : 'bg-slate-100 text-slate-500'
                      }`}>{post.category}</span>
                      <span className="text-slate-400 text-[10px]">{post.readTime}</span>
                    </div>
                    <h3 className={`text-sm font-bold mb-2 transition-colors leading-snug flex-1 ${
                      post.isIndustryNews
                        ? 'text-[#0F172A] group-hover:text-red-600'
                        : 'text-[#0F172A] group-hover:text-[#F97316]'
                    }`} style={{ fontFamily: "'Inter', sans-serif" }}>
                      {post.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                    <div className="flex items-center gap-2 mt-auto pt-3 border-t border-slate-100">
                      <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center">
                        <i className="ri-user-line text-slate-500 text-[10px]" />
                      </div>
                      <span className="text-slate-600 text-[11px] font-medium">{post.author}</span>
                      <span className="text-slate-300 text-[10px] ml-auto">{post.publishedAt}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-[#0F172A] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Want Personalized Compliance Advice?
          </h2>
          <p className="text-slate-400 text-base mb-8">
            Every fleet is different. Talk to a Sentry Logistics specialist about your DOT number, CSA score, and compliance challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#F97316] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Get a Free Fleet Audit
            </Link>
            <Link
              to="/safety-check"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Check Your DOT Score
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
