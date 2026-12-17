import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

const values = [
  {
    icon: 'ri-shield-check-line',
    title: 'Compliance First',
    desc: 'We do not cut corners. Every action we take is within FMCSA regulations, documented, and auditable.',
  },
  {
    icon: 'ri-user-heart-line',
    title: 'Driver-Centered',
    desc: 'Drivers are not the problem — broken systems are. We fix the system so drivers can do their job safely.',
  },
  {
    icon: 'ri-bar-chart-grouped-line',
    title: 'Data-Driven',
    desc: 'We make decisions based on real FMCSA data, not guesswork. Every recommendation is backed by numbers.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Always Available',
    desc: 'Compliance does not sleep, and neither do we. 24/7 support for drivers and fleet managers.',
  },
];

const stats = [
  { value: '200+', label: 'Carriers Served' },
  { value: '100%', label: 'New Entrant Pass Rate' },
  { value: '78%', label: 'DataQ Success Rate' },
  { value: '24/7', label: 'Driver Support' },
];

export default function AboutPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=A%20fleet%20of%20modern%20semi%20trucks%20parked%20at%20a%20professional%20trucking%20terminal%20at%20golden%20hour%2C%20clean%20organized%20yard%2C%20warm%20sunset%20lighting%2C%20professional%20commercial%20photography%2C%20wide%20angle%2C%20cinematic%20composition%20with%20orange%20and%20navy%20tones&width=1920&height=800&seq=about001&orientation=landscape"
            alt="Sentry Logistics trucking fleet"
            className="w-full h-full object-cover object-top opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/70 via-[#0F172A]/80 to-[#0F172A]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">About Sentry Logistics</span>
          <h1 className="text-5xl lg:text-6xl font-black text-white mt-3 mb-6 leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
            We Manage the Logs.<br />You Manage the Miles.
          </h1>
          <p className="text-slate-300 text-xl leading-relaxed max-w-2xl mx-auto">
            Sentry Logistics is a US-based trucking compliance agency built by former DOT investigators, fleet safety managers, and ELD specialists. We exist because compliance should not be a full-time job for fleet owners.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Our Story</span>
              <h2 className="text-4xl font-black text-[#0F172A] mt-3 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                Built From the Inside
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                Sentry Logistics was founded in 2019 by a group of former FMCSA compliance officers and fleet safety directors who saw the same problem over and over: small and mid-size carriers were getting crushed by compliance requirements they did not have the staff to manage.
              </p>
              <p className="text-slate-600 leading-relaxed mb-5">
                A 10-truck fleet cannot afford a full-time compliance officer. But without one, HOS violations pile up, CSA scores climb, and eventually DOT shows up at the door with a $14,000 fine sheet. We built Sentry Logistics to be the compliance department that every fleet deserves — at a fraction of the cost of hiring in-house.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Today, we serve over 200 carriers across the United States, from single-truck owner-operators to 200+ truck fleets. Our team includes former DOT investigators, certified ELD specialists, and compliance analysts who have guided carriers through over 200 New Entrant Safety Audits with a 100% first-time pass rate.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/team" className="bg-[#F97316] hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap">
                  Meet Our Team
                </Link>
                <Link to="/careers" className="border-2 border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white px-6 py-3 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap">
                  Join the Team
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=A%20professional%20team%20of%20trucking%20compliance%20specialists%20reviewing%20documents%20and%20ELD%20data%20on%20laptops%20in%20a%20modern%20office%2C%20diverse%20team%2C%20clean%20workspace%2C%20warm%20natural%20lighting%2C%20editorial%20photography%20style&width=800&height=600&seq=about002&orientation=landscape"
                alt="Sentry Logistics compliance team"
                className="rounded-2xl w-full h-[400px] object-cover object-top"
              />
              <div className="absolute -bottom-4 -left-4 bg-[#F97316] text-white px-6 py-3 rounded-xl font-black text-sm">
                Est. 2019 · Dallas, TX
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#0F172A] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">What We Stand For</span>
            <h2 className="text-4xl font-black text-white mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-[#1E293B] rounded-2xl p-7 border border-slate-700/50">
                <div className="w-12 h-12 flex items-center justify-center bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl mb-4">
                  <i className={`${v.icon} text-[#F97316] text-xl`} />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#F97316] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-white text-4xl font-black mb-1">{s.value}</p>
                <p className="text-orange-100 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Why Sentry Logistics</span>
            <h2 className="text-4xl font-black text-[#0F172A] mt-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              What Makes Us Different
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                title: 'Former DOT Investigators on Staff',
                desc: 'Our compliance team includes former FMCSA investigators who know exactly what auditors look for — because they used to be the auditors.',
              },
              {
                title: 'Works With Your Existing ELD',
                desc: 'We do not force you to switch ELD providers. Sentry Logistics integrates with Motive, Samsara, GeoTab, Verizon Connect, Omnitracs, and PeopleNet.',
              },
              {
                title: 'Real-Time, Not Reactive',
                desc: 'Most compliance services review your logs once a week. We monitor every driver every 15 minutes and alert you before violations happen.',
              },
              {
                title: 'Flat Per-Truck Pricing',
                desc: 'No hidden fees, no setup charges, no overage penalties. You pay per truck, per month. Cancel anytime.',
              },
              {
                title: 'Full Audit Trail',
                desc: 'Every action we take is logged and auditable. When DOT asks what you did to stay compliant, you have the documentation ready.',
              },
              {
                title: 'Driver Support, Not Driver Policing',
                desc: 'We train drivers, answer their questions, and help them succeed. Our 24/7 driver hotline means your team always has someone to call.',
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F97316]/10 rounded-lg shrink-0">
                  <i className="ri-check-line text-[#F97316] text-lg" />
                </div>
                <div>
                  <h3 className="text-[#0F172A] font-bold text-base mb-1">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F172A] py-16 px-6 border-t border-slate-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Ready to see what Sentry Logistics can do for your fleet?
          </h2>
          <p className="text-slate-400 text-base mb-8">
            Talk to a compliance specialist — no pressure, no commitment. Just a free assessment of your current compliance status.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-[#F97316] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
              Request Free Audit
            </Link>
            <Link to="/safety-check" className="border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-10 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap inline-block">
              Check Your DOT Score
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}