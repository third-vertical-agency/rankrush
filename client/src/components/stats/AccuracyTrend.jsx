import ChartCard from "./ChartCard";
import DayChart from "./DayChart";
import { dayLabel, percent } from "./format";

// Daily accuracy (0-100%) as a 2px line with markers. Days with no rounds have
// no point; a dashed segment bridges the gap between played days.
export default function AccuracyTrend({ days, selected, onSelect, now }) {
  const n = days.length;
  const points = days
    .map((d, i) => ({ i, acc: percent(d.correct, d.total) }))
    .filter((p) => p.acc !== null);

  const solid = [];
  const dashed = [];
  for (let k = 1; k < points.length; k++) {
    const a = points[k - 1];
    const b = points[k];
    const seg = `M${((a.i + 0.5) / n) * 100} ${100 - a.acc}L${((b.i + 0.5) / n) * 100} ${100 - b.acc}`;
    (b.i === a.i + 1 ? solid : dashed).push(seg);
  }

  const totals = days.reduce(
    (acc, d) => ({ correct: acc.correct + d.correct, total: acc.total + d.total }),
    { correct: 0, total: 0 },
  );
  const overall = percent(totals.correct, totals.total);

  const describe = (day) => {
    const acc = percent(day.correct, day.total);
    return acc === null
      ? `${dayLabel(day.date, now)}: no answers`
      : `${dayLabel(day.date, now)}: ${acc}% correct (${day.correct} of ${day.total})`;
  };

  const current = days[selected];

  const overlay = (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible text-cyan-600 dark:text-cyan-400"
    >
      {dashed.length > 0 && (
        <path
          d={dashed.join("")}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeDasharray="3 4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {solid.length > 0 && (
        <path
          d={solid.join("")}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  );

  return (
    <ChartCard
      titleId="stats-accuracy"
      title="Accuracy trend"
      description="Share of answers correct each day"
      headline={overall === null ? "—" : `${overall}%`}
      headlineLabel={`last ${n} days`}
      readout={current ? describe(current) : " "}
    >
      <DayChart
        days={days}
        selected={selected}
        onSelect={onSelect}
        now={now}
        label={`Accuracy per day, last ${n} days`}
        ariaLabelFor={describe}
        ticks={[
          { at: 0, label: "0%" },
          { at: 50, label: "50%" },
          { at: 100, label: "100%" },
        ]}
        overlay={overlay}
        renderColumn={(day, i, isSelected) => {
          const acc = percent(day.correct, day.total);
          if (acc === null) return null;
          return (
            <span
              className={`absolute left-1/2 block -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-600 ring-2 ring-card dark:bg-cyan-400 ${isSelected ? "size-3" : "size-2"}`}
              style={{ bottom: `${acc}%` }}
            />
          );
        }}
      />
    </ChartCard>
  );
}
