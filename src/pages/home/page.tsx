import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemGrid from './components/ProblemGrid';
import CostOfCompliance from './components/CostOfCompliance';
import HowItWorks from './components/HowItWorks';
import Services from './components/Services';
import SocialProof from './components/SocialProof';
import PricingPreview from './components/PricingPreview';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import BlogSection from './components/BlogSection';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';
import StickyBar from './components/StickyBar';

export default function HomePage() {
  return (
    <main>
      <Navbar />

      {/* ── HOOK: Grab attention, state the value prop ── */}
      <Hero />

      {/* ── PROBLEM: Agitate the pain they already feel ── */}
      <ProblemGrid />

      {/* ── AMPLIFY: Show the real dollar cost of inaction ── */}
      <CostOfCompliance />

      {/* ── SOLUTION: Show exactly how it works ── */}
      <HowItWorks />

      {/* ── PRODUCT: What they get in detail ── */}
      <Services />

      {/* ── TRUST: Real results from real fleets ── */}
      <SocialProof />

      {/* ── DECISION: Pricing — now they're ready to buy ── */}
      <PricingPreview />

      {/* ── OBJECTIONS: Handle hesitation before they leave ── */}
      <FAQ />

      {/* ── CONVERSION: Final CTA ── */}
      <ContactSection />

      {/* ── CONTENT: SEO & nurture — for those not ready yet ── */}
      <BlogSection />

      {/* ── FUTURE: Vision — low priority, bottom of page ── */}
      <Roadmap />

      <Footer />
      <StickyBar />
    </main>
  );
}
