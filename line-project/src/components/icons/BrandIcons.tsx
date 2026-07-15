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

export const IconSearch = ({ className = "h-4 w-4" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...iconDefaults}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16.2 16.2L21 21" />
  </svg>
);

export const IconInstagram = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0-2.16C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"
    />
  </svg>
);

export const IconWhatsApp = ({ className = "h-5 w-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
    />
  </svg>
);
