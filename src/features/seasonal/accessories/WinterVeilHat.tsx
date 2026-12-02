import { SVGProps } from "react";

/**
 * Greatfather Winter's hat. Drawn flat with one shade and one highlight so it
 * reads at 26px on the navbar avatar and at 150px on the welcome mark alike.
 * Decorative only: it carries no meaning, so it is hidden from readers.
 */
const WinterVeilHat = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 52" aria-hidden="true" focusable="false" {...props}>
    <path d="M9 38C12 20 28 6 50 9 42 13 38 22 38 38Z" fill="#c62f2a" />
    <path
      d="M9 38C14 26 24 14 40 10 34 16 32 26 32 38Z"
      fill="#e24a44"
      opacity="0.55"
    />
    <rect x="4" y="35" width="40" height="11" rx="5.5" fill="#f6f1ea" />
    <rect
      x="4"
      y="35"
      width="40"
      height="4"
      rx="2"
      fill="#ffffff"
      opacity="0.7"
    />
    <circle cx="52" cy="9" r="6.5" fill="#f6f1ea" />
    <circle cx="50.5" cy="7.5" r="2.4" fill="#ffffff" opacity="0.85" />
  </svg>
);

export default WinterVeilHat;
