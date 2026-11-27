import { useEffect, useRef, useState } from "react";
import { Check, Pencil, X } from "lucide-react";

import EmojiAvatar from "@/components/common/EmojiAvatar";
import { formatNumber } from "@/components/common/gameStats";
import AvatarPicker from "@/components/profile/AvatarPicker";
import { getLevel } from "@/components/profile/levels";
import StatTile from "@/components/quiz/StatTile";
import { NAME_MAX_LENGTH as NAME_LIMIT, updateProfile } from "@/lib/profile";
import { cn } from "@/lib/utils";

function NameField({ name }) {
  const [draft, setDraft] = useState(null); // null while not editing
  const editing = draft !== null;
  const doneRef = useRef(false); // set when Enter/Escape already closed the editor
  const editButtonRef = useRef(null);
  const restoreFocusRef = useRef(false);

  useEffect(() => {
    if (!editing && restoreFocusRef.current) {
      restoreFocusRef.current = false;
      editButtonRef.current?.focus();
    }
  }, [editing]);

  const start = () => {
    doneRef.current = false;
    setDraft(name);
  };

  const finish = (save, { refocus = true } = {}) => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (save) updateProfile({ name: draft.trim().slice(0, NAME_LIMIT) });
    restoreFocusRef.current = refocus;
    setDraft(null);
  };

  if (!editing) {
    return (
      <div className="flex min-w-0 items-center gap-1">
        <h2 className="truncate text-xl font-bold tracking-tight">{name}</h2>
        <button
          ref={editButtonRef}
          type="button"
          onClick={start}
          aria-label="Edit display name"
          className="-my-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Pencil className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <form
      className="flex items-center gap-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        finish(true);
      }}
    >
      <div className="relative min-w-0 flex-1">
        <input
          autoFocus
          value={draft}
          maxLength={NAME_LIMIT}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => finish(true, { refocus: false })}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              finish(false);
            }
          }}
          aria-label="Display name"
          placeholder="Player"
          enterKeyHint="done"
          autoComplete="nickname"
          className="h-11 w-full rounded-lg border border-input bg-background pr-12 pl-3 text-base font-semibold outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground tabular-nums"
        >
          {draft.length}/{NAME_LIMIT}
        </span>
      </div>
      <button
        type="submit"
        aria-label="Save name"
        onMouseDown={(e) => e.preventDefault()}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Check className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => finish(false)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <X className="h-4 w-4" />
      </button>
    </form>
  );
}

// Avatar, name, member-since date, level progress and a few headline numbers.
export default function ProfileCard({ profile, summary, memberSince }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const level = getLevel(summary.totalPoints);

  const since = memberSince
    ? new Date(memberSince).toLocaleDateString(undefined, {
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <section
      aria-label="Your profile"
      className="rounded-2xl border bg-card p-4 text-card-foreground"
    >
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setPickerOpen((open) => !open)}
          aria-expanded={pickerOpen}
          aria-controls="avatar-picker"
          aria-label={`Change avatar (current ${profile.avatar})`}
          className={cn(
            "relative shrink-0 rounded-full transition-shadow outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            pickerOpen && "ring-2 ring-cyan-500 ring-offset-2 ring-offset-card",
          )}
        >
          <EmojiAvatar avatar={profile.avatar} size="lg" />
          <span className="absolute -right-1 -bottom-1 flex size-6 items-center justify-center rounded-full border bg-background text-muted-foreground">
            <Pencil aria-hidden="true" className="size-3" />
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <NameField name={profile.name} />
          {since && (
            <p className="text-sm text-muted-foreground">Member since {since}</p>
          )}
        </div>
      </div>

      {pickerOpen && (
        <div className="mt-4">
          <AvatarPicker
            id="avatar-picker"
            value={profile.avatar}
            onPick={(emoji) => {
              updateProfile({ avatar: emoji });
              setPickerOpen(false);
            }}
          />
        </div>
      )}

      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="flex items-center gap-2">
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground tabular-nums">
              Lv {level.level}
            </span>
            <span className="text-sm font-semibold">{level.title}</span>
          </p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {formatNumber(level.xpIntoLevel)} /{" "}
            {formatNumber(level.nextAt - level.levelStart)} XP
          </p>
        </div>
        <div
          role="progressbar"
          aria-label={`Progress to level ${level.level + 1}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={level.progress}
          className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-[width] duration-500 dark:from-violet-400 dark:to-cyan-400"
            style={{ width: `${level.progress}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {formatNumber(level.xpNeeded)} XP to level {level.level + 1} ·{" "}
          {formatNumber(level.xp)} XP total
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <StatTile
          align="center"
          label="Rounds"
          value={formatNumber(summary.played)}
        />
        <StatTile
          align="center"
          label="Accuracy"
          value={summary.totalQuestions ? `${summary.accuracy}%` : "—"}
        />
        <StatTile
          align="center"
          label="Streak"
          value={formatNumber(summary.dayStreak)}
        />
      </div>
    </section>
  );
}
