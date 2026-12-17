import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import SafetyScoreChecker from '@/pages/home/components/SafetyScoreChecker';

const stats = [
  { value: '1 in 3', label: 'Carriers fail their first DOT audit' },
  { value: '$14,200', label: 'Average fine per audit for non-compliant fleets' },
  { value: '87%', label: 'Of violations are preventable with proper monitoring' },
  { value: '24 hrs', label: 'Average time to resolve a DataQ dispute with us' },
];

const steps = [
  {
    icon: 'ri-input-method-line',
    title: 'Enter Your DOT Number',
    desc: 'Type in your USDOT number — it\'s the 7-digit number on your registration or cab door.',
  },
  {
    icon: 'ri-database-2-line',
    title: 'We Pull Your FMCSA Data',
    desc: 'We query the public FMCSA SMS database and retrieve your CSA scores, violation history, and inspection records.',
  },
  {
    icon: 'ri-sparkling-2-line',
    title: 'AI Generates Your Risk Report',
    desc: 'Our AI analyzes your data and calculates your real audit exposure — in dollars — so you know exactly what\'s at stake.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Get a Fix Plan',
    desc: 'If violations are found, we show you exactly how Sentry Logistics can resolve them — starting at $150/truck/mo.',
  },
];

export default function SafetyCheckPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-16 px-6 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 right-0 w-[300px] h-[300px] bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: copy */}
            <div className="pt-4">
              <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-red-400 text-xs font-bold uppercase tracking-wider">Free Instant Analysis</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
                Is Your DOT Number
                <br />
                <span className="text-[#F97316]">a Liability?</span>
              </h1>

              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Enter your DOT number below and get an instant AI-generated risk report — pulled directly from FMCSA public records. See your violations, your CSA percentile, and your estimated audit exposure in under 10 seconds.
              </p>

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {stats.map((s) => (
                  <div key={s.label} className="bg-slate-800/40 border border-slate-700/40 rounded-xl p-4">
                    <p className="text-[#F97316] text-2xl font-black mb-1">{s.value}</p>
                    <p className="text-slate-400 text-xs leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-3">
                {['FMCSA Public Data', 'No Account Required', 'Instant Results', '100% Free'].map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5 text-slate-400 text-xs bg-slate-800/50 border border-slate-700/40 rounded-full px-3 py-1.5">
                    <i className="ri-check-line text-[#F97316]" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: checker */}
            <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
              <SafetyScoreChecker />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              How the Safety Check Works
            </h2>
            <p className="text-slate-400 text-base">Four steps. Ten seconds. Real data.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-slate-700 to-transparent z-0" />
                )}
                <div className="relative z-10 bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#F97316]/15 rounded-xl mb-4">
                    <i className={`${step.icon} text-[#F97316] text-lg`} />
                  </div>
                  <div className="text-[#F97316] text-xs font-black uppercase tracking-wider mb-2">Step {i + 1}</div>
                  <h3 className="text-white text-sm font-bold mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we check */}
      <section className="py-16 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
                What We Analyze
              </h2>
              <p className="text-slate-400 text-base leading-relaxed mb-8">
                Your report pulls from the same FMCSA Safety Measurement System (SMS) database that DOT investigators use when selecting carriers for roadside inspections and compliance reviews.
              </p>
              <div className="space-y-3">
                {[
                  { icon: 'ri-bar-chart-2-line', label: 'CSA Percentile Score', desc: 'Your ranking vs. all carriers in your category' },
                  { icon: 'ri-error-warning-line', label: 'Violation History', desc: 'Every violation by code, severity, and fine amount' },
                  { icon: 'ri-money-dollar-circle-line', label: 'Audit Cost Exposure', desc: 'Estimated dollar risk if you get audited today' },
                  { icon: 'ri-time-line', label: 'HOS Compliance Trend', desc: 'Hours-of-service patterns over the last 24 months' },
                  { icon: 'ri-file-list-3-line', label: 'Driver Qualification Gaps', desc: 'Missing or expired DQF items that trigger violations' },
                  { icon: 'ri-shield-flash-line', label: 'Intervention Risk Level', desc: 'Likelihood of FMCSA intervention based on your scores' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 bg-slate-800/30 border border-slate-700/30 rounded-xl p-3.5">
                    <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/10 rounded-lg shrink-0">
                      <i className={`${item.icon} text-[#F97316] text-sm`} />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{item.label}</p>
                      <p className="text-slate-500 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 flex items-center justify-center bg-red-500/15 rounded-xl">
                  <i className="ri-alarm-warning-line text-red-400 text-lg" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Why This Matters</p>
                  <p className="text-slate-500 text-xs">The numbers are real</p>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Average fine per critical HOS violation', value: '$2,840' },
                  { label: 'Average fine for false logbook entry', value: '$3,200' },
                  { label: 'Average total cost of a compliance audit', value: '$14,200' },
                  { label: 'Cost of Sentry Logistics per truck per month', value: '$150' },
                  { label: 'Months to break even vs. one audit', value: '< 1 month' },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 border-b border-slate-700/40 last:border-0">
                    <span className="text-slate-400 text-xs">{row.label}</span>
                    <span className="text-[#F97316] font-black text-sm">{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl p-4">
                <p className="text-white text-xs font-bold mb-1">The math is simple.</p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  One audit costs more than a year of Sentry Logistics. Most carriers get audited within 18 months of hitting the alert threshold.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 border-t border-slate-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Already Saw Your Report?
          </h2>
          <p className="text-slate-400 text-base mb-8">
            If you found violations, don't wait for FMCSA to find them first. Sentry Logistics resolves violations, disputes bad DataQ entries, and keeps your CSA score clean — starting at $150/truck/mo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#F97316] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Fix My Compliance — $150/mo
            </Link>
            <Link
              to="/pricing"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
