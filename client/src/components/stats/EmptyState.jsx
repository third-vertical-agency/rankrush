import { ArrowRight, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

// Shown on the Stats page before any round has been recorded.
export default function EmptyState() {
  return (
    <section className="flex flex-col items-center rounded-2xl border border-dashed bg-card px-6 py-10 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
        <BarChart3 aria-hidden="true" className="size-7" />
      </div>
      <h2 className="mt-4 text-lg font-semibold">No rounds yet</h2>
      <p className="mt-1 max-w-xs text-sm text-muted-foreground">
        Finish a round in any game and your streak, accuracy and best scores
        will show up here.
      </p>
      <Link
        to="/games"
        className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 text-sm font-semibold text-slate-950 shadow-sm outline-none transition-colors hover:bg-cyan-400 focus-visible:ring-3 focus-visible:ring-cyan-500/50 active:translate-y-px"
      >
        Browse games
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  );
}
