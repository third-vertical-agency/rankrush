import ChartCard from "./ChartCard";
import DayChart from "./DayChart";
import { dayLabel, percent, plural } from "./format";

// Rounds played per day, as thin bars anchored to the baseline.
export default function ActivityChart({ days, selected, onSelect, now }) {
  const max = Math.max(0, ...days.map((d) => d.rounds));
  const top = Math.max(2, Math.ceil(max / 2) * 2); // even, so the mid tick is a whole number
  const totalRounds = days.reduce((sum, d) => sum + d.rounds, 0);
  const activeDays = days.filter((d) => d.rounds > 0).length;

  const describe = (day) => {
    const acc = percent(day.correct, day.total);
    return day.rounds
      ? `${dayLabel(day.date, now)}: ${plural(day.rounds, "round")}${acc !== null ? `, ${acc}% correct` : ""}`
      : `${dayLabel(day.date, now)}: no rounds`;
  };

  const current = days[selected];

  return (
    <ChartCard
      titleId="stats-activity"
      title="Activity"
      description={`Rounds per day · ${plural(activeDays, "active day")} of ${days.length}`}
      headline={totalRounds}
      headlineLabel={totalRounds === 1 ? "round" : "rounds"}
      readout={current ? describe(current) : " "}
    >
      <DayChart
        days={days}
        selected={selected}
        onSelect={onSelect}
        now={now}
        label={`Rounds per day, last ${days.length} days`}
        ariaLabelFor={describe}
        ticks={[
          { at: 0, label: "0" },
          { at: 50, label: String(top / 2) },
          { at: 100, label: String(top) },
        ]}
        renderColumn={(day) => (
          <span className="absolute inset-x-0 bottom-0 flex h-full items-end justify-center px-[3px]">
            {day.rounds > 0 ? (
              <span
                className="block w-full max-w-4 rounded-t-[4px] bg-cyan-600 dark:bg-cyan-400"
                style={{ height: `${(day.rounds / top) * 100}%` }}
              />
            ) : (
              <span className="block h-0.5 w-full max-w-4 rounded-full bg-muted-foreground/25" />
            )}
          </span>
        )}
      />
    </ChartCard>
  );
}
