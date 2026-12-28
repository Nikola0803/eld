import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

export default function BlogPostPage() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <section className="pt-40 pb-24 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <h1 className="text-2xl font-bold text-[#0F172A] mb-3">This article isn't available</h1>
          <p className="text-slate-500 mb-6">
            We're rebuilding our articles section. Check back soon, or{' '}
            <a href="/contact" className="text-[#F97316] font-semibold hover:underline">get in touch</a>{' '}
            with any compliance questions.
          </p>
          <Link to="/blog" className="text-[#F97316] font-semibold hover:underline">
            Back to Insights
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
