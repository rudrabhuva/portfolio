import { motion } from "framer-motion";
import { ABOUT_DATA } from "../data/portfolioData";

export default function About({ onMoreAbout }) {
  return (
    <section id="about" className="sv-about">
      <div className="sv-container sv-about-grid">
        <motion.div
          className="sv-about-photos"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={ABOUT_DATA.primaryImage}
            alt="Developer workstation with code editor"
            className="sv-about-photo-main"
            loading="lazy"
          />
          <img
            src={ABOUT_DATA.secondaryImage}
            alt="Software code architecture on dark screen"
            className="sv-about-photo-sub"
            loading="lazy"
          />

          <div className="sv-rotating-seal" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="sv-seal-svg">
              <defs>
                <path
                  id="sealPath"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#EFEAE1"
                fontSize="8.8"
                fontFamily="Geist Mono, monospace"
                letterSpacing="2.2"
              >
                <textPath href="#sealPath">
                  AVAILABLE FOR PROJECTS · 2026 ·
                </textPath>
              </text>
            </svg>
            <span className="sv-seal-dot" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="sv-eyebrow">{ABOUT_DATA.eyebrow}</p>
          <h2 className="sv-about-quote">
            {ABOUT_DATA.quoteLead}
            <em>{ABOUT_DATA.quoteItalic}</em>
            {ABOUT_DATA.quoteTail}
          </h2>
          <p className="sv-about-bio">{ABOUT_DATA.bio}</p>

          <div className="sv-about-metrics">
            {ABOUT_DATA.metrics.map((m) => (
              <div key={m.label}>
                <div className="sv-about-metric-val">{m.value}</div>
                <div className="sv-about-metric-label">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="sv-about-signoff">
            <span className="sv-signature">{ABOUT_DATA.signature}</span>
            <button
              type="button"
              className="sv-pill sv-pill--dark"
              data-af
              onClick={onMoreAbout}
            >
              See my process <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

