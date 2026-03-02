"use client";

import { CreditCard, MoreVertical, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

interface WalletProps {
  wallet: any;
}

export function WalletCard({ wallet }: WalletProps) {
  return (
    <div
      className={cn(
        "relative h-48 w-full rounded-2xl p-6 text-white shadow-lg transition-transform hover:scale-[1.02] cursor-pointer overflow-hidden bg-gradient-to-br",
        wallet.color,
      )}
    >
      {/* Decorative Circles */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-black/10 blur-2xl" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-white/20 p-2 backdrop-blur-md">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-xs font-medium opacity-80">{wallet.bank}</p>
              <h3 className="font-bold tracking-tight">{wallet.name}</h3>
            </div>
          </div>
          <button className="rounded-full p-1 hover:bg-white/10">
            <MoreVertical size={18} />
          </button>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-widest opacity-70 mb-1">
            Total Balance
          </p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold">
              ${wallet.balance.toLocaleString()}
            </span>
            <span className="text-xs opacity-60">USD</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="font-mono text-sm tracking-wider opacity-90">
            {wallet.cardNumber}
          </span>
          <div className="h-6 w-10 rounded bg-white/20 backdrop-blur-sm" />
        </div>
      </div>
    </div>
  );
}
