import { Check, Lock } from "lucide-react";

import SectionHeading from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";

function Badge({ badge }) {
  const { icon: Icon, title, hint, unlocked, current, target, toneClass } = badge;
  const showProgress = !unlocked && target > 1;

  return (
    <li
      className={cn(
        "flex flex-col rounded-xl border p-3",
        unlocked ? "bg-card" : "border-dashed bg-muted/40",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl",
            unlocked ? toneClass : "bg-muted text-muted-foreground/70",
          )}
        >
          <Icon className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
        </span>
        {unlocked ? (
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
          </span>
        ) : (
          <Lock className="h-4 w-4 text-muted-foreground/70" aria-hidden="true" />
        )}
      </div>

      <p
        className={cn(
          "mt-2.5 text-sm font-semibold",
          !unlocked && "text-muted-foreground",
        )}
      >
        {title}
        <span className="sr-only">{unlocked ? " (unlocked)" : " (locked)"}</span>
      </p>
      <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{hint}</p>

      {showProgress && (
        <div className="mt-auto pt-2.5">
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-muted-foreground/50"
              style={{ width: `${Math.round((current / target) * 100)}%` }}
            />
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground tabular-nums">
            {current} / {target}
          </p>
        </div>
      )}
    </li>
  );
}

// Grid of badges from getAchievements(); unlocked first, locked ones muted with how to unlock.
export default function AchievementList({ achievements }) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const ordered = [
    ...achievements.filter((a) => a.unlocked),
    ...achievements.filter((a) => !a.unlocked),
  ];

  return (
    <section aria-labelledby="achievements-title">
      <SectionHeading
        id="achievements-title"
        title="Achievements"
        count={
          <>
            {unlockedCount}/{achievements.length}
            <span className="sr-only"> unlocked</span>
          </>
        }
      />
      <ul className="grid grid-cols-2 gap-2.5">
        {ordered.map((badge) => (
          <Badge key={badge.id} badge={badge} />
        ))}
      </ul>
    </section>
  );
}
