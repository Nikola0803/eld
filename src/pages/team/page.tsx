import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const leadership = [
  {
    name: 'Sarah Mitchell',
    role: 'Chief Compliance Officer',
    bio: 'Former FMCSA DOT Investigator with 12 years of field experience. Led over 300 compliance audits before founding Sentry Logistics.',
    image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20confident%20woman%20in%20her%2040s%20wearing%20a%20navy%20blazer%2C%20neutral%20studio%20background%2C%20warm%20professional%20lighting%2C%20corporate%20portrait%20photography%20style&width=400&height=400&seq=team1&orientation=squarish',
  },
  {
    name: 'Marcus Chen',
    role: 'Senior Compliance Analyst',
    bio: 'Former fleet safety director for a 150-truck carrier. Reduced CSA score from 82nd to 34th percentile in 8 months.',
    image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20an%20Asian%20man%20in%20his%2030s%20wearing%20a%20charcoal%20suit%2C%20neutral%20studio%20background%2C%20warm%20professional%20lighting%2C%20corporate%20portrait%20photography%20style&width=400&height=400&seq=team2&orientation=squarish',
  },
  {
    name: 'David Rodriguez',
    role: 'ELD Integration Lead',
    bio: 'Certified ELD specialist with expertise across all major providers. Handles onboarding and technical integration for every new client.',
    image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20Hispanic%20man%20in%20his%2030s%20wearing%20a%20light%20blue%20dress%20shirt%2C%20neutral%20studio%20background%2C%20warm%20professional%20lighting%2C%20corporate%20portrait%20photography%20style&width=400&height=400&seq=team3&orientation=squarish',
  },
  {
    name: 'Jennifer Walsh',
    role: 'Client Success Director',
    bio: 'Former insurance underwriter who understands the direct link between CSA scores and premiums. Helps clients document improvements for rate negotiations.',
    image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20woman%20in%20her%2030s%20with%20blonde%20hair%20wearing%20a%20dark%20blazer%2C%20neutral%20studio%20background%2C%20warm%20professional%20lighting%2C%20corporate%20portrait%20photography%20style&width=400&height=400&seq=team4&orientation=squarish',
  },
];

const specialists = [
  {
    name: 'Robert Kim',
    role: 'DataQ Dispute Specialist',
    bio: '78% success rate on FMCSA violation disputes. Former paralegal with deep knowledge of federal transportation law.',
  },
  {
    name: 'Angela Foster',
    role: 'New Entrant Audit Specialist',
    bio: 'Guided 200+ carriers through New Entrant Safety Audits with a 100% first-time pass rate.',
  },
  {
    name: 'Tyler Brooks',
    role: '24/7 Driver Support Lead',
    bio: 'Former OTR driver with 1.2M safe miles. Speaks driver language and resolves HOS questions in real time.',
  },
  {
    name: 'Lisa Park',
    role: 'HOS Monitoring Analyst',
    bio: 'Monitors 500+ drivers daily across Sentry Logistics clients. Catches violations before they happen.',
  },
  {
    name: 'James Henderson',
    role: 'Vehicle Maintenance Auditor',
    bio: 'Former DOT vehicle inspector. Reviews maintenance records and DVIRs to prevent Vehicle Maintenance BASIC violations.',
  },
  {
    name: 'Maria Santos',
    role: 'Drug & Alcohol Program Manager',
    bio: 'Manages DOT-compliant drug testing programs for 150+ carriers. Clearinghouse Phase 2 expert.',
  },
];

export default function TeamPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">The People Behind Sentry Logistics</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Our Team
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Former DOT investigators. Fleet safety directors. ELD specialists. OTR drivers. We are not consultants — we are the people who have been in the trenches.
          </p>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Leadership</span>
            <h2 className="text-4xl font-black text-[#0F172A] mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              The People Steering Sentry Logistics
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((person) => (
              <div key={person.name} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-56 object-cover object-top"
                />
                <div className="p-5">
                  <h3 className="text-[#0F172A] font-bold text-base">{person.name}</h3>
                  <p className="text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-2">{person.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Compliance Specialists</span>
            <h2 className="text-4xl font-black text-white mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              The Specialists on Your Account
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialists.map((person) => (
              <div key={person.name} className="bg-[#1E293B] rounded-2xl p-6 border border-slate-700/50">
                <div className="w-12 h-12 flex items-center justify-center bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl mb-4">
                  <i className="ri-user-star-line text-[#F97316] text-xl" />
                </div>
                <h3 className="text-white font-bold text-base">{person.name}</h3>
                <p className="text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-2">{person.role}</p>
                <p className="text-slate-400 text-sm leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="bg-[#F97316] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Want to join the team?
          </h2>
          <p className="text-orange-100 text-base mb-8">
            We are always looking for former DOT investigators, fleet safety professionals, and ELD specialists who want to help carriers stay compliant.
          </p>
          <Link to="/careers" className="bg-white text-[#F97316] hover:bg-orange-50 px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
            View Open Positions
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}