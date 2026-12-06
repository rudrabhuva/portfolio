import { motion } from "framer-motion";
import { SELECTED_WORKS } from "../data/portfolioData";

export default function SelectedWork({ onSelectWork, onViewAll }) {
  return (
    <section id="work" className="sv-section">
      <div className="sv-container">
        <div className="sv-section-header">
          <div>
            <p className="sv-eyebrow">(01) SELECTED WORK</p>
            <h2 className="sv-heading-xl">
              SELECTED <em>WORK</em>
            </h2>
          </div>

          <div className="sv-section-aside">
            <p className="sv-section-desc">
              Selected full-stack builds, design systems, and production APIs
              shipped for real users.
            </p>
            <button
              type="button"
              className="sv-text-link"
              data-af
              onClick={onViewAll}
            >
              View all projects (12) <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>

        <div className="sv-work-grid">
          {SELECTED_WORKS.map((work, idx) => (
            <motion.button
              key={work.id}
              type="button"
              className="sv-work-card"
              data-af
              data-af-pad="10"
              onClick={() => onSelectWork(work)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <img
                src={work.image}
                alt={work.title}
                className="sv-work-card-img"
                loading="lazy"
              />

              <div className="sv-work-card-overlay">
                <div className="sv-work-card-top">
                  <h3 className="sv-work-card-title">{work.title}</h3>
                  <span className="sv-circle-arrow" aria-hidden="true">
                    &#8599;
                  </span>
                </div>

                <div className="sv-work-card-center-cta" aria-hidden="true">
                  <span className="sv-af-badge">
                    <span className="sv-af-badge-dot" />
                    VIEW &#8599;
                  </span>
                </div>

                <div className="sv-work-tags">
                  <span className="sv-frosted-tag">{work.category}</span>
                  <span className="sv-frosted-tag">{work.location}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

