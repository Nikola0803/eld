import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const faqs = [
  {
    q: 'What is the ELD mandate?',
    a: 'The Electronic Logging Device (ELD) mandate requires most commercial motor vehicle drivers to use registered ELDs to record their hours of service, replacing paper logbooks. It took full effect on December 17, 2019.',
  },
  {
    q: 'Who must use an ELD?',
    a: 'Drivers who are required to maintain Records of Duty Status (RODS) must use an ELD. This includes most interstate CDL drivers operating CMVs manufactured after 2000.',
  },
  {
    q: 'Are there ELD exemptions?',
    a: 'Yes. Drivers operating vehicles manufactured before 2000, drivers who use paper logs for no more than 8 days in any 30-day period, and drivers in driveaway-towaway operations are exempt.',
  },
  {
    q: 'What happens if my ELD malfunctions?',
    a: 'You must note the malfunction, reconstruct your logs for the current 24-hour period and the previous 7 days, and repair or replace the ELD within 8 days. Failure to report a malfunction within 24 hours is a violation.',
  },
  {
    q: 'Can I use my phone as an ELD?',
    a: 'Yes, if the app is registered with FMCSA and meets all technical specifications. However, the phone must be mounted in a fixed position visible to the driver while driving.',
  },
  {
    q: 'What ELD data do inspectors check?',
    a: 'Inspectors verify that the ELD is registered, check for unassigned driving time, review duty status changes, verify location data accuracy, and look for evidence of tampering or falsification.',
  },
  {
    q: 'How do I transfer ELD data during an inspection?',
    a: 'ELDs must support data transfer via wireless web services, wireless Bluetooth, or USB. The driver must be able to produce an output file in a standard format upon request.',
  },
  {
    q: 'What are the most common ELD violations?',
    a: 'No record of duty status, ELD malfunction not reported, falsified logbook entries, unassigned driving time, and ELD not registered with FMCSA.',
  },
];

const providers = [
  'Motive (KeepTruckin)',
  'Samsara',
  'GeoTab',
  'Verizon Connect',
  'Omnitracs',
  'PeopleNet',
  'Garmin eLog',
  'BigRoad (Fleet Complete)',
];

export default function ELDMandatePage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Free Resource</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            ELD Mandate FAQ
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Answers to the most common questions about the Electronic Logging Device mandate, compliance requirements, and what inspectors look for during roadside checks.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h2 className="text-[#0F172A] font-bold text-base mb-3 flex items-start gap-3">
                  <div className="w-6 h-6 flex items-center justify-center bg-[#F97316]/10 rounded-lg shrink-0 mt-0.5">
                    <i className="ri-question-line text-[#F97316] text-xs" />
                  </div>
                  {faq.q}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed ml-9">{faq.a}</p>
              </div>
            ))}
          </div>

          {/* Registered Providers */}
          <div className="mt-14">
            <h2 className="text-2xl font-black text-[#0F172A] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              FMCSA-Registered ELD Providers
            </h2>
            <p className="text-slate-500 text-sm mb-4">
              Sentry Logistics integrates with all major ELD providers. Here are some of the most commonly used registered ELDs:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {providers.map((p) => (
                <div key={p} className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-center">
                  <p className="text-slate-700 text-sm font-medium">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F172A] py-16 px-6 border-t border-slate-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            ELD compliance is not optional — but it does not have to be hard
          </h2>
          <p className="text-slate-400 text-base mb-8">
            Sentry Logistics monitors your ELD data in real time, catches malfunctions before they become violations, and resolves unassigned driving time daily.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-[#F97316] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
              Set Up ELD Monitoring
            </Link>
            <Link to="/blog/eld-compliance-monitoring" className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
              Read: Why ELD Monitoring Is Non-Negotiable
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}