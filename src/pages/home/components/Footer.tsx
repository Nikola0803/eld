import { Link } from 'react-router-dom';

const footerLinks = {
  Services: [
    { label: 'HOS Monitoring', href: '/#services' },
    { label: 'Logbook Scrubbing', href: '/#services' },
    { label: 'DOT Audit Prep', href: '/#services' },
    { label: 'New Entrant Audits', href: '/compliance-portal' },
    { label: 'DataQ Disputes', href: '/contact' },
  ],
  Company: [
    { label: 'About FleetGuard', href: '/about' },
    { label: 'Our Team', href: '/team' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Press', href: '/press' },
  ],
  Resources: [
    { label: 'FMCSA Compliance Guide', href: '/resources/fmcsa-guide' },
    { label: 'HOS Rules Explained', href: '/resources/hos-rules' },
    { label: 'CSA Score Basics', href: '/resources/csa-score-basics' },
    { label: 'ELD Mandate FAQ', href: '/resources/eld-mandate-faq' },
    { label: 'Roadside Inspection Tips', href: '/resources/roadside-inspection' },
  ],
  Support: [
    { label: 'Contact Us', href: '/contact' },
    { label: '24/7 Driver Hotline', href: 'tel:+18005550199' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1E293B]">
      {/* Top CTA band */}
      <div className="bg-[#F97316] py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-black text-lg">Don't wait for a DOT citation.</p>
            <p className="text-orange-100 text-sm">Start your free fleet audit today — no contracts, no commitment.</p>
          </div>
          <Link
            to="/contact"
            className="bg-white text-[#F97316] hover:bg-orange-50 px-8 py-3 rounded-full font-bold text-sm transition-all whitespace-nowrap cursor-pointer shrink-0"
          >
            Request Free Audit
          </Link>
        </div>
      </div>

      {/* Main footer body */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 cursor-pointer">
              <div className="w-8 h-8 bg-[#F97316] rounded-md flex items-center justify-center">
                <i className="ri-truck-line text-white text-lg"></i>
              </div>
              <span className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
                Fleet<span className="text-[#F97316]">Guard</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              US-based trucking compliance specialists. We manage the logs so you can manage the miles.
            </p>
            <a
              href="tel:+18005550199"
              className="flex items-center gap-2 text-[#F97316] text-sm font-semibold hover:text-orange-400 transition-colors cursor-pointer"
            >
              <i className="ri-phone-fill"></i>
              +1 (800) 555-0199
            </a>
            <p className="text-slate-500 text-xs mt-1">24/7 Driver Support</p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-black text-sm uppercase tracking-wider mb-5 border-b border-[#F97316]/40 pb-2">
                <a id={section.toLowerCase()} href={`#${section.toLowerCase()}`}>{section}</a>
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('http') || link.href.startsWith('tel:') || link.href.startsWith('mailto:') ? (
                      <a
                        href={link.href}
                        className="text-slate-400 hover:text-white text-sm transition-colors cursor-pointer"
                        rel={link.href.startsWith('http') ? 'nofollow' : undefined}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-slate-400 hover:text-white text-sm transition-colors cursor-pointer"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-700 px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            &copy; {new Date().getFullYear()} FleetGuard Compliance LLC. All rights reserved. DOT Compliance Agency | Outsourced ELD Support | FMCSA Logbook Auditing
          </p>
          <div className="flex items-center gap-3">
            {['ri-linkedin-fill', 'ri-twitter-x-fill', 'ri-facebook-fill', 'ri-youtube-fill'].map((icon) => (
              <a
                key={icon}
                href="#"
                rel="nofollow"
                className="w-8 h-8 flex items-center justify-center bg-slate-700 hover:bg-[#F97316] text-slate-400 hover:text-white rounded-full transition-all cursor-pointer"
              >
                <i className={`${icon} text-sm`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
