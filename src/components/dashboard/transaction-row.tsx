"use client";

import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle2 } from "lucide-react";

interface Transaction {
  id: string;
  merchant: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
  status: "completed" | "pending";
}

export function TransactionRow({ tx }: { tx: Transaction }) {
  const isIncome = tx.type === "income";
  const isPending = tx.status === "pending";

  return (
    <tr className="group border-b border-border/40 transition-colors hover:bg-muted/30">
      {/* Merchant & Icon */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-110 ${
              isIncome
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                : "bg-orange-500/10 text-orange-500 border-orange-500/20"
            }`}
          >
            {isIncome ? (
              <ArrowUpRight size={18} strokeWidth={2.5} />
            ) : (
              <ArrowDownLeft size={18} strokeWidth={2.5} />
            )}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground tracking-tight italic md:not-italic">
                {tx.merchant}
              </span>
              {isPending && (
                <Clock
                  size={12}
                  className="text-muted-foreground animate-pulse"
                />
              )}
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
              {tx.status}
            </span>
          </div>
        </div>
      </td>

      {/* Category */}
      <td className="px-6 py-4">
        <span className="inline-flex items-center rounded-md bg-secondary/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground border border-border/40 shadow-sm">
          {tx.category}
        </span>
      </td>

      {/* Date */}
      <td className="px-6 py-4">
        <div className="flex flex-col text-xs text-muted-foreground font-medium leading-none">
          <span>
            {new Date(tx.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
          <span className="text-[10px] opacity-50 mt-1">
            {new Date(tx.date).getFullYear()}
          </span>
        </div>
      </td>

      {/* Amount */}
      <td
        className={`px-6 py-4 text-right font-mono font-bold text-sm ${
          isIncome ? "text-emerald-500" : "text-destructive"
        }`}
      >
        <div className="flex flex-col items-end leading-none">
          <span className="text-base font-mono">
            {isIncome ? "+" : "-"}$
            {tx.amount.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <span className="mt-1 text-[9px] font-normal uppercase tracking-widest text-muted-foreground/40">
            USD
          </span>
        </div>
      </td>
    </tr>
  );
}
