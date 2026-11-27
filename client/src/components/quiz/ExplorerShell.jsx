import PageHeader from "@/components/common/PageHeader";

// Page frame for the explorer games: the shared page header (back link,
// eyebrow, title, subtitle and an optional action such as a "Menu" button),
// the game body and a footer line.
export default function ExplorerShell({
  eyebrow,
  title,
  subtitle,
  action,
  footer,
  backTo = "/games",
  backLabel = "Back to games",
  children,
}) {
  return (
    <div className="px-4 pb-6">
      <PageHeader
        backTo={backTo}
        backLabel={backLabel}
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        action={action}
      />

      <div className="space-y-4">{children}</div>

      {footer && (
        <footer className="mt-8 text-center text-[11px] uppercase tracking-wider text-muted-foreground">
          {footer}
        </footer>
      )}
    </div>
  );
}
