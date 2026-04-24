/**
 * Pillars.tsx
 *
 * Displays the three core value propositions of the affiliate programme:
 *   1. No Hard Selling
 *   2. Full Support
 *   3. Rewarded Well
 *
 * Each pillar has a decorative icon, a Cormorant heading, and a short body.
 * The data is defined as a static array — ideal for SSG since nothing is
 * fetched at runtime and the content never changes between requests.
 *
 * Pure SERVER component. Icons are Unicode symbols; no icon library needed.
 * Staggered animation classes (.pillar1/.pillar2/.pillar3) are applied from
 * the module to retain the cascade delay without JavaScript.
 */

import styles from "./Pillars.module.css";

/** Static data for each pillar card */
const PILLARS = [
  {
    icon: "✦",
    title: "No Hard Selling",
    text: "Simply connect the right people with the right experiences — naturally and authentically.",
    // CSS module class that applies the staggered animation-delay
    delayClass: styles.pillar1,
  },
  {
    icon: "◈",
    title: "Full Support",
    text: "Our team provides everything you need — collateral, guidance, and a dedicated point of contact.",
    delayClass: styles.pillar2,
  },
  {
    icon: "◇",
    title: "Rewarded Well",
    text: "A generous, structured reward programme that grows as your introductions do.",
    delayClass: styles.pillar3,
  },
];

export default function Pillars() {
  return (
    /* Flex row; wraps to a single column on narrow viewports (see module) */
    <div className={styles.pillars}>
      {PILLARS.map(({ icon, title, text, delayClass }) => (
        <div
          key={title}
          // Merge the base pillar class with the delay modifier class
          className={`${styles.pillar} ${delayClass}`}
        >
          {/* Circular icon badge */}
          <div className={styles.pillarIcon} aria-hidden="true">
            {icon}
          </div>

          {/* Pillar heading */}
          <div className={styles.pillarTitle}>{title}</div>

          {/* Descriptive body */}
          <p className={styles.pillarText}>{text}</p>
        </div>
      ))}
    </div>
  );
}
