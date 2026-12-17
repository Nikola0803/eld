import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

export default function TermsPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Legal</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Terms of Service
          </h1>
          <p className="text-slate-400 text-lg">
            Last updated: April 23, 2026
          </p>
        </div>
      </section>

      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-600 text-sm leading-relaxed mb-8">
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the services provided by Sentry Logistics Compliance LLC (&ldquo;Sentry Logistics,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By accessing or using our website, services, or products, you agree to be bound by these Terms. If you do not agree, do not use our services.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">1. Services Description</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Sentry Logistics provides trucking compliance services including HOS monitoring, logbook scrubbing, DOT audit preparation, DataQ dispute support, and related consulting services. Our services are designed to assist motor carriers in maintaining compliance with Federal Motor Carrier Safety Administration (FMCSA) regulations. We do not provide legal advice, and our services do not create an attorney-client relationship.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">2. Account Registration</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              To use our services, you must:
            </p>
            <ul className="space-y-2 mb-6">
              {[
                'Be at least 18 years of age',
                'Provide accurate and complete registration information',
                'Maintain the security of your account credentials',
                'Notify us immediately of any unauthorized access to your account',
                'Be authorized to act on behalf of the motor carrier you represent',
              ].map((item) => (
                <li key={item} className="text-slate-600 text-sm flex items-start gap-2">
                  <span className="text-[#F97316] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">3. Payment and Billing</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Our services are billed on a per-truck, per-month basis unless otherwise specified in your service agreement. You agree to:
            </p>
            <ul className="space-y-2 mb-6">
              {[
                'Pay all fees associated with your selected plan',
                'Provide valid payment information',
                'Accept that fees are non-refundable except as required by law',
                'Understand that we may change pricing with 30 days notice',
                'Be responsible for any taxes applicable to your use of our services',
              ].map((item) => (
                <li key={item} className="text-slate-600 text-sm flex items-start gap-2">
                  <span className="text-[#F97316] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">4. Cancellation and Termination</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              You may cancel your subscription at any time by contacting our support team. Cancellation takes effect at the end of your current billing period. We reserve the right to suspend or terminate your account for violations of these Terms, non-payment, or fraudulent activity. Upon termination, your access to our services will cease, and we will retain your data in accordance with our Privacy Policy and legal obligations.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">5. Data and ELD Access</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              To provide our services, you must grant Sentry Logistics access to your ELD data and related fleet information. You represent that you have the authority to grant this access and that doing so does not violate any agreement with your ELD provider. We will use this data solely for the purpose of providing compliance services to you and will not share it with third parties except as described in our Privacy Policy or as required by law.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">6. Limitation of Liability</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, SENTRY LOGISTICS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, LOST REVENUE, OR BUSINESS INTERRUPTION, ARISING OUT OF OR RELATED TO YOUR USE OF OUR SERVICES. OUR TOTAL LIABILITY FOR ANY CLAIM ARISING UNDER THESE TERMS SHALL NOT EXCEED THE TOTAL AMOUNT YOU PAID TO US IN THE 12 MONTHS PRECEDING THE CLAIM.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">7. Disclaimer of Warranties</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              OUR SERVICES ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT OUR SERVICES WILL PREVENT ALL COMPLIANCE VIOLATIONS, PASS ALL DOT AUDITS, OR RESULT IN SPECIFIC CSA SCORE IMPROVEMENTS. COMPLIANCE OUTCOMES DEPEND ON MANY FACTORS OUTSIDE OUR CONTROL, INCLUDING DRIVER BEHAVIOR, EQUIPMENT CONDITION, AND INSPECTOR DISCRETION.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">8. Indemnification</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              You agree to indemnify and hold harmless Sentry Logistics, its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including reasonable attorneys\' fees) arising out of your use of our services, your violation of these Terms, or your violation of any rights of a third party.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">9. Governing Law</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions. Any legal action arising out of these Terms shall be brought exclusively in the state or federal courts located in Dallas County, Texas.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">10. Changes to Terms</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              We may modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website and updating the effective date. Your continued use of our services after any changes constitutes acceptance of the updated Terms.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">11. Contact Information</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              If you have questions about these Terms, please contact us:
            </p>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
              <p className="text-slate-700 text-sm font-medium mb-1">Sentry Logistics Compliance LLC</p>
              <p className="text-slate-500 text-sm">Dallas, TX</p>
              <p className="text-slate-500 text-sm">Email: legal@sentrylogistics.com</p>
              <p className="text-slate-500 text-sm">Phone: +1 (541) 216-5007</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}