"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { SidebarTrigger } from "./ui/sidebar";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { Search } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();

  const getRouteName = (path: string) => {
    if (path === "/") return "OVERVIEW";
    const name = path.split("/").filter(Boolean).pop() || "OVERVIEW";
    return name.replace(/-/g, " ").toUpperCase();
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center bg-background/80 px-4 md:px-6 backdrop-blur-md border-b border-border/40">
      {/* Left Section: Sidebar & Route Name */}
      <div className="flex items-center gap-2 md:gap-4">
        <SidebarTrigger className="-ml-1" />
        <div className="h-6 w-px bg-border/60 hidden sm:block" />
        <span className="hidden sm:block font-bold tracking-widest text-muted-foreground uppercase text-xs md:text-sm truncate max-w-30 md:max-w-none">
          {getRouteName(pathname)}
        </span>
      </div>

      {/* Right Section: Search & Theme Toggle */}
      <div className="ml-auto flex items-center gap-2 md:gap-3">
        {/* Responsive Search Button */}
        <Button
          variant="outline"
          className="relative h-9 w-9 p-0 md:h-9 md:w-40 lg:w-64 md:justify-start md:px-3 rounded-xl bg-muted/40 text-muted-foreground border-border/40 hover:bg-muted/60"
          onClick={() => console.log("Open search...")}
        >
          <Search className="h-4 w-4 md:mr-2" />
          <span className="hidden md:inline-flex text-sm font-normal">
            Search...
          </span>

          {/* Shortcut Key - Hidden on Mobile */}
          <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden lg:flex h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>

        <ThemeToggle />
      </div>
    </header>
  );
};

export default Navbar;
