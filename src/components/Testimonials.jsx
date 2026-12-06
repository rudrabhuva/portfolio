import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "../data/portfolioData";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];
  const words = current.quote.split(" ");

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      className="sv-section"
      style={{ borderTop: "1px solid var(--sv-hairline)" }}
    >
      <div className="sv-container">
        <div className="sv-section-header">
          <div>
            <p className="sv-eyebrow sv-eyebrow--muted">
              &mdash; 05 &middot; IN THEIR WORDS
            </p>
            <h2 className="sv-heading-xl">
              WHAT CLIENTS
              <br />
              <em>CARRY HOME.</em>
            </h2>
          </div>

          <div className="sv-section-aside">
            <p className="sv-section-desc">
              Recent collaborations with startup founders, product leads, and
              engineering teams worldwide.
            </p>
          </div>
        </div>

        <div className="sv-testimonial-box">
          <div className="sv-testimonial-img-wrap">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.author}
                className="sv-testimonial-img"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>
          </div>

          <div>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                className="sv-testimonial-quote"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span className="sv-quote-mark" aria-hidden="true">
                  &ldquo;
                </span>
                {words.map((word, wIdx) => (
                  <motion.span
                    key={`${current.id}-${wIdx}`}
                    style={{ display: "inline-block", marginRight: "0.26em" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: wIdx * 0.022,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.blockquote>
            </AnimatePresence>

            <div className="sv-testimonial-bottom">
              <div>
                <div className="sv-testimonial-author">{current.author}</div>
                <div className="sv-testimonial-context">{current.context}</div>
              </div>

              <div className="sv-carousel-controls">
                <button
                  type="button"
                  className="sv-carousel-btn"
                  data-af
                  aria-label="Previous testimonial"
                  onClick={prev}
                >
                  &larr;
                </button>
                <button
                  type="button"
                  className="sv-carousel-btn"
                  data-af
                  aria-label="Next testimonial"
                  onClick={next}
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

