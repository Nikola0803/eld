import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const basics = [
  {
    title: 'What Is a CSA Score?',
    content: 'The Compliance, Safety, Accountability (CSA) score is a percentile ranking system used by FMCSA to identify high-risk motor carriers. It compares your safety performance against other carriers with a similar number of safety events.',
  },
  {
    title: 'How Is It Calculated?',
    content: 'FMCSA uses the Safety Measurement System (SMS) to calculate your score across seven BASICs: Unsafe Driving, Crash Indicator, HOS Compliance, Vehicle Maintenance, Controlled Substances, Hazardous Materials, and Driver Fitness.',
  },
  {
    title: 'What Is the Alert Threshold?',
    content: 'If your percentile exceeds 65th, 75th, or 80th depending on the BASIC, you enter the FMCSA intervention pool. This means increased inspections, compliance reviews, and potential conditional ratings.',
  },
  {
    title: 'How Often Does It Update?',
    content: 'CSA scores update monthly based on the most recent 24 months of data. Recent violations carry more weight than older ones. A violation from 6 months ago counts more than one from 18 months ago.',
  },
  {
    title: 'Can I Improve My Score?',
    content: 'Yes. CSA scores are fixable. Dispute incorrect violations through DataQ, fix root causes with real-time monitoring, and prevent new violations before they happen. Most Sentry Logistics clients see improvement within 90 days.',
  },
];

const thresholds = [
  { basic: 'Unsafe Driving', threshold: '65th percentile', risk: 'High' },
  { basic: 'Crash Indicator', threshold: '65th percentile', risk: 'High' },
  { basic: 'HOS Compliance', threshold: '65th percentile', risk: 'High' },
  { basic: 'Vehicle Maintenance', threshold: '75th percentile', risk: 'Medium' },
  { basic: 'Controlled Substances', threshold: '75th percentile', risk: 'Medium' },
  { basic: 'Hazardous Materials', threshold: '80th percentile', risk: 'Low' },
  { basic: 'Driver Fitness', threshold: '80th percentile', risk: 'Low' },
];

export default function CSAScorePage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Free Resource</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            CSA Score Basics
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Everything you need to understand about your CSA score — how it works, what the thresholds mean, and how to keep your fleet out of the DOT intervention pool.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Basics */}
          <div className="space-y-8 mb-14">
            {basics.map((item) => (
              <div key={item.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <h2 className="text-[#0F172A] font-bold text-lg mb-3">{item.title}</h2>
                <p className="text-slate-600 text-sm leading-relaxed">{item.content}</p>
              </div>
            ))}
          </div>

          {/* Thresholds Table */}
          <div className="mb-14">
            <h2 className="text-2xl font-black text-[#0F172A] mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Alert Thresholds by BASIC
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-slate-200">
                    <th className="text-left py-3 pr-8 text-slate-500 text-sm font-medium">BASIC</th>
                    <th className="text-left py-3 pr-8 text-slate-500 text-sm font-medium">Alert Threshold</th>
                    <th className="text-left py-3 text-slate-500 text-sm font-medium">Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  {thresholds.map((t, i) => (
                    <tr key={t.basic} className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                      <td className="py-3.5 pr-8 text-[#0F172A] text-sm font-medium">{t.basic}</td>
                      <td className="py-3.5 pr-8 text-slate-600 text-sm">{t.threshold}</td>
                      <td className="py-3.5">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                          t.risk === 'High' ? 'bg-red-50 text-red-600' :
                          t.risk === 'Medium' ? 'bg-orange-50 text-orange-600' :
                          'bg-emerald-50 text-emerald-600'
                        }`}>
                          {t.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* What Happens When You Cross */}
          <div className="bg-[#0F172A] rounded-2xl p-8">
            <h2 className="text-white font-bold text-lg mb-4">What Happens When You Cross the Threshold</h2>
            <div className="space-y-3">
              {[
                'Increased roadside inspections — you are flagged as high-risk',
                'Compliance review or audit scheduling by FMCSA',
                'Potential Conditional or Unsatisfactory safety rating',
                'Insurance premium increases of 15-35%',
                'Lost contracts with shippers and brokers who screen CSA scores',
                'Possible out-of-service orders for severe cases',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 flex items-center justify-center mt-0.5 shrink-0">
                    <i className="ri-error-warning-line text-red-400" />
                  </div>
                  <p className="text-slate-300 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F97316] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Check your CSA score right now
          </h2>
          <p className="text-orange-100 text-base mb-8">
            Our free Safety Score Checker pulls your public FMCSA data and shows your percentile across all seven BASICs — plus your estimated audit cost exposure.
          </p>
          <Link to="/safety-check" className="bg-white text-[#F97316] hover:bg-orange-50 px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
            Check My DOT Score Free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}