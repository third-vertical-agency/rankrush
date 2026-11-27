import { AVATAR_CHOICES } from "@/lib/profile";
import { cn } from "@/lib/utils";

// Grid of emoji avatars. Tiles are at least 44px wide and wrap to fit the card.
export default function AvatarPicker({ id, value, onPick }) {
  return (
    <div
      id={id}
      role="group"
      aria-label="Choose an avatar"
      className="grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2"
    >
      {AVATAR_CHOICES.map((emoji) => {
        const selected = emoji === value;
        return (
          <button
            key={emoji}
            type="button"
            aria-pressed={selected}
            aria-label={`Avatar ${emoji}`}
            onClick={() => onPick(emoji)}
            className={cn(
              "flex h-11 items-center justify-center rounded-xl border text-2xl transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              selected
                ? "border-cyan-500 bg-cyan-500/10 ring-1 ring-cyan-500"
                : "border-transparent bg-muted hover:border-border",
            )}
          >
            <span aria-hidden="true">{emoji}</span>
          </button>
        );
      })}
    </div>
  );
}
