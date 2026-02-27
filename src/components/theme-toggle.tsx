"use client";

import * as React from "react";
import { Moon, Sun, Laptop, Check } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // Prevent hydration mismatch by only rendering after mount
  React.useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="h-9 w-9" />;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-40 mt-2 border-border/50 bg-background/95 backdrop-blur-sm"
      >
        {/* Light Mode Item */}
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className={cn(
            "flex items-center justify-between cursor-pointer",
            theme === "light" && "bg-accent font-medium",
          )}
        >
          <div className="flex items-center gap-2">
            <Sun size={14} /> <span>Light</span>
          </div>
          {theme === "light" && <Check size={14} className="text-primary" />}
        </DropdownMenuItem>

        {/* Dark Mode Item */}
        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className={cn(
            "flex items-center justify-between cursor-pointer",
            theme === "dark" && "bg-accent font-medium",
          )}
        >
          <div className="flex items-center gap-2">
            <Moon size={14} /> <span>Dark</span>
          </div>
          {theme === "dark" && <Check size={14} className="text-primary" />}
        </DropdownMenuItem>

        {/* System Mode Item */}
        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className={cn(
            "flex items-center justify-between cursor-pointer",
            theme === "system" && "bg-accent font-medium",
          )}
        >
          <div className="flex items-center gap-2">
            <Laptop size={14} /> <span>System</span>
          </div>
          {theme === "system" && <Check size={14} className="text-primary" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
