import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import SectionLabel from "@/components/quiz/SectionLabel";
import { cn } from "@/lib/utils";

// Heading row for a page section: small uppercase label, optional count and an
// optional "See all" style link on the right.
export default function SectionHeading({
  id,
  title,
  count,
  linkTo,
  linkLabel = "See all",
  className,
}) {
  return (
    <div
      className={cn(
        "mb-3 flex min-h-6 items-center justify-between gap-3",
        className,
      )}
    >
      <SectionLabel as="h2" id={id} className="flex items-center gap-2">
        {title}
        {count !== undefined && (
          <span className="rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold tabular-nums tracking-normal">
            {count}
          </span>
        )}
      </SectionLabel>
      {linkTo && (
        <Link
          to={linkTo}
          className="-my-2.5 -mr-2 inline-flex min-h-11 items-center gap-0.5 rounded-full px-2 text-sm font-medium text-cyan-700 transition-colors outline-none hover:text-cyan-600 focus-visible:ring-3 focus-visible:ring-ring/50 dark:text-cyan-400 dark:hover:text-cyan-300"
        >
          {linkLabel}
          <ChevronRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
