import { useEffect, useRef, useState } from "react";
import { Monitor, Moon, RotateCcw, Sun, TriangleAlert } from "lucide-react";

import SectionHeading from "@/components/common/SectionHeading";
import { useTheme } from "@/contexts/ThemeProvider";
import { clearHistory } from "@/lib/history";
import { cn } from "@/lib/utils";

const THEMES = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
];

function ThemeSetting() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="p-4">
      <p id="theme-label" className="text-sm font-medium">
        Appearance
      </p>
      <div
        role="radiogroup"
        aria-labelledby="theme-label"
        className="mt-2.5 grid grid-cols-3 gap-1 rounded-xl bg-muted p-1"
      >
        {THEMES.map(({ id, label, icon: Icon }) => {
          const active = theme === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTheme(id)}
              className={cn(
                "flex h-11 items-center justify-center gap-1.5 rounded-lg text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                active
                  ? "bg-background text-foreground shadow-sm dark:bg-input/50"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ResetSetting({ roundCount }) {
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);
  const cancelRef = useRef(null);
  const resetRef = useRef(null);
  const statusRef = useRef(null);
  const wasConfirming = useRef(false);

  // Move focus into the confirm panel when it opens, and back when it closes.
  // After a confirmed delete the Reset button is disabled (nothing left to
  // delete), so focus goes to the status line that says progress was cleared.
  useEffect(() => {
    if (confirming) cancelRef.current?.focus();
    else if (wasConfirming.current) {
      const reset = resetRef.current;
      if (reset && !reset.disabled) reset.focus();
      else statusRef.current?.focus();
    }
    wasConfirming.current = confirming;
  }, [confirming]);

  const hasData = roundCount > 0;

  return (
    <div className="p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium">Reset progress</p>
          <p
            ref={statusRef}
            tabIndex={-1}
            className="text-xs text-muted-foreground outline-none"
            role="status"
          >
            {cleared && !hasData
              ? "Progress cleared."
              : hasData
                ? `Deletes ${roundCount} saved ${roundCount === 1 ? "round" : "rounds"}, bests and badges.`
                : "Nothing saved yet."}
          </p>
        </div>
        {!confirming && (
          <button
            ref={resetRef}
            type="button"
            onClick={() => {
              setCleared(false);
              setConfirming(true);
            }}
            disabled={!hasData}
            className="flex h-11 shrink-0 items-center gap-1.5 rounded-lg border border-destructive/30 px-3 text-sm font-medium text-destructive transition-colors outline-none hover:bg-destructive/10 focus-visible:ring-3 focus-visible:ring-destructive/30 disabled:pointer-events-none disabled:opacity-40"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      {confirming && (
        <div
          role="alertdialog"
          aria-labelledby="reset-confirm-title"
          aria-describedby="reset-confirm-desc"
          className="mt-3 rounded-xl border border-destructive/30 bg-destructive/5 p-3 dark:bg-destructive/10"
          onKeyDown={(e) => {
            if (e.key === "Escape") setConfirming(false);
          }}
        >
          <p
            id="reset-confirm-title"
            className="flex items-center gap-2 text-sm font-semibold text-destructive"
          >
            <TriangleAlert className="h-4 w-4" aria-hidden="true" />
            Delete all progress?
          </p>
          <p id="reset-confirm-desc" className="mt-1 text-xs text-muted-foreground">
            Your round history, best scores, streaks and badges will be removed
            from this device. Your name, avatar and daily goal are kept. This
            can&apos;t be undone.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              ref={cancelRef}
              type="button"
              onClick={() => setConfirming(false)}
              className="h-11 rounded-lg border bg-background text-sm font-medium outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                clearHistory();
                setCleared(true);
                setConfirming(false);
              }}
              className="h-11 rounded-lg bg-destructive text-sm font-semibold text-white outline-none hover:bg-destructive/90 focus-visible:ring-3 focus-visible:ring-destructive/40 dark:bg-destructive/60 dark:hover:bg-destructive/70"
            >
              Yes, delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Theme picker plus "Reset progress" with an inline confirm step.
export default function SettingsCard({ roundCount }) {
  return (
    <section aria-labelledby="settings-title">
      <SectionHeading id="settings-title" title="Settings" />
      <div className="divide-y rounded-2xl border bg-card text-card-foreground">
        <ThemeSetting />
        <ResetSetting roundCount={roundCount} />
      </div>
    </section>
  );
}
