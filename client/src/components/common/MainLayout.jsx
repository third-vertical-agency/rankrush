import { Outlet, useLocation } from "react-router-dom";
import BottomNav from "@/components/common/BottomNav";
import { cn } from "@/lib/utils";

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
        <Outlet />
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
}
