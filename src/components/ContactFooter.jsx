import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_META } from "../data/portfolioData";
import BrandName from "./BrandName";

function useSuratTime() {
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
  const localTime = useSuratTime();
  const footerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["40% end", "end end"],
  });

  const watermarkX = useTransform(scrollYProgress, [0, 1], [-140, 0]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [90, 0]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.2, 1], [0, 0.3, 1]);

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
      <section id="contact" className="sv-section sv-contact-section">
        <div className="sv-red-divider" aria-hidden="true" />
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
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  {copied ? "COPIED" : "COPY"}
                </button>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="sv-copy-btn"
                  aria-label="Send email via Gmail"
                  data-af
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  MAIL
                </a>
              </div>
            </div>

            <div className="sv-contact-row">
              <div>
                <div className="sv-contact-label">LINKEDIN</div>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sv-contact-val"
                  data-af
                >
                  {SITE_META.linkedin}
                </a>
              </div>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="sv-copy-btn"
                aria-label="Connect on LinkedIn"
                data-af
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                CONNECT
              </a>
            </div>

            <div className="sv-contact-row">
              <div>
                <div className="sv-contact-label">GITHUB</div>
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sv-contact-val"
                  data-af
                >
                  {SITE_META.github}
                </a>
              </div>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="sv-copy-btn"
                aria-label="Open GitHub profile"
                data-af
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                </svg>
                GITHUB
              </a>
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
          </div>
        </div>
        <div className="sv-red-divider sv-red-divider--up" aria-hidden="true" />
      </section>

      <footer ref={footerRef} className="sv-footer">
        <div className="sv-container">
          <div className="sv-footer-top">
            <div>
              <div className="sv-brand-title" style={{ fontSize: 28 }}>
                <BrandName />
              </div>
              <p className="sv-footer-desc">
                Full-stack software developer in Surat. Building fast, reliable
                web products and APIs worldwide.
              </p>
              <div className="sv-footer-status">
                <span className="sv-footer-status-row">
                  <span className="sv-pulse-dot" />
                  AVAILABLE FOR FREELANCE &amp; FULL-STACK ROLES
                </span>
                <span className="sv-footer-status-row">
                  <span className="sv-pulse-dot" />
                  SURAT &mdash; {localTime} IST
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
                  <a
                    href={SITE_META.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="sv-footer-link"
                    data-af
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_META.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="sv-footer-link"
                    data-af
                  >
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
          <motion.div
            className="sv-footer-watermark-inner"
            style={{
              x: watermarkX,
              y: watermarkY,
              opacity: watermarkOpacity,
            }}
          >
            <BrandName />
          </motion.div>
        </div>
      </footer>
    </>
  );
}

