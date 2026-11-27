import { useState } from "react";

import { cn } from "@/lib/utils";

const SIZES = {
  sm: "size-9 text-lg",
  md: "size-12 text-2xl",
  lg: "size-14 text-3xl",
  xl: "size-20 text-5xl",
};

// Round profile avatar: the photo when there is one, otherwise the emoji.
// Also falls back to the emoji if the photo fails to load.
export default function Avatar({ avatar, image, size = "md", className }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = Boolean(image) && failedSrc !== image;

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border bg-muted leading-none",
        SIZES[size] ?? SIZES.md,
        className,
      )}
    >
      {showImage ? (
        <img
          src={image}
          alt=""
          draggable={false}
          onError={() => setFailedSrc(image)}
          className="size-full object-cover"
        />
      ) : (
        avatar
      )}
    </span>
  );
}
