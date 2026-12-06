import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { HERO_STATS, SITE_META } from "../data/portfolioData";
import BrandName from "./BrandName";

function CountUpNumber({ target, suffix = "", start }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, start]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export default function Hero({ ready, onNavigate, onBook }) {
  const heroRef = useRef(null);

  // Clamp interactive red glow inside the existing darkroom glow zone
  const rawX = useMotionValue(58);
  const rawY = useMotionValue(46);
  const glowX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.7 });
  const glowY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.7 });

  const reactiveGlowBg = useMotionTemplate`radial-gradient(circle 26vw at ${glowX}% ${glowY}%, rgba(232, 64, 44, 0.13) 0%, rgba(178, 34, 24, 0.05) 46%, transparent 78%)`;

  const handlePointerMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    // Constrain movement strictly within the existing glow region
    rawX.set(Math.max(36, Math.min(78, px)));
    rawY.set(Math.max(24, Math.min(68, py)));
  };

  const handlePointerLeave = () => {
    rawX.set(58);
    rawY.set(46);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="sv-hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className="sv-hero-reactive-glow"
        style={{ backgroundImage: reactiveGlowBg }}
        aria-hidden="true"
      />
      <div className="sv-container sv-hero-stage">
        {/* Giant Staggered Display Wordmark */}
        <div className="sv-hero-wordmark-wrap">
          <h1 className="sv-hero-wordmark" aria-label={SITE_META.name}>
            <BrandName animated ready={ready} />
          </h1>
        </div>

        {/* Lower Split Content */}
        <div className="sv-hero-split">
          <motion.div
            className="sv-hero-intro"
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.72, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="sv-hero-tagline">{SITE_META.tagline}</h2>
            <p className="sv-hero-bio">{SITE_META.heroBio}</p>
            <div className="sv-hero-ctas">
              <button
                type="button"
                className="sv-pill sv-pill--ivory"
                data-af
                onClick={() => onBook()}
              >
                {SITE_META.ctaLabel} <span aria-hidden="true">&#8599;</span>
              </button>
              <button
                type="button"
                className="sv-pill sv-pill--ghost"
                data-af
                onClick={() => onNavigate("#work")}
              >
                View projects
              </button>
            </div>
          </motion.div>

          <motion.aside
            className="sv-hero-stats"
            aria-label="Key milestones"
            initial={{ opacity: 0, y: 22 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.72, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            {HERO_STATS.map((stat) => (
              <div className="sv-hero-stat-row" key={stat.labelTop}>
                <span className="sv-hero-stat-num">
                  <CountUpNumber
                    target={stat.target}
                    suffix={stat.suffix}
                    start={ready}
                  />
                </span>
                <span className="sv-hero-stat-label">
                  {stat.labelTop}
                  <br />
                  {stat.labelBottom}
                </span>
              </div>
            ))}
          </motion.aside>
        </div>

        {/* Bottom Hairline EXIF Strip */}
        <motion.div
          className="sv-hero-footer"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.65, delay: 0.55 }}
        >
          <span>{SITE_META.frameIndex}</span>
          <div className="sv-hero-footer-right">
            <span>{SITE_META.exifStrip}</span>
            <button
              type="button"
              className="sv-scroll-btn"
              data-af
              onClick={() => onNavigate("#work")}
            >
              SCROLL &darr;
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

