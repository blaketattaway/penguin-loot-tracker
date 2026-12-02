import { SVGProps } from "react";

interface HallowsEndPumpkinProps extends SVGProps<SVGSVGElement> {
  /** A carved, candle-lit face. Off = a plain pumpkin sitting in the dark. */
  lit?: boolean;
}

/**
 * A jack-o'-lantern in the Hallow's End orange. Three lobes, a green stem and,
 * when lit, a face in the app's gold so it belongs to the palette instead of
 * glowing a foreign yellow. Decorative only.
 */
const HallowsEndPumpkin = ({ lit = true, ...props }: HallowsEndPumpkinProps) => (
  <svg viewBox="0 0 48 44" aria-hidden="true" focusable="false" {...props}>
    <rect x="21" y="4" width="6" height="10" rx="2" fill="#5a8a2a" />
    <ellipse cx="24" cy="26" rx="21" ry="16" fill="#d9661a" />
    <ellipse cx="13" cy="26" rx="8" ry="15" fill="#e8741e" />
    <ellipse cx="35" cy="26" rx="8" ry="15" fill="#e8741e" />
    <ellipse cx="24" cy="26" rx="7" ry="15.5" fill="#f08a2e" opacity="0.7" />
    {lit && (
      <path
        d="M13 21l5 6H8zM35 21l5 6H30zM14 31q10 7 20 0l-2 5q-8 4-16 0z"
        fill="#ffc738"
      />
    )}
  </svg>
);

export default HallowsEndPumpkin;
