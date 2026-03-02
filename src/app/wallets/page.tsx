"use client";

import { useQuery } from "@tanstack/react-query";
import { WalletCard } from "@/components/wallet/wallet-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Plus,
  Wallet as WalletIcon,
  ArrowRightLeft,
  Landmark,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { StatCard } from "@/components/stat-card";

const actionData = [
  {
    label: "Transfer",
    icon: <ArrowRightLeft className="h-4 w-4 text-blue-500" />,
    sub: "Move funds instantly",
  },
  {
    label: "Link Bank",
    icon: <Landmark className="h-4 w-4 text-emerald-500" />,
    sub: "Connect new accounts",
  },
  {
    label: "Withdraw",
    icon: <WalletIcon className="h-4 w-4 text-orange-500" />,
    sub: "Send to bank",
  },
  {
    label: "Settings",
    icon: <Plus className="h-4 w-4 text-slate-500" />,
    sub: "Configure limits",
  },
];

export default function WalletsPage() {
  const {
    data: wallets,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["wallets"],
    queryFn: () => fetch("/api/wallets").then((res) => res.json()),
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Wallets</h1>
          <p className="text-muted-foreground text-sm">
            Manage your connected accounts and cards.
          </p>
        </div>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actionData.map((action) => (
          <StatCard
            key={action.label}
            title={action.label}
            sub={action.sub}
            icon={action.icon}
          />
        ))}
      </div>

      {/* Wallet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full rounded-2xl" />
            ))
          : wallets?.map((w: any) => <WalletCard key={w.id} wallet={w} />)}
      </div>
    </div>
  );
}
