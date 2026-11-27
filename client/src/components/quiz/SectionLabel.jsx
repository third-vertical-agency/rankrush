import { cn } from "@/lib/utils";

// Small uppercase heading for a group of controls or content.
export default function SectionLabel({
  as: Tag = "p",
  id,
  className,
  children,
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
