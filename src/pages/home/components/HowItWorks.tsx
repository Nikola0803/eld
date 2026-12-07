import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    number: '01',
    icon: 'ri-plug-line',
    title: 'You Keep Your ELD',
    subtitle: 'Sparkle, Motive, Samsara, GeoTab — whatever you have',
    description:
      'No hardware swaps, no new devices, zero driver disruption. You keep the ELD you already own. We access your existing ELD platform — Sparkle is our #1 preferred device, but we work inside every major system — and get to work immediately.',
    details: ['Keep your existing hardware', 'Sparkle is our top pick', 'All FMCSA-registered ELDs supported', 'Onboarding in under 24 hrs'],
    color: '#F97316',
    connectorLabel: 'We log in to your ELD',
    featured: false,
  },
  {
    number: '02',
    icon: 'ri-sparkling-2-line',
    title: 'We Monitor Inside Your ELD',
    subtitle: 'Sparkle preferred · All major platforms supported',
    description:
      'Our compliance team logs into your ELD platform every day and watches your entire fleet in real time. We track live HOS status, catch unassigned drive time the moment it appears, intercept pre-violation conditions, and flag anything that could damage your CSA score — before a DOT officer ever sees it.',
    details: ['Live HOS monitoring inside your ELD', 'Unassigned mileage detection', 'Pre-violation early interception', 'Full fleet visibility, 24/7'],
    color: '#F97316',
    connectorLabel: 'Issues caught immediately',
    featured: true,
  },
  {
    number: '03',
    icon: 'ri-team-line',
    title: 'We Fix, Correct & Communicate',
    subtitle: 'Real humans — not bots',
    description:
      'When we find a problem, we fix it. We correct log errors directly inside your ELD portal, reconcile unassigned segments, contact drivers by phone or message to walk them through the correction, and send fleet owners a clear summary of what happened and why. We also file DataQ disputes on your behalf.',
    details: ['Log corrections submitted in your ELD', 'Direct driver communication', 'Owner update reports', 'DataQ dispute management'],
    color: '#F97316',
    connectorLabel: 'Clean logs, informed team',
    featured: false,
  },
  {
    number: '04',
    icon: 'ri-shield-check-line',
    title: 'You Stay Audit-Ready',
    subtitle: 'CSA protected · Inspection-confident · Always',
    description:
      'With our team running daily audits inside your ELD, your CSA score stays clean, your drivers understand what\'s expected, and your fleet is inspection-ready any day of the year — no scrambling, no surprises, no violations slipping through.',
    details: ['Protected CSA score', 'Roadside inspection confidence', 'Monthly compliance summary', '24/7 driver support line'],
    color: '#10B981',
    connectorLabel: null,
    featured: false,
  },
];

