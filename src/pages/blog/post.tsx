import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import { blogPosts, getPostBySlug, getRelatedPosts } from '@/mocks/blogData';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);

  const post = slug ? getPostBySlug(slug) : undefined;
  const related = slug ? getRelatedPosts(slug) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Schema.org Article structured data
  useEffect(() => {
    if (!post) return;

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': post.isIndustryNews ? 'NewsArticle' : 'Article',
      headline: post.title,
      description: post.metaDescription,
      image: post.imageUrl,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: {
        '@type': 'Person',
        name: post.author,
        jobTitle: post.authorRole,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Sentry Logistics',
        logo: {
          '@type': 'ImageObject',
          url: 'https://sentrylogistics.com/favicon.svg',
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://sentrylogistics.com/blog/${post.slug}`,
      },
      keywords: post.tags.join(', '),
      articleSection: post.category,
      wordCount: post.content.replace(/<[^>]+>/g, '').split(/\s+/).length,
    };

    const scriptId = 'schema-article';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaData);
    document.head.appendChild(script);

    // Also update page title and meta description
    document.title = `${post.title} | Sentry Logistics`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', post.metaDescription);

    return () => {
      const s = document.getElementById(scriptId);
      if (s) s.remove();
    };
  }, [post]);

  if (!post) {
    return (
      <div className="bg-white min-h-screen">
        <Navbar />
        <div className="pt-32 pb-24 px-6 text-center">
          <h1 className="text-3xl font-black text-[#0F172A] mb-4">Article Not Found</h1>
          <p className="text-slate-500 mb-6">The article you are looking for does not exist.</p>
          <Link to="/blog" className="text-[#F97316] font-semibold hover:underline cursor-pointer">
            Browse all articles →
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  const accentColor = post.isIndustryNews ? '#DC2626' : '#F97316';
  const accentBg = post.isIndustryNews ? 'bg-red-600' : 'bg-[#F97316]';
  const accentText = post.isIndustryNews ? 'text-red-600' : 'text-[#F97316]';

  return (
    <div className="bg-white min-h-screen">
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-slate-200">
        <div
          className="h-full transition-all duration-150"
          style={{ width: `${scrollProgress}%`, backgroundColor: accentColor }}
        />
      </div>

      <Navbar />

      {/* Hero image */}
      <div className="relative h-[320px] md:h-[420px] overflow-hidden">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-10">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              {post.isIndustryNews && (
                <span className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider bg-red-600 text-white px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                  Breaking News
                </span>
              )}
              <span className={`text-[10px] font-black uppercase tracking-wider ${accentBg} text-white px-3 py-1 rounded-full`}>
                {post.category}
              </span>
              <span className="text-slate-300 text-xs">{post.readTime}</span>
              <span className="text-slate-500 text-xs">{formatDate(post.publishedAt)}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
              {post.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Author */}
          <div className="flex items-center gap-3 mb-10 pb-6 border-b border-slate-200">
            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center">
              <i className="ri-user-line text-slate-500" />
            </div>
            <div>
              <p className="text-[#0F172A] text-sm font-bold">{post.author}</p>
              <p className="text-slate-500 text-xs">{post.authorRole}</p>
            </div>
            <div className="ml-auto flex gap-2 flex-wrap justify-end">
              {post.tags.map((tag) => (
                <span key={tag} className="text-[10px] text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Industry news alert banner */}
          {post.isIndustryNews && (
            <div className="mb-8 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
              <div className="w-8 h-8 flex items-center justify-center bg-red-100 rounded-full flex-shrink-0 mt-0.5">
                <i className="ri-alert-line text-red-600 text-sm" />
              </div>
              <div>
                <p className="text-red-800 text-sm font-bold mb-0.5">Regulatory Update</p>
                <p className="text-red-700 text-xs leading-relaxed">
                  This article covers recent FMCSA regulation changes. Compliance deadlines and requirements may affect your fleet. Consult a compliance specialist for guidance specific to your operation.
                </p>
              </div>
            </div>
          )}

          {/* Article body */}
          <article
            className={`prose prose-slate max-w-none
              prose-h2:text-xl prose-h2:font-black prose-h2:text-[#0F172A] prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-base prose-h3:font-bold prose-h3:text-[#0F172A] prose-h3:mt-6 prose-h3:mb-3
              prose-p:text-slate-600 prose-p:text-sm prose-p:leading-relaxed prose-p:mb-4
              prose-ul:my-4 prose-ul:space-y-2
              prose-li:text-slate-600 prose-li:text-sm
              prose-strong:text-[#0F172A] prose-strong:font-bold
              prose-table:w-full prose-table:text-sm prose-table:my-6
              prose-thead:bg-slate-100 prose-th:text-xs prose-th:font-bold prose-th:text-slate-500 prose-th:uppercase prose-th:tracking-wider prose-th:px-3 prose-th:py-2
              prose-td:px-3 prose-td:py-2 prose-td:text-slate-600 prose-td:border-b prose-td:border-slate-100
            `}
            style={{ '--tw-prose-links': accentColor } as React.CSSProperties}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share */}
          <div className="mt-12 pt-6 border-t border-slate-200">
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3">Share this article</p>
            <div className="flex gap-2">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://sentrylogistics.com/blog/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <i className="ri-twitter-x-line text-slate-600 text-sm" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://sentrylogistics.com/blog/${post.slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <i className="ri-linkedin-line text-slate-600 text-sm" />
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`I thought you would find this useful: https://sentrylogistics.com/blog/${post.slug}`)}`}
                className="w-9 h-9 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                <i className="ri-mail-line text-slate-600 text-sm" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-12 px-6 bg-slate-50 border-t border-slate-200">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-xl font-black text-[#0F172A] mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/blog/${r.slug}`}
                  onClick={() => navigate(`/blog/${r.slug}`)}
                  className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-[#F97316]/40 hover:shadow-md transition-all cursor-pointer flex flex-col"
                >
                  <div className="h-40 overflow-hidden">
                    <img
                      src={r.imageUrl}
                      alt={r.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <span className="text-[9px] font-black uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full w-fit mb-2">{r.category}</span>
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors leading-snug">
                      {r.title}
                    </h3>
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
            Ready to Apply What You Learned?
          </h2>
          <p className="text-slate-400 text-base mb-8">
            Knowledge is only useful if you act on it. Check your DOT number and see exactly where your fleet stands.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/safety-check"
              className="bg-[#F97316] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Check Your DOT Score Free
            </Link>
            <Link
              to="/contact"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Talk to a Specialist
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
