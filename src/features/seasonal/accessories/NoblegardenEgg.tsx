import { SVGProps } from "react";

type EggPattern = "stripes" | "dots" | "zigzag";

interface NoblegardenEggProps extends SVGProps<SVGSVGElement> {
  color?: string;
  pattern?: EggPattern;
}

/**
 * A painted Noblegarden egg. Colours come from the app's own palette (arcane,
 * gold) plus one pink, so a nest of them still looks like it belongs here.
 */
const NoblegardenEgg = ({
  color = "#bfa3ff",
  pattern = "stripes",
  ...props
}: NoblegardenEggProps) => (
  <svg viewBox="0 0 24 32" aria-hidden="true" focusable="false" {...props}>
    <path
      d="M12 1C19 1 23 12 23 20A11 11 0 0 1 1 20C1 12 5 1 12 1Z"
      fill={color}
    />
    {pattern === "stripes" && (
      <path
        d="M3 14Q12 9 21 14M3 20Q12 15 21 20"
        stroke="#ffffff"
        strokeWidth="2"
        fill="none"
        opacity="0.85"
      />
    )}
    {pattern === "dots" && (
      <g fill="#ffffff" opacity="0.85">
        <circle cx="8" cy="13" r="2.2" />
        <circle cx="15" cy="20" r="2.2" />
        <circle cx="9" cy="24" r="1.6" />
      </g>
    )}
    {pattern === "zigzag" && (
      <path
        d="M4 13l4 4 4-4 4 4 4-4"
        stroke="#1b1a18"
        strokeWidth="2"
        fill="none"
        opacity="0.55"
      />
    )}
  </svg>
);

export default NoblegardenEgg;
