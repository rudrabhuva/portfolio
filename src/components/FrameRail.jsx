import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FRAME_RAIL_SECTIONS } from "../data/portfolioData";

const circularVariants = {
  enter: (dir) => ({
    rotateY: dir > 0 ? -90 : 90,
    x: dir > 0 ? -8 : 8,
    opacity: 0,
    scale: 0.85,
  }),
  center: {
    rotateY: 0,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    rotateY: dir > 0 ? 90 : -90,
    x: dir > 0 ? 8 : -8,
    opacity: 0,
    scale: 0.85,
  }),
};

const circularTransition = {
  duration: 0.42,
  ease: [0.22, 1, 0.36, 1],
};

function parseRailLabel(label) {
  const [num = "00", title = ""] = label.split(" — ");
  return {
    prefix: num.slice(0, -1),
    digit: num.slice(-1),
    title,
  };
}

export default function FrameRail() {
  const [state, setState] = useState({ index: 0, dir: 1 });
  const prevIndexRef = useRef(0);

  useEffect(() => {
    const elements = FRAME_RAIL_SECTIONS.map((s, idx) => ({
      ...s,
      idx,
      el: document.getElementById(s.id),
    })).filter((s) => s.el);

    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.42;
      let nextIdx = 0;
      for (const item of elements) {
        if (item.el.offsetTop <= probe) {
          nextIdx = item.idx;
        }
      }
      if (nextIdx !== prevIndexRef.current) {
        const dir = nextIdx > prevIndexRef.current ? 1 : -1;
        prevIndexRef.current = nextIdx;
        setState({ index: nextIdx, dir });
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = FRAME_RAIL_SECTIONS[state.index] || FRAME_RAIL_SECTIONS[0];
  const { prefix, digit, title } = parseRailLabel(active.label);

  return (
    <aside className="sv-frame-rail" aria-hidden="true">
      <div className="sv-rail-line" />
      <div className="sv-rail-slot">
        <span className="sv-rail-label">
          <span className="sv-rail-static">{prefix}</span>
          <span className="sv-rail-dial sv-rail-dial--digit">
            <AnimatePresence mode="popLayout" initial={false} custom={state.dir}>
              <motion.span
                key={digit}
                custom={state.dir}
                variants={circularVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={circularTransition}
                className="sv-rail-tumbler"
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="sv-rail-static">&nbsp;&mdash;&nbsp;</span>
          <span className="sv-rail-dial sv-rail-dial--title">
            <AnimatePresence mode="popLayout" initial={false} custom={state.dir}>
              <motion.span
                key={title}
                custom={state.dir}
                variants={circularVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={circularTransition}
                className="sv-rail-tumbler"
              >
                {title}
              </motion.span>
            </AnimatePresence>
          </span>
        </span>
      </div>
      <div className="sv-rail-line" />
    </aside>
  );
}

