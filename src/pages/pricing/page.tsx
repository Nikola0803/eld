import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

// ── Volume discount logic ──
// Same program for everyone — the more trucks, the less per truck.
function getPerTruckRate(truckCount: number): number {
  if (truckCount >= 51) return 90;
  if (truckCount >= 26) return 110;
  if (truckCount >= 16) return 125;
  if (truckCount >= 6) return 140;
  return 150;
}

function getTierForCount(truckCount: number): string {
  if (truckCount >= 51) return '51–100 Trucks';
  if (truckCount >= 26) return '26–50 Trucks';
  if (truckCount >= 16) return '16–25 Trucks';
  if (truckCount >= 6) return '6–15 Trucks';
  return '1–5 Trucks';
}

const tiers = [
  { name: '1–5 Trucks', minTrucks: 1, maxTrucks: 5, rate: 150 },
  { name: '6–15 Trucks', minTrucks: 6, maxTrucks: 15, rate: 140 },
  { name: '16–25 Trucks', minTrucks: 16, maxTrucks: 25, rate: 125 },
  { name: '26–50 Trucks', minTrucks: 26, maxTrucks: 50, rate: 110 },
  { name: '51–100 Trucks', minTrucks: 51, maxTrucks: 100, rate: 90 },
];

const includedFeatures = [
  '24/7 driver monitoring — checked every 15–20 minutes',
  'Shrink & slide prevention',
  'Daily logbook scrubbing & HOS violation alerts',
  'Driver time management & log corrections',
  'Quick fixes for disconnections, errors, and alerts',
  'Seamless setup if you\u2019re switching ELD platforms',
  'Dedicated compliance support, every tier',
];

export default function PricingPage() {
  const [truckCount, setTruckCount] = useState(5);

  const currentRate = useMemo(() => getPerTruckRate(truckCount), [truckCount]);
  const currentTier = useMemo(() => getTierForCount(truckCount), [truckCount]);
  const totalMonthly = currentRate * truckCount;
  const starterCost = 150 * truckCount;
  const monthlySavings = starterCost - totalMonthly;
  const annualSavings = monthlySavings * 12;

  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      {/* ── Hero + Calculator ── */}
      <section className="bg-[#0F172A] pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Sentry Logistics Pricing</span>
            <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
              Compliance Coverage That Scales With Your Fleet.
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Every truck gets the same full-service, 24/7 ELD monitoring program. The more trucks you run, the less you pay per truck—no hidden fees, no long-term contracts, and a free first week to try it out.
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
                onClick={() => setTruckCount(Math.min(100, truckCount + 1))}
                className="w-10 h-10 flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white rounded-full text-lg font-bold transition-all cursor-pointer"
              >
                <i className="ri-add-line" />
              </button>
            </div>

            {/* Slider */}
            <input
              type="range"
              min={1}
              max={100}
              value={truckCount}
              onChange={(e) => setTruckCount(Number(e.target.value))}
              className="w-full accent-[#F97316] cursor-pointer mb-2"
            />
            <div className="flex justify-between text-slate-500 text-xs mb-8">
              <span>1</span>
              <span>25</span>
              <span>50</span>
              <span>75</span>
              <span>100</span>
            </div>

            {/* Rate Breakpoints */}
            <div className="grid grid-cols-5 gap-2 mb-8">
              {tiers.map((bp) => {
                const active = truckCount >= bp.minTrucks && truckCount <= bp.maxTrucks;
                return (
                  <div
                    key={bp.name}
                    className={`rounded-xl p-3 text-center border transition-all ${
                      active
                        ? 'bg-[#F97316]/15 border-[#F97316]/40'
                        : 'bg-slate-800/40 border-slate-700/30'
                    }`}
                  >
                    <p className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${active ? 'text-[#F97316]' : 'text-slate-500'}`}>
                      {bp.name}
                    </p>
                    <p className={`text-lg font-black ${active ? 'text-white' : 'text-slate-500'}`}>
                      ${bp.rate}
                      <span className="text-[10px] font-normal text-slate-500">/truck</span>
                    </p>
                  </div>
                );
              })}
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
                    Save ${monthlySavings.toLocaleString()}/mo vs. 1–5 truck rate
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
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-[#0F172A]" style={{ fontFamily: "'Inter', sans-serif" }}>
              One Simple Price Per Truck
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Every tier gets the exact same full-service ELD program. The only thing that changes is your rate per truck as your fleet grows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-stretch">
            {tiers.map((tier) => {
              const isActive = currentTier === tier.name;
              const displayTotal = tier.rate * truckCount;
              const inRange = truckCount >= tier.minTrucks && truckCount <= tier.maxTrucks;

              return (
                <div
                  key={tier.name}
                  className={`relative rounded-2xl p-6 flex flex-col text-center transition-all ${
                    isActive
                      ? 'bg-[#0F172A] border-2 border-[#F97316] shadow-lg shadow-[#F97316]/10'
                      : 'bg-white border border-slate-200 opacity-70'
                  }`}
                >
                  {isActive && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F97316] text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap">
                      Your Plan
                    </div>
                  )}

                  <h3 className={`text-sm font-black mb-3 ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>
                    {tier.name}
                  </h3>

                  <div className="mb-2">
                    <span className={`text-4xl font-black ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>
                      ${tier.rate}
                    </span>
                    <span className={`text-xs ${isActive ? 'text-slate-400' : 'text-slate-500'}`}>/truck/mo</span>
                  </div>

                  <p className={`text-xs ${isActive ? 'text-slate-500' : 'text-slate-400'}`}>
                    {inRange
                      ? `${truckCount} truck${truckCount !== 1 ? 's' : ''} = $${displayTotal.toLocaleString()}/mo`
                      : '\u00A0'}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="text-center text-slate-400 text-sm mt-8">
            Billed monthly per truck. No contracts. Cancel anytime. First week free trial.
          </p>
        </div>
      </section>

      {/* ── What's Included ── */}
      <section className="py-16 px-6 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-[#0F172A]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Every Plan Includes
            </h2>
            <p className="text-slate-500 text-sm mt-2">Same full-service ELD team, no matter your fleet size.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {includedFeatures.map((f) => (
              <div key={f} className="flex items-start gap-3">
                <div className="w-6 h-6 flex items-center justify-center bg-[#F97316]/15 rounded-lg shrink-0 mt-0.5">
                  <i className="ri-check-line text-[#F97316] text-xs" />
                </div>
                <span className="text-slate-600 text-sm">{f}</span>
              </div>
            ))}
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
