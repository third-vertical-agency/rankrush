import { Check, X } from "lucide-react";

import { cn } from "@/lib/utils";

const STATES = {
  idle: "bg-background hover:border-cyan-500 hover:bg-cyan-500/5",
  correct:
    "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  wrong: "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300",
  dimmed: "bg-background text-muted-foreground opacity-60",
};

// One answer choice. `state`: "idle" | "correct" | "wrong" | "dimmed".
// `shortcut` shows the keyboard number on wider screens.
export default function OptionButton({
  state = "idle",
  shortcut,
  className,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={cn(
        "flex min-h-12 w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-default",
        STATES[state] ?? STATES.idle,
        className,
      )}
      {...props}
    >
      {shortcut != null && (
        <kbd className="hidden size-6 shrink-0 items-center justify-center rounded-md border font-sans text-xs text-muted-foreground sm:inline-flex">
          {shortcut}
        </kbd>
      )}
      <span className="min-w-0 flex-1 leading-snug">{children}</span>
      {state === "correct" && <Check className="size-4 shrink-0" />}
      {state === "wrong" && <X className="size-4 shrink-0" />}
    </button>
  );
}
