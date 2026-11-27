import { cn } from "@/lib/utils";

const SIZES = {
  sm: "size-9 text-lg",
  md: "size-12 text-2xl",
  lg: "size-14 text-3xl",
  xl: "size-20 text-5xl",
};

// Round avatar showing the profile's emoji.
export default function EmojiAvatar({ avatar, size = "md", className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border bg-muted leading-none",
        SIZES[size] ?? SIZES.md,
        className,
      )}
    >
      {avatar}
    </span>
  );
}
