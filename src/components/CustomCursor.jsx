import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const BRACKET_SPRING = { stiffness: 580, damping: 38, mass: 0.3 };
const RING_SPRING = { stiffness: 650, damping: 38, mass: 0.22 };

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const hoveredElRef = useRef(null);
  const pointerRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef(0);

  // Zero-lag cursor pointer coordinates (GPU translate3d)
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Inner cursor ring state (contracts when expanding into corner brackets)
  const ringScale = useSpring(1, RING_SPRING);
  const ringOpacity = useSpring(1, RING_SPRING);

  // Expanding AF corner brackets coordinates
  const rawBx = useMotionValue(-112);
  const rawBy = useMotionValue(-112);
  const rawBw = useMotionValue(24);
  const rawBh = useMotionValue(24);
  const rawBOpacity = useMotionValue(0);

  const bx = useSpring(rawBx, BRACKET_SPRING);
  const by = useSpring(rawBy, BRACKET_SPRING);
  const bw = useSpring(rawBw, BRACKET_SPRING);
  const bh = useSpring(rawBh, BRACKET_SPRING);
  const bOpacity = useSpring(rawBOpacity, { stiffness: 500, damping: 34 });

  useEffect(() => {
    const syncRect = (el, jumpFromCursor = false) => {
      const rect = el.getBoundingClientRect();
      const pad = el.dataset.afPad ? Number(el.dataset.afPad) : 6;
      const isLargeArea = rect.width > 240 || rect.height > 190;

      if (jumpFromCursor) {
        const cx = pointerRef.current.x - 13;
        const cy = pointerRef.current.y - 13;
        rawBx.jump(cx);
        rawBy.jump(cy);
        rawBw.jump(26);
        rawBh.jump(26);
      }

      rawBx.set(rect.left - pad);
      rawBy.set(rect.top - pad);
      rawBw.set(rect.width + pad * 2);
      rawBh.set(rect.height + pad * 2);
      rawBOpacity.set(1);

      // Keep cursor clearly visible inside large informative cards; only shrink on compact buttons/links
      if (isLargeArea) {
        ringScale.set(1.1);
        ringOpacity.set(1);
      } else {
        ringScale.set(0.45);
        ringOpacity.set(0.28);
      }
    };

    const stopTrackingLoop = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };

    const collapseToCursor = () => {
      stopTrackingLoop();
      rawBx.set(pointerRef.current.x - 13);
      rawBy.set(pointerRef.current.y - 13);
      rawBw.set(26);
      rawBh.set(26);
      rawBOpacity.set(0);

      ringScale.set(1);
      ringOpacity.set(1);
    };

    // Keep brackets aligned on every frame while hovering animated/scrolling targets
    const startTrackingLoop = () => {
      stopTrackingLoop();
      const tick = () => {
        const el = hoveredElRef.current;
        if (!el || !document.contains(el)) {
          hoveredElRef.current = null;
          collapseToCursor();
          return;
        }
        syncRect(el, false);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target?.closest?.("[data-af], a, button") || null;

      if (target !== hoveredElRef.current) {
        const wasHovering = Boolean(hoveredElRef.current);
        hoveredElRef.current = target;
        if (target) {
          syncRect(target, !wasHovering);
          startTrackingLoop();
        } else {
          collapseToCursor();
        }
      } else if (!target && rawBOpacity.get() === 0) {
        rawBx.jump(e.clientX - 13);
        rawBy.jump(e.clientY - 13);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      hoveredElRef.current = null;
      setVisible(false);
      collapseToCursor();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      stopTrackingLoop();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, rawBx, rawBy, rawBw, rawBh, rawBOpacity, ringScale, ringOpacity]);

  return (
    <>
      <motion.div
        className="sv-cursor-dot-wrap"
        style={{
          x: rawX,
          y: rawY,
          opacity: visible ? 1 : 0,
        }}
        aria-hidden="true"
      >
        <motion.div
          className="sv-cursor-ring"
          style={{
            scale: ringScale,
            opacity: ringOpacity,
          }}
        >
          <div className="sv-cursor-dot" />
        </motion.div>
      </motion.div>

      <motion.div
        className="sv-af-brackets"
        style={{
          x: bx,
          y: by,
          width: bw,
          height: bh,
          opacity: visible ? bOpacity : 0,
        }}
        aria-hidden="true"
      >
        <span className="sv-af-corner sv-af-corner--tl" />
        <span className="sv-af-corner sv-af-corner--tr" />
        <span className="sv-af-corner sv-af-corner--bl" />
        <span className="sv-af-corner sv-af-corner--br" />
      </motion.div>
    </>
  );
}
