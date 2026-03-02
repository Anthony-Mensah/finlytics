"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Construction, Rocket } from "lucide-react";

interface ComingSoonProps {
  featureName: string;
}

export function ComingSoon({ featureName }: ComingSoonProps) {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
      {/* Visual Icon Group */}
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <div className="relative bg-card border border-border/40 p-6 rounded-3xl shadow-2xl">
          <Construction size={48} className="text-primary animate-pulse" />
        </div>
        <div className="absolute -top-2 -right-2 bg-orange-500 text-white p-1.5 rounded-full shadow-lg">
          <Rocket size={16} />
        </div>
      </div>

      {/* Content */}
      <h1 className="text-3xl font-bold tracking-tight mb-2">
        {featureName} is Under Construction
      </h1>
      <p className="text-muted-foreground max-w-112.5 mb-8">
        I'm currently building out the logic for this module. In the meantime,
        feel free to explore the <strong>Overview</strong>,{" "}
        <strong>Analytics</strong>, and <strong>Wallets</strong> pages which are
        fully functional!
      </p>

      {/* Navigation Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={() => router.back()}
        >
          <ChevronLeft size={16} /> Go Back
        </Button>
        <Button
          onClick={() => router.push("/")}
        >
          Return to Dashboard
        </Button>
      </div>
    </div>
  );
}
