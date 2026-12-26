/**
 * Consistent section header: numbered eyebrow, balanced headline and optional
 * description + right-aligned action slot.
 */
export default function SectionHeading({
  index,
  label,
  title,
  description,
  dark = false,
  action = null,
  className = "",
}) {
  return (
    <div
      className={`flex flex-col gap-6 ${
        action ? "lg:flex-row lg:items-end lg:justify-between" : ""
      } ${className}`.trim()}
    >
      <div className="max-w-3xl">
        <p className={`eyebrow ${dark ? "!text-paper/55" : ""}`}>
          <span className={dark ? "text-accent" : "text-accent-deep"}>{index}</span>
          <span className="h-px w-6 bg-current opacity-40" aria-hidden="true" />
          {label}
        </p>
        <h2
          className={`mt-4 text-[2.35rem] font-bold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[3.75rem] ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-5 max-w-[600px] text-[15.5px] leading-relaxed sm:text-base ${
              dark ? "text-paper/60" : "text-muted"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
