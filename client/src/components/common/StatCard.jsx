import { cn } from "@/lib/utils";

const TONES = {
  cyan: "text-cyan-600 dark:text-cyan-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
  orange: "text-orange-600 dark:text-orange-400",
  amber: "text-amber-600 dark:text-amber-400",
  violet: "text-violet-600 dark:text-violet-400",
  muted: "text-muted-foreground",
};

// Card with an icon + label, a big value and an optional hint line.
// `tone` colours the icon: cyan | emerald | orange | amber | violet | muted.
export default function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  tone = "muted",
  className,
}) {
  return (
    <div className={cn("rounded-2xl border bg-card p-3.5", className)}>
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        {Icon && (
          <Icon
            aria-hidden="true"
            className={cn("size-4 shrink-0", TONES[tone] ?? TONES.muted)}
          />
        )}
        <span className="truncate">{label}</span>
      </p>
      <p className="mt-1.5 text-xl font-bold tabular-nums leading-tight">
        {value}
      </p>
      {hint && (
        <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
