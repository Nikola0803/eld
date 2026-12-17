import { Link } from 'react-router-dom';
import { blogPosts } from '@/mocks/blogData';

export default function BlogSection() {
  const featured = blogPosts[0];
  const recent = blogPosts.slice(1, 4);

  return (
    <section className="py-20 px-6 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Sentry Logistics Insights</span>
            <h2 className="text-3xl font-black text-[#0F172A] mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              Compliance Knowledge
            </h2>
            <p className="text-slate-500 text-base mt-2 max-w-lg">
              Practical guides on CSA scores, DOT audits, HOS violations, and everything fleet owners need to stay compliant.
            </p>
          </div>
          <Link
            to="/blog"
            className="text-[#F97316] font-semibold text-sm hover:underline cursor-pointer whitespace-nowrap flex items-center gap-1"
          >
            View All Articles <i className="ri-arrow-right-line" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Featured post */}
          <Link
            to={`/blog/${featured.slug}`}
            className="group bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden hover:border-[#F97316]/40 transition-all cursor-pointer flex flex-col"
          >
            <div className="h-56 overflow-hidden">
              <img
                src={featured.imageUrl}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[10px] font-black uppercase tracking-wider bg-[#F97316]/10 text-[#F97316] px-2.5 py-1 rounded-full">
                  {featured.category}
                </span>
                <span className="text-slate-400 text-xs">{featured.readTime}</span>
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2 group-hover:text-[#F97316] transition-colors leading-snug" style={{ fontFamily: "'Inter', sans-serif" }}>
                {featured.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{featured.excerpt}</p>
              <div className="flex items-center gap-2 mt-auto pt-4 border-t border-slate-200">
                <div className="w-7 h-7 bg-slate-200 rounded-full flex items-center justify-center">
                  <i className="ri-user-line text-slate-500 text-[10px]" />
                </div>
                <span className="text-slate-600 text-xs font-medium">{featured.author}</span>
                <span className="text-[#F97316] text-xs font-semibold ml-auto flex items-center gap-1">
                  Read <i className="ri-arrow-right-line" />
                </span>
              </div>
            </div>
          </Link>

          {/* Recent posts stack */}
          <div className="flex flex-col gap-4">
            {recent.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 hover:border-[#F97316]/40 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="w-28 h-20 shrink-0 rounded-lg overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[9px] font-black uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-slate-400 text-[10px]">{post.readTime}</span>
                  </div>
                  <h4 className="text-sm font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-slate-500 text-xs mt-1 line-clamp-1">{post.excerpt}</p>
                </div>
              </Link>
            ))}

            {/* Browse all card */}
            <Link
              to="/blog"
              className="flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white rounded-xl p-4 transition-all cursor-pointer"
            >
              <span className="text-sm font-bold">Browse All {blogPosts.length} Articles</span>
              <i className="ri-arrow-right-line text-sm" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
