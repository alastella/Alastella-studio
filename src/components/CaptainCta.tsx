import { ButtonLink, PRODUCTS } from "./ui";

/** The closing call to action on the About and Careers pages: Captain. */
export function CaptainCta({ heading = "Try Captain" }: { heading?: string }) {
  return (
    <aside className="captain-cta" aria-label="Captain">
      <div>
        <span className="eyebrow">Captain</span>
        <h2 className="captain-cta__h">{heading}</h2>
        <p className="captain-cta__p">Never freeze in an interview again. As each question is asked, Captain shows short talking points from your own résumé in a thin strip under your webcam, so you keep eye contact and answer in your own words. For Mac and Windows.</p>
      </div>
      <ButtonLink href={PRODUCTS.captain} variant="ink" external>Get Captain</ButtonLink>
      <style>{`
        .captain-cta { display: grid; gap: 1.4em; justify-items: start; width: 100%; margin-top: 1.5em; padding: 2em; border-radius: 1.25em;
          background: #faf9f5; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 8%, transparent); }
        .captain-cta__h { font-size: 1.8em; font-weight: 700; letter-spacing: -0.025em; margin-top: .3em; }
        .captain-cta__p { font-size: 1.05em; line-height: 1.6; color: var(--ink-2); max-width: 36em; margin-top: .5em; }
        @media (max-width: 600px) { .captain-cta { padding: 1.5em; } }
      `}</style>
    </aside>
  );
}
