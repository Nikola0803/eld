import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';
import Captcha, { type CaptchaHandle } from '@/components/Captcha';
import { submitEnquiry } from '@/lib/crm';

const ELD_PROVIDERS = ['Motive (KeepTruckin)', 'Samsara', 'GeoTab', 'Verizon Connect', 'Omnitracs', 'PeopleNet', 'Other / Not Sure'];
const FLEET_SIZES = ['1 truck (Owner-Operator)', '2–5 trucks', '6–15 trucks', '16–50 trucks', '51–200 trucks', '200+ trucks'];
const PAIN_POINTS = [
  'HOS violations / logbook errors',
  'High CSA score / approaching alert threshold',
  'Upcoming DOT audit',
  'Unassigned miles piling up',
  'DataQ disputes I can\'t resolve',
  'Driver qualification file gaps',
  'New entrant safety audit',
  'Just want to stay proactive',
];
const URGENCY_OPTIONS = ['ASAP — audit is imminent', 'Within 30 days', 'Within 90 days', 'Just exploring options'];
const HEARD_FROM = ['Cold email', 'Google search', 'Referral from another carrier', 'LinkedIn', 'Industry event', 'Other'];

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'captcha'>('idle');
  const [charCount, setCharCount] = useState(0);
  const [selectedPains, setSelectedPains] = useState<string[]>([]);
  const captchaRef = useRef<CaptchaHandle>(null);

  const togglePain = (pain: string) => {
    setSelectedPains((prev) =>
      prev.includes(pain) ? prev.filter((p) => p !== pain) : [...prev, pain]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const msg = data.get('additional_context') as string;
    if (msg && msg.length > 500) return;

    const captchaToken = captchaRef.current?.getValue() ?? '';
    if (!captchaToken) {
      setStatus('captcha');
      return;
    }

    const params = new URLSearchParams();
    data.forEach((value, key) => {
      if (typeof value === 'string') params.append(key, value);
    });
    if (selectedPains.length > 0) {
      params.append('pain_points', selectedPains.join(', '));
    }
    params.append('captcha_token', captchaToken);

    submitEnquiry({
      name: [data.get('first_name'), data.get('last_name')].filter(Boolean).join(' ').trim(),
      email: (data.get('email') as string) || undefined,
      phone: (data.get('phone') as string) || undefined,
      company: (data.get('company_name') as string) || undefined,
      message: msg || undefined,
    });

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(params)),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
        setCharCount(0);
        setSelectedPains([]);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      captchaRef.current?.reset();
    }
  };

  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Talk to a Specialist</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Let&apos;s Fix Your Compliance
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Fill out the form below — the more context you give us, the faster we can assess your situation and come to the call prepared.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-5">
              {/* Contact info */}
              <div className="bg-[#1E293B] rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-white font-bold mb-5 text-sm">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { icon: 'ri-phone-line', label: '24/7 Driver Support', value: '+1 (541) 216-5007', href: 'tel:+15412165007' },
                    { icon: 'ri-mail-line', label: 'Email Us', value: 'office@fleetsentry.co', href: 'mailto:office@fleetsentry.co' },
                    { icon: 'ri-map-pin-line', label: 'Headquarters', value: 'Dallas, TX', href: null },
                    { icon: 'ri-time-line', label: 'Response Time', value: 'Within 2 business hours', href: null },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-[#F97316]/10 border border-[#F97316]/20 rounded-lg shrink-0">
                        <i className={`${item.icon} text-[#F97316] text-sm`} />
                      </div>
                      <div>
                        <p className="text-slate-500 text-[11px] mb-0.5">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} className="text-white text-sm font-semibold hover:text-[#F97316] transition-colors cursor-pointer">{item.value}</a>
                        ) : (
                          <p className="text-white text-sm font-semibold">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* What happens next */}
              <div className="bg-[#1E293B] rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-white font-bold mb-4 text-sm">What Happens Next</h3>
                <div className="space-y-4">
                  {[
                    { step: '01', title: 'We review your submission', desc: 'A specialist reads your DOT number, fleet size, and pain points before calling.' },
                    { step: '02', title: 'Free CSA score pull', desc: 'We pull your live FMCSA data so we come to the call with real numbers.' },
                    { step: '03', title: 'Strategy call (30 min)', desc: 'We walk through your violations, your risk exposure, and exactly how we fix it.' },
                    { step: '04', title: 'Custom quote', desc: 'You get a flat per-truck price with no surprises. No pressure.' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-3">
                      <span className="text-[#F97316] text-xs font-black shrink-0 mt-0.5">{item.step}</span>
                      <div>
                        <p className="text-white text-xs font-bold">{item.title}</p>
                        <p className="text-slate-500 text-[11px] leading-relaxed mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Free audit includes */}
              <div className="bg-[#F97316]/10 border border-[#F97316]/20 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 flex items-center justify-center bg-[#F97316] rounded-lg">
                    <i className="ri-shield-check-line text-white text-xs" />
                  </div>
                  <h4 className="text-white font-bold text-sm">Free Audit Includes</h4>
                </div>
                <ul className="space-y-2">
                  {['ELD compatibility check', 'Sample logbook review', 'CSA score analysis', 'Compliance gap summary', 'Custom per-truck pricing'].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-300 text-xs">
                      <i className="ri-check-line text-[#F97316] text-xs" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center">
                <Link to="/safety-check" className="text-[#F97316] text-sm font-semibold hover:underline cursor-pointer">
                  Check your DOT score first →
                </Link>
              </div>
            </div>

            {/* Main form */}
            <div className="lg:col-span-2 bg-[#1E293B] rounded-2xl p-8 border border-slate-700/50">
              {status === 'success' ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 flex items-center justify-center bg-emerald-500/10 border border-emerald-500/30 rounded-2xl mx-auto mb-6">
                    <i className="ri-check-double-line text-emerald-400 text-4xl" />
                  </div>
                  <h3 className="text-white text-2xl font-black mb-3">We Got Your Info!</h3>
                  <p className="text-slate-400 text-base max-w-md mx-auto leading-relaxed">
                    A Fleet Sentry compliance specialist will pull your FMCSA data and reach out within 2 business hours — ready to talk real numbers.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
                    <button
                      onClick={() => setStatus('idle')}
                      className="bg-[#F97316] text-white px-8 py-3 rounded-full font-semibold text-sm cursor-pointer whitespace-nowrap"
                    >
                      Submit Another Request
                    </button>
                    <Link
                      to="/safety-check"
                      className="border border-slate-600 text-slate-300 hover:text-white px-8 py-3 rounded-full font-semibold text-sm cursor-pointer whitespace-nowrap text-center"
                    >
                      Check Your DOT Score
                    </Link>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  id="fleet-sentry-sales-contact-form"
                  className="space-y-7"
                >
                  <input type="text" name="_hp" tabIndex={-1} autoComplete="off" className="absolute left-[-9999px] w-px h-px opacity-0" aria-hidden="true" />
                  {/* Section: Who are you */}
                  <div>
                    <p className="text-[#F97316] text-[10px] font-black uppercase tracking-widest mb-4">About You</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">First Name *</label>
                        <input type="text" name="first_name" required placeholder="John" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors placeholder-slate-600" />
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">Last Name *</label>
                        <input type="text" name="last_name" required placeholder="Smith" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors placeholder-slate-600" />
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">Email *</label>
                        <input type="email" name="email" required placeholder="john@yourfleet.com" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors placeholder-slate-600" />
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">Phone Number</label>
                        <input type="tel" name="phone" placeholder="+1 (555) 000-0000" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors placeholder-slate-600" />
                      </div>
                    </div>
                  </div>

                  {/* Section: Your fleet */}
                  <div>
                    <p className="text-[#F97316] text-[10px] font-black uppercase tracking-widest mb-4">Your Fleet</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">DOT Number *</label>
                        <div className="relative">
                          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center">
                            <i className="ri-hashtag text-slate-500 text-xs" />
                          </div>
                          <input
                            type="text"
                            name="dot_number"
                            required
                            placeholder="e.g. 1234567"
                            maxLength={10}
                            onInput={(e) => {
                              const t = e.currentTarget;
                              t.value = t.value.replace(/\D/g, '');
                            }}
                            className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm pl-9 pr-4 py-3 rounded-xl outline-none transition-colors placeholder-slate-600"
                          />
                        </div>
                        <p className="text-slate-600 text-[10px] mt-1">Found on your cab door or FMCSA registration</p>
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">Company Name</label>
                        <input type="text" name="company_name" placeholder="Your Trucking LLC" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors placeholder-slate-600" />
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">Fleet Size *</label>
                        <div className="relative">
                          <select name="fleet_size" required className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors appearance-none cursor-pointer">
                            <option value="">Select fleet size</option>
                            {FLEET_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4 flex items-center justify-center">
                            <i className="ri-arrow-down-s-line text-[#F97316] text-sm" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">Current ELD Provider</label>
                        <div className="relative">
                          <select name="eld_provider" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors appearance-none cursor-pointer">
                            <option value="">Select ELD provider</option>
                            {ELD_PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
                          </select>
                          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4 flex items-center justify-center">
                            <i className="ri-arrow-down-s-line text-[#F97316] text-sm" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section: Pain points */}
                  <div>
                    <p className="text-[#F97316] text-[10px] font-black uppercase tracking-widest mb-1.5">Current Pain Points</p>
                    <p className="text-slate-500 text-xs mb-4">Select everything that applies — this helps us prep before the call.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {PAIN_POINTS.map((pain) => {
                        const active = selectedPains.includes(pain);
                        return (
                          <button
                            key={pain}
                            type="button"
                            onClick={() => togglePain(pain)}
                            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${
                              active
                                ? 'bg-[#F97316]/15 border-[#F97316]/50 text-white'
                                : 'bg-[#0F172A] border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-300'
                            }`}
                          >
                            <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-all ${active ? 'bg-[#F97316] border-[#F97316]' : 'border-slate-600'}`}>
                              {active && <i className="ri-check-line text-white text-[9px]" />}
                            </div>
                            {pain}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section: Urgency + how heard */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">How Soon Do You Need Help?</label>
                      <div className="relative">
                        <select name="urgency" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors appearance-none cursor-pointer">
                          <option value="">Select urgency</option>
                          {URGENCY_OPTIONS.map((u) => <option key={u} value={u}>{u}</option>)}
                        </select>
                        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4 flex items-center justify-center">
                          <i className="ri-arrow-down-s-line text-[#F97316] text-sm" />
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">How Did You Hear About Us?</label>
                      <div className="relative">
                        <select name="heard_from" className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors appearance-none cursor-pointer">
                          <option value="">Select source</option>
                          {HEARD_FROM.map((h) => <option key={h} value={h}>{h}</option>)}
                        </select>
                        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none w-4 h-4 flex items-center justify-center">
                          <i className="ri-arrow-down-s-line text-[#F97316] text-sm" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section: Additional context */}
                  <div>
                    <label className="block text-slate-400 text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                      Anything Else We Should Know?
                      <span className="text-slate-600 font-normal ml-2 normal-case">Optional</span>
                    </label>
                    <textarea
                      name="additional_context"
                      rows={4}
                      maxLength={500}
                      placeholder="Recent violations, upcoming audit dates, specific drivers causing issues, previous compliance attempts that didn't work..."
                      onChange={(e) => setCharCount(e.target.value.length)}
                      className="w-full bg-[#0F172A] border border-slate-700 focus:border-[#F97316] text-white text-sm px-4 py-3 rounded-xl outline-none transition-colors placeholder-slate-600 resize-none"
                    />
                    <p className={`text-[11px] mt-1 text-right ${charCount > 480 ? 'text-red-400' : 'text-slate-600'}`}>{charCount}/500</p>
                  </div>

                  <Captcha ref={captchaRef} />

                  {status === 'captcha' && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl flex items-center gap-2">
                      <i className="ri-error-warning-line" />
                      Please check the box to confirm you're not a robot.
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl flex items-center gap-2">
                      <i className="ri-error-warning-line" />
                      Something went wrong. Please try again or call our 24/7 support line.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full bg-[#F97316] hover:bg-orange-600 disabled:opacity-60 text-white py-4 rounded-xl font-black text-base transition-all cursor-pointer whitespace-nowrap"
                  >
                    {status === 'sending' ? (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-loader-4-line animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      'Get My Free Fleet Audit →'
                    )}
                  </button>

                  <p className="text-slate-600 text-xs text-center">
                    By submitting, you agree to our{' '}
                    <a href="#" className="text-slate-500 hover:text-white cursor-pointer">Privacy Policy</a>.
                    We never sell your data. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
