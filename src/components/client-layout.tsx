"use client"
import React, { useEffect, useState } from "react";
import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "@/providers/query-provider";
import { SidebarProvider } from "./ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import Navbar from "./navbar";

const ClientLaout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const [mswReady, setMswReady] = useState(false);

  useEffect(() => {
    const initMocks = async () => {
      if (process.env.NODE_ENV === "development") {
        const { worker } = await import("@/mocks/browser");
        await worker.start({ onUnhandledRequest: "bypass" });
        setMswReady(true);
      }
    };
    initMocks();
  }, []);
  return (
    <ThemeProvider>
      <QueryProvider>
        {mswReady ? (
          <div className="flex min-h-screen bg-background">
            {/* This provides the sidebar context */}

            <SidebarProvider>
              <AppSidebar />
              <main className="flex flex-col flex-1 min-w-0 h-screen overflow-hidden">
                {/* header */}
                <Navbar />

                {/* Content Area: This is the only part that scrolls */}
                <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
                  <div className="mx-auto max-w-7xl w-full">{children}</div>
                </div>
              </main>
            </SidebarProvider>
          </div>
        ) : (
          <div className="flex h-screen items-center justify-center bg-background text-muted-foreground animate-pulse">
            Initializing Secure API...
          </div>
        )}
      </QueryProvider>
    </ThemeProvider>
  );
};

export default ClientLaout;
