/**
 * Divisória — linhas tracejadas com faixa canelada marrom no meio.
 */
const EdgeLace = ({ className = "" }: { className?: string }) => {
  return (
    <div
      className={`flex w-full flex-col gap-2.5 py-4 ${className}`}
      role="presentation"
      aria-hidden="true"
    >
      <div className="h-px w-full border-t border-dashed border-aloewood/40" />
      <div className="towel-rib-band-brown h-3 w-full border-y border-aloewood/25 sm:h-3.5" />
      <div className="h-px w-full border-t border-dashed border-aloewood/40" />
    </div>
  );
};

export default EdgeLace;
