/**
 * AboutStrip.tsx
 *
 * A full-width band between the Hero and Pillars that summarises what the
 * Infinium affiliate programme is about, in the brand's editorial voice.
 *
 * This is a pure SERVER component (no client-side interaction needed).
 * Tailwind is used for semantic padding helpers; all colours and font
 * rules live in AboutStrip.module.css.
 */

import styles from "./AboutStrip.module.css";

export default function AboutStrip() {
  return (
    <div className={styles.aboutStrip}>
      <div className={styles.aboutInner}>

        {/* Section eyebrow — small gold label above the quote */}
        <p className={styles.aboutEyebrow}>About the Programme</p>

        {/* Editorial body copy — italic Cormorant with bold keyword callouts.
            <strong> tags render as upright white inside the italic paragraph. */}
        <p className={styles.aboutText}>
          We are looking for{" "}
          <strong>discerning individuals</strong> who understand the
          language of luxury and appreciate the art of{" "}
          <strong>meaningful introductions</strong> — people whose
          recommendations carry weight.
        </p>

      </div>
    </div>
  );
}
