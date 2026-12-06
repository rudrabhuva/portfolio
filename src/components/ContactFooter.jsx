import { useEffect, useState } from "react";
import { SITE_META } from "../data/portfolioData";
import BrandName from "./BrandName";

function useMumbaiTime() {
  const formatTime = () =>
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());

  const [time, setTime] = useState(formatTime);

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 30000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function ContactFooter({ onNavigate, onBook }) {
  const [copied, setCopied] = useState(false);
  const localTime = useMumbaiTime();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="sv-section"
        style={{ borderTop: "1px solid var(--sv-hairline)" }}
      >
        <div className="sv-container sv-contact-grid">
          <div>
            <p className="sv-eyebrow">(06) CONTACT</p>
            <h2 className="sv-heading-xl">
              LET&rsquo;S WORK
              <br />
              <em>TOGETHER</em>
              <span style={{ color: "var(--sv-paper-0)" }}>.</span>
            </h2>

            <button
              type="button"
              className="sv-circle-cta"
              data-af
              data-af-pad="12"
              onClick={() => onBook()}
            >
              <span style={{ fontSize: 20 }}>&#8599;</span>
              <span>
                Start a<br />
                project
              </span>
            </button>
          </div>

          <div className="sv-contact-list">
            <div className="sv-contact-row">
              <div>
                <div className="sv-contact-label">EMAIL</div>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="sv-contact-val"
                  data-af
                >
                  {SITE_META.email}
                </a>
              </div>
              <div className="sv-contact-right">
                <button
                  type="button"
                  className="sv-copy-btn"
                  data-af
                  onClick={copyEmail}
                >
                  {copied ? "COPIED" : "COPY"}
                </button>
                <span className="sv-red-arrow" aria-hidden="true">
                  &#8599;
                </span>
              </div>
            </div>

            <div className="sv-contact-row">
              <div>
                <div className="sv-contact-label">PHONE</div>
                <span className="sv-contact-val">{SITE_META.phone}</span>
              </div>
              <span className="sv-red-arrow" aria-hidden="true">
                &#8599;
              </span>
            </div>

            <div className="sv-contact-row">
              <div>
                <div className="sv-contact-label">LOCATION</div>
                <span className="sv-contact-val">{SITE_META.studioAddress}</span>
              </div>
              <span className="sv-red-arrow" aria-hidden="true">
                &#8599;
              </span>
            </div>

            <div className="sv-contact-row">
              <div>
                <div className="sv-contact-label">GITHUB</div>
                <span className="sv-contact-val">{SITE_META.github}</span>
              </div>
              <span className="sv-red-arrow" aria-hidden="true">
                &#8599;
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="sv-footer">
        <div className="sv-container">
          <div className="sv-footer-top">
            <div>
              <div className="sv-brand-title" style={{ fontSize: 28 }}>
                <BrandName />
              </div>
              <p className="sv-footer-desc">
                Full-stack software developer in Mumbai. Building fast, reliable
                web products and APIs worldwide.
              </p>
              <div className="sv-footer-status">
                <span className="sv-footer-status-row">
                  <span className="sv-pulse-dot" />
                  AVAILABLE FOR FREELANCE &amp; FULL-STACK ROLES
                </span>
                <span className="sv-footer-status-row">
                  <span className="sv-pulse-dot" />
                  MUMBAI &mdash; {localTime} IST
                </span>
              </div>
            </div>

            <div>
              <div className="sv-footer-col-title">PAGES</div>
              <ul className="sv-footer-links">
                <li>
                  <button
                    type="button"
                    className="sv-footer-link"
                    data-af
                    onClick={() => onNavigate("#work")}
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="sv-footer-link"
                    data-af
                    onClick={() => onNavigate("#about")}
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="sv-footer-link"
                    data-af
                    onClick={() => onNavigate("#contact")}
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="sv-footer-col-title">CAPABILITIES</div>
              <ul className="sv-footer-links">
                <li>
                  <button
                    type="button"
                    className="sv-footer-link"
                    data-af
                    onClick={() => onNavigate("#work")}
                  >
                    Case studies
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="sv-footer-link"
                    data-af
                    onClick={() => onNavigate("#disciplines")}
                  >
                    Tech stack
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="sv-footer-link"
                    data-af
                    onClick={() => onNavigate("#process")}
                  >
                    Build process
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <div className="sv-footer-col-title">ELSEWHERE</div>
              <ul className="sv-footer-links">
                <li>
                  <a href="#contact" className="sv-footer-link" data-af>
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="#contact" className="sv-footer-link" data-af>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#contact" className="sv-footer-link" data-af>
                    X / Twitter
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="sv-footer-link"
                    data-af
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="sv-subfooter">
            <span>&copy; 2026 {SITE_META.name} &middot; BUILT WITH REACT &amp; NODE.JS</span>
            <div className="sv-subfooter-legal">
              <span>Privacy &amp; Policy</span>
              <span>Terms &amp; Conditions</span>
            </div>
            <button
              type="button"
              className="sv-scroll-btn"
              data-af
              onClick={() => onNavigate("#hero")}
            >
              BACK TO TOP &uarr;
            </button>
          </div>
        </div>

        <div className="sv-footer-watermark" aria-hidden="true">
          <BrandName />
        </div>
      </footer>
    </>
  );
}

