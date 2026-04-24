/**
 * Hero.tsx
 *
 * Full-viewport landing section of the Infinium Affiliate Programme page.
 *
 * Layout (top → bottom):
 *   1. Background image with gradient overlay (absolute, z-index 0)
 *   2. Logo mark circle
 *   3. Brand name label
 *   4. Main headline (with italic gold portion)
 *   5. Gold divider rule
 *   6. Sub-copy paragraph
 *   7. "Express Your Interest" scroll CTA (client-side scroll, handled below)
 *
 * This is a SERVER component — no interactivity needed except the scroll
 * button, which uses a plain onClick via the 'use client' directive below.
 *
 * Tailwind classes are used for layout utilities (flex, text-center, etc.)
 * while all design-token-dependent rules live in Hero.module.css.
 */

"use client"; // Required for the onClick scroll handler on the CTA button

import styles from "./Hero.module.css";

export default function Hero() {
  /** Smoothly scrolls to the application form section */
  const scrollToForm = () => {
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={styles.hero}>
      {/* ── Background: image + dual gradient overlay */}
      <div className={styles.heroBg} aria-hidden="true" />

      {/* ── Foreground content stack */}
      <div className={styles.heroContent}>
        {/* Circular logo mark — uses the 𝒥 glyph as a stand-in brand icon */}
        {/* <div className={styles.logoMark} aria-hidden="true">
          <Image
            src="/logo/logoone.png"
            alt="logo"
            className="rounded-full"
            width={300}
            height={300}
          />
        </div> */}

        {/* Brand identifier — rendered as <p> since it's not a true heading */}
        {/* <p className={styles.brandName}>Infinium · Luxury Travel Concierge</p> */}

        {/* Primary page heading (h1) — contains an italic gold segment */}
        <h1 className={styles.heroHeadline}>
          If travel excites you
          <br />
          and people trust you —<br />
          <em>
            you&apos;re exactly who
            <br />
            we&apos;re looking for.
          </em>
        </h1>

        {/* Thin gold horizontal rule */}
        <div className={styles.divider} aria-hidden="true" />

        {/* Supporting paragraph */}
        <p className={styles.heroSub}>
          Infinium is inviting a select group of well-connected individuals to
          join our private affiliate programme — curating extraordinary
          experiences for those who expect nothing but the finest.
        </p>

        {/* Scroll CTA — triggers smooth scroll to the #apply section */}
        <button
          className={styles.scrollCta}
          onClick={scrollToForm}
          aria-label="Scroll to application form"
        >
          Express Your Interest
          {/* Bouncing arrow icon (animation handled in CSS) */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 2v10M2 7l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
