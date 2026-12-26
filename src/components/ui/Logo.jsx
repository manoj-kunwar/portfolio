/** Monogram + name lockup used in the header and footer. */
export default function Logo({ className = "", markOnly = false, nameClassName = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-accent text-ink shadow-[0_6px_18px_-6px_rgba(201,242,77,0.75)]">
        <svg viewBox="0 0 100 100" className="h-[19px] w-[19px]" aria-hidden="true">
          <path
            d="M24 74V31l26 28 26-28v43"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!markOnly && (
        <span
          className={`text-[17px] font-bold tracking-[-0.025em] ${
            nameClassName || "text-paper"
          }`}
        >
          Manoj Kunwar
        </span>
      )}
    </span>
  );
}
