import { Fragment } from "react";
import { MARQUEE_ITEMS } from "../data/portfolioData";

export default function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="sv-marquee" aria-label="Software engineering specialties">
      <div className="sv-marquee-track">
        {[0, 1].map((pass) => (
          <div className="sv-marquee-group" key={pass} aria-hidden={pass === 1}>
            {repeated.map((item, idx) => (
              <Fragment key={`${pass}-${idx}`}>
                <span className={`sv-marquee-word ${item.muted ? "is-muted" : ""}`}>
                  {item.text}
                </span>
                <span className="sv-marquee-dot" aria-hidden="true" />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

