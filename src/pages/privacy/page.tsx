import Navbar from '@/pages/home/components/Navbar';
import Footer from '@/pages/home/components/Footer';

export default function PrivacyPage() {
  return (
    <div className="bg-[#0F172A] min-h-screen">
      <Navbar />

      <section className="pt-32 pb-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#F97316] text-sm font-bold uppercase tracking-widest">Legal</span>
          <h1 className="text-5xl font-black text-white mt-3 mb-5" style={{ fontFamily: "'Inter', sans-serif" }}>
            Privacy Policy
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
              Fleet Sentry Compliance LLC (&ldquo;Fleet Sentry,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">1. Information We Collect</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="space-y-2 mb-6">
              {[
                'Contact information (name, email, phone number)',
                'Business information (company name, DOT number, fleet size)',
                'Fleet data (ELD logs, driver information, vehicle records)',
                'Payment information (processed securely through our payment processor)',
                'Communications with our support team',
              ].map((item) => (
                <li key={item} className="text-slate-600 text-sm flex items-start gap-2">
                  <span className="text-[#F97316] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">2. How We Use Your Information</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="space-y-2 mb-6">
              {[
                'Provide and maintain our compliance monitoring services',
                'Process payments and manage your account',
                'Communicate with you about your account and our services',
                'Monitor and analyze usage patterns to improve our services',
                'Associate the pages you viewed and how you arrived at our site with the contact information you submit through a form, so our team has context before following up with you',
                'Comply with legal obligations and FMCSA requirements',
                'Prevent fraud and protect the security of our systems',
              ].map((item) => (
                <li key={item} className="text-slate-600 text-sm flex items-start gap-2">
                  <span className="text-[#F97316] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">3. Information Sharing</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              We do not sell your personal information. We may share information with:
            </p>
            <ul className="space-y-2 mb-6">
              {[
                'Service providers who perform services on our behalf (payment processing, data hosting, customer support)',
                'FMCSA and state DOT agencies as required by law for compliance purposes',
                'Legal authorities when required by subpoena, court order, or other legal process',
                'Business partners with your explicit consent',
              ].map((item) => (
                <li key={item} className="text-slate-600 text-sm flex items-start gap-2">
                  <span className="text-[#F97316] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">4. Data Security</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption in transit and at rest, access controls, and regular security audits. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">5. Your Rights</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Depending on your location, you may have the right to:
            </p>
            <ul className="space-y-2 mb-6">
              {[
                'Access the personal information we hold about you',
                'Request correction of inaccurate information',
                'Request deletion of your personal information',
                'Opt out of marketing communications',
                'Request a copy of your data in a portable format',
              ].map((item) => (
                <li key={item} className="text-slate-600 text-sm flex items-start gap-2">
                  <span className="text-[#F97316] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              To exercise these rights, contact us at privacy@fleetsentry.co.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">6. Cookies and Tracking</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              We use cookies and similar technologies to enhance your experience, analyze site traffic, and understand where our visitors come from. You can control cookies through your browser settings. Disabling cookies may affect the functionality of our website.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">7. Children\'s Privacy</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">8. Changes to This Policy</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our website and updating the effective date. Your continued use of our services after any changes indicates your acceptance of the updated policy.
            </p>

            <h2 className="text-xl font-bold text-[#0F172A] mt-8 mb-4">9. Contact Us</h2>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              If you have questions or concerns about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
              <p className="text-slate-700 text-sm font-medium mb-1">Fleet Sentry Compliance LLC</p>
              <p className="text-slate-500 text-sm">Dallas, TX</p>
              <p className="text-slate-500 text-sm">Email: privacy@fleetsentry.co</p>
              <p className="text-slate-500 text-sm">Phone: +1 (541) 216-5007</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}