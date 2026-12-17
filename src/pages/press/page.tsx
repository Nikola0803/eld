import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const pressReleases = [
  {
    date: 'April 15, 2026',
    title: 'Sentry Logistics Achieves 100% New Entrant Safety Audit Pass Rate for Fourth Consecutive Year',
    excerpt: 'Sentry Logistics announces that every carrier guided through the FMCSA New Entrant Safety Audit process in 2025 passed on their first attempt, marking four years of perfect results.',
    tag: 'Company News',
  },
  {
    date: 'March 22, 2026',
    title: 'Sentry Logistics Launches Premium Analytics Dashboard for Fleet and Enterprise Clients',
    excerpt: 'New real-time compliance dashboard provides per-driver and per-truck analytics, full audit trails, and regulatory transparency logs for Fleet and Enterprise plan subscribers.',
    tag: 'Product',
  },
  {
    date: 'February 10, 2026',
    title: 'Sentry Logistics Expands Team with Former DOT Investigators to Meet Growing Demand',
    excerpt: 'Company hires three former FMCSA compliance officers to support rapid growth in carrier onboarding and audit preparation services.',
    tag: 'Company News',
  },
  {
    date: 'January 8, 2026',
    title: 'Sentry Logistics Clients See Average 73% Reduction in HOS Violations Within 90 Days',
    excerpt: 'Annual client impact report shows measurable compliance improvements across all fleet sizes, with the strongest results in real-time monitored accounts.',
    tag: 'Data',
  },
  {
    date: 'November 18, 2025',
    title: 'Sentry Logistics Responds to FMCSA Drug and Alcohol Clearinghouse Phase 2 Requirements',
    excerpt: 'Company updates compliance protocols to help carriers navigate expanded employer query requirements and state CDL integration under Phase 2.',
    tag: 'Regulation',
  },
  {
    date: 'October 3, 2025',
    title: 'Sentry Logistics Named to Inc. 5000 Fastest-Growing Private Companies',
    excerpt: 'Sentry Logistics ranks #847 on the 2025 Inc. 5000 list with 487% revenue growth over three years, driven by demand for outsourced compliance services.',
    tag: 'Awards',
  },
];

const mediaMentions = [
  {
    outlet: 'Transport Topics',
    title: 'Outsourced Compliance: How Small Fleets Are Staying DOT-Ready Without Full-Time Staff',
    date: 'March 2026',
    quote: 'Sentry Logistics has built a model that makes enterprise-level compliance accessible to fleets as small as one truck.',
  },
  {
    outlet: 'Fleet Owner Magazine',
    title: 'The Real Cost of HOS Violations in 2026',
    date: 'February 2026',
    quote: 'Sentry Logistics\'s data shows that a 10-truck fleet without real-time monitoring pays an average of $34,276 per year in fines, insurance increases, and lost revenue.',
  },
  {
    outlet: 'Overdrive',
    title: 'DataQ Disputes: Why Most Carriers Fail and How Some Win',
    date: 'January 2026',
    quote: 'Sentry Logistics reports a 78% success rate on DataQ disputes — more than double the national average for self-filed disputes.',
  },
];

export default function PressPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Media & Announcements</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Press
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            News, announcements, and media coverage about Sentry Logistics and the trucking compliance industry.
          </p>
        </div>
      </section>

      {/* Press Releases */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Official News</span>
            <h2 className="text-4xl font-black text-[#0F172A] mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              Press Releases
            </h2>
          </div>
          <div className="space-y-6">
            {pressReleases.map((pr) => (
              <div key={pr.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-[10px] font-semibold bg-[#F97316]/10 text-[#F97316] border border-[#F97316]/20 px-2 py-1 rounded-full uppercase tracking-wider">{pr.tag}</span>
                  <span className="text-slate-400 text-xs">{pr.date}</span>
                </div>
                <h3 className="text-[#0F172A] font-bold text-lg mb-2">{pr.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{pr.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Mentions */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">In the News</span>
            <h2 className="text-4xl font-black text-white mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              Media Mentions
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {mediaMentions.map((m) => (
              <div key={m.title} className="bg-[#1E293B] rounded-2xl p-6 border border-slate-700/50">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/10 rounded-lg">
                    <i className="ri-newspaper-line text-[#F97316] text-sm" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-bold">{m.outlet}</p>
                    <p className="text-slate-500 text-xs">{m.date}</p>
                  </div>
                </div>
                <h3 className="text-white font-bold text-sm mb-3">{m.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed italic">&ldquo;{m.quote}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Contact */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-[#0F172A] mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Press Contact
          </h2>
          <p className="text-slate-500 text-base mb-8">
            For media inquiries, interview requests, or press kit materials, contact our communications team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:press@sentrylogistics.com"
              className="bg-[#F97316] hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              <i className="ri-mail-line" />
              press@sentrylogistics.com
            </a>
            <a
              href="tel:+18005550199"
              className="border-2 border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white px-8 py-3 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              <i className="ri-phone-line" />
              +1 (800) 555-0199
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}