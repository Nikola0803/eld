import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const sections = [
  {
    title: 'Operating Authority',
    items: [
      'Obtain a USDOT Number through the FMCSA Unified Registration System',
      'File for operating authority (MC Number) if operating as a for-hire carrier',
      'Submit proof of insurance (Form MCS-90 or BOC-3)',
      'Update your MCS-150 biennially or whenever your fleet size changes',
    ],
  },
  {
    title: 'Driver Qualification',
    items: [
      'Verify every driver has a valid CDL with proper endorsements',
      'Conduct pre-employment drug and alcohol testing',
      'Maintain a complete Driver Qualification File for every driver',
      'Review motor vehicle records annually for each driver',
      'Ensure medical examiner certificates are current',
    ],
  },
  {
    title: 'Hours of Service',
    items: [
      'Use a registered ELD for all CMVs manufactured after 2000',
      'Enforce the 11-hour driving limit and 14-hour on-duty limit',
      'Ensure drivers take a 30-minute break after 8 hours of driving',
      'Track the 70-hour/8-day or 60-hour/7-day duty cycle',
      'Resolve unassigned driving time within 24 hours',
    ],
  },
  {
    title: 'Vehicle Maintenance',
    items: [
      'Conduct pre-trip and post-trip inspections daily (DVIR)',
      'Complete periodic inspections every 12 months',
      'Maintain maintenance records for every vehicle',
      'Repair defects before dispatching the vehicle',
      'Keep inspection reports for 3 months and maintenance records for 1 year',
    ],
  },
  {
    title: 'Drug & Alcohol Testing',
    items: [
      'Maintain a written drug and alcohol testing policy',
      'Designate an Employer Representative (DER)',
      'Conduct pre-employment, random, post-accident, and reasonable suspicion testing',
      'Query the FMCSA Drug and Alcohol Clearinghouse before hiring',
      'Conduct annual limited queries on all current CDL drivers',
    ],
  },
];

export default function FMCSAGuidePage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Free Resource</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            FMCSA Compliance Guide
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of the federal regulations every motor carrier must follow. Use this as a starting point for your compliance program or as a checklist before your next DOT audit.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 mb-10">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/10 rounded-lg shrink-0">
                <i className="ri-information-line text-[#F97316] text-sm" />
              </div>
              <div>
                <p className="text-[#0F172A] font-bold text-sm mb-1">Disclaimer</p>
                <p className="text-slate-500 text-sm leading-relaxed">
                  This guide is for informational purposes only and does not constitute legal advice. Regulations change frequently. Always consult the official FMCSA website or a qualified compliance professional for the most current requirements.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-black text-[#0F172A] mb-4 flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/10 rounded-lg">
                    <i className="ri-shield-check-line text-[#F97316] text-sm" />
                  </div>
                  {section.title}
                </h2>
                <ul className="space-y-3 ml-11">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                      <div className="w-5 h-5 flex items-center justify-center mt-0.5 shrink-0">
                        <i className="ri-checkbox-circle-line text-[#F97316]" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Additional resources */}
          <div className="mt-14 bg-[#0F172A] rounded-2xl p-8">
            <h3 className="text-white font-bold text-lg mb-4">Related Resources</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: 'HOS Rules Explained', href: '/resources/hos-rules' },
                { label: 'CSA Score Basics', href: '/resources/csa-score-basics' },
                { label: 'ELD Mandate FAQ', href: '/resources/eld-mandate-faq' },
                { label: 'Roadside Inspection Tips', href: '/resources/roadside-inspection' },
              ].map((r) => (
                <Link
                  key={r.label}
                  to={r.href}
                  className="flex items-center gap-2 text-slate-300 hover:text-[#F97316] text-sm transition-colors cursor-pointer"
                >
                  <i className="ri-arrow-right-line text-[#F97316]" />
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F97316] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Need help implementing these requirements?
          </h2>
          <p className="text-orange-100 text-base mb-8">
            Sentry Logistics handles every item on this list for our clients. From driver qualification files to real-time HOS monitoring, we make compliance automatic.
          </p>
          <Link to="/contact" className="bg-white text-[#F97316] hover:bg-orange-50 px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
            Get a Free Compliance Assessment
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}