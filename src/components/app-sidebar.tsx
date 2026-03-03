"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CreditCard,
  BarChart3,
  Wallet,
  Settings,
  ChevronRight,
  LogOut,
  User,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Overview", icon: LayoutDashboard, url: "/" },
  { title: "Transactions", icon: CreditCard, url: "/transactions" },
  { title: "Analytics", icon: BarChart3, url: "/analytics" },
  { title: "Wallets", icon: Wallet, url: "/wallets" },
  { title: "Settings", icon: Settings, url: "/settings" },
];

// Mock user data - replace with your actual user data
const user = {
  name: "Alex Johnson",
  email: "alex@findash.com",
  avatar: "", // Add avatar URL if available
  initials: "AJ",
};

export function AppSidebar() {
  const pathname = usePathname();
  const { state, isMobile, setOpenMobile } = useSidebar();
  const { theme, setTheme } = useTheme();
  const isCollapsed = state === "collapsed";

  // Helper to close sidebar on mobile
  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <Sidebar
      collapsible="icon"
      variant="sidebar"
      className="group border-r border-border/40 shadow-xl lg:shadow-none"
    >
      <div
        className={cn(
          "flex h-full w-full flex-col",
          // This ensures on mobile it is a solid, non-transparent surface
          isMobile ? "bg-background opacity-100" : "bg-sidebar",
        )}
      >
        {/* Header with Logo */}
        <SidebarHeader className="group-data-[state=collapsed]:hidden">
          <div className="flex items-center gap-2 px-2 py-4">
            {/* Custom SVG Logo Container */}
            <div className="bg-primary text-primary-foreground p-2 rounded-xl shrink-0 shadow-lg shadow-primary/20 flex items-center justify-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-primary-foreground"
              >
                <path
                  d="M12 3V21M12 3L5 10M12 3L19 10"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-50"
                />
                <path
                  d="M4 20L9 15L13 19L20 12"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tighter leading-none">
                  FIN<span className="text-primary">LYTICS</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mt-1">
                  Intelligent Finance
                </span>
              </div>
            )}
          </div>
        </SidebarHeader>
        {/* Navigation Menu */}
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Navigation
            </SidebarGroupLabel>
            <SidebarGroupContent className="mt-2">
              <SidebarMenu className="space-y-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        tooltip={item.title}
                        className={cn(
                          "relative group transition-all duration-200",
                          isActive
                            ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground shadow-md"
                            : "hover:bg-accent hover:text-accent-foreground",
                        )}
                      >
                        <Link
                          href={item.url}
                          onClick={handleLinkClick}
                          className="flex items-center gap-3 px-3 py-2.5"
                        >
                          <item.icon
                            size={20}
                            className="shrink-0"
                            strokeWidth={isActive ? 2.5 : 2}
                          />
                          <span className="font-medium">{item.title}</span>
                          {!isCollapsed && isActive && (
                            <ChevronRight
                              size={16}
                              className="ml-auto opacity-70"
                            />
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Quick Actions */}
          {!isCollapsed && (
            <SidebarGroup className="mt-auto">
              <SidebarGroupLabel className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Quick Actions
              </SidebarGroupLabel>
              <SidebarGroupContent className="mt-2">
                <div className="px-3 py-3 rounded-lg bg-linear-to-br from-primary/10 to-primary/5 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <BarChart3 size={18} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold mb-1">
                        Monthly Report
                      </h4>
                      <p className="text-xs text-muted-foreground mb-2">
                        View your financial summary
                      </p>
                      <Link href={"/report"} onClick={handleLinkClick}>
                        <Button size="sm" className="w-full text-xs h-7">
                          View Report
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
        </SidebarContent>
        {/* Footer with User Profile */}
        <SidebarFooter className="p-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="hover:bg-accent data-[state=open]:bg-accent transition-colors"
                  >
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                        {user.initials}
                      </AvatarFallback>
                    </Avatar>
                    {!isCollapsed && (
                      <div className="flex flex-col items-start flex-1 text-left">
                        <span className="text-sm font-semibold truncate w-full">
                          {user.name}
                        </span>
                        <span className="text-xs text-muted-foreground truncate w-full">
                          {user.email}
                        </span>
                      </div>
                    )}
                    {!isCollapsed && (
                      <ChevronRight className="ml-auto opacity-50" size={16} />
                    )}
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side={isMobile ? "top" : "right"}
                  align="end"
                  className="w-56"
                  sideOffset={8}
                >
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link href={"/profile"}>
                    <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem
                    onClick={() =>
                      setTheme(theme === "dark" ? "light" : "dark")
                    }
                  >
                    {theme === "dark" ? (
                      <Sun className="mr-2 h-4 w-4" />
                    ) : (
                      <Moon className="mr-2 h-4 w-4" />
                    )}
                    <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </div>
    </Sidebar>
  );
}
