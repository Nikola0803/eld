import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

// ── Volume discount logic ──
// The more trucks, the less per truck. Floor at $70.
function getPerTruckRate(truckCount: number): number {
  if (truckCount >= 80) return 75;
  if (truckCount >= 3) return 85;
  return 90;
}

function getTierForCount(truckCount: number): string {
  if (truckCount >= 80) return 'Enterprise';
  if (truckCount >= 3) return 'Fleet';
  return 'Starter';
}

const tiers = [
  {
    name: 'Starter',
    minTrucks: 1,
    maxTrucks: 2,
    rate: 90,
    tagline: 'Solo operator. Full protection.',
    popular: false,
    color: '#94A3B8',
    description:
      'Perfect for independent owner-operators who need professional compliance coverage without a full-time compliance officer.',
    cta: 'Get Started',
    ctaLink: '/contact',
    features: [
      'HOS monitoring & email alerts',
      '1 driver coverage',
      'FMCSA compliance tracking',
      'Email & chat support',
    ],
  },
  {
    name: 'Fleet',
    minTrucks: 3,
    maxTrucks: 79,
    rate: 85,
    tagline: 'Growing fleet. Command-level oversight.',
    popular: true,
    color: '#F97316',
    description:
      'The most complete compliance solution for growing fleets that need real-time protection, a dedicated compliance rep, and premium analytics.',
    cta: 'Start Free Trial',
    ctaLink: '/contact',
    features: [
      'Everything in Starter',
      'Real-time 24/7 HOS monitoring',
      'Dedicated compliance rep',
      'Monthly per-driver & per-truck reports',
      '✦ Real-time compliance dashboard',
      '✦ Full audit trail & transparency log',
    ],
  },
  {
    name: 'Enterprise',
    minTrucks: 80,
    maxTrucks: 999,
    rate: 75,
    tagline: '80+ trucks. Full-stack compliance.',
    popular: false,
    color: '#10B981',
    description:
      'Custom-scoped compliance programs for large fleets, carriers with multiple terminals, or brokers who need compliance coverage across their network.',
    cta: 'Get Custom Quote',
    ctaLink: '/contact',
    features: [
      'Everything in Fleet',
      'DOT audit preparation',
      'New entrant safety audit',
      'Driver qualification file review',
      'Custom SLA & reporting',
      '24/7 dedicated support line',
    ],
  },
];

const comparisonFeatures = [
  { name: 'HOS Monitoring', values: ['Email alerts', 'Real-time 24/7', 'Real-time 24/7'], category: 'Core' },
  { name: 'Daily Logbook Scrubbing', values: [false, true, true], category: 'Core' },
  { name: 'Driver Coverage', values: ['1 driver', 'Up to 79', 'Unlimited'], category: 'Core' },
  { name: 'Unassigned Miles Resolution', values: [false, true, true], category: 'Core' },
  { name: 'DataQ Dispute Support', values: [false, true, true], category: 'Core' },
  { name: 'Monthly Compliance Reports', values: [false, true, true], category: 'Reporting' },
  { name: 'Per-Driver Monthly Analytics', values: [false, true, true], category: 'Reporting' },
  { name: 'Per-Truck Monthly Analytics', values: [false, true, true], category: 'Reporting' },
  { name: 'HOS Trend Analysis & Risk Scoring', values: [false, true, true], category: 'Reporting' },
  { name: 'Real-Time Compliance Dashboard', values: [false, '✦ Premium', '✦ Premium'], category: 'Reporting' },
  { name: 'Full Audit Trail of Every Action', values: [false, '✦ Premium', '✦ Premium'], category: 'Reporting' },
  { name: 'Regulatory Transparency Log', values: [false, '✦ Premium', '✦ Premium'], category: 'Reporting' },
  { name: 'Dedicated Compliance Rep', values: [false, true, true], category: 'Support' },
  { name: 'Phone Support', values: [false, true, true], category: 'Support' },
  { name: '24/7 Support Line', values: [false, 'Priority', 'Dedicated'], category: 'Support' },
  { name: 'DOT Audit Preparation', values: [false, false, true], category: 'Advanced' },
  { name: 'New Entrant Safety Audit', values: [false, false, true], category: 'Advanced' },
  { name: 'Driver Qualification File Review', values: [false, false, true], category: 'Advanced' },
  { name: 'Custom SLA & Reporting', values: [false, false, true], category: 'Advanced' },
];

const categories = ['Core', 'Reporting', 'Support', 'Advanced'];

const categoryIcons: Record<string, string> = {
  Core: 'ri-shield-check-line',
  Reporting: 'ri-bar-chart-2-line',
  Support: 'ri-headphone-line',
  Advanced: 'ri-star-line',
};

