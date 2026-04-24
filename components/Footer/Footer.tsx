/**
 * Footer.tsx
 *
 * Site-wide footer for the Infinium Affiliate Programme page.
 *
 * Contains:
 *   - Brand word-mark (INFINIUM) in large Cormorant serif
 *   - Italic tagline
 *   - Three contact links: phone, email, website
 *
 * Pure SERVER component — no interactivity, pure static markup.
 * All styles live in Footer.module.css; Tailwind utilities not required here.
 */

import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Brand name — large spaced Cormorant in gold */}
      <div className="flex justify-center items-center">
        <Image
          src="/logo/logoone.png"
          alt="logo"
          className="z-10"
          width={180}
          height={190}
        />
      </div>

      {/* Italic brand tagline */}
      <div className={styles.footerTagline}>— luxury travel concierge —</div>

      {/* Contact link row — phone, email, website */}
      <div className={styles.footerLinks}>
        {/* Phone — opens native dialler on mobile */}
        <a href="tel:+919895466990">+91 98954 66990</a>

        {/* Email — opens default mail client */}
        <a href="mailto:partnerships@infinium.lifestyle">
          partnerships@infinium.lifestyle
        </a>

        {/* Website — opens in new tab so the user doesn't leave the page */}
        <a
          href="https://www.infinium.lifestyle"
          target="_blank"
          rel="noopener noreferrer"
        >
          www.infinium.lifestyle
        </a>
      </div>
    </footer>
  );
}
