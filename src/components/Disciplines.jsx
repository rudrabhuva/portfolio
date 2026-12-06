import { useState } from "react";
import { motion } from "framer-motion";
import { DISCIPLINES } from "../data/portfolioData";

export default function Disciplines({ onExplore }) {
  const [activeId, setActiveId] = useState(null);

  return (
    <section id="disciplines" className="sv-section" style={{ paddingTop: 24 }}>
      <div className="sv-container">
        <div className="sv-section-header">
          <div>
            <p className="sv-eyebrow">(02) TECH STACK</p>
            <h2 className="sv-heading-xl">
              WHAT I <em>BUILD</em>
            </h2>
          </div>

          <div className="sv-section-aside">
            <p className="sv-section-desc">
              Core engineering capabilities across frontend interfaces, backend
              services, and cloud infrastructure.
            </p>
          </div>
        </div>

        <motion.div
          className="sv-disciplines-strip"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          {DISCIPLINES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sv-disc-card ${activeId === item.id ? "is-active" : ""}`}
              data-af
              onMouseEnter={() => setActiveId(item.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => onExplore(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="sv-disc-img"
                loading="lazy"
              />
              <div className="sv-disc-shade" />

              <span className="sv-disc-count">{item.frames}</span>

              <div className="sv-disc-explore" aria-hidden="true">
                <span className="sv-af-badge">
                  <span className="sv-af-badge-dot" />
                  EXPLORE &#8599;
                </span>
              </div>

              <div className="sv-disc-footer">
                <span className="sv-disc-title">{item.title}</span>
                <p className="sv-disc-desc">{item.description}</p>
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

