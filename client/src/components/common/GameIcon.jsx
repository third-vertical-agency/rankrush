import { cn } from "@/lib/utils";

const SIZES = {
  sm: "size-10 rounded-xl text-lg",
  md: "size-12 rounded-xl text-xl",
  lg: "size-14 rounded-2xl text-2xl",
};

// Gradient tile with the game's emoji (gradient classes come from data/games.js).
export default function GameIcon({ game, size = "md", className }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center bg-linear-to-br shadow-sm",
        game?.gradient,
        SIZES[size] ?? SIZES.md,
        className,
      )}
    >
      {game?.icon}
    </div>
  );
}
