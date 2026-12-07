import { useEffect, useState } from "react";
import { SITE_META } from "../data/portfolioData";
import BrandName from "./BrandName";

const NAV_LINKS = [
  { label: "Projects", target: "#work" },
  { label: "Tech Stack", target: "#disciplines" },
  { label: "About", target: "#about" },
  { label: "Contact", target: "#contact" },
];

export default function Navbar({ onNavigate, onBook }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sv-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="sv-container sv-nav-inner">
        <button
          type="button"
          className="sv-brand"
          data-af
          onClick={() => onNavigate("#hero")}
        >
          <span className="sv-brand-title">
            <BrandName />
          </span>
          <span className="sv-brand-sub">{SITE_META.roleLocation}</span>
        </button>

        <nav className="sv-nav-links" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="sv-nav-link"
              data-af
              onClick={() => onNavigate(item.target)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sv-nav-actions">
          <span className="sv-booking-status">
            <span className="sv-pulse-dot" aria-hidden="true" />
            {SITE_META.bookingLabel}
          </span>
          <button
            type="button"
            className="sv-pill sv-pill--ivory"
            data-af
            onClick={() => onBook()}
          >
            {SITE_META.ctaLabel} <span aria-hidden="true">&#8599;</span>
          </button>
        </div>
      </div>
    </header>
  );
}

