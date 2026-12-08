import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import CustomCursor from "./components/CustomCursor";
import ShutterIntro from "./components/ShutterIntro";
import FrameRail from "./components/FrameRail";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeStrip from "./components/MarqueeStrip";
import SelectedWork from "./components/SelectedWork";
import Disciplines from "./components/Disciplines";
import About from "./components/About";
import ProcessFilm from "./components/ProcessFilm";
import Testimonials from "./components/Testimonials";
import ContactFooter from "./components/ContactFooter";
import { BookingModal, DetailModal } from "./components/Modals";

export default function App() {
  const lenisRef = useRef(null);
  const [heroReady, setHeroReady] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTier, setBookingTier] = useState("");
  const [detailState, setDetailState] = useState({ item: null, kind: "work" });

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const zoomCodes = new Set([
      "Equal",
      "Minus",
      "Digit0",
      "NumpadAdd",
      "NumpadSubtract",
      "Numpad0",
    ]);
    const zoomKeys = new Set(["+", "=", "-", "_", "0"]);

    const isEditableTarget = (target) =>
      target instanceof HTMLElement &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable);

    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (zoomCodes.has(e.code) || zoomKeys.has(e.key))) {
        e.preventDefault();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a" && !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleWheel = (e) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
      }
    };

    const handleGesture = (e) => {
      e.preventDefault();
    };

    const handleSelectStart = (e) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    window.addEventListener("gesturestart", handleGesture, { passive: false });
    window.addEventListener("gesturechange", handleGesture, { passive: false });
    document.addEventListener("selectstart", handleSelectStart, { capture: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown, { capture: true });
      window.removeEventListener("wheel", handleWheel, { passive: false, capture: true });
      window.removeEventListener("gesturestart", handleGesture);
      window.removeEventListener("gesturechange", handleGesture);
      document.removeEventListener("selectstart", handleSelectStart, { capture: true });
    };
  }, []);

  const scrollToTarget = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const smoothScrollToY = (targetY, duration = 0.85) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, {
        duration,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const openBooking = (tier = "") => {
    setBookingTier(tier);
    setBookingOpen(true);
  };

  return (
    <>
      <CustomCursor />
      <ShutterIntro onOpen={() => setHeroReady(true)} />
      <FrameRail />
      <Navbar onNavigate={scrollToTarget} onBook={openBooking} />

      <main>
        <Hero ready={heroReady} onNavigate={scrollToTarget} onBook={openBooking} />
        <MarqueeStrip />
        <SelectedWork
          onSelectWork={(item) => setDetailState({ item, kind: "work" })}
          onViewAll={() => openBooking("Full-Stack MVP")}
        />
        <Disciplines
          onExplore={(item) =>
            setDetailState({
              item: {
                ...item,
                category: item.frames,
                location: "SURAT & REMOTE",
              },
              kind: "work",
            })
          }
        />
        <About onMoreAbout={() => scrollToTarget("#process")} />
        <ProcessFilm onSnapScroll={smoothScrollToY} />
        <Testimonials />
        <ContactFooter onNavigate={scrollToTarget} onBook={openBooking} />
      </main>

      <BookingModal
        isOpen={bookingOpen}
        initialCollection={bookingTier}
        onClose={() => setBookingOpen(false)}
      />
      <DetailModal
        item={detailState.item}
        kind={detailState.kind}
        onClose={() => setDetailState({ item: null, kind: "work" })}
        onBook={openBooking}
      />
    </>
  );
}

