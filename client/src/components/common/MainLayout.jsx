import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "@/components/common/BottomNav";
import { cn } from "@/lib/utils";

// Shown while a lazily loaded page downloads (see App.jsx).
function PageLoading() {
  return (
    <div role="status" className="flex min-h-[60dvh] items-center justify-center">
      <span className="size-8 animate-spin rounded-full border-3 border-muted border-t-cyan-500" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function MainLayout() {
  const { pathname } = useLocation();
  const hideNav = pathname.endsWith("/quiz");

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background">
      <main
        className={cn(
          "flex-1",
          // Room for the fixed bottom nav (4rem) plus the device safe area.
          !hideNav && "pb-[calc(5rem+env(safe-area-inset-bottom))]",
        )}
      >
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
}
