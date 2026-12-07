# FleetGuard Compliance Agency Website

## 1. Project Description
A high-authority, conversion-focused agency website for a US-based trucking compliance and ELD support specialist. Targets owner-operators, small fleets, and enterprise carriers who need outsourced DOT compliance, logbook auditing, and 24/7 driver support. Design aesthetic: Modern SaaS-meets-Industrial "Logistics Command Center."

## 2. Page Structure
- `/` - Home Page (Hero, Problem Grid, Services, Roadmap, Pricing Preview, FAQ, Contact CTA)
- `/compliance-portal` - Compliance Portal Landing (New Entrant Safety Audits)
- `/pricing` - Full Pricing Page (3-tier comparison tables)
- `/contact` - Contact / Audit Request Form (Fleet Size, ELD Provider fields)

## 3. Core Features
- [x] Sticky navigation with 24/7 Driver Support Line CTA button
- [x] Hero section with punchy headline and CTA buttons
- [x] 3-column Problem Grid section
- [x] Core Services section (HOS Monitoring + Logbook Scrubbing)
- [x] Glassmorphism Future Roadmap with Coming Soon badges
- [x] Pricing tiers (Owner-Operator, Small Fleet, Enterprise)
- [x] FAQ section (ELD compatibility: Motive, Samsara, GeoTab)
- [x] High-conversion Contact/Audit Request form
- [x] SEO-optimized semantic HTML with target keywords
- [ ] Compliance Portal landing page
- [ ] Full standalone Pricing page

## 4. Data Model Design
No database required. Static marketing/agency site with form submissions.

## 5. Backend / Third-party Integration Plan
- Supabase: Not needed
- Shopify: Not needed
- Stripe: Not needed
- Form submissions: Readdy Forms (get_form_url) for Contact/Audit Request form and Newsletter

## 6. Development Phase Plan

### Phase 1: Homepage (Core Conversion Page)
- Goal: Build the complete homepage with all sections
- Deliverable: Fully designed, responsive homepage with nav, hero, problem grid, services, roadmap, pricing preview, FAQ, contact form, and footer

### Phase 2: Supporting Pages
- Goal: Build Compliance Portal landing page, full Pricing page, and Contact page
- Deliverable: 3 additional pages with proper routing

### Phase 3: SEO & Polish
- Goal: Finalize SEO meta tags, structured data, performance tweaks
- Deliverable: Production-ready site with proper SEO markup
