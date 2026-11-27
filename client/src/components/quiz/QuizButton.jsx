import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-cyan-500 text-slate-950 shadow-sm hover:bg-cyan-400 focus-visible:ring-cyan-500/50",
  outline: "border bg-card text-foreground hover:bg-muted",
  soft: "border border-cyan-500/40 bg-cyan-500/10 text-cyan-700 hover:bg-cyan-500/15 dark:text-cyan-300",
};

// Full-width, 48px-tall action button used across the explorer games.
// `variant`: "primary" | "outline" | "soft". Other props go to the <button>.
export default function QuizButton({
  variant = "primary",
  type = "button",
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-40",
        VARIANTS[variant] ?? VARIANTS.primary,
        className,
      )}
      {...props}
    />
  );
}
