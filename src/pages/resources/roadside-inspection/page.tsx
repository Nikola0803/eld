import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const levels = [
  {
    level: 'Level 1',
    name: 'North American Standard Inspection',
    scope: 'Most comprehensive. Driver credentials, HOS, vehicle inspection, cargo securement.',
    duration: '45-60 minutes',
    frequency: 'Most common at weigh stations',
  },
  {
    level: 'Level 2',
    name: 'Walk-Around Driver/Vehicle Inspection',
    scope: 'Driver credentials and HOS, plus walk-around vehicle check without getting under the truck.',
    duration: '20-30 minutes',
    frequency: 'Common at roadside stops',
  },
  {
    level: 'Level 3',
    name: 'Driver-Only Inspection',
    scope: 'Driver credentials, medical certificate, HOS records, and seat belt use only.',
    duration: '10-15 minutes',
    frequency: 'Common at scale houses',
  },
  {
    level: 'Level 4',
    name: 'Special Inspection',
    scope: 'One-time examination of a specific item for research or compliance verification.',
    duration: 'Varies',
    frequency: 'Rare — usually targeted',
  },
  {
    level: 'Level 5',
    name: 'Vehicle-Only Inspection',
    scope: 'Vehicle inspection without the driver present. Usually conducted after a crash or complaint.',
    duration: '30-45 minutes',
    frequency: 'Post-incident or complaint-driven',
  },
  {
    level: 'Level 6',
    name: 'Enhanced NAS Inspection for Radioactive Shipments',
    scope: 'Level 1 plus radiation check. Required for HAZMAT carriers transporting radioactive materials.',
    duration: '60+ minutes',
    frequency: 'HAZMAT-specific',
  },
];

const tips = [
  {
    title: 'Keep Your Cab Organized',
    desc: 'Have your CDL, medical certificate, registration, insurance, and ELD device easily accessible. Fumbling for documents makes inspectors suspicious.',
    icon: 'ri-folder-open-line',
  },
  {
    title: 'Know Your HOS Status',
    desc: 'Be able to explain your current duty status and hours remaining. Inspectors will ask. If you are unsure, that is a red flag.',
    icon: 'ri-time-line',
  },
  {
    title: 'Pre-Trip Inspection Documentation',
    desc: 'Always complete and sign your DVIR. An unsigned or missing pre-trip inspection is an automatic violation.',
    icon: 'ri-file-list-3-line',
  },
  {
    title: 'Do Not Argue',
    desc: 'Be polite and cooperative. Arguing with an inspector never helps and can lead to a more thorough inspection. Dispute violations later through DataQ.',
    icon: 'ri-user-smile-line',
  },
  {
    title: 'Document Everything',
    desc: 'Take photos of the inspection report, the officer\'s badge number, and any vehicle conditions noted. This evidence is critical for DataQ disputes.',
    icon: 'ri-camera-line',
  },
  {
    title: 'Report ELD Issues Immediately',
    desc: 'If your ELD malfunctions during the inspection, document it and report it within 24 hours. Do not let the inspector discover an unreported malfunction.',
    icon: 'ri-bug-line',
  },
];

export default function RoadsideInspectionPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Free Resource</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Roadside Inspection Tips
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Know what to expect during a DOT roadside inspection, the six inspection levels, and how to protect yourself and your fleet from unnecessary violations.
          </p>
        </div>
      </section>

      {/* Inspection Levels */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Know the System</span>
            <h2 className="text-4xl font-black text-[#0F172A] mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              The 6 CVSA Inspection Levels
            </h2>
          </div>
          <div className="space-y-4">
            {levels.map((l) => (
              <div key={l.level} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[#F97316] font-black text-sm">{l.level}</span>
                      <h3 className="text-[#0F172A] font-bold text-base">{l.name}</h3>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-semibold bg-slate-200 text-slate-600 px-2 py-1 rounded-full">{l.duration}</span>
                    <span className="text-[10px] font-semibold bg-[#F97316]/10 text-[#F97316] px-2 py-1 rounded-full">{l.frequency}</span>
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{l.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Driver Training</span>
            <h2 className="text-4xl font-black text-white mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              6 Tips to Pass Every Inspection
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tips.map((tip) => (
              <div key={tip.title} className="bg-[#1E293B] rounded-2xl p-6 border border-slate-700/50">
                <div className="w-12 h-12 flex items-center justify-center bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl mb-4">
                  <i className={`${tip.icon} text-[#F97316] text-xl`} />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{tip.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OOS Stats */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#0F172A] rounded-2xl p-8">
            <h2 className="text-white font-bold text-lg mb-4">Out-of-Service Rates by Violation Type (2025)</h2>
            <div className="space-y-3">
              {[
                { label: 'Brake Defects', rate: '45.2%', desc: 'The #1 cause of OOS orders' },
                { label: 'Tire/Wheel Defects', rate: '18.7%', desc: 'Second most common' },
                { label: 'Lighting Violations', rate: '12.3%', desc: 'Easy to prevent with pre-trip checks' },
                { label: 'HOS Violations', rate: '8.1%', desc: 'Often combined with other violations' },
                { label: 'Load Securement', rate: '6.4%', desc: 'Cargo-related OOS orders' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-medium">{stat.label}</p>
                    <p className="text-slate-500 text-xs">{stat.desc}</p>
                  </div>
                  <span className="text-[#F97316] font-black text-sm">{stat.rate}</span>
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
            Train your drivers before inspectors do
          </h2>
          <p className="text-orange-100 text-base mb-8">
            Sentry Logistics provides driver training materials, 24/7 support, and real-time coaching to help your team pass inspections and avoid violations.
          </p>
          <Link to="/contact" className="bg-white text-[#F97316] hover:bg-orange-50 px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
            Set Up Driver Training
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}