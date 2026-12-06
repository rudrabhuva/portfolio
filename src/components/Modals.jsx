import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { COLLECTIONS } from "../data/portfolioData";

export function BookingModal({ isOpen, initialCollection, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    collection: initialCollection || COLLECTIONS[1].title,
    date: "",
    message: "",
  });
  const [status, setStatus] = useState({ loading: false, error: "", success: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: "", success: "" });

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          collection: initialCollection || form.collection,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit inquiry.");
      }
      setStatus({
        loading: false,
        error: "",
        success: `Inquiry ${data.inquiry.id} received. I will reply within 24 hours.`,
      });
      setForm({
        name: "",
        email: "",
        collection: COLLECTIONS[1].title,
        date: "",
        message: "",
      });
    } catch (err) {
      setStatus({
        loading: false,
        error: err.message || "Network error. Please verify the Node.js server is running.",
        success: "",
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="sv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="sv-modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sv-modal-head">
              <div>
                <p className="sv-eyebrow" style={{ marginBottom: 6 }}>
                  AVAILABLE 2026
                </p>
                <h3 className="sv-modal-title">Start a project.</h3>
              </div>
              <button
                type="button"
                className="sv-modal-close"
                data-af
                onClick={onClose}
                aria-label="Close booking dialog"
              >
                &times;
              </button>
            </div>

            {status.success ? (
              <div style={{ padding: "12px 0 8px" }}>
                <p className="sv-section-desc" style={{ color: "var(--sv-paper-0)", marginBottom: 22 }}>
                  {status.success}
                </p>
                <button
                  type="button"
                  className="sv-pill sv-pill--ivory"
                  data-af
                  onClick={() => {
                    setStatus({ loading: false, error: "", success: "" });
                    onClose();
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <form className="sv-form" onSubmit={handleSubmit}>
                <div className="sv-form-row">
                  <input
                    className="sv-input"
                    type="text"
                    placeholder="Your name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    className="sv-input"
                    type="email"
                    placeholder="Email address"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="sv-form-row">
                  <select
                    className="sv-input"
                    value={initialCollection || form.collection}
                    onChange={(e) => setForm({ ...form, collection: e.target.value })}
                  >
                    {COLLECTIONS.map((c) => (
                      <option key={c.title} value={c.title}>
                        {c.title} ({c.price})
                      </option>
                    ))}
                    <option value="Custom Architecture Scope">Custom Architecture Scope</option>
                  </select>
                  <input
                    className="sv-input"
                    type="text"
                    placeholder="Preferred month / dates"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>

                <textarea
                  className="sv-input sv-textarea"
                  placeholder="Tell me about the project, location, and timeline..."
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />

                {status.error && (
                  <p style={{ color: "var(--sv-accent)", fontSize: 13 }}>
                    {status.error}
                  </p>
                )}

                <button
                  type="submit"
                  className="sv-pill sv-pill--ivory"
                  data-af
                  disabled={status.loading}
                >
                  {status.loading ? "Sending..." : "Send inquiry"} &#8599;
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function DetailModal({ item, kind, onClose, onBook }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="sv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="sv-modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sv-modal-head">
              <div>
                <p className="sv-eyebrow" style={{ marginBottom: 6 }}>
                  {kind === "work"
                    ? `${item.category} · ${item.location}`
                    : `${item.category} · ${item.date}`}
                </p>
                <h3 className="sv-modal-title">{item.title}</h3>
              </div>
              <button
                type="button"
                className="sv-modal-close"
                data-af
                onClick={onClose}
                aria-label="Close detail dialog"
              >
                &times;
              </button>
            </div>

            {item.image && (
              <img src={item.image} alt={item.title} className="sv-modal-img" />
            )}

            <p className="sv-section-desc" style={{ marginBottom: 22 }}>
              {item.body || item.description}
            </p>

            {item.stack && (
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  color: "var(--sv-paper-dim)",
                  marginBottom: 22,
                }}
              >
                {item.stack} &middot; {item.year}
              </p>
            )}

            <button
              type="button"
              className="sv-pill sv-pill--ivory"
              data-af
              onClick={() => {
                onClose();
                onBook(item.title);
              }}
            >
              Build something similar &#8599;
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

