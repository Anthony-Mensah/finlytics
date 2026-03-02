"use client";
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
      // We remove the NODE_ENV check so it runs on the hosted site
      try {
        const { worker } = await import("@/mocks/browser");
        // Start the worker and wait for it to be ready
        await worker.start({
          onUnhandledRequest: "bypass",
          serviceWorker: {
            // Explicitly point to the root for production hosting
            url: "/mockServiceWorker.js",
          },
        });
        setMswReady(true);
      } catch (error) {
        console.error("Failed to initialize FINLYTICS Core:", error);
        // Fallback so the app doesn't stay stuck on the loader if MSW fails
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
          <div className="flex flex-col h-screen items-center justify-center bg-background gap-6">
            <div className="relative flex items-center justify-center">
              {/* Outer Spinning Glow */}
              <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl animate-pulse" />

              {/* The Brand Mark (Our Market Trend Logo) */}
              <div className="relative bg-card p-4 rounded-2xl border border-border shadow-2xl z-10 animate-bounce">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect width="32" height="32" rx="8" fill="#F44225" />
                  <path
                    d="M16 26V6M16 6L10 12M16 6L22 12"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.4"
                  />
                  <path
                    d="M6 24L12 18L18 22L26 14"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Circular Loading Ring */}
              <svg className="absolute w-24 h-24 animate-[spin_3s_linear_infinite]">
                <circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  className="text-primary/10"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="transparent"
                  strokeDasharray="280"
                  strokeDashoffset="200"
                  className="text-primary"
                />
              </svg>
            </div>

            <div className="flex flex-col items-center gap-2">
              <h2 className="text-xl font-bold tracking-tighter animate-pulse">
                FINLYTICS <span className="text-primary">SECURE</span>
              </h2>
              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                <span className="inline-block w-2 h-2 rounded-full bg-primary animate-ping" />
                Establishing Encrypted Tunnel...
              </div>
            </div>
          </div>
        )}
      </QueryProvider>
    </ThemeProvider>
  );
};

export default ClientLaout;
