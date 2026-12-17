import { useState } from 'react';

const violations = [
  {
    icon: 'ri-time-line',
    category: 'HOS Violation',
    fine: '$16,000',
    fineNote: 'per violation, per driver',
    csa: '+7 pts',
    csaNote: 'CSA score impact',
    risk: 'Out-of-service order',
    riskIcon: 'ri-forbid-line',
    color: '#F97316',
    description: 'A single Hours of Service violation during a roadside inspection can sideline your driver immediately and trigger an FMCSA penalty up to $16,000.',
  },
  {
    icon: 'ri-file-damage-line',
    category: 'Form & Manner Error',
    fine: '$1,270',
    fineNote: 'per log entry violation',
    csa: '+5 pts',
    csaNote: 'per inspection event',
    risk: 'DataQ on your record',
    riskIcon: 'ri-database-2-line',
    color: '#EF4444',
    description: 'Missing required fields, incorrect duty status entries, and unsigned logs each count as a separate violation — they stack fast across a fleet.',
  },
  {
    icon: 'ri-route-line',
    category: 'Unassigned Drive Time',
    fine: '$15,700',
    fineNote: 'avg. FMCSA penalty',
    csa: '+10 pts',
    csaNote: 'flagged immediately',
    risk: 'Federal audit trigger',
    riskIcon: 'ri-government-line',
    color: '#F59E0B',
    description: 'Unassigned miles are one of the top FMCSA red flags. They signal falsification risk and can fast-track your carrier to a full compliance review.',
  },
  {
    icon: 'ri-shield-cross-line',
    category: 'Failed DOT Audit',
    fine: '$25,000+',
    fineNote: 'average settlement cost',
    csa: 'Unsatisfactory',
    csaNote: 'rating = operations halt',
    risk: 'Loss of operating authority',
    riskIcon: 'ri-close-circle-line',
    color: '#8B5CF6',
    description: 'An "Unsatisfactory" safety rating from a DOT audit can suspend or revoke your operating authority entirely — effectively shutting down your business.',
  },
];

const fleetSizes = [
  { label: '1 truck', multiplier: 1 },
  { label: '5 trucks', multiplier: 5 },
  { label: '10 trucks', multiplier: 10 },
  { label: '25 trucks', multiplier: 25 },
  { label: '50 trucks', multiplier: 50 },
];

const baseAnnualRisk = 47200;

export default function CostOfCompliance() {
  const [selected, setSelected] = useState(1);
  const totalRisk = baseAnnualRisk * fleetSizes[selected].multiplier;

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-red-500 text-sm font-bold uppercase tracking-widest">The Real Cost</span>
          <h2
            className="text-4xl lg:text-5xl font-black text-[#0F172A] mt-3 mb-5 leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            What Non-Compliance<br />
            <span className="text-red-500">Actually Costs You</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            These aren't hypothetical numbers. These are FMCSA-published fines, real CSA score impacts,
            and the average costs fleet owners face every year without a compliance team watching their logs.
          </p>
        </div>

        {/* Violation cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {violations.map((v) => (
            <div
              key={v.category}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-slate-200 transition-all group relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" style={{ backgroundColor: v.color }} />

              <div
                className="w-10 h-10 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: v.color + '18' }}
              >
                <i className={`${v.icon} text-lg`} style={{ color: v.color }} />
              </div>

              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{v.category}</p>

              {/* Fine */}
              <p className="text-3xl font-black text-[#0F172A] leading-none mb-0.5">{v.fine}</p>
              <p className="text-slate-400 text-xs mb-4">{v.fineNote}</p>

              {/* CSA impact */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-xs font-black px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: v.color + '18', color: v.color }}
                >
                  {v.csa}
                </span>
                <span className="text-slate-400 text-xs">{v.csaNote}</span>
              </div>

              {/* Risk tag */}
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <div className="w-3.5 h-3.5 flex items-center justify-center">
                  <i className={`${v.riskIcon} text-red-400`} />
                </div>
                {v.risk}
              </div>

              {/* Hover description */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <p className="text-slate-500 text-xs leading-relaxed">{v.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Fleet size calculator */}
        <div className="bg-[#0F172A] rounded-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Left: calculator */}
            <div className="flex-1 p-8 lg:p-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-calculator-line text-[#F97316]" />
                </div>
                <span className="text-[#F97316] text-xs font-bold uppercase tracking-widest">Risk Calculator</span>
              </div>
              <h3 className="text-white text-2xl font-black mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                What's Your Fleet's Annual Exposure?
              </h3>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                Based on FMCSA data, the average unmanaged driver generates ~$47,200/year in violation risk.
                Select your fleet size to see your exposure.
              </p>

              {/* Fleet size selector */}
              <div className="flex flex-wrap gap-2 mb-8">
                {fleetSizes.map((f, i) => (
                  <button
                    key={f.label}
                    onClick={() => setSelected(i)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      selected === i
                        ? 'bg-[#F97316] text-white'
                        : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Result */}
              <div className="flex items-end gap-4 flex-wrap">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Estimated annual risk exposure</p>
                  <p className="text-5xl font-black text-red-400 leading-none">
                    ${totalRisk.toLocaleString()}
                  </p>
                  <p className="text-slate-500 text-xs mt-2">
                    for a {fleetSizes[selected].label} fleet without active log monitoring
                  </p>
                </div>
              </div>
            </div>

            {/* Right: versus Sentry Logistics cost */}
            <div className="lg:w-80 bg-[#F97316] p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-orange-100 text-xs font-bold uppercase tracking-widest mb-3">
                  vs. Sentry Logistics cost
                </p>
                <p className="text-white text-4xl font-black leading-none mb-1">
                  ${(149 * fleetSizes[selected].multiplier).toLocaleString()}
                </p>
                <p className="text-orange-100 text-sm mt-1 mb-6">
                  per month for {fleetSizes[selected].label}
                </p>

                <div className="space-y-2 mb-8">
                  {[
                    'Daily logbook scrubbing',
                    'Live HOS monitoring',
                    'Driver communication',
                    'DataQ dispute support',
                    '24/7 compliance team',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-orange-50 text-sm">
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-check-line text-white font-bold" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="/contact"
                className="block bg-white text-[#F97316] text-center font-black text-sm px-6 py-3.5 rounded-full transition-all hover:bg-orange-50 cursor-pointer whitespace-nowrap"
              >
                Start Free Audit — No Contract
              </a>
            </div>
          </div>
        </div>

        {/* Bottom disclaimer */}
        <p className="text-center text-slate-400 text-xs mt-5 leading-relaxed max-w-2xl mx-auto">
          Fine amounts based on FMCSA civil penalty guidelines (49 CFR Part 386). CSA score impacts based on SMS Violation Severity Weights.
          Risk exposure estimates based on industry average violation frequency data. Individual results vary.
        </p>
      </div>
    </section>
  );
}
