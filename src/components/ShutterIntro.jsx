import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function ShutterIntro({ onOpen }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let settled = false;
    const triggerOpen = () => {
      if (settled) return;
      settled = true;
      setOpen(true);
      onOpen?.();
    };

    const timer = setTimeout(triggerOpen, 950);
    document.fonts?.ready?.then(() => {
      setTimeout(triggerOpen, 320);
    });

    return () => clearTimeout(timer);
  }, [onOpen]);

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          className="sv-shutter"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          <motion.div
            className="sv-shutter-leaf sv-shutter-leaf--top"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="sv-shutter-code">RB · REACT · NODE.JS</span>
          </motion.div>
          <motion.div
            className="sv-shutter-leaf sv-shutter-leaf--bottom"
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="sv-shutter-code">MUMBAI — INDIA</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

