import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0F172A] shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-[#F97316] rounded-md flex items-center justify-center">
            <i className="ri-truck-line text-white text-lg"></i>
          </div>
          <span className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
            Fleet<span className="text-[#F97316]">Guard</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/#services" className="text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap">Services</Link>
          <Link to="/safety-check" className="text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap">Safety Check</Link>
          <Link to="/blog" className="text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap">Blog</Link>
          <Link to="/pricing" className="text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap">Pricing</Link>
          <Link to="/contact" className="text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap">Contact</Link>
        </div>

        {/* Right CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+18005550199"
            className="flex items-center gap-2 border border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            <i className="ri-phone-line"></i>
            24/7 Driver Support
          </a>
          <Link
            to="/contact"
            className="bg-[#F97316] hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            Request Audit
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <i className={mobileOpen ? 'ri-close-line' : 'ri-menu-line'}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0F172A] border-t border-slate-800 px-6 py-4 flex flex-col gap-4">
          <Link to="/#services" className="text-slate-300 hover:text-white text-sm font-medium cursor-pointer" onClick={() => setMobileOpen(false)}>Services</Link>
          <Link to="/safety-check" className="text-slate-300 hover:text-white text-sm font-medium cursor-pointer" onClick={() => setMobileOpen(false)}>Safety Check</Link>
          <Link to="/blog" className="text-slate-300 hover:text-white text-sm font-medium cursor-pointer" onClick={() => setMobileOpen(false)}>Blog</Link>
          <Link to="/pricing" className="text-slate-300 hover:text-white text-sm font-medium cursor-pointer" onClick={() => setMobileOpen(false)}>Pricing</Link>
          <Link to="/pricing" className="text-slate-300 hover:text-white text-sm font-medium cursor-pointer" onClick={() => setMobileOpen(false)}>Pricing</Link>
          <Link to="/contact" className="text-slate-300 hover:text-white text-sm font-medium cursor-pointer" onClick={() => setMobileOpen(false)}>Contact</Link>
          <a href="tel:+18005550199" className="bg-[#F97316] text-white px-4 py-2 rounded-full text-sm font-semibold text-center whitespace-nowrap cursor-pointer">
            24/7 Driver Support Line
          </a>
        </div>
      )}
    </nav>
  );
}
