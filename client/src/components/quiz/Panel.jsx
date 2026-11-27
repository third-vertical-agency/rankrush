import { cn } from "@/lib/utils";

// Card with an optional header row (title on the left, small accent tag on the right).
export default function Panel({ title, tag, className, children }) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm",
        className,
      )}
    >
      {(title || tag) && (
        <div className="flex min-h-12 items-center justify-between gap-3 border-b px-4 py-2">
          <div className="min-w-0 font-semibold">{title}</div>
          {tag && (
            <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              {tag}
            </span>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

// Dark backdrop for maps and diagrams (their artwork is drawn for a dark canvas,
// so it stays dark in both themes).
export function VisualCanvas({ className, children }) {
  return (
    <div className={cn("w-full bg-slate-950 p-2", className)}>{children}</div>
  );
}
