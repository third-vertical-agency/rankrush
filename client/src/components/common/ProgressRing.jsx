import { cn } from "@/lib/utils";

// Circular progress indicator. `value` is 0-1. The ring takes its colour from
// the text colour (`className`, e.g. "text-emerald-500"); `children` render in
// the centre.
export default function ProgressRing({
  value = 0,
  size = 64,
  stroke = 6,
  className,
  children,
}) {
  const clamped = Math.min(1, Math.max(0, Number(value) || 0));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      className={cn("relative shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className="stroke-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - clamped)}
          className={cn(
            "stroke-current transition-[stroke-dashoffset] duration-500 ease-out",
            clamped === 0 && "opacity-0",
          )}
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex items-center justify-center text-foreground">
          {children}
        </div>
      )}
    </div>
  );
}
