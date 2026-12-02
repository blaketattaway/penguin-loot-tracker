import { SVGProps } from "react";

/**
 * Rabbit ears for Noblegarden: two tilted ears with a pink inner, nothing else,
 * so they read as a headband on the penguin and not as a second character.
 */
const NoblegardenEars = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 56" aria-hidden="true" focusable="false" {...props}>
    <g transform="rotate(-12 20 30)">
      <ellipse cx="20" cy="30" rx="9" ry="24" fill="#f3ecff" />
      <ellipse cx="20" cy="32" rx="4.5" ry="17" fill="#f7b6c9" />
    </g>
    <g transform="rotate(12 44 30)">
      <ellipse cx="44" cy="30" rx="9" ry="24" fill="#f3ecff" />
      <ellipse cx="44" cy="32" rx="4.5" ry="17" fill="#f7b6c9" />
    </g>
  </svg>
);

export default NoblegardenEars;
