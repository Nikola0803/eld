import { useState } from 'react';

const faqs = [
  {
    q: 'Why do you prefer Sparkle ELD over other devices?',
    a: 'Sparkle is an ELD hardware and software provider — just like Motive, Samsara, or GeoTab. The difference is that Sparkle\'s platform is exceptionally compliance-friendly: the dashboard is clean, the data export is granular, and the log correction workflow is the most efficient we\'ve worked in. That\'s why we recommend it to new clients who are still choosing an ELD. But if you already have a different device, don\'t switch — we\'ll log in and work inside whatever you have.',
  },
  {
    q: 'Does FleetGuard work with Motive (formerly KeepTruckin)?',
    a: 'Yes. Motive is one of the most common ELD devices we work in. Your drivers keep their Motive hardware exactly as-is. We get access to your Motive fleet portal, log in daily, monitor all driver HOS in real time, fix log errors, and communicate directly with drivers when corrections are needed — all through the Motive system you already use.',
  },
  {
    q: 'Are you compatible with Samsara ELD devices?',
    a: 'Absolutely. Samsara hardware stays on the truck — nothing changes for your drivers. We work inside your Samsara fleet dashboard every day, monitoring HOS live, catching violations before they become citations, correcting log errors, and keeping your audit trail clean. Onboarding takes less than 24 hours.',
  },
  {
    q: 'We use GeoTab — can you still audit our logs?',
    a: 'Yes. GeoTab is fully supported. Your trucks keep their GeoTab devices. We access your MyGeotab portal, review driver logs daily, make corrections, contact drivers when needed, and provide the same hands-on compliance service we offer for every other ELD platform.',
  },
  {
    q: 'What if we use a different ELD not listed here?',
    a: 'We support all FMCSA-registered ELD devices. As long as your ELD has a web dashboard or portal we can log into, we can do the work. Just tell us your device make and model when you contact us and we\'ll confirm within one business day.',
  },
  {
    q: 'What exactly is a "logbook scrub" and how often do you do it?',
    a: 'A logbook scrub is a daily manual review of each driver\'s electronic log for the past 8 days. We check for form-and-manner violations, incorrect duty statuses, unassigned mileage, missing required fields, and HOS rule violations. Every scrub produces a correction log we maintain for you.',
  },
  {
    q: 'How do you help with a New Entrant Safety Audit?',
    a: 'New Entrant Safety Audits are conducted by FMCSA within 12–18 months of a carrier\'s registration. We prepare your driver qualification files, audit all ELD records, run a mock audit simulation, and coach your team. We have a 100% first-time pass rate for clients who enrolled before their audit notice.',
  },
  {
    q: 'Can you handle DataQ disputes on my behalf?',
    a: 'Yes. DataQ disputes require careful documentation and knowledge of FMCSA challenge protocols. Our compliance team has handled hundreds of successful disputes and will manage the entire process — from pulling the inspection report to submitting the challenge and tracking its outcome.',
  },
  {
    q: 'Is there a long-term contract?',
    a: 'No contracts. All plans are month-to-month and can be cancelled at any time. We earn your business every month through results, not lock-in clauses.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-slate-50 py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Got Questions?</span>
          <h2 className="text-4xl lg:text-5xl font-black text-[#0F172A] mt-3 mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-base">ELD compatibility, audit prep, and everything in between.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-[#0F172A] text-sm leading-relaxed">{faq.q}</span>
                <div className="w-6 h-6 flex items-center justify-center shrink-0">
                  <i className={`transition-transform duration-200 text-[#F97316] ${open === i ? 'ri-subtract-line rotate-0' : 'ri-add-line'}`}></i>
                </div>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-slate-400 text-sm mb-3">Still have questions about FMCSA logbook auditing or ELD compliance?</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-[#F97316] font-semibold text-sm hover:underline cursor-pointer"
          >
            Talk to a compliance specialist
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
