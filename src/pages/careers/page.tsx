import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const benefits = [
  'Competitive salary + performance bonuses',
  '100% remote work option',
  'Health, dental, and vision insurance',
  '401(k) with 4% company match',
  'Unlimited PTO (with manager approval)',
  'Annual compliance conference attendance',
  'ELD certification reimbursement',
  'Home office stipend ($1,000/year)',
];

const openings = [
  {
    title: 'Senior Compliance Analyst',
    department: 'Compliance',
    location: 'Remote (US)',
    type: 'Full-Time',
    description: 'Lead compliance monitoring for 50+ carrier accounts. Review daily HOS data, identify violations, and work with dispatch teams to resolve issues before they become fines.',
    requirements: ['5+ years in fleet safety or DOT compliance', 'Deep knowledge of 49 CFR Parts 390-399', 'Experience with Motive, Samsara, or GeoTab'],
  },
  {
    title: 'DataQ Dispute Specialist',
    department: 'Compliance',
    location: 'Remote (US)',
    type: 'Full-Time',
    description: 'File and manage DataQ disputes for Sentry Logistics clients. Build evidence packages, write dispute explanations, and track cases through state review and appeal.',
    requirements: ['3+ years in transportation law or compliance', 'Strong written communication skills', 'Familiarity with FMCSA DataQ system'],
  },
  {
    title: 'New Entrant Audit Consultant',
    department: 'Audit Services',
    location: 'Remote (US)',
    type: 'Full-Time',
    description: 'Guide new carriers through the FMCSA New Entrant Safety Audit process. Review driver qualification files, HOS records, and maintenance documentation.',
    requirements: ['Former DOT investigator or compliance officer preferred', 'Experience with New Entrant Safety Audits', 'Ability to work under tight deadlines'],
  },
  {
    title: '24/7 Driver Support Specialist',
    department: 'Support',
    location: 'Remote (US) · Shift Work',
    type: 'Full-Time',
    description: 'Answer driver HOS questions, ELD troubleshooting, and compliance concerns via phone and chat. Night and weekend shifts available with shift differential.',
    requirements: ['Former OTR driver or dispatcher', 'Patient, clear communicator', 'Comfortable with shift work including nights/weekends'],
  },
  {
    title: 'ELD Integration Engineer',
    department: 'Engineering',
    location: 'Remote (US)',
    type: 'Full-Time',
    description: 'Build and maintain integrations between Sentry Logistics and ELD providers. Develop APIs, data pipelines, and real-time monitoring systems.',
    requirements: ['3+ years backend engineering experience', 'Experience with REST APIs and data pipelines', 'Python or Node.js preferred'],
  },
  {
    title: 'Client Success Manager',
    department: 'Sales',
    location: 'Remote (US)',
    type: 'Full-Time',
    description: 'Own the relationship with 30+ carrier accounts. Conduct quarterly business reviews, identify upsell opportunities, and ensure client satisfaction.',
    requirements: ['3+ years in B2B account management', 'Experience in logistics or transportation preferred', 'Strong presentation and negotiation skills'],
  },
];

export default function CareersPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Join Sentry Logistics</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Careers
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We are building the best compliance team in trucking. If you are a former DOT investigator, fleet safety professional, or ELD specialist who wants to help carriers succeed, we want to talk to you.
          </p>
        </div>
      </section>

      {/* Why Work Here */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Why Sentry Logistics</span>
              <h2 className="text-4xl font-black text-[#0F172A] mt-3 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                Work That Matters
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                Every day, our team helps carriers avoid fines, pass audits, and keep their drivers on the road. The work is technical, detail-oriented, and deeply meaningful. When you help a 5-truck fleet avoid a $14,000 DOT audit, you are not just doing compliance — you are keeping a small business alive.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                We are a fully remote team with people in 12 states. We meet in person twice a year for team retreats. We move fast, we care about our clients, and we do not tolerate cutting corners.
              </p>
              <h3 className="text-[#0F172A] font-bold text-sm uppercase tracking-wider mb-4">Benefits & Perks</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-check-line text-[#F97316] text-sm" />
                    </div>
                    <span className="text-slate-600 text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=A%20modern%20remote%20work%20team%20video%20call%20with%20diverse%20professionals%20on%20laptop%20screens%2C%20clean%20home%20office%20setting%2C%20warm%20natural%20lighting%2C%20professional%20editorial%20photography%20style%2C%20cozy%20productive%20atmosphere&width=800&height=600&seq=careers001&orientation=landscape"
                alt="Sentry Logistics remote team"
                className="rounded-2xl w-full h-[400px] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Current Openings</span>
            <h2 className="text-4xl font-black text-white mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              Open Positions
            </h2>
            <p className="text-slate-400 text-sm mt-2">All positions are remote-first unless noted.</p>
          </div>
          <div className="space-y-4">
            {openings.map((job) => (
              <div key={job.title} className="bg-[#1E293B] rounded-2xl p-6 border border-slate-700/50">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-white font-bold text-lg">{job.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="text-[10px] font-semibold bg-slate-700 text-slate-300 px-2 py-1 rounded-full uppercase tracking-wider">{job.department}</span>
                      <span className="text-[10px] font-semibold bg-slate-700 text-slate-300 px-2 py-1 rounded-full uppercase tracking-wider">{job.location}</span>
                      <span className="text-[10px] font-semibold bg-[#F97316]/20 text-[#F97316] px-2 py-1 rounded-full uppercase tracking-wider">{job.type}</span>
                    </div>
                  </div>
                  <a
                    href="mailto:careers@sentrylogistics.com?subject=Application: "
                    className="bg-[#F97316] hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 text-center"
                  >
                    Apply Now
                  </a>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{job.description}</p>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req) => (
                    <span key={req} className="text-xs text-slate-500 bg-slate-800 px-3 py-1.5 rounded-lg">{req}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F97316] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Do not see your role?
          </h2>
          <p className="text-orange-100 text-base mb-8">
            We are always interested in meeting talented compliance professionals. Send us your resume and tell us what you bring to the table.
          </p>
          <a
            href="mailto:careers@sentrylogistics.com"
            className="bg-white text-[#F97316] hover:bg-orange-50 px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block"
          >
            Send General Application
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}