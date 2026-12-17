import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const rules = [
  {
    title: '11-Hour Driving Limit',
    code: '395.3(a)(3)',
    description: 'A driver may drive a maximum of 11 hours after 10 consecutive hours off duty.',
    penalty: 'Average fine: $2,840 · 7 CSA points',
    tip: 'Set ELD alerts at 10 hours to give drivers time to find safe parking before hitting the limit.',
  },
  {
    title: '14-Hour On-Duty Limit',
    code: '395.3(a)(2)',
    description: 'A driver may not drive after the 14th consecutive hour after coming on duty, following 10 consecutive hours off duty.',
    penalty: 'Average fine: $1,420 · 5 CSA points',
    tip: 'Track on-duty time from the first check-in, not just driving time. Pre-trip inspections and fueling count.',
  },
  {
    title: '30-Minute Break',
    code: '395.3(a)(3)(ii)',
    description: 'Drivers must take a 30-minute break after 8 cumulative hours of driving time without at least a 30-minute interruption.',
    penalty: 'Average fine: $980 · 3 CSA points',
    tip: 'The break can be off-duty or on-duty not driving. It does not have to be consecutive — two 15-minute breaks work.',
  },
  {
    title: '60/70-Hour Limit',
    code: '395.3(b)(1)',
    description: 'Drivers may not drive after 60/70 hours on duty in 7/8 consecutive days. A driver may restart the cycle after 34 consecutive hours off duty.',
    penalty: 'Average fine: $1,645 · 5 CSA points',
    tip: 'Use the 34-hour restart strategically for long-haul drivers, but track it carefully — miscalculations are common.',
  },
  {
    title: 'Sleeper Berth Provision',
    code: '395.1(g)',
    description: 'Drivers using the sleeper berth provision must take at least 7 consecutive hours in the sleeper berth plus another period of at least 2 hours (off duty or sleeper berth).',
    penalty: 'Average fine: $1,180 · 4 CSA points',
    tip: 'Neither period counts against the 14-hour driving window. This is the most complex rule — train drivers thoroughly.',
  },
];

const exceptions = [
  {
    name: 'Adverse Driving Conditions',
    desc: 'Extends the 11-hour driving limit and 14-hour on-duty limit by up to 2 hours when unexpected weather or traffic delays occur.',
  },
  {
    name: '16-Hour Short-Haul Exception',
    desc: 'Allows drivers who normally operate within a 100-air-mile radius to extend their duty day to 16 hours once per 7-day period.',
  },
  {
    name: 'Direct Emergency Assistance',
    desc: 'HOS rules do not apply when providing direct assistance in a federally declared emergency.',
  },
  {
    name: 'Agricultural Exemption',
    desc: 'Drivers transporting agricultural commodities within 150 air-miles of the source are exempt from HOS rules during planting and harvest seasons.',
  },
];

export default function HOSRulesPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Free Resource</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            HOS Rules Explained
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A plain-English breakdown of the Hours of Service regulations every driver and fleet manager needs to understand. With real fine amounts, CSA points, and practical tips.
          </p>
        </div>
      </section>

      {/* Rules */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {rules.map((rule) => (
              <div key={rule.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h2 className="text-[#0F172A] font-bold text-lg">{rule.title}</h2>
                  <span className="text-[10px] font-semibold bg-slate-200 text-slate-600 px-2 py-1 rounded-full">{rule.code}</span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">{rule.description}</p>
                <div className="flex flex-wrap gap-3 mb-3">
                  <span className="text-xs font-semibold text-red-600 bg-red-50 px-3 py-1 rounded-lg">{rule.penalty}</span>
                </div>
                <div className="flex items-start gap-2 bg-[#F97316]/5 border border-[#F97316]/10 rounded-xl p-3">
                  <div className="w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">
                    <i className="ri-lightbulb-line text-[#F97316] text-sm" />
                  </div>
                  <p className="text-slate-600 text-sm"><strong className="text-[#0F172A]">Pro Tip:</strong> {rule.tip}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Exceptions */}
          <div className="mt-14">
            <h2 className="text-2xl font-black text-[#0F172A] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              HOS Exceptions & Exemptions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {exceptions.map((ex) => (
                <div key={ex.name} className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                  <h3 className="text-[#0F172A] font-bold text-sm mb-2">{ex.name}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{ex.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F172A] py-16 px-6 border-t border-slate-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            HOS violations are the #1 cause of DOT fines
          </h2>
          <p className="text-slate-400 text-base mb-8">
            Sentry Logistics monitors every driver every 15 minutes and alerts you before violations happen. Our clients see a 73% reduction in HOS violations within 90 days.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-[#F97316] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
              Start Real-Time Monitoring
            </Link>
            <Link to="/safety-check" className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
              Check Your DOT Score
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}