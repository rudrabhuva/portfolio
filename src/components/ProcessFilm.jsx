import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { PROCESS_STEPS } from "../data/portfolioData";

function FilmFrame({ step, index, progress }) {
  const center = index / (PROCESS_STEPS.length - 1);
  const spread = 0.26;

  const dist = useTransform(progress, (v) => Math.abs(v - center));
  const posOpacity = useTransform(dist, [0, spread * 0.55, spread], [1, 0.45, 0]);
  const negOpacity = useTransform(dist, [0, spread * 0.55, spread], [0, 0.65, 1]);
  const posBlur = useTransform(dist, [0, spread * 0.7], ["blur(0px)", "blur(6px)"]);
  const posScale = useTransform(dist, [0, spread], [1.03, 0.97]);

  return (
    <div className="sv-film-frame">
      <span className="sv-film-frame-label">
        &#9656; {step.frameCode} RB BUILD PIPELINE
      </span>

      {/* Amber Film-Negative Layer */}
      <motion.div className="sv-pf-neg" style={{ opacity: negOpacity }}>
        <div className="sv-pf-top">
          <span className="sv-pf-num">{step.number}</span>
          <span className="sv-pf-timing">{step.timing}</span>
        </div>
        <div>
          <h3 className="sv-pf-title">{step.title}</h3>
          <p className="sv-pf-desc">{step.description}</p>
        </div>
      </motion.div>

      {/* Developed Positive Layer */}
      <motion.div
        className="sv-pf-pos"
        style={{
          opacity: posOpacity,
          filter: posBlur,
          scale: posScale,
        }}
      >
        <div className="sv-pf-top">
          <span className="sv-pf-num">{step.number}</span>
          <span className="sv-pf-timing">{step.timing}</span>
        </div>
        <div>
          <h3 className="sv-pf-title">{step.title}</h3>
          <p className="sv-pf-desc">{step.description}</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProcessFilm({ onSnapScroll }) {
  const outerRef = useRef(null);
  const prevProgressRef = useRef(0);
  const dirRef = useRef(1);
  const snapTimerRef = useRef(null);
  const snappingTargetRef = useRef(null);

  const [activeFrame, setActiveFrame] = useState(1);
  const [isFixed, setIsFixed] = useState(true);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });

  // Smooth continuous film advance while scrolling
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.5,
  });

  // Frame width = 340px, gap = 32px => pitch = 372px; 3 steps = 1116px
  const bandX = useTransform(smoothProgress, [0, 1], [558, -558]);

  useEffect(() => {
    const cancelPendingSnap = () => {
      snappingTargetRef.current = null;
      if (snapTimerRef.current) {
        clearTimeout(snapTimerRef.current);
        snapTimerRef.current = null;
      }
    };

    window.addEventListener("wheel", cancelPendingSnap, { passive: true });
    window.addEventListener("touchstart", cancelPendingSnap, { passive: true });
    window.addEventListener("pointerdown", cancelPendingSnap, { passive: true });

    return () => {
      cancelPendingSnap();
      window.removeEventListener("wheel", cancelPendingSnap);
      window.removeEventListener("touchstart", cancelPendingSnap);
      window.removeEventListener("pointerdown", cancelPendingSnap);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (Math.abs(latest - prevProgressRef.current) > 0.001) {
      dirRef.current = latest > prevProgressRef.current ? 1 : -1;
      prevProgressRef.current = latest;
    }

    // If an auto-snap is finishing, clear its guard once reached
    if (snappingTargetRef.current !== null) {
      if (Math.abs(latest - snappingTargetRef.current) < 0.008) {
        snappingTargetRef.current = null;
      }
      return;
    }

    if (snapTimerRef.current) {
      clearTimeout(snapTimerRef.current);
    }

    // Only auto-snap when paused inside the horizontal filmstrip range
    if (latest <= 0.005 || latest >= 0.995) return;

    const totalSteps = PROCESS_STEPS.length - 1;
    const floatIdx = latest * totalSteps;
    const nearestDist = Math.abs(floatIdx - Math.round(floatIdx));
    if (nearestDist < 0.03) return;

    snapTimerRef.current = setTimeout(() => {
      const el = outerRef.current;
      if (!el || !onSnapScroll) return;

      const current = scrollYProgress.get();
      if (current <= 0.005 || current >= 0.995) return;

      const curFloat = current * totalSteps;
      const lower = Math.floor(curFloat);
      const frac = curFloat - lower;

      let targetIdx;
      if (dirRef.current >= 0) {
        // Scrolling down between cards: softly advance to next card once past 12%
        targetIdx = frac >= 0.12 ? Math.min(totalSteps, lower + 1) : lower;
      } else {
        // Scrolling up between cards: softly settle to previous card once past 88%
        targetIdx = frac <= 0.88 ? lower : Math.min(totalSteps, lower + 1);
      }

      const targetProgress = targetIdx / totalSteps;
      snappingTargetRef.current = targetProgress;

      const maxScroll = el.offsetHeight - window.innerHeight;
      if (maxScroll > 0) {
        onSnapScroll(el.offsetTop + targetProgress * maxScroll, 0.85);
      }
    }, 180);
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const floatIdx = latest * (PROCESS_STEPS.length - 1);
    const nearest = Math.round(floatIdx);
    const delta = Math.abs(floatIdx - nearest);
    setActiveFrame(nearest + 1);
    setIsFixed(delta < 0.08);
  });

  return (
    <section id="process" ref={outerRef} className="sv-process-outer">
      <div className="sv-process-sticky">
        <div className="sv-container sv-process-header">
          <div>
            <p className="sv-eyebrow">(04) PROCESS</p>
            <h2 className="sv-heading-xl">
              HOW IT <em>UNFOLDS</em>
            </h2>
          </div>

          <div className="sv-process-progress-box">
            <p className="sv-section-desc" style={{ textAlign: "right" }}>
              Four stages, from architecture brief to production deployment.
            </p>
            <div className="sv-process-progress-row">
              <span>RB RELEASE v2.6</span>
              <span>STEP 0{activeFrame} / 04</span>
            </div>
            <div className="sv-progress-track">
              <motion.div
                className="sv-progress-fill"
                style={{ scaleX: smoothProgress }}
              />
            </div>
          </div>
        </div>

        <div className="sv-film-stage">
          <div className={`sv-develop-pill ${isFixed ? "is-fixed" : ""}`}>
            <span className="sv-develop-dot" />
            <span>{isFixed ? "SHIPPED" : "COMPILING"}</span>
          </div>

          <div className="sv-film-viewport">
            {/* Fixed Center Viewfinder AF Gate */}
            <div className="sv-film-gate" aria-hidden="true">
              <span className="sv-gate-corner sv-gate-corner--tl" />
              <span className="sv-gate-corner sv-gate-corner--tr" />
              <span className="sv-gate-corner sv-gate-corner--bl" />
              <span className="sv-gate-corner sv-gate-corner--br" />
            </div>

            <motion.div
              className="sv-film-band"
              style={{
                x: bandX,
                marginLeft: "calc(50vw - 998px)",
              }}
            >
              <div className="sv-sprocket-row sv-sprocket-row--top" />
              <div className="sv-sprocket-row sv-sprocket-row--bottom" />

              <span className="sv-film-leader">
                RB PIPELINE v2.6 &middot; INIT &#9656;&#9656;
              </span>

              {PROCESS_STEPS.map((step, idx) => (
                <FilmFrame
                  key={step.number}
                  step={step}
                  index={idx}
                  progress={smoothProgress}
                />
              ))}

              <span className="sv-film-leader">&#9666; PROD LIVE</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
