import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SafetyScoreChecker from './SafetyScoreChecker';

function useCountdown() {
  const getSecondsUntilEndOfWeek = () => {
    const now = new Date();
    const endOfWeek = new Date(now);
    // End of next Sunday 23:59:59
    const daysUntilSunday = (7 - now.getDay()) % 7 || 7;
    endOfWeek.setDate(now.getDate() + daysUntilSunday);
    endOfWeek.setHours(23, 59, 59, 999);
    return Math.floor((endOfWeek.getTime() - now.getTime()) / 1000);
  };

  const [seconds, setSeconds] = useState(getSecondsUntilEndOfWeek);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => (s <= 1 ? getSecondsUntilEndOfWeek() : s - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return { d, h, m, s };
}

const reviewAvatars = [
  'https://readdy.ai/api/search-image?query=professional%20male%20truck%20fleet%20owner%20headshot%2C%20neutral%20background%2C%20realistic%20photo%2C%20warm%20lighting%2C%2040%20years%20old&width=32&height=32&seq=rev-av1&orientation=squarish',
  'https://readdy.ai/api/search-image?query=professional%20female%20logistics%20manager%20headshot%2C%20business%20casual%2C%20neutral%20background%2C%20realistic%20photo%2C%2035%20years%20old&width=32&height=32&seq=rev-av2&orientation=squarish',
  'https://readdy.ai/api/search-image?query=professional%20male%20trucking%20owner%20operator%20headshot%2C%20confident%20expression%2C%20neutral%20background%2C%20realistic%20photo%2C%2045%20years%20old&width=32&height=32&seq=rev-av3&orientation=squarish',
];

const SPOTS_LEFT = 3;

export default function Hero() {
  const { d, h, m, s } = useCountdown();
  return (
    <section className="relative h-screen min-h-[700px] bg-[#0F172A] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=dark%20moody%20industrial%20logistics%20command%20center%20with%20glowing%20orange%20data%20dashboard%20screens%2C%20abstract%20digital%20grid%20lines%2C%20deep%20navy%20slate%20background%2C%20futuristic%20fleet%20management%20interface%2C%20no%20people%2C%20high%20contrast%20neon%20data%20visualization%20panels%2C%20cinematic%20wide%20angle&width=1920&height=1080&seq=hero001&orientation=landscape"
          alt="Trucking compliance command center dashboard"
          className="w-full h-full object-cover object-top opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/85 to-[#0F172A]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#F97316 1px, transparent 1px), linear-gradient(90deg, #F97316 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Main content — two column layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* ── LEFT COLUMN ── */}
          <div className="flex-1 min-w-0">
            {/* Top badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-7">
              <div className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#F97316]/20 to-[#F97316]/5 border border-[#F97316]/50 rounded-full pl-2 pr-4 py-1.5">
                <div className="w-6 h-6 flex items-center justify-center bg-[#F97316] rounded-full shrink-0">
                  <i className="ri-sparkling-2-line text-white text-xs"></i>
                </div>
                <span className="text-white text-xs font-black tracking-wide">Sparkle ELD</span>
                <span className="text-[#F97316] text-xs font-semibold">#1 Preferred</span>
                <span className="w-1.5 h-1.5 bg-[#F97316] rounded-full animate-pulse"></span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-slate-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                US-Based DOT Specialists
              </div>
            </div>

            {/* H1 */}
            <h1
              className="text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight mb-5"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Stop Losing Money<br />
              to HOS<br />
              <span className="text-[#F97316]">Violations</span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg">
              Proactive ELD monitoring and HOS auditing to protect your CSA scores and keep your fleet audit-ready — 24/7, year-round.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-7 mb-8">
              {[
                { value: '500+', label: 'Fleets Protected' },
                { value: '99.1%', label: 'Audit Pass Rate' },
                { value: '24/7', label: 'Live Support' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-[#F97316] text-2xl font-black leading-none">{stat.value}</p>
                  <p className="text-slate-400 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-4">
              <Link
                to="/contact"
                className="bg-[#F97316] hover:bg-orange-600 text-white px-7 py-3.5 rounded-full text-sm font-bold transition-all hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                Request Free Fleet Audit
              </Link>
              <Link
                to="/pricing"
                className="border border-white/30 hover:border-white text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
              >
                View Pricing Plans
              </Link>
            </div>

            {/* Urgency strip */}
            <div className="flex flex-wrap items-center gap-3 mb-6 p-3 rounded-xl border border-red-500/30 bg-red-500/5">
              {/* Spots remaining */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-white text-xs font-bold whitespace-nowrap">
                  Only <span className="text-red-400">{SPOTS_LEFT} spots</span> left this week
                </span>
              </div>

              <div className="w-px h-4 bg-white/10 shrink-0" />

              {/* Countdown */}
              <div className="flex items-center gap-1.5 shrink-0">
                <i className="ri-time-line text-slate-400 text-xs"></i>
                <span className="text-slate-400 text-xs whitespace-nowrap">Offer resets in</span>
                <div className="flex items-center gap-1">
                  {[{ val: d, label: 'd' }, { val: h, label: 'h' }, { val: m, label: 'm' }, { val: s, label: 's' }].map(({ val, label }) => (
                    <div key={label} className="flex items-center gap-0.5">
                      <span className="bg-slate-800 border border-slate-700 text-white text-xs font-black px-1.5 py-0.5 rounded min-w-[22px] text-center tabular-nums">
                        {String(val).padStart(2, '0')}
                      </span>
                      <span className="text-slate-500 text-[10px]">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hidden sm:block w-px h-4 bg-white/10 shrink-0" />

              {/* Social proof micro-text */}
              <span className="hidden sm:block text-slate-500 text-[11px] whitespace-nowrap">
                <span className="text-emerald-400 font-semibold">12 fleets</span> claimed their audit this month
              </span>
            </div>

            {/* ELD footnote */}
            <div className="flex flex-wrap items-center gap-2 text-slate-500 text-xs">
              <div className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-sparkling-2-line text-[#F97316]"></i>
              </div>
              <span>We work inside <strong className="text-[#F97316] font-semibold">Sparkle</strong>, Motive, Samsara, GeoTab &amp; all major ELDs</span>
              <span className="text-slate-700">·</span>
              <span>No contracts · No hardware changes</span>
            </div>
          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="hidden lg:flex flex-col gap-4 w-[340px] xl:w-[380px] shrink-0">
            {/* Safety Score Checker */}
            <SafetyScoreChecker />

            {/* Divider */}
            <div className="border-t border-white/10 my-1" />

            {/* Trustpilot badge */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <div className="shrink-0">
                <div className="flex gap-0.5 mb-0.5">
                  {Array(5).fill(null).map((_, i) => (
                    <i key={i} className="ri-star-fill text-[#00b67a] text-xs"></i>
                  ))}
                </div>
                <span className="text-[#00b67a] text-[9px] font-black uppercase tracking-wider">Trustpilot</span>
              </div>
              <div className="w-px h-7 bg-white/10 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-black leading-none">4.9 / 5.0</p>
                <p className="text-slate-400 text-[10px] mt-0.5">214 verified reviews</p>
              </div>
              <div className="flex -space-x-2 shrink-0">
                {reviewAvatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="reviewer"
                    className="w-6 h-6 rounded-full border-2 border-[#0F172A] object-cover object-top"
                  />
                ))}
              </div>
            </div>

            {/* Google badge */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <div className="shrink-0">
                <div className="flex gap-0.5 mb-0.5">
                  {Array(5).fill(null).map((_, i) => (
                    <i key={i} className="ri-star-fill text-[#FBBC04] text-xs"></i>
                  ))}
                </div>
                <span className="text-slate-400 text-[9px] font-black uppercase tracking-wider">Google</span>
              </div>
              <div className="w-px h-7 bg-white/10 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-black leading-none">4.8 / 5.0</p>
                <p className="text-slate-400 text-[10px] mt-0.5">187 Google reviews</p>
              </div>
              <div className="border-l border-white/10 pl-3 shrink-0">
                <p className="text-slate-300 text-[10px] italic leading-snug w-[90px]">&ldquo;Zero violations since day one.&rdquo;</p>
                <p className="text-slate-500 text-[9px] mt-0.5">— D. Warren, 7 trucks</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 animate-bounce">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <i className="ri-arrow-down-line text-sm"></i>
      </div>
    </section>
  );
}
