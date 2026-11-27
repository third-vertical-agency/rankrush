import { Link, useLocation } from "react-router-dom";
import { Home, BarChart3, User, Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";

// `match` lists extra path prefixes that also light up the tab (the quiz
// setup/result pages live under /play but belong to Games).
const items = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/games", label: "Games", icon: Gamepad2, match: ["/play/"] },
  { to: "/stats", label: "Stats", icon: BarChart3 },
  { to: "/profile", label: "Profile", icon: User },
];

function isActive(pathname, { to, end, match }) {
  if (pathname === to) return true;
  if (end) return false;
  if (pathname.startsWith(`${to}/`)) return true;
  return match?.some((prefix) => pathname.startsWith(prefix)) ?? false;
}

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-md border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
    >
      <ul className="grid h-16 grid-cols-4 px-2">
        {items.map((item) => {
          const { to, label, icon: Icon } = item;
          const active = isActive(pathname, item);
          return (
            <li key={to} className="flex">
              <Link
                to={to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group flex min-h-11 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "font-semibold text-foreground"
                    : "font-medium text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-14 items-center justify-center rounded-full transition-colors",
                    active
                      ? "bg-cyan-500/15 text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300"
                      : "group-hover:bg-muted",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={active ? 2.4 : 2}
                  />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
