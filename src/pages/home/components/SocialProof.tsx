const testimonials = [
  {
    quote: "We had 3 HOS violations in one quarter before Sentry Logistics. Zero in the 18 months since. The daily logbook scrubbing alone has paid for itself 10x over.",
    name: "Marcus T.",
    role: "Owner-Operator, 2 trucks",
    location: "Atlanta, GA",
    avatar: "https://readdy.ai/api/search-image?query=professional%20male%20truck%20driver%20headshot%20portrait%2C%20confident%20look%2C%20neutral%20background%2C%20realistic%20photo%2C%20warm%20lighting%2C%20high%20resolution%2C%20dark%20hair%2C%20around%2040%20years%20old&width=80&height=80&seq=avatar001&orientation=squarish",
  },
  {
    quote: "Our New Entrant Safety Audit was scheduled and I panicked. Sentry Logistics had our files audit-ready in 72 hours and coached every driver. We passed first try.",
    name: "Sandra R.",
    role: "Fleet Manager, 12 trucks",
    location: "Houston, TX",
    avatar: "https://readdy.ai/api/search-image?query=professional%20female%20fleet%20manager%20headshot%20portrait%2C%20business%20casual%20attire%2C%20confident%20smile%2C%20neutral%20office%20background%2C%20realistic%20photo%2C%20warm%20lighting%2C%20around%2035%20years%20old&width=80&height=80&seq=avatar002&orientation=squarish",
  },
  {
    quote: "I was losing thousands in CSA score violations every month with Samsara doing nothing about it. Sentry Logistics monitors 24/7. They called me at 2am to catch an unassigned segment before it became a citation.",
    name: "Derrick W.",
    role: "Owner, 7 trucks",
    location: "Chicago, IL",
    avatar: "https://readdy.ai/api/search-image?query=professional%20black%20male%20small%20business%20owner%20trucking%20headshot%20portrait%2C%20confident%20look%2C%20neutral%20background%2C%20realistic%20photo%2C%20dark%20blue%20shirt%2C%20around%2045%20years%20old&width=80&height=80&seq=avatar003&orientation=squarish",
  },
];

const logos = [
  { name: 'Sentry Logistics', icon: 'ri-radar-line', primary: true },
  { name: 'Motive', icon: 'ri-broadcast-line', primary: false },
  { name: 'Samsara', icon: 'ri-wifi-line', primary: false },
  { name: 'GeoTab', icon: 'ri-map-2-line', primary: false },
  { name: 'Verizon Connect', icon: 'ri-signal-wifi-line', primary: false },
  { name: 'Omnitracs', icon: 'ri-router-line', primary: false },
  { name: 'PeopleNet', icon: 'ri-global-line', primary: false },
];

export default function SocialProof() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* ELD logos */}
        <div className="text-center mb-16">
          <p className="text-slate-400 text-sm uppercase tracking-widest font-semibold mb-8">
            We work inside all major ELD devices — your hardware stays, we do the rest
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {logos.map((l) => (
              l.primary ? (
                <div
                  key={l.name}
                  className="flex items-center gap-2.5 bg-[#0F172A] text-white px-5 py-2.5 rounded-full border-2 border-[#F97316] relative"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className={`${l.icon} text-base text-[#F97316]`}></i>
                  </div>
                  <span className="text-sm font-black tracking-wide">{l.name}</span>
                  <span className="absolute -top-2.5 -right-2 bg-[#F97316] text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap">
                    #1 Pick
                  </span>
                </div>
              ) : (
                <div key={l.name} className="flex items-center gap-2 text-slate-400 hover:text-[#0F172A] transition-colors">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <i className={`${l.icon} text-lg`}></i>
                  </div>
                  <span className="text-sm font-semibold">{l.name}</span>
                </div>
              )
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100 mb-16"></div>

        {/* Testimonials header */}
        <div className="text-center mb-12">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Fleet Owners Trust Us</span>
          <h2 className="text-4xl font-black text-[#0F172A] mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
            Real Results From Real Fleets
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-slate-50 rounded-2xl p-7 border border-slate-100">
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array(5).fill(null).map((_, i) => (
                  <div key={i} className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-star-fill text-[#F97316] text-sm"></i>
                  </div>
                ))}
              </div>

              <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>

              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover object-top shrink-0" />
                <div>
                  <p className="text-[#0F172A] font-bold text-sm">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.role} · {t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
