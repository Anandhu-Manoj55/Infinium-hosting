/**
 * page.tsx — Infinium Affiliate Programme landing page
 *
 * SSG (Static Site Generation):
 *   In Next.js App Router, every Server Component page is statically
 *   rendered at build time by default — no extra configuration needed.
 *   There are no dynamic data fetches here, so the entire page is
 *   pre-rendered to static HTML during `next build` and served instantly
 *   from the CDN edge.
 *
 * Component composition (top → bottom):
 *   1. <Hero />        — Viewport-height landing with headline & CTA
 *   2. <AboutStrip />  — Band describing the programme in editorial voice
 *   3. <Pillars />     — Three value proposition cards (No Selling / Support / Reward)
 *   4. <AffiliateForm /> — Application form with validation + success state
 *   5. <Footer />      — Brand mark, tagline, contact links
 *
 * Note:
 *   <Hero /> and <AffiliateForm /> are "use client" components (they need
 *   browser APIs / state). All others are pure server components.
 *   Next.js handles the boundary automatically — server components render
 *   to HTML and client components hydrate in the browser.
 */

import Hero          from "@/components/Hero/Hero";
import AboutStrip    from "@/components/AboutStrip/AboutStrip";
import Pillars       from "@/components/Pillars/Pillars";
import AffiliateForm from "@/components/AffiliateForm/AffiliateForm";
import Footer        from "@/components/Footer/Footer";
import Nav from "@/components/Nav/Nav";

export default function AffiliatePage() {
  return (
    <main>
      <Nav/>
      {/* 1. Full-viewport hero — scroll CTA points to #apply */}
      <Hero />

      {/* 2. Editorial programme description band */}
      <AboutStrip />

      {/* 3. Three value pillars — no selling / support / rewards */}
      <Pillars />

      {/* 4. Application form — id="apply" is the scroll target */}
      <AffiliateForm />

      {/* 5. Brand footer with contact links */}
      <Footer />
    </main>
  );
}
