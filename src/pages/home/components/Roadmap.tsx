const upcoming = [
  {
    icon: 'ri-navigation-line',
    title: 'Smart Dispatch',
    description: 'AI-optimized route planning that respects HOS cycles, maximizes drive time, and auto-assigns loads based on driver availability and CSA score risk.',
    eta: 'Q1 2027',
    color: '#F97316',
  },
  {
    icon: 'ri-tools-line',
    title: 'Predictive Maintenance',
    description: 'Fleet maintenance scheduling powered by mileage, engine data, and inspection history — stop breakdowns before they create roadside compliance events.',
    eta: 'Q2 2027',
    color: '#10B981',
  },
  {
    icon: 'ri-robot-line',
    title: 'AI Logbook Co-Pilot',
    description: 'Driver-facing assistant that provides real-time HOS coaching, flags duty status errors before submission, and learns from your fleet\'s violation patterns.',
    eta: 'Q3 2027',
    color: '#8B5CF6',
  },
  {
    icon: 'ri-bar-chart-grouped-line',
    title: 'Fleet Intelligence Dashboard',
    description: 'Executive-level CSA score analytics, violation trend analysis, and benchmarking against industry peers — all in one command center portal.',
    eta: 'Q4 2027',
    color: '#06B6D4',
  },
];

export default function Roadmap() {
  return (
    <section className="bg-[#0F172A] py-24 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">What's Coming</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            The Sentry Logistics Roadmap
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            We're building the full-stack compliance infrastructure every carrier needs. Here's what's next.
          </p>
        </div>

        {/* Roadmap cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcoming.map((item) => (
            <div
              key={item.title}
              className="relative rounded-2xl p-6"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              {/* Coming Soon badge */}
              <div className="inline-flex items-center gap-1.5 bg-[#F97316]/15 border border-[#F97316]/30 text-[#F97316] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-5">
                <span className="w-1.5 h-1.5 bg-[#F97316] rounded-full animate-pulse"></span>
                Coming Soon
              </div>

              {/* Icon */}
              <div
                className="w-12 h-12 flex items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: item.color + '18', border: `1px solid ${item.color}30` }}
              >
                <i className={`${item.icon} text-xl`} style={{ color: item.color }}></i>
              </div>

              <h3 className="text-white font-black text-lg mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{item.description}</p>

              {/* ETA */}
              <div className="flex items-center gap-2">
                <i className="ri-time-line text-slate-500 text-xs"></i>
                <span className="text-xs font-semibold" style={{ color: item.color }}>{item.eta}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Notify CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-400 text-sm mb-4">Be first to know when these tools launch.</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 border border-[#F97316]/40 text-[#F97316] hover:bg-[#F97316] hover:text-white px-8 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            <i className="ri-notification-3-line"></i>
            Join the Early Access List
          </a>
        </div>
      </div>
    </section>
  );
}