export default function HowItWorks() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-step-idx') || '0', 10);
            setVisibleSteps((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-step-idx]');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#0A0F1E] py-28 px-6 relative overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(249,115,22,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2.5 bg-[#F97316]/10 border border-[#F97316]/30 rounded-full px-5 py-2 mb-6">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-user-star-line text-[#F97316] text-sm"></i>
            </div>
            <span className="text-[#F97316] text-xs font-bold uppercase tracking-widest">
              Human Compliance — Inside Your ELD
            </span>
          </div>
          <h2
            className="text-4xl lg:text-5xl font-black text-white mt-2 mb-5 leading-tight"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            How FleetGuard Works
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            You keep your ELD hardware. We log in, monitor your drivers, fix every error,
            talk to your team — and keep your CSA score clean every single day.
          </p>

          {/* ELD device pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <div className="inline-flex items-center gap-2 bg-[#F97316]/15 border border-[#F97316]/40 text-[#F97316] text-xs font-black px-4 py-1.5 rounded-full">
              <i className="ri-sparkling-2-line text-xs"></i>
              Sparkle — #1 Preferred
            </div>
            {['Motive', 'Samsara', 'GeoTab', 'Verizon Connect', 'Omnitracs'].map((eld) => (
              <div
                key={eld}
                className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-400 text-xs font-semibold px-3 py-1.5 rounded-full"
              >
                <i className="ri-checkbox-circle-line text-emerald-400 text-xs"></i>
                {eld}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#F97316]/0 via-[#F97316]/30 to-[#10B981]/20 -translate-x-1/2" />

          <div className="space-y-10 lg:space-y-0">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const isVisible = visibleSteps.includes(idx);

              return (
                <div
                  key={step.number}
                  className="relative lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center lg:min-h-[280px]"
                >
                  {/* Center node (desktop) */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex-col items-center gap-1">
                    <div
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-black text-sm transition-all duration-700 ${
                        isVisible
                          ? 'scale-100 text-white'
                          : 'bg-[#0A0F1E] border-slate-600 text-slate-600 scale-90'
                      }`}
                      style={
                        isVisible
                          ? {
                              backgroundColor: idx === 3 ? '#10B981' : '#F97316',
                              borderColor: idx === 3 ? '#10B981' : '#F97316',
                            }
                          : {}
                      }
                    >
                      {step.number}
                    </div>
                    {step.connectorLabel && (
                      <span
                        className={`text-[10px] font-semibold uppercase tracking-widest whitespace-nowrap transition-opacity duration-700 ${
                          isVisible ? 'text-slate-500 opacity-100' : 'opacity-0'
                        }`}
                      >
                        {step.connectorLabel}
                      </span>
                    )}
                  </div>

                  {/* Card */}
                  <div
                    data-step-idx={idx}
                    className={`transition-all duration-700 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    } ${isEven ? 'lg:pr-12' : 'lg:col-start-2 lg:pl-12'}`}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <div
                      className={`rounded-2xl p-8 border relative overflow-hidden ${
                        step.featured
                          ? 'bg-gradient-to-br from-[#1c1000] to-[#0F172A] border-[#F97316]/50'
                          : 'bg-[#0F172A] border-slate-700/50'
                      }`}
                    >
                      {step.featured && (
                        <div className="absolute top-4 right-4 bg-[#F97316] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                          Sparkle Preferred
                        </div>
                      )}

                      {/* Mobile step number */}
                      <div className="lg:hidden flex items-center gap-3 mb-5">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center font-black text-xs text-white shrink-0"
                          style={{ backgroundColor: step.color }}
                        >
                          {step.number}
                        </div>
                        <div className="h-px flex-1 bg-slate-700" />
                      </div>

                      {/* Icon + title */}
                      <div className="flex items-start gap-4 mb-5">
                        <div
                          className="w-12 h-12 flex items-center justify-center rounded-xl shrink-0"
                          style={{
                            backgroundColor: step.color + '22',
                            border: `1px solid ${step.color}44`,
                          }}
                        >
                          <i className={`${step.icon} text-xl`} style={{ color: step.color }} />
                        </div>
                        <div>
                          <h3
                            className="text-white font-black text-xl leading-tight"
                            style={{ fontFamily: "'Inter', sans-serif" }}
                          >
                            {step.title}
                          </h3>
                          <p className="text-slate-400 text-xs mt-0.5 font-semibold uppercase tracking-wider">
                            {step.subtitle}
                          </p>
                        </div>
                      </div>

                      <p className="text-slate-300 text-sm leading-relaxed mb-6">{step.description}</p>

                      {/* Detail chips */}
                      <div className="grid grid-cols-2 gap-2">
                        {step.details.map((d) => (
                          <div
                            key={d}
                            className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 text-xs text-slate-300"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: step.color }}
                            />
                            {d}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Grid spacer for alternating layout */}
                  {isEven && <div className="hidden lg:block" />}
                  {!isEven && <div className="hidden lg:block lg:col-start-1 lg:row-start-1" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA bar */}
        <div className="mt-20 rounded-2xl overflow-hidden relative">
          <img
            src="https://readdy.ai/api/search-image?query=dark%20industrial%20trucking%20logistics%20command%20center%20background%20with%20glowing%20data%20screens%20and%20orange%20accent%20lighting%2C%20abstract%20technology%2C%20dramatic%20cinematic%20lighting%2C%20high%20contrast%2C%20no%20people%2C%20wide%20panoramic%20format%2C%20deep%20navy%20and%20slate%20colors&width=1200&height=200&seq=hiw-cta-bg&orientation=landscape"
            alt="FleetGuard compliance workflow"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-[#0F172A]" />
          <div className="relative px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-user-star-line text-[#F97316] text-sm" />
                </div>
                <span className="text-[#F97316] text-xs font-bold uppercase tracking-widest">Ready to hand it off?</span>
              </div>
              <p className="text-white text-2xl font-black">We start inside your ELD in under 24 hours.</p>
              <p className="text-slate-400 text-sm mt-1">Keep your hardware. No contracts. We handle all the compliance work.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="/contact"
                className="bg-[#F97316] hover:bg-orange-600 text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all whitespace-nowrap cursor-pointer text-center"
              >
                Start Free Audit
              </a>
              <a
                href="/compliance-portal"
                className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all whitespace-nowrap cursor-pointer text-center"
              >
                View Compliance Portal
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
