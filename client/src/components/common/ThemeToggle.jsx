import { Check, Moon, Sun, Smartphone } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useTheme } from "@/contexts/ThemeProvider";

const OPTIONS = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Smartphone },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      {/* Base UI's Trigger renders the <button> itself (it has no asChild). */}
      <DropdownMenuTrigger className="relative inline-flex size-11 items-center justify-center rounded-full border bg-card text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50">
        <Sun
          aria-hidden="true"
          className="size-5 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90"
          strokeWidth={2.25}
        />

        <Moon
          aria-hidden="true"
          className="absolute size-5 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0"
          strokeWidth={2.25}
        />

        <span className="sr-only">Change theme</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-36">
        {OPTIONS.map(({ id, label, icon: Icon }) => (
          <DropdownMenuItem key={id} onClick={() => setTheme(id)}>
            <Icon className="mr-2 size-4" />
            <span className="flex-1">{label}</span>
            {theme === id && (
              <Check aria-label="Selected" className="ml-2 size-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
