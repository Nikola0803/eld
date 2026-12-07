import { useState } from 'react';

interface Service {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  stat: { value: string; label: string };
  color: string;
  premiumBadge?: boolean;
}

const services: Service[] = [
  {
    id: 'hos',
    icon: 'ri-radar-line',
    title: 'Real-Time HOS Monitoring',
    subtitle: 'Hours of Service | 24/7 Coverage',
    description: 'Powered by Sparkle — our primary compliance platform — we monitor your entire fleet\'s Hours of Service in real time, across every driver, every shift. We catch violations before they become citations.',
    features: [
      'Sparkle-powered live HOS dashboard',
      'Proactive violation alerts',
      'Pre-trip & post-trip review',
      'Cycle reset management',
      'Driver coaching on log corrections',
    ],
    stat: { value: '< 4min', label: 'Avg. violation response time' },
    color: '#F97316',
  },
  {
    id: 'logbook',
    icon: 'ri-file-search-line',
    title: 'Logbook Scrubbing & Cleanup',
    subtitle: 'FMCSA Logbook Auditing | Form & Manner',
    description: 'Daily logbook scrubbing identifies form-and-manner violations, unassigned miles, and duty status errors. We submit corrections and maintain an audit-ready paper trail.',
    features: [
      '8-day lookback on every driver',
      'Form & manner error corrections',
      'Unassigned mileage reconciliation',
      'DataQ dispute support',
      'Monthly compliance reports',
    ],
    stat: { value: '99.1%', label: 'Client roadside inspection pass rate' },
    color: '#10B981',
  },
  {
    id: 'audit',
    icon: 'ri-shield-star-line',
    title: 'DOT Audit Preparation',
    subtitle: 'New Entrant Audits | Full Compliance Review',
    description: 'Facing a New Entrant Safety Audit or DOT compliance review? We prepare your files, coach your drivers, and stand behind every log in your system.',
    features: [
      'Pre-audit document preparation',
      'Driver qualification file review',
      'Mock audit simulations',
      'On-call compliance expert',
      'Post-audit remediation plan',
    ],
    stat: { value: '100%', label: 'New Entrant audit pass rate (2024)' },
    color: '#8B5CF6',
  },
  {
    id: 'analytics',
    icon: 'ri-bar-chart-grouped-line',
    title: 'Fleet Analytics & Transparency',
    subtitle: 'Per-Truck & Per-Driver Reports | Live Dashboard',
    description: 'Every client receives a detailed monthly analytics report broken down by truck and driver — violations, HOS trends, risk scores, and corrective actions taken. Premium clients get a real-time compliance dashboard so you always know exactly what we\'re doing, how we\'re doing it, and that every action is fully within FMCSA regulations.',
    features: [
      'Monthly per-driver & per-truck report',
      'HOS trend analysis & risk scoring',
      'Real-time dashboard (Premium)',
      'Full audit trail of every action taken',
      'Violation root-cause breakdown',
      'Regulatory compliance transparency log',
    ],
    stat: { value: '100%', label: 'Visibility into every action we take' },
    color: '#06B6D4',
    premiumBadge: true,
  },
];

export default function Services() {
  const [active, setActive] = useState('hos');
  const current = services.find((s) => s.id === active)!;

  return (
    <section id="services" className="bg-[#0F172A] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">What We Do</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
            Outsourced ELD Support<br />
            <span className="text-slate-400">Built for Fleets That Can't Afford Violations</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Service selector */}
          <div className="lg:w-2/5 flex flex-col gap-3">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`flex items-start gap-4 p-5 rounded-xl text-left transition-all cursor-pointer ${
                  active === s.id
                    ? 'bg-slate-800 border border-[#F97316]/40'
                    : 'bg-slate-800/30 border border-transparent hover:bg-slate-800/60'
                }`}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-lg shrink-0 mt-0.5"
                  style={{ backgroundColor: active === s.id ? s.color : '#334155' }}
                >
                  <i className={`${s.icon} text-white`}></i>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className={`font-bold text-sm ${active === s.id ? 'text-white' : 'text-slate-400'}`}>{s.title}</p>
                    {s.premiumBadge && (
                      <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 whitespace-nowrap">
                        Premium
                      </span>
                    )}
                  </div>
                  <p className="text-slate-500 text-xs mt-0.5">{s.subtitle}</p>
                </div>
                {active === s.id && (
                  <div className="ml-auto w-1.5 h-full self-stretch bg-[#F97316] rounded-full min-h-8"></div>
                )}
              </button>
            ))}
          </div>

          {/* Right: Service detail card */}
          <div className="lg:w-3/5 bg-[#1E293B] rounded-2xl p-8 border border-slate-700/50">
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-14 h-14 flex items-center justify-center rounded-2xl"
                style={{ backgroundColor: current.color + '22', border: `1px solid ${current.color}44` }}
              >
                <i className={`${current.icon} text-2xl`} style={{ color: current.color }}></i>
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h3 className="text-white font-black text-xl">{current.title}</h3>
                  {current.premiumBadge && (
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 whitespace-nowrap">
                      ✦ Premium Feature
                    </span>
                  )}
                </div>
                <p className="text-slate-400 text-sm">{current.subtitle}</p>
              </div>
            </div>

            <p className="text-slate-300 text-base leading-relaxed mb-8">{current.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {current.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-check-line" style={{ color: current.color }}></i>
                  </div>
                  {f}
                </div>
              ))}
            </div>

            {/* Analytics dashboard preview */}
            {current.id === 'analytics' && (
              <div className="bg-[#0F172A] border border-slate-700/50 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-slate-400 text-[10px] uppercase tracking-wider">Live Dashboard Preview</p>
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400"></span>
                    </span>
                    <span className="text-cyan-400 text-[10px] font-semibold">Live</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {[
                    { label: 'Drivers', value: '14', sub: 'Active', color: 'text-white' },
                    { label: 'Violations', value: '0', sub: 'This week', color: 'text-emerald-400' },
                    { label: 'CSA Score', value: '97%', sub: 'Compliant', color: 'text-cyan-400' },
                    { label: 'Actions', value: '38', sub: 'This month', color: 'text-[#F97316]' },
                  ].map((m) => (
                    <div key={m.label} className="bg-slate-800/60 rounded-lg p-2 text-center">
                      <p className={`text-base font-black ${m.color}`}>{m.value}</p>
                      <p className="text-slate-500 text-[9px] mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
                {/* Mini bar chart */}
                <div className="flex items-end gap-1 h-10">
                  {[40, 65, 30, 80, 55, 90, 45, 70, 35, 85, 60, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm opacity-70"
                      style={{ height: `${h}%`, backgroundColor: i === 11 ? '#06B6D4' : '#1E3A4A' }}
                    />
                  ))}
                </div>
                <p className="text-slate-600 text-[9px] mt-1.5">HOS compliance rate — last 12 months</p>
              </div>
            )}

            {/* Stat highlight */}
            <div className="bg-[#0F172A] rounded-xl p-5 flex items-center justify-between">
              <div>
                <p className="text-3xl font-black" style={{ color: current.color }}>{current.stat.value}</p>
                <p className="text-slate-400 text-sm mt-1">{current.stat.label}</p>
              </div>
              <a
                href="/contact"
                className="bg-[#F97316] hover:bg-orange-600 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
