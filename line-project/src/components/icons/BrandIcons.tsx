type IconProps = {
  className?: string;
};

const iconDefaults = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export const IconYarn = ({ className = "h-10 w-10" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...iconDefaults}>
    <circle cx="22" cy="26" r="12" />
    <path d="M12 22c4 2 8 2 12 0s8-2 12 0" />
    <path d="M14 30c5 1 10 1 16 0" />
    <path d="M32 18c4-6 8-8 10-8" />
    <path d="M34 14l4-6" />
  </svg>
);

export const IconHeart = ({ className = "h-10 w-10" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...iconDefaults}>
    <path d="M24 38s-12-7.5-12-16a7 7 0 0 1 12-4 7 7 0 0 1 12 4c0 8.5-12 16-12 16z" />
  </svg>
);

export const IconSpark = ({ className = "h-10 w-10" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...iconDefaults}>
    <path d="M24 8l2.2 8.2L34 18l-7 4.2L24 30l-3-7.8L14 18l7.8-1.8L24 8z" />
    <path d="M36 28l1.2 4.2L41 33l-3.5 2.1L36 40l-1.5-4.9L31 33l4.2-0.8L36 28z" />
    <path d="M12 30l1 3.2L16 34l-2.8 1.5L12 39l-1.2-3.5L8 34l3.2-.8L12 30z" />
  </svg>
);

export const IconHook = ({ className = "h-10 w-10" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...iconDefaults}>
    <path d="M16 36c0-10 6-16 12-16s8 4 8 8-3 7-7 7c-2.5 0-4-1.5-4-3.5" />
    <path d="M28 12l4-6" />
    <circle cx="33.5" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
  </svg>
);

export const IconFlower = ({ className = "h-10 w-10" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...iconDefaults}>
    <circle cx="24" cy="24" r="3.5" />
    <path d="M24 10c3 4 3 8 0 12-3-4-3-8 0-12z" />
    <path d="M24 26c3 4 3 8 0 12-3-4-3-8 0-12z" />
    <path d="M10 24c4-3 8-3 12 0-4 3-8 3-12 0z" />
    <path d="M26 24c4-3 8-3 12 0-4 3-8 3-12 0z" />
  </svg>
);

export const IconQuote = ({ className = "h-10 w-10" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...iconDefaults}>
    <path d="M14 18h8v10a6 6 0 0 1-6 6h-1" />
    <path d="M28 18h8v10a6 6 0 0 1-6 6h-1" />
  </svg>
);

export const IconScissors = ({ className = "h-10 w-10" }: IconProps) => (
  <svg viewBox="0 0 48 48" className={className} {...iconDefaults}>
    <circle cx="14" cy="14" r="4" />
    <circle cx="14" cy="34" r="4" />
    <path d="M17.5 16.5L34 32" />
    <path d="M17.5 31.5L34 16" />
    <path d="M34 16l6-2" />
    <path d="M34 32l6 2" />
  </svg>
);

export const IconArrow = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...iconDefaults}>
    <path d="M5 12h12" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);
