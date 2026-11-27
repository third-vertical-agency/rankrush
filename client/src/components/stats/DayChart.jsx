import { cn } from "@/lib/utils";
import { dayKey } from "@/lib/history";

import { parseDayKey } from "./format";

// Shared frame for the per-day charts: y-axis ticks, a muted grid, one tappable
// column per day (hover / focus / tap selects it), and day-of-month labels.
// `ticks`: [{ at: 0-100 (percent from bottom), label }].
// `renderColumn(day, index, isSelected)` draws the mark inside each column.
// `overlay` is drawn across the plot area beneath the column marks (e.g. an SVG line).
export default function DayChart({
  days,
  selected,
  onSelect,
  now,
  ticks,
  label,
  ariaLabelFor,
  renderColumn,
  overlay,
}) {
  const todayKey = dayKey(now);

  // Columns are narrow on a phone (about 18px for 14 days), so pointer input
  // picks the day from the x position across the whole plot: tapping anywhere
  // near a column, or sliding a finger along the chart, selects it. The
  // per-day buttons stay for keyboard and screen-reader users.
  const pickFromPointer = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || days.length === 0) return;
    const ratio = (event.clientX - rect.left) / rect.width;
    const index = Math.min(
      days.length - 1,
      Math.max(0, Math.floor(ratio * days.length)),
    );
    if (index !== selected) onSelect(index);
  };

  return (
    <div className="flex gap-2">
      <div
        aria-hidden="true"
        className="relative h-32 w-8 shrink-0 text-right text-[10px] leading-none text-muted-foreground tabular-nums"
      >
        {ticks.map((t) => (
          <span
            key={t.at}
            className="absolute right-0 translate-y-1/2"
            style={{ bottom: `${t.at}%` }}
          >
            {t.label}
          </span>
        ))}
      </div>

      <div className="min-w-0 flex-1">
        <div className="relative h-32">
          {selected >= 0 && selected < days.length && (
            <div
              aria-hidden="true"
              className="absolute inset-y-0 rounded-md bg-muted"
              style={{
                left: `${(selected / days.length) * 100}%`,
                width: `${100 / days.length}%`,
              }}
            />
          )}

          {ticks.map((t) => (
            <div
              key={t.at}
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 border-t",
                t.at === 0 ? "border-border" : "border-dashed border-border/70",
              )}
              style={{ bottom: `${t.at}%` }}
            />
          ))}

          {overlay}

          <div
            role="group"
            aria-label={label}
            className="relative flex h-full touch-pan-y"
            onPointerDown={pickFromPointer}
            onPointerMove={(event) => {
              if (event.pointerType === "mouse" || event.buttons)
                pickFromPointer(event);
            }}
          >
            {days.map((day, i) => {
              const isSelected = i === selected;
              return (
                <button
                  key={day.date}
                  type="button"
                  aria-label={ariaLabelFor(day)}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(i)}
                  onFocus={() => onSelect(i)}
                  className={cn(
                    "relative h-full min-w-0 flex-1 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                  )}
                >
                  {renderColumn(day, i, isSelected)}
                </button>
              );
            })}
          </div>
        </div>

        <div aria-hidden="true" className="mt-1.5 flex">
          {days.map((day) => {
            const isToday = day.date === todayKey;
            return (
              <span
                key={day.date}
                className={cn(
                  "min-w-0 flex-1 text-center text-[10px] tabular-nums",
                  isToday
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground",
                )}
              >
                {parseDayKey(day.date).getDate()}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
