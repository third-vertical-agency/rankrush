import { ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

// Page title block: optional back link, eyebrow, title, subtitle and an action
// slot on the right (e.g. an avatar or a button). Shared by the top-level pages.
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
  backTo,
  backLabel = "Back",
  className,
}) {
  return (
    <header className={cn("flex items-start gap-2 py-4", className)}>
      {backTo && (
        <Link
          to={backTo}
          aria-label={backLabel}
          className="-ml-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ChevronLeft className="size-5" />
        </Link>
      )}

      <div className={cn("min-w-0 flex-1", backTo && "pt-1")}>
        {eyebrow && (
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-balance">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
