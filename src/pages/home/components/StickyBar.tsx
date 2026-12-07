import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function StickyBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past ~80% of viewport height (past the hero)
      if (window.scrollY > window.innerHeight * 0.8) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      {/* Bar */}
      <div className="bg-[#0F172A] border-t border-[#F97316]/30 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">

          {/* Left: message */}
          <div className="flex items-center gap-3 min-w-0">
            {/* Pulsing dot */}
            <div className="relative shrink-0">
              <span className="w-2.5 h-2.5 bg-[#F97316] rounded-full block animate-pulse" />
              <span className="absolute inset-0 w-2.5 h-2.5 bg-[#F97316] rounded-full opacity-30 scale-150 animate-ping" />
            </div>
            <p className="text-white text-sm font-semibold leading-snug whitespace-nowrap hidden sm:block">
              Is your CSA score at risk?
            </p>
            <span className="text-slate-400 text-xs hidden sm:block">·</span>
            <p className="text-slate-300 text-xs leading-snug">
              <span className="sm:hidden font-semibold text-white">Is your CSA score at risk? </span>
              Get a free ELD log review — we'll flag every violation hiding in your system right now.
            </p>
          </div>

          {/* Right: CTA + dismiss */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Avatars */}
            <div className="hidden md:flex items-center gap-2">
              <div className="flex -space-x-2">
                {[
                  'https://readdy.ai/api/search-image?query=professional%20male%20compliance%20specialist%20headshot%2C%20neutral%20background%2C%20realistic%2C%20warm%20lighting%2C%2035%20years%20old&width=28&height=28&seq=bar-av1&orientation=squarish',
                  'https://readdy.ai/api/search-image?query=professional%20female%20logistics%20compliance%20analyst%20headshot%2C%20business%20casual%2C%20neutral%20background%2C%20realistic%2C%2030%20years%20old&width=28&height=28&seq=bar-av2&orientation=squarish',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="compliance specialist"
                    className="w-7 h-7 rounded-full border-2 border-[#0F172A] object-cover object-top"
                  />
                ))}
              </div>
              <span className="text-slate-400 text-xs whitespace-nowrap">Team online now</span>
            </div>

            <Link
              to="/contact"
              className="bg-[#F97316] hover:bg-orange-500 text-white text-sm font-black px-5 py-2.5 rounded-full transition-all whitespace-nowrap cursor-pointer hover:scale-105"
            >
              Get Free CSA Score Check
            </Link>

            <button
              onClick={() => setDismissed(true)}
              className="w-7 h-7 flex items-center justify-center text-slate-500 hover:text-white transition-colors cursor-pointer rounded-full hover:bg-slate-700 shrink-0"
              aria-label="Dismiss"
            >
              <i className="ri-close-line text-base" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
