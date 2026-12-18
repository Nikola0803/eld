import { Link } from 'react-router-dom';

const tiers = [
  {
    name: '1–5 Trucks',
    price: 150,
    period: '/truck/mo',
    tagline: 'Full 24/7 ELD monitoring, every tier.',
    popular: false,
    features: [
      '24/7 driver monitoring',
      'Daily logbook scrubbing',
      'HOS violation alerts',
      'Shrink & slide prevention',
      'Seamless ELD platform switch',
      'Email & chat support',
    ],
    cta: 'Start Free Trial',
    ctaLink: '/contact',
  },
  {
    name: '6–25 Trucks',
    price: 140,
    period: '/truck/mo',
    tagline: 'Same program. Lower rate per truck.',
    popular: true,
    features: [
      'Everything in 1–5 Trucks',
      'Real-time HOS monitoring',
      'Dedicated compliance support',
      'Driver time management',
      'Quick issue resolution',
      'Priority phone support',
    ],
    cta: 'Get Started Now',
    ctaLink: '/contact',
  },
  {
    name: '26–100 Trucks',
    price: null,
    period: 'As low as $90/truck',
    tagline: 'Volume pricing for growing fleets.',
    popular: false,
    features: [
      'Everything in smaller tiers',
      'Rate drops as your fleet grows',
      'Dedicated compliance rep',
      'Custom SLA & reporting',
      '24/7 dedicated support line',
      'Free setup & onboarding',
    ],
    cta: 'Get Custom Quote',
    ctaLink: '/contact',
  },
];

export default function PricingPreview() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Pricing</span>
          <h2 className="text-4xl lg:text-5xl font-black text-[#0F172A] mt-3 mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Choose Your Protection Level
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Flat-rate pricing. No per-driver fees. No surprise invoices. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 border transition-all ${
                tier.popular
                  ? 'border-[#F97316] bg-[#0F172A] shadow-xl scale-105'
                  : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F97316] text-white text-xs font-black px-5 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl font-black mb-1 ${tier.popular ? 'text-white' : 'text-[#0F172A]'}`}>{tier.name}</h3>
                <p className={`text-sm ${tier.popular ? 'text-slate-400' : 'text-slate-500'}`}>{tier.tagline}</p>
              </div>

              <div className="mb-8">
                {tier.price ? (
                  <div className="flex items-end gap-1">
                    <span className={`text-5xl font-black ${tier.popular ? 'text-white' : 'text-[#0F172A]'}`}>${tier.price}</span>
                    <span className={`text-sm pb-2 ${tier.popular ? 'text-slate-400' : 'text-slate-500'}`}>{tier.period}</span>
                  </div>
                ) : (
                  <p className={`text-2xl font-black ${tier.popular ? 'text-[#F97316]' : 'text-[#0F172A]'}`}>Custom Quote</p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className={`flex items-start gap-2.5 text-sm ${tier.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                    <div className="w-4 h-4 flex items-center justify-center mt-0.5 shrink-0">
                      <i className="ri-check-line text-[#F97316]"></i>
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                to={tier.ctaLink}
                className={`block w-full text-center py-3.5 rounded-full font-bold text-sm transition-all cursor-pointer whitespace-nowrap ${
                  tier.popular
                    ? 'bg-[#F97316] hover:bg-orange-600 text-white'
                    : 'border-2 border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-400 text-sm mt-8">
          All plans include free onboarding and ELD integration setup.{' '}
          <Link to="/pricing" className="text-[#F97316] font-semibold hover:underline cursor-pointer">
            See full feature comparison →
          </Link>
        </p>
      </div>
    </section>
  );
}