export default function PricingPage() {
  const [truckCount, setTruckCount] = useState(5);

  const currentRate = useMemo(() => getPerTruckRate(truckCount), [truckCount]);
  const currentTier = useMemo(() => getTierForCount(truckCount), [truckCount]);
  const totalMonthly = currentRate * truckCount;
  const starterCost = 90 * truckCount;
  const monthlySavings = starterCost - totalMonthly;
  const annualSavings = monthlySavings * 12;

  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      {/* ── Hero + Calculator ── */}
      <section className="bg-[#0F172A] pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Fleet Sentry Pricing</span>
            <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
              Compliance Coverage That Scales With Your Fleet.
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Fleet Sentry gives every truck proactive HOS monitoring and audit-ready support. The more trucks you run, the less you pay per truck—no hidden fees or long-term contracts.
            </p>
          </div>

          {/* Calculator Panel */}
          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6 md:p-10 max-w-3xl mx-auto">
            {/* Truck count controls */}
            <div className="flex items-center justify-center gap-6 mb-6">
              <button
                onClick={() => setTruckCount(Math.max(1, truckCount - 1))}
                className="w-10 h-10 flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white rounded-full text-lg font-bold transition-all cursor-pointer"
              >
                <i className="ri-subtract-line" />
              </button>
              <div className="text-center min-w-[140px]">
                <span className="text-5xl font-black text-white">{truckCount}</span>
                <span className="text-slate-400 text-sm ml-2">truck{truckCount !== 1 ? 's' : ''}</span>
              </div>
              <button
                onClick={() => setTruckCount(Math.min(200, truckCount + 1))}
                className="w-10 h-10 flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white rounded-full text-lg font-bold transition-all cursor-pointer"
              >
                <i className="ri-add-line" />
              </button>
            </div>

            {/* Slider */}
            <input
              type="range"
              min={1}
              max={200}
              value={truckCount}
              onChange={(e) => setTruckCount(Number(e.target.value))}
              className="w-full accent-[#F97316] cursor-pointer mb-2"
            />
            <div className="flex justify-between text-slate-500 text-xs mb-8">
              <span>1</span>
              <span>50</span>
              <span>100</span>
              <span>150</span>
              <span>200+</span>
            </div>

            {/* Rate Breakpoints */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { count: '1 truck', rate: 90, active: truckCount === 1 },
                { count: '3+ trucks', rate: 85, active: truckCount >= 3 && truckCount < 80 },
                { count: '80+ trucks', rate: 75, active: truckCount >= 80 },
              ].map((bp) => (
                <div
                  key={bp.count}
                  className={`rounded-xl p-3 text-center border transition-all ${
                    bp.active
                      ? 'bg-[#F97316]/15 border-[#F97316]/40'
                      : 'bg-slate-800/40 border-slate-700/30'
                  }`}
                >
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${bp.active ? 'text-[#F97316]' : 'text-slate-500'}`}>
                    {bp.count}
                  </p>
                  <p className={`text-xl font-black ${bp.active ? 'text-white' : 'text-slate-500'}`}>
                    ${bp.rate}
                    <span className="text-xs font-normal text-slate-500">/truck</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Big Total */}
            <div className="text-center border-t border-slate-700/50 pt-6">
              <p className="text-slate-400 text-sm mb-1">
                Your <span className="text-[#F97316] font-bold">{currentTier}</span> rate
              </p>
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-6xl font-black text-white">${totalMonthly.toLocaleString()}</span>
                <span className="text-slate-400 text-lg">/mo</span>
              </div>
              <p className="text-slate-500 text-sm">
                ${currentRate}/truck × {truckCount} truck{truckCount !== 1 ? 's' : ''}
              </p>
              {monthlySavings > 0 && (
                <div className="mt-3 inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/25 rounded-full px-4 py-1.5">
                  <i className="ri-arrow-down-line text-emerald-400 text-sm" />
                  <span className="text-emerald-400 text-sm font-bold">
                    Save ${monthlySavings.toLocaleString()}/mo vs. Starter rate
                  </span>
                  <span className="text-emerald-500/70 text-xs">(${annualSavings.toLocaleString()}/yr)</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Tier Cards ── */}
      <section className="bg-slate-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {tiers.map((tier) => {
              const isActive = currentTier === tier.name;
              const isEnterprise = tier.name === 'Enterprise';
              const displayRate = tier.rate;
              const displayTotal = displayRate * truckCount;
              const inRange =
                truckCount >= tier.minTrucks && truckCount <= tier.maxTrucks;

              return (
                <div
                  key={tier.name}
                  className={`relative rounded-2xl p-8 flex flex-col transition-all ${
                    isActive
                      ? 'bg-[#0F172A] border-2 border-[#F97316] shadow-lg shadow-[#F97316]/10'
                      : 'bg-white border border-slate-200 opacity-70'
                  }`}
                >
                  {/* Active badge */}
                  {isActive && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F97316] text-white text-xs font-black px-5 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap">
                      Your Plan
                    </div>
                  )}

                  {/* Header */}
                  <div className="mb-5">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h2 className={`text-2xl font-black ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>
                        {tier.name}
                      </h2>
                      {tier.name === 'Fleet' && (
                        <span className="text-[9px] font-black bg-[#F97316]/20 text-[#F97316] border border-[#F97316]/30 px-2 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap">
                          ✦ Premium Analytics
                        </span>
                      )}
                      {isEnterprise && (
                        <span className="text-[9px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap">
                          ✦ Premium Analytics
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>{tier.tagline}</p>
                    <p className={`text-xs mt-1 ${isActive ? 'text-slate-500' : 'text-slate-400'}`}>
                      {tier.minTrucks === tier.maxTrucks
                        ? `${tier.minTrucks} truck`
                        : tier.maxTrucks === 999
                        ? `${tier.minTrucks}+ trucks`
                        : `${tier.minTrucks}–${tier.maxTrucks} trucks`}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-5">
                    <div className="flex items-end gap-1 mb-1">
                      <span className={`text-5xl font-black ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>
                        ${inRange ? displayTotal.toLocaleString() : displayRate}
                      </span>
                      <span className={`text-sm pb-2 ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>
                        {inRange ? '/mo' : '/truck'}
                      </span>
                    </div>
                    {inRange ? (
                      <p className={`text-xs ${isActive ? 'text-slate-500' : 'text-slate-400'}`}>
                        ${displayRate}/truck · {truckCount} truck{truckCount !== 1 ? 's' : ''}
                      </p>
                    ) : (
                      <p className={`text-xs ${isActive ? 'text-slate-500' : 'text-slate-400'}`}>
                        Based on {truckCount} trucks = ${displayTotal.toLocaleString()}/mo
                      </p>
                    )}
                  </div>

                  <p className={`text-sm leading-relaxed mb-6 ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>
                    {tier.description}
                  </p>

                  {/* Features */}
                  <div className="mb-8 space-y-2">
                    {tier.features.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <i
                          className={`${
                            f.startsWith('✦')
                              ? 'ri-sparkling-2-line text-[#F97316]'
                              : isEnterprise
                              ? 'ri-check-line text-emerald-400'
                              : 'ri-check-line text-[#F97316]'
                          } text-sm`}
                        />
                        <span
                          className={`text-xs ${
                            f.startsWith('✦')
                              ? 'text-[#F97316] font-semibold'
                              : isActive
                              ? 'text-slate-400'
                              : 'text-slate-500'
                          }`}
                        >
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <Link
                      to={tier.ctaLink}
                      className={`block w-full text-center py-3.5 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#F97316] hover:bg-orange-600 text-white'
                          : isEnterprise
                          ? 'bg-[#0F172A] hover:bg-slate-800 text-white'
                          : 'border-2 border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white'
                      }`}
                    >
                      {tier.cta}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-slate-400 text-sm mt-8">
            All plans are billed monthly per truck. No contracts. Cancel anytime. Floor rate: $70/truck.
          </p>
        </div>
      </section>

      {/* ── Premium Analytics ── */}
      <section className="py-16 px-6 bg-white border-t border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-[#0F172A] to-slate-800 rounded-2xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#F97316]/20 border border-[#F97316]/30 rounded-full px-4 py-1.5 mb-5">
                  <i className="ri-sparkling-2-line text-[#F97316] text-xs" />
                  <span className="text-[#F97316] text-xs font-bold uppercase tracking-wider">Fleet & Enterprise Only</span>
                </div>
                <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Premium Analytics Dashboard
                </h2>
                <p className="text-slate-400 text-base leading-relaxed mb-6">
                  Fleet and Enterprise clients get a real-time compliance dashboard — fully transparent about what we do, how we do it, and that every action is within FMCSA regulations.
                </p>
                <div className="space-y-3">
                  {[
                    { icon: 'ri-user-line', text: 'Monthly per-driver analytics & risk scores' },
                    { icon: 'ri-truck-line', text: 'Monthly per-truck HOS trend reports' },
                    { icon: 'ri-live-line', text: 'Real-time compliance dashboard (live data)' },
                    { icon: 'ri-file-list-3-line', text: 'Full audit trail of every action we take' },
                    { icon: 'ri-shield-check-line', text: 'Regulatory compliance transparency log' },
                    { icon: 'ri-bar-chart-grouped-line', text: 'Violation root-cause breakdown by driver' },
                  ].map((item) => (
                    <div key={item.text} className="flex items-center gap-3">
                      <div className="w-7 h-7 flex items-center justify-center bg-[#F97316]/15 rounded-lg shrink-0">
                        <i className={`${item.icon} text-[#F97316] text-xs`} />
                      </div>
                      <span className="text-slate-300 text-sm">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mini dashboard preview */}
              <div className="bg-slate-900/80 border border-slate-700/50 rounded-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-white text-xs font-bold">Fleet Compliance Overview</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-emerald-400 text-[10px] font-semibold">Live</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {[
                    { label: 'Active Drivers', value: '12', change: '+2', up: true },
                    { label: 'Violations MTD', value: '3', change: '-5', up: false },
                    { label: 'CSA Score', value: '41%', change: '-8%', up: false },
                    { label: 'Actions Taken', value: '28', change: '+12', up: true },
                  ].map((m) => (
                    <div key={m.label} className="bg-slate-800/60 border border-slate-700/40 rounded-lg p-3">
                      <p className="text-white text-base font-black">{m.value}</p>
                      <p className="text-slate-500 text-[9px] uppercase tracking-wider">{m.label}</p>
                      <p className={`text-[9px] font-semibold mt-0.5 ${m.up ? 'text-emerald-400' : 'text-red-400'}`}>
                        {m.change} this month
                      </p>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-slate-500 text-[9px] uppercase tracking-wider mb-2">HOS Compliance Rate — Last 6 Months</p>
                  <div className="flex items-end gap-1 h-14">
                    {[72, 78, 81, 85, 88, 94].map((val, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className={`w-full rounded-sm transition-all ${i === 5 ? 'bg-[#F97316]' : 'bg-slate-700'}`}
                          style={{ height: `${(val / 100) * 56}px` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-1">
                    {['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'].map((m) => (
                      <span key={m} className="text-[8px] text-slate-600 flex-1 text-center">{m}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Comparison Table ── */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#0F172A]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Full Feature Comparison
            </h2>
            <p className="text-slate-500 text-sm mt-2">Every feature, every plan — no fine print.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-slate-200">
                  <th className="text-left py-4 pr-8 text-slate-500 text-sm font-medium w-2/5">Feature</th>
                  <th className="text-center py-4 px-4 text-[#0F172A] font-black text-sm">
                    Starter
                    <br />
                    <span className="text-slate-400 font-normal text-xs">$90/truck</span>
                  </th>
                  <th className="text-center py-4 px-4 text-[#F97316] font-black text-sm">
                    Fleet
                    <br />
                    <span className="text-[#F97316]/70 font-normal text-xs">$85/truck</span>
                  </th>
                  <th className="text-center py-4 px-4 text-[#0F172A] font-black text-sm">
                    Enterprise
                    <br />
                    <span className="text-slate-400 font-normal text-xs">$75/truck</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => {
                  const catFeatures = comparisonFeatures.filter((f) => f.category === cat);
                  return (
                    <>
                      <tr key={`cat-${cat}`}>
                        <td colSpan={4} className="pt-6 pb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 flex items-center justify-center">
                              <i className={`${categoryIcons[cat]} text-[#F97316] text-sm`} />
                            </div>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{cat}</span>
                          </div>
                        </td>
                      </tr>
                      {catFeatures.map((feat, i) => (
                        <tr key={feat.name} className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                          <td className="py-3.5 pr-8 text-slate-700 text-sm font-medium">{feat.name}</td>
                          {feat.values.map((val, j) => (
                            <td key={j} className="py-3.5 px-4 text-center">
                              {typeof val === 'boolean' ? (
                                val ? (
                                  <div className="w-5 h-5 flex items-center justify-center mx-auto">
                                    <i className="ri-check-line text-[#F97316] font-bold" />
                                  </div>
                                ) : (
                                  <div className="w-5 h-5 flex items-center justify-center mx-auto">
                                    <i className="ri-subtract-line text-slate-300" />
                                  </div>
                                )
                              ) : val === '✦ Premium' ? (
                                <span className="inline-flex items-center gap-1 text-[10px] font-black text-[#F97316] bg-[#F97316]/10 border border-[#F97316]/20 px-2 py-0.5 rounded-full whitespace-nowrap">
                                  <i className="ri-sparkling-2-line text-[9px]" />
                                  Premium
                                </span>
                              ) : (
                                <span className="text-slate-600 text-xs font-medium">{val}</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#0F172A] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Not sure which plan is right for you?
          </h2>
          <p className="text-slate-400 text-base mb-8">
            Talk to a compliance specialist — we&apos;ll assess your fleet, your ELD setup, and your current CSA score exposure to recommend the right tier.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#F97316] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Book a Free Consultation
            </Link>
            <Link
              to="/safety-check"
              className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Check Your DOT Score Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
