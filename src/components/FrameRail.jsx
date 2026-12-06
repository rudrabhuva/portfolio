import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FRAME_RAIL_SECTIONS } from "../data/portfolioData";

export default function FrameRail() {
  const [activeLabel, setActiveLabel] = useState(FRAME_RAIL_SECTIONS[0].label);

  useEffect(() => {
    const elements = FRAME_RAIL_SECTIONS.map((s) => ({
      ...s,
      el: document.getElementById(s.id),
    })).filter((s) => s.el);

    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.42;
      let current = FRAME_RAIL_SECTIONS[0].label;
      for (const item of elements) {
        if (item.el.offsetTop <= probe) {
          current = item.label;
        }
      }
      setActiveLabel(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside className="sv-frame-rail" aria-hidden="true">
      <div className="sv-rail-line" />
      <AnimatePresence mode="wait">
        <motion.span
          key={activeLabel}
          className="sv-rail-label"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeLabel}
        </motion.span>
      </AnimatePresence>
      <div className="sv-rail-line" />
    </aside>
  );
}

