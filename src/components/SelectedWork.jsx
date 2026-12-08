import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SELECTED_WORKS } from "../data/portfolioData";

function SelectedWorkCard({ work, idx, onSelectWork }) {
  const slotRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: slotRef,
    offset: ["start end", "end start"],
  });

  const colLag = idx % 2 === 1 ? 0.03 : 0;
  const rotateX = useTransform(
    scrollYProgress,
    [0, 0.28 + colLag, 0.72 + colLag, 1],
    [32, 0, 0, -28]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.28 + colLag, 0.72 + colLag, 1],
    [52, 0, 0, -36]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.28 + colLag, 0.72 + colLag, 1],
    [1.05, 1, 1, 0.9]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.22 + colLag, 0.78 + colLag, 1],
    [0.25, 1, 1, 0.15]
  );

  return (
    <div ref={slotRef} className="sv-work-card-slot">
      <motion.button
        type="button"
        className="sv-work-card"
        data-af
        data-af-pad="10"
        onClick={() => onSelectWork(work)}
        style={{ rotateX, y, scale, opacity }}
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
    </div>
  );
}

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
            <SelectedWorkCard
              key={work.id}
              work={work}
              idx={idx}
              onSelectWork={onSelectWork}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

