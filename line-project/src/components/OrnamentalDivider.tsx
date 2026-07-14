type DividerProps = {
  className?: string;
  variant?: "heart" | "mark" | "dots";
};

const HeartMark = () => (
  <svg viewBox="0 0 20 18" className="h-3.5 w-3.5" aria-hidden="true">
    <path
      d="M10 16S2.5 10.8 2.5 6.2A3.8 3.8 0 0 1 10 4.2a3.8 3.8 0 0 1 7.5 2C17.5 10.8 10 16 10 16z"
      fill="currentColor"
    />
  </svg>
);

const LoopMark = () => (
  <svg viewBox="0 0 28 28" className="h-5 w-5" aria-hidden="true">
    <path
      d="M8 20c0-6 3.5-10 7-10s5 2.5 5 5-2 4.5-4.5 4.5c-1.5 0-2.5-1-2.5-2.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M16 9l2.5-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const OrnamentalDivider = ({
  className = "",
  variant = "heart",
}: DividerProps) => {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-aloewood/55 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-16 border-t border-dashed border-current sm:w-24" />
      {variant === "dots" ? (
        <span className="flex gap-1.5">
          <span className="h-1 w-1 rounded-full bg-current" />
          <span className="h-1 w-1 rounded-full bg-current" />
          <span className="h-1 w-1 rounded-full bg-current" />
        </span>
      ) : variant === "mark" ? (
        <LoopMark />
      ) : (
        <HeartMark />
      )}
      <span className="h-px w-16 border-t border-dashed border-current sm:w-24" />
    </div>
  );
};

export default OrnamentalDivider;
