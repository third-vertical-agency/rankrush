import { cn } from "@/lib/utils";

const SIZES = {
  sm: { box: "p-3", label: "text-[11px]", value: "mt-1 text-sm font-semibold" },
  // Sized so three tiles fit side by side on a 360px screen.
  md: {
    box: "p-3",
    label: "text-[11px] tracking-normal",
    value: "mt-1 text-xl font-bold leading-tight tabular-nums",
  },
};

// Label + value tile. `size`: "sm" (fact cards) | "md" (scores). `align`: "left" | "center".
export default function StatTile({
  label,
  value,
  size = "md",
  align = "left",
  className,
}) {
  const s = SIZES[size] ?? SIZES.md;
  return (
    <div
      className={cn(
        "min-w-0 rounded-xl bg-muted wrap-break-word",
        s.box,
        align === "center" && "text-center",
        className,
      )}
    >
      <p
        className={cn(
          "font-medium uppercase tracking-wide text-muted-foreground",
          s.label,
        )}
      >
        {label}
      </p>
      <p className={s.value}>{value}</p>
    </div>
  );
}
