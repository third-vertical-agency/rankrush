import { cn } from "@/lib/utils";

// Card wrapper for a stats chart: title, optional headline value (+ caption),
// a live readout line for the selected point, then the chart body.
export default function ChartCard({
  title,
  description,
  headline,
  headlineLabel,
  readout,
  className,
  children,
  titleId,
}) {
  return (
    <section
      aria-labelledby={titleId}
      className={cn("rounded-2xl border bg-card p-4", className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={titleId} className="text-sm font-semibold">
            {title}
          </h2>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        {headline !== undefined && headline !== null && (
          <div className="shrink-0 text-right">
            <p className="text-xl font-bold leading-none tabular-nums">
              {headline}
            </p>
            {headlineLabel && (
              <p className="mt-1 text-[11px] text-muted-foreground">
                {headlineLabel}
              </p>
            )}
          </div>
        )}
      </div>

      {readout && (
        <p
          aria-hidden="true"
          className="mt-3 min-h-5 truncate text-xs text-muted-foreground tabular-nums"
        >
          {readout}
        </p>
      )}

      <div className="mt-2">{children}</div>
    </section>
  );
}
