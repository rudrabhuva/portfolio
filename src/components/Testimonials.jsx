import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "../data/portfolioData";

const photoVariants = {
  enter: (dir) => ({
    y: dir >= 0 ? "100%" : "-100%",
  }),
  center: {
    y: "0%",
  },
  exit: (dir) => ({
    y: dir >= 0 ? "-100%" : "100%",
  }),
};

export default function Testimonials() {
  const [[index, direction], setSlide] = useState([0, 1]);
  const current = TESTIMONIALS[index];
  const words = current.quote.split(" ");

  const prev = () =>
    setSlide(([i]) => [(i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length, -1]);
  const next = () =>
    setSlide(([i]) => [(i + 1) % TESTIMONIALS.length, 1]);

  // Automatically advance feedback every 3 seconds (resets timer on manual click)
  useEffect(() => {
    const timer = setTimeout(() => {
      setSlide(([i]) => [(i + 1) % TESTIMONIALS.length, 1]);
    }, 3000);
    return () => clearTimeout(timer);
  }, [index]);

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
            <AnimatePresence initial={false} custom={direction}>
              <motion.img
                key={current.id}
                src={current.image}
                alt={current.author}
                className="sv-testimonial-img"
                custom={direction}
                variants={photoVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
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
                  <svg
                    viewBox="0 0 64 52"
                    className="sv-quote-svg"
                    focusable="false"
                  >
                    <path
                      fill="currentColor"
                      d="M4 26 L18 4 H31 L20 24 H28 V48 H4 V26 Z"
                    />
                    <path
                      fill="currentColor"
                      d="M36 26 L50 4 H63 L52 24 H60 V48 H36 V26 Z"
                    />
                  </svg>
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
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="sv-testimonial-author">{current.author}</div>
                  <div className="sv-testimonial-context">{current.context}</div>
                </motion.div>
              </AnimatePresence>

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
