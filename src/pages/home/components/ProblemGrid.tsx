const problems = [
  {
    icon: 'ri-route-line',
    title: 'Unassigned Miles Pile Up',
    description: 'ELD hardware records miles but can\'t assign them automatically. Unassigned drive time triggers FMCSA flags and inflates your CSA score — fast.',
    bullets: ['Driver attribution gaps', 'Automated violation flagging', 'Audit trail failures'],
  },
  {
    icon: 'ri-file-damage-line',
    title: 'Log Errors Go Undetected',
    description: 'Hardware doesn\'t audit. It records. Duty status mistakes, missed resting periods, and form-and-manner violations stack up silently until an inspector finds them.',
    bullets: ['Form & manner violations', 'Missed 30-min breaks', 'Incorrect cycle selection'],
  },
  {
    icon: 'ri-alarm-warning-line',
    title: 'Roadside Inspection Stress',
    description: 'When a DOT officer pulls your driver over, they\'re looking at 8 days of history. One messy logbook equals a driver out-of-service and a data Q for your record.',
    bullets: ['Out-of-service orders', 'Elevated DataQ disputes', 'CSA score damage'],
  },
];

export default function ProblemGrid() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">The Real Problem</span>
          <h2 className="text-4xl lg:text-5xl font-black text-[#0F172A] mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Why Hardware Alone Fails
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Your ELD records data. It doesn't protect you. Every day without a human-in-the-loop logbook audit is a day your CSA score is at risk.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((p) => (
            <div
              key={p.title}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-[#F97316]/30 transition-all group"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center bg-[#F97316] rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <i className={`${p.icon} text-white text-2xl`}></i>
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-3">{p.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-5">{p.description}</p>

              <ul className="space-y-2">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 bg-[#F97316] rounded-full shrink-0"></span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div className="mt-14 bg-[#0F172A] rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white text-xl font-bold mb-1">We fix all three — before the inspector does.</p>
            <p className="text-slate-400 text-sm">Proactive auditing, real-time alerts, and dedicated compliance specialists on every account.</p>
          </div>
          <a
            href="/contact"
            className="bg-[#F97316] hover:bg-orange-600 text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all whitespace-nowrap cursor-pointer shrink-0"
          >
            Start Your Audit Today
          </a>
        </div>
      </div>
    </section>
  );
}
