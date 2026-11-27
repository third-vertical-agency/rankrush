import { Flame } from "lucide-react";

import { cn } from "@/lib/utils";

// Pill showing the current day streak. Muted when the streak is 0.
export default function StreakBadge({ days = 0, className }) {
  const active = days > 0;
  const text = `${days}-day streak`;
  return (
    <div
      role="img"
      aria-label={text}
      title={text}
      className={cn(
        "flex h-11 items-center gap-1.5 rounded-full border px-3.5",
        active
          ? "border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400"
          : "bg-card text-muted-foreground",
        className,
      )}
    >
      <Flame
        aria-hidden="true"
        className={cn("size-5", active && "fill-current")}
        strokeWidth={2.25}
      />
      <span className="text-base font-bold tabular-nums leading-none">
        {days}
      </span>
    </div>
  );
}
