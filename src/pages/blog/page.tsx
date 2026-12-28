import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

export default function BlogPage() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <section className="bg-[#0F172A] pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Fleet Sentry Insights</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Compliance Knowledge for Fleet Owners
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Practical guides on CSA scores, DOT audits, HOS violations, and the latest FMCSA regulation changes affecting your fleet.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-slate-500 text-base">
            We're building this out — new articles are on the way. In the meantime,{' '}
            <a href="/contact" className="text-[#F97316] font-semibold hover:underline">get in touch</a>{' '}
            with any compliance questions.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
