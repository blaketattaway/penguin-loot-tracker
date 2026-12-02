import { SVGProps } from "react";

/**
 * A bat silhouette for the Hallow's End sky. One path, dusk purple, so it is a
 * shape against the dark rather than a sticker on it.
 */
const HallowsEndBat = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 64 32" aria-hidden="true" focusable="false" {...props}>
    <path
      d="M32 10C28 2 20 2 16 8 10 4 2 8 0 16c6-2 10 0 12 4 4-2 8 0 10 6 4-6 8-6 10-4 2-2 6-2 10 4 2-6 6-8 10-6 2-4 6-6 12-4-2-8-10-12-16-8-4-6-12-6-16 2Z"
      fill="#4a3573"
    />
  </svg>
);

export default HallowsEndBat;
