import { useRef, useState } from 'react';
import Captcha, { type CaptchaHandle } from '@/components/Captcha';
import { submitEnquiry } from '@/lib/crm';

const ELD_PROVIDERS = ['Motive (KeepTruckin)', 'Samsara', 'GeoTab', 'Verizon Connect', 'Omnitracs', 'PeopleNet', 'Other'];
const FLEET_SIZES = ['1 truck (Owner-Operator)', '2–5 trucks', '6–15 trucks', '16–50 trucks', '51–200 trucks', '200+ trucks'];

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'captcha'>('idle');
  const [charCount, setCharCount] = useState(0);
  const captchaRef = useRef<CaptchaHandle>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const msg = data.get('message') as string;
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
    params.append('captcha_token', captchaToken);

    submitEnquiry({
      name: [data.get('first_name'), data.get('last_name')].filter(Boolean).join(' ').trim(),
      email: (data.get('email') as string) || undefined,
      phone: (data.get('phone') as string) || undefined,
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
    <section className="bg-[#0F172A] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left info */}
          <div>
            <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Request Your Audit</span>
            <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              Let's Protect Your<br />
              <span className="text-[#F97316]">CSA Score</span> Together
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Tell us about your fleet and ELD setup. A compliance specialist will reach out within 2 business hours with a free audit summary and a custom quote.
            </p>

            <div className="space-y-6">
              {[
                { icon: 'ri-phone-line', title: '24/7 Driver Support Line', value: '+1 (541) 216-5007' },
                { icon: 'ri-mail-line', title: 'Email', value: 'office@fleetsentry.co' },
                { icon: 'ri-map-pin-line', title: 'Headquarters', value: 'Dallas, TX — Serving all 48 contiguous states' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#F97316]/10 border border-[#F97316]/20 rounded-xl shrink-0">
                    <i className={`${item.icon} text-[#F97316]`}></i>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wider mb-0.5">{item.title}</p>
                    <p className="text-white text-sm font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div className="bg-[#1E293B] rounded-2xl p-8 border border-slate-700/50">
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 flex items-center justify-center bg-green-500/10 border border-green-500/30 rounded-2xl mx-auto mb-5">
                  <i className="ri-check-double-line text-green-400 text-3xl"></i>
                </div>
                <h3 className="text-white text-xl font-bold mb-2">Audit Request Received!</h3>
                <p className="text-slate-400 text-sm">A compliance specialist will contact you within 2 business hours.</p>
                <button onClick={() => setStatus('idle')} className="mt-6 text-[#F97316] text-sm font-semibold hover:underline cursor-pointer">Submit another request</button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                id="fleet-audit-form"
                className="space-y-5"
              >
                <input type="text" name="_hp" tabIndex={-1} autoComplete="off" className="absolute left-[-9999px] w-px h-px opacity-0" aria-hidden="true" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">First Name</label>
                    <input
                      type="text"
                      name="first_name"
                      required
                      placeholder="John"
                      className="w-full bg-[#0F172A] border border-slate-600 focus:border-[#F97316] text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">Last Name</label>
                    <input
                      type="text"
                      name="last_name"
                      required
                      placeholder="Smith"
                      className="w-full bg-[#0F172A] border border-slate-600 focus:border-[#F97316] text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="john@yourfleet.com"
                      className="w-full bg-[#0F172A] border border-slate-600 focus:border-[#F97316] text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-[#0F172A] border border-slate-600 focus:border-[#F97316] text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">Fleet Size</label>
                    <div className="relative">
                      <select
                        name="fleet_size"
                        required
                        className="w-full bg-[#0F172A] border border-slate-600 focus:border-[#F97316] text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select fleet size</option>
                        {FLEET_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <i className="ri-arrow-down-s-line text-[#F97316]"></i>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">Current ELD Provider</label>
                    <div className="relative">
                      <select
                        name="eld_provider"
                        required
                        className="w-full bg-[#0F172A] border border-slate-600 focus:border-[#F97316] text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select ELD provider</option>
                        {ELD_PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <i className="ri-arrow-down-s-line text-[#F97316]"></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 text-xs font-semibold uppercase tracking-wider mb-2">
                    Tell Us About Your Compliance Situation
                    <span className="text-slate-500 font-normal ml-2 normal-case">Optional</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    maxLength={500}
                    placeholder="Recent violations, upcoming audit, specific concerns..."
                    onChange={(e) => setCharCount(e.target.value.length)}
                    className="w-full bg-[#0F172A] border border-slate-600 focus:border-[#F97316] text-white text-sm px-4 py-3.5 rounded-xl outline-none transition-colors placeholder-slate-500 resize-none"
                  ></textarea>
                  <p className={`text-xs mt-1 text-right ${charCount > 480 ? 'text-red-400' : 'text-slate-500'}`}>{charCount}/500</p>
                </div>

                <Captcha ref={captchaRef} />

                {status === 'captcha' && (
                  <p className="text-red-400 text-sm">Please check the box to confirm you're not a robot.</p>
                )}
                {status === 'error' && (
                  <p className="text-red-400 text-sm">Something went wrong. Please try again or call our support line.</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-[#F97316] hover:bg-orange-600 disabled:opacity-60 text-white py-4 rounded-xl font-bold text-base transition-all cursor-pointer whitespace-nowrap"
                >
                  {status === 'sending' ? 'Submitting...' : 'Request Free Fleet Audit'}
                </button>

                <p className="text-slate-500 text-xs text-center">
                  By submitting, you agree to our{' '}
                  <a href="#" className="text-slate-400 hover:text-white cursor-pointer">Privacy Policy</a>.
                  No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
