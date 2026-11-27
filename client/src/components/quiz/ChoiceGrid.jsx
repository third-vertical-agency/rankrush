import { cn } from "@/lib/utils";

const COLUMNS = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
};

// Single-select grid of option cards (topics, game modes).
// items: [{ id, label, desc?, emoji?, disabled? }]; `columns`: 1 | 2 | 3 (3 uses a compact stacked card).
export default function ChoiceGrid({
  items,
  value,
  onChange,
  columns = 1,
  label,
}) {
  const compact = columns >= 3;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("grid gap-2", COLUMNS[columns] ?? COLUMNS[1])}
    >
      {items.map((item) => {
        const selected = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected}
            disabled={item.disabled}
            onClick={() => onChange(item.id)}
            className={cn(
              "min-h-12 rounded-xl border p-3 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-40",
              compact && "flex flex-col items-center gap-1 text-center",
              selected
                ? "border-cyan-500 bg-cyan-500/10 ring-1 ring-cyan-500"
                : "bg-background hover:border-foreground/30 hover:bg-muted/50",
            )}
          >
            {compact ? (
              <>
                {item.emoji && (
                  <span className="text-2xl leading-none">{item.emoji}</span>
                )}
                <span className="text-sm font-semibold leading-tight">
                  {item.label}
                </span>
              </>
            ) : (
              <span className="flex items-center gap-2 font-semibold">
                {item.emoji && <span>{item.emoji}</span>}
                {item.label}
              </span>
            )}
            {item.desc && (
              <span
                className={cn(
                  "block text-xs text-muted-foreground",
                  compact ? "leading-snug" : "mt-0.5",
                )}
              >
                {item.desc}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
