"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  function toggle() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      className={cn(
        "inline-flex translate-y-px items-center text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
    >
      <Sun className="hidden h-[15px] w-[15px] dark:block" aria-hidden="true" />
      <Moon className="h-[15px] w-[15px] dark:hidden" aria-hidden="true" />
    </button>
  );
}
