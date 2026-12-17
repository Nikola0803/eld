import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const auditSteps = [
  { step: '01', icon: 'ri-file-list-3-line', title: 'Document Review', desc: 'We review your driver qualification files, vehicle maintenance records, and drug & alcohol testing programs.' },
  { step: '02', icon: 'ri-search-eye-line', title: 'ELD Log Audit', desc: 'Full 6-month logbook review for HOS compliance, unassigned miles, and form-and-manner violations.' },
  { step: '03', icon: 'ri-presentation-line', title: 'Mock Audit Simulation', desc: 'We run a full mock New Entrant Safety Audit with your team so there are zero surprises on inspection day.' },
  { step: '04', icon: 'ri-shield-check-line', title: 'Audit Day Support', desc: 'Our compliance specialist is on-call during your audit to answer questions and provide real-time guidance.' },
];

const requirements = [
  'Driver Qualification Files (DQF)',
  'Hours of Service (HOS) Records — 6 months',
  'Vehicle Inspection Reports (DVIR)',
  'Drug & Alcohol Testing Records',
  'Accident Register',
  'Vehicle Registration & Insurance',
  'Controlled Substances & Alcohol Testing Policy',
  'Driver Record of Duty Status (ELD/RODS)',
];

export default function CompliancePortalPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=official%20government%20compliance%20documents%20inspection%20folder%20papers%20on%20dark%20industrial%20desk%2C%20moody%20low%20key%20lighting%2C%20dark%20navy%20background%2C%20compliance%20audit%20professional%20setting%2C%20no%20people%2C%20top%20down%20view%2C%20clean%20minimal%20composition&width=1920&height=800&seq=portal001&orientation=landscape"
            alt="DOT compliance audit preparation"
            className="w-full h-full object-cover object-top opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 to-[#0F172A]"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#F97316]/10 border border-[#F97316]/30 text-[#F97316] text-xs font-semibold px-4 py-2 rounded-full mb-6 uppercase tracking-widest">
            <i className="ri-shield-star-line"></i>
            New Entrant Safety Audit Specialists
          </div>
          <h1 className="text-5xl lg:text-6xl font-black text-white mb-6 leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
            Compliance Portal
          </h1>
          <p className="text-slate-300 text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Is your FMCSA New Entrant Safety Audit coming up? We prepare your files, audit your logs, and coach your team — with a 100% first-time pass rate.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-[#F97316] hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold transition-all cursor-pointer whitespace-nowrap">
              Start Audit Preparation
            </Link>
            <a href="#what-is" className="border border-white/30 hover:border-white text-white px-8 py-4 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* What is New Entrant Audit */}
      <section id="what-is" className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">What You Need to Know</span>
              <h2 className="text-4xl font-black text-[#0F172A] mt-3 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                What Is a New Entrant Safety Audit?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                Every new carrier registered with the FMCSA is subject to a <strong>New Entrant Safety Audit</strong> within 12–18 months of receiving their DOT number. This audit determines whether your operation is "satisfactory," "conditional," or "unsatisfactory."
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                An "unsatisfactory" rating can result in your operating authority being <strong>revoked within 45 days</strong>. Most carriers that fail do so because of logbook errors, missing DQF documents, or drug testing program gaps — all of which are 100% preventable.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Sentry Logistics's FMCSA logbook auditing team has guided over 200 carriers through New Entrant Safety Audits without a single failure. We know exactly what inspectors look for — because we're former industry compliance officers ourselves.
              </p>
              <Link to="/contact" className="bg-[#F97316] hover:bg-orange-600 text-white px-8 py-3.5 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap inline-flex items-center gap-2">
                <i className="ri-shield-check-line"></i>
                Schedule Audit Prep Consultation
              </Link>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8">
              <h3 className="text-[#0F172A] font-black text-lg mb-6 flex items-center gap-2">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-file-list-line text-[#F97316]"></i>
                </div>
                Documents Inspectors Will Request
              </h3>
              <ul className="space-y-3">
                {requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-sm text-slate-600">
                    <div className="w-5 h-5 flex items-center justify-center mt-0.5 shrink-0">
                      <i className="ri-checkbox-circle-line text-[#F97316]"></i>
                    </div>
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-6 bg-[#0F172A] rounded-xl p-4">
                <p className="text-[#F97316] font-bold text-sm">Missing even one of these can result in a "conditional" or "unsatisfactory" rating.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">How We Work</span>
            <h2 className="text-4xl font-black text-white mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              Our 4-Step Audit Preparation Process
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {auditSteps.map((s) => (
              <div key={s.step} className="bg-[#1E293B] rounded-2xl p-7 border border-slate-700/50">
                <span className="text-[#F97316] text-4xl font-black opacity-30">{s.step}</span>
                <div className="w-12 h-12 flex items-center justify-center bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl mt-3 mb-4">
                  <i className={`${s.icon} text-[#F97316] text-xl`}></i>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#F97316] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '100%', label: 'New Entrant Pass Rate (2024)' },
              { value: '200+', label: 'Audits Completed' },
              { value: '48hrs', label: 'Average File Prep Time' },
              { value: '5-Star', label: 'Average Client Rating' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-white text-4xl font-black mb-1">{s.value}</p>
                <p className="text-orange-100 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
