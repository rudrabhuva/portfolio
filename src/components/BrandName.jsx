import { motion } from "framer-motion";
import { SITE_META } from "../data/portfolioData";

/**
 * Custom sharp-cut geometric R glyph matching Antonio 700's exact
 * condensed proportions (unitsPerEm: 2048, sCapHeight: 1760, adv: 991).
 */
export function SharpCutR({ className = "" }) {
  return (
    <svg
      viewBox="0 0 991 1760"
      className={`sv-sharp-r ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* Main sharp-faceted stem & upper bowl with diagonal blade-cut waist */}
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M132 0 H746 L892 146 V674 L742 820 L400 960 V1760 H132 V0 Z M401 206 V702 L582 702 L627 654 V254 L582 206 H401 Z"
      />
      {/* Detached sharp-cut lower leg separated by a razor diagonal slice */}
      <path
        fill="currentColor"
        d="M520 992 L784 884 L895 996 V1760 H627 V1118 L520 992 Z"
      />
    </svg>
  );
}

/**
 * Custom sharp-cut geometric V glyph matching Antonio 700's exact
 * condensed proportions (unitsPerEm: 2048, sCapHeight: 1760, adv: 930).
 */
export function SharpCutV({ className = "" }) {
  return (
    <svg
      viewBox="0 0 930 1760"
      className={`sv-sharp-glyph sv-sharp-v ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {/* Left arm & base sliced cleanly on the right arm with bold gap */}
      <path
        fill="currentColor"
        d="M38 0 H293 L479 1355 H486 L531 944 L772 846 L642 1760 H311 L38 0 Z"
      />
      {/* Detached upper-right arm matching R's diagonal cut spacing */}
      <path
        fill="currentColor"
        d="M643 0 H893 L788 738 L543 836 L643 0 Z"
      />
    </svg>
  );
}

/**
 * Custom stroked A glyph for the final A of BHUVA, matching Antonio 700's
 * exact A geometry (adv: 927, sCapHeight: 1760) with Đ's 109-unit horizontal
 * bar crossing the right leg and protruding outside the right side.
 */
export function StrokedA({ className = "" }) {
  return (
    <svg
      viewBox="0 0 927 1760"
      className={`sv-sharp-glyph sv-stroked-a ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M28 1760 L279 0 H633 L900 1760 H650 L608 1446 H324 L286 1760 Z M350 1231 H580 L462 347 H458 Z"
      />
      <rect x="468" y="825" width="448" height="109" fill="currentColor" />
    </svg>
  );
}

function renderSpecialChar(char, idx, total) {
  if (char === "R" && idx > 0) return <SharpCutR />;
  if (char === "V") return <SharpCutV />;
  if (char === "A" && idx === total - 1) return <StrokedA />;
  if (char === " ") return "\u00A0";
  return char;
}

export default function BrandName({ animated = false, ready = true }) {
  const chars = Array.from(SITE_META.name);
  const total = chars.length;

  if (!animated) {
    return (
      <span className="sv-brand-inline" aria-label={SITE_META.name}>
        {chars.map((char, idx) =>
          (char === "R" && idx > 0) ||
          char === "V" ||
          (char === "A" && idx === total - 1) ? (
            <span key={`${char}-${idx}`} className="sv-brand-inline">
              {renderSpecialChar(char, idx, total)}
            </span>
          ) : (
            <span key={`${char}-${idx}`}>{renderSpecialChar(char, idx, total)}</span>
          )
        )}
      </span>
    );
  }

  return (
    <>
      {chars.map((char, idx) => (
        <motion.span
          key={`${char}-${idx}`}
          className="sv-hero-char"
          initial={{ y: "105%", opacity: 0 }}
          animate={ready ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
          transition={{
            duration: 0.78,
            delay: 0.05 + idx * 0.032,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {renderSpecialChar(char, idx, total)}
        </motion.span>
      ))}
    </>
  );
}
