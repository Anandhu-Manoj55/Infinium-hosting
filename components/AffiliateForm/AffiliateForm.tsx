/**
 * AffiliateForm.tsx
 *
 * The application form for the Infinium Affiliate Programme.
 *
 * This is a CLIENT component ("use client") because it:
 *   - Manages controlled / uncontrolled input state
 *   - Handles file selection and displays the chosen filename
 *   - Runs client-side validation (highlights empty required fields)
 *   - Switches between the form view and the success state post-submission
 *
 * Form fields:
 *   - Full Name   (required)
 *   - City        (optional)
 *   - WhatsApp    (required)
 *   - Email       (required)
 *   - CV / Résumé (optional file upload — PDF / DOC / DOCX)
 *
 * Submission note:
 *   The handleSubmit function currently fakes a network request with
 *   setTimeout. Replace the setTimeout block with a real fetch call —
 *   see the inline TODO comment for options (Formspree / Google Sheets /
 *   custom backend).
 *
 * All styling lives in AffiliateForm.module.css.
 * Tailwind utilities (sr-only, etc.) are used only where globally useful.
 */

"use client";

import { useRef, useState } from "react";
import styles from "./AffiliateForm.module.css";

export default function AffiliateForm() {
  /* ── Local state ─────────────────────────────────────────────────── */

  /** Tracks the name of the selected CV file to display confirmation text */
  const [fileName, setFileName] = useState<string>("");

  /** Switches between the form view ("form") and the thank-you view ("success") */
  const [view, setView] = useState<"form" | "success">("form");

  /** Disables the submit button while the form is "in flight" */
  const [submitting, setSubmitting] = useState(false);

  /**
   * Tracks which required field IDs have a validation error.
   * We flash a red border for 2.5 s then clear the set.
   */
  const [errorFields, setErrorFields] = useState<Set<string>>(new Set());

  /* ── Refs — used for direct DOM reads without controlled state overhead */
  const fnameRef = useRef<HTMLInputElement>(null);
  const cityRef = useRef<HTMLInputElement>(null);
  const waRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  /* ── Handlers ────────────────────────────────────────────────────── */

  /** Called when the user picks a file — shows the filename beneath the drop zone */
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(`✓  ${file.name}`);
  };

  /**
   * Validates required fields, then either flashes errors or proceeds to
   * (mock) submission and shows the success state.
   *
   * TODO for your web team — replace the setTimeout block with a real call:
   *
   * Option A — Formspree (no backend needed):
   *   fetch('https://formspree.io/f/YOUR_FORM_ID', {
   *     method: 'POST',
   *     headers: { Accept: 'application/json' },
   *     body: new FormData(formRef.current!),
   *   })
   *
   * Option B — Google Sheets via Apps Script:
   *   Deploy a doPost(e) Apps Script as a web app and POST FormData to it.
   *
   * Option C — Custom backend:
   *   POST the FormData to your own API endpoint; handle file upload server-side.
   */

  const handleSubmit = async () => {
    const required = [
      { id: "fname", ref: fnameRef },
      { id: "whatsapp", ref: waRef },
      { id: "email", ref: emailRef },
    ];

    const invalid = required
      .filter((f) => !f.ref.current?.value.trim())
      .map((f) => f.id);

    if (invalid.length) {
      setErrorFields(new Set(invalid));
      setTimeout(() => setErrorFields(new Set()), 2500);
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("fname", fnameRef.current!.value);
      formData.append("city", cityRef.current!.value);
      formData.append("whatsapp", waRef.current!.value);
      formData.append("email", emailRef.current!.value);

      const fileInput = document.getElementById("cvFile") as HTMLInputElement;
      if (fileInput?.files?.[0]) {
        formData.append("cv", fileInput.files[0]);
      }

      const res = await fetch("/api/email", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setView("success");
      } else {
        alert("Something went wrong");
      }
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }

    setSubmitting(false);
  };
  /* ── Render ──────────────────────────────────────────────────────── */
  return (
    /* Section anchor — the Hero scroll CTA targets #apply */
    <section className={styles.formSection} id="apply">
      {/* Section label */}
      <p className={styles.sectionEyebrow}>Express Interest</p>

      {/* h2 — sub-heading below the h1 in the Hero */}
      <h2 className={styles.sectionTitle}>Begin the Conversation</h2>

      {/* Supporting copy */}
      <p className={styles.sectionSub}>
        Share your details below. Our partnerships team will personally reach
        out to walk you through the opportunity.
      </p>

      {/* Glass-effect card that wraps either the form or the success state */}
      <div className={styles.formCard}>
        {/* ── FORM VIEW ─────────────────────────────────────────── */}
        {view === "form" && (
          <div>
            {/* Row 1: Full Name + City */}
            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label htmlFor="fname">Full Name</label>
                <input
                  ref={fnameRef}
                  type="text"
                  id="fname"
                  placeholder="Your full name"
                  /* Apply error class when this field failed validation */
                  className={errorFields.has("fname") ? styles.error : ""}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="city">City</label>
                <input
                  ref={cityRef}
                  type="text"
                  id="city"
                  placeholder="your city"
                />
              </div>
            </div>

            {/* Row 2: WhatsApp + Email */}
            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label htmlFor="whatsapp">WhatsApp Number</label>
                <input
                  ref={waRef}
                  type="tel"
                  id="whatsapp"
                  placeholder="your number"
                  className={errorFields.has("whatsapp") ? styles.error : ""}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="email">Email Address</label>
                <input
                  ref={emailRef}
                  type="email"
                  id="email"
                  placeholder="you@email.com"
                  className={errorFields.has("email") ? styles.error : ""}
                />
              </div>
            </div>

            {/* Row 3: CV Upload — full width */}
            <div className={styles.fieldGroup}>
              <div className={`${styles.field} ${styles.fieldFull}`}>
                {/* Label with "Optional" badge */}
                <label htmlFor="cvFile">
                  CV / Résumé{" "}
                  <span className={styles.optionalBadge}>(OPTIONAL)</span>
                </label>

                {/* Drop zone wrapper
                    The invisible <input type="file"> is absolutely positioned
                    over this div so any click on the zone opens the file picker. */}
                <div className={styles.uploadArea}>
                  <input
                    type="file"
                    id="cvFile"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFile}
                    aria-label="Upload CV or résumé"
                  />

                  {/* Upload icon badge */}
                  <div className={styles.uploadIcon} aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 9V2M4 5l3-3 3 3M2 11h10"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* Helper text */}
                  <div className={styles.uploadText}>
                    <span>Upload your CV</span>
                    PDF, DOC or DOCX · Max 5MB
                  </div>

                  {/* Filename confirmation — hidden until a file is chosen */}
                  {fileName && (
                    <div className={styles.fileName}>{fileName}</div>
                  )}
                </div>
              </div>
            </div>

            {/* Submit button — full-width with gold fill-slide animation */}
            <button
              className={styles.submitBtn}
              onClick={handleSubmit}
              disabled={submitting}
              id="submitBtn"
            >
              <span>{submitting ? "Submitting…" : "Submit"}</span>
            </button>

            {/* Privacy assurance note */}
            <p className={styles.formNote}>
              Your details are kept strictly confidential and shared only with
              the Infinium partnerships team.
            </p>
          </div>
        )}

        {/* ── SUCCESS VIEW — replaces the form after submission ────── */}
        {view === "success" && (
          <div className={styles.successState}>
            {/* Decorative symbol */}
            <div className={styles.successIcon} aria-hidden="true">
              ✦
            </div>

            <div className={styles.successTitle}>Thank You</div>

            <p className={styles.successSub}>
              We&apos;ve received your expression of interest.
              <br />A member of our partnerships team will be in touch with you
              personally within 2–3 business days.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
