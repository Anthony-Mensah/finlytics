"use client";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownLeft, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  NetWorthChart,
  SpendingPieChart,
} from "@/components/dashboard/dashboard-charts";

export default function Dashboard() {
  // Fetching from your MSW handlers
  // 1. Fetch Growth Data (Area Chart)
  const { data: growthData, isLoading: isGrowthLoading } = useQuery({
    queryKey: ["growth"],
    queryFn: () => fetch("/api/growth").then((res) => res.json()),
  });
  // 2. Fetch Asset/Category Data (Donut Chart)
  const { data: assetData, isLoading: isAssetLoading } = useQuery({
    queryKey: ["assets"],
    queryFn: () => fetch("/api/assets").then((res) => res.json()),
  });
  // Fetch Transactions
  const { data: transactions, isLoading: isTransactionLoading } = useQuery({
    queryKey: ["transactions"],
    queryFn: () => fetch("/api/transactions").then((res) => res.json()),
  });

  // Fetch Summary Stats
  const { data: summary, isLoading: isSummaryLoading } = useQuery({
    queryKey: ["summary"],
    queryFn: () => fetch("/api/summary").then((res) => res.json()),
  });

  return (
    <div className="space-y-8">
      {/* 1. Header Section */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, <span className="text-primary">Alex</span>
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Here's what's happening with your money today.
        </p>
      </div>

      {/* Stat Cards Section - Now Dynamic */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Total Balance"
          value={
            isSummaryLoading ? "..." : `$${summary.balance.toLocaleString()}`
          }
          sub={`${summary?.balanceChange} from last month`}
          icon={<DollarSign className="text-muted-foreground" size={20} />}
        />
        <StatCard
          title="Monthly Income"
          value={
            isSummaryLoading ? "..." : `$${summary.income.toLocaleString()}`
          }
          sub={`${summary?.incomeChange} from last month`}
          icon={<ArrowUpRight className="text-emerald-500" size={20} />}
        />
        <StatCard
          title="Expenses"
          value={
            isSummaryLoading ? "..." : `$${summary.expenses.toLocaleString()}`
          }
          sub={`${summary?.expensesChange} from last month`}
          icon={<ArrowDownLeft className="text-rose-500" size={20} />}
        />
      </div>
      {/* 3. Main Grid (Charts Section) */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* AREA CHART SECTION */}
        <Card className="lg:col-span-4 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Net Worth Over Time
            </CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-80 w-full">
              {isGrowthLoading ? (
                <div className="h-full w-full bg-muted animate-pulse rounded-lg" />
              ) : (
                <NetWorthChart data={growthData} />
              )}
            </div>
          </CardContent>
        </Card>

        {/* DONUT CHART SECTION */}
        <Card className="lg:col-span-3 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Spending by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-75 w-full">
              {isAssetLoading ? (
                <div className="h-full w-full bg-muted animate-pulse rounded-lg" />
              ) : (
                <SpendingPieChart data={assetData} />
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. Secondary Grid (Table & Insights) */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        {/* Your Table - Now spans 4 columns to match the chart above */}
        <Card className="lg:col-span-4 bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-md border border-border/40">
                <div className="relative w-full overflow-auto">
                  <table className="w-full caption-bottom text-sm">
                    <tbody className="[&_tr:last-child]:border-0">
                      {isTransactionLoading ? (
                        <></>
                      ) : (
                        transactions.slice(0, 5).map((tx: any) => (
                          <tr
                            key={tx.id}
                            className="border-b border-border/40 transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
                          >
                            <td className="p-4 align-middle font-medium">
                              <div className="flex flex-col">
                                <span>{tx.merchant}</span>
                                <span className="text-xs text-muted-foreground font-normal">
                                  {tx.category}
                                </span>
                              </div>
                            </td>
                            <td className="p-4 align-middle hidden sm:table-cell text-muted-foreground text-xs text-right">
                              {new Date(tx.date).toLocaleDateString()}
                            </td>
                            <td
                              className={`p-4 align-middle text-right font-semibold ${tx.amount < 0 ? "text-destructive" : "text-primary"}`}
                            >
                              {tx.amount < 0 ? "-" : "+"}$
                              {Math.abs(tx.amount).toLocaleString()}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Insights - Spans 3 columns */}
        <Card className="lg:col-span-3 bg-card/50">
          <CardHeader>
            <CardTitle>Smart Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <InsightItem
              title="Spending Alert"
              desc="Dining out is 12% higher than your 30-day average."
              type="warning"
              progress={85} // Near the limit
            />
            <InsightItem
              title="Savings Goal: New Car"
              desc="You've saved $4,200 of your $5,000 goal."
              type="success"
              progress={84} // Almost there
            />
            <div className="pt-2">
              <Button
                variant="ghost"
                className="w-full text-xs text-muted-foreground hover:text-primary"
              >
                Scan for more insights
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ title, value, sub, icon }: any) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
      </CardContent>
    </Card>
  );
}

function InsightItem({
  title,
  desc,
  type,
  progress = 0,
}: {
  title: string;
  desc: string;
  type: "warning" | "success";
  progress?: number;
}) {
  const isWarning = type === "warning";

  return (
    <div className="p-4 rounded-xl border border-border/40 bg-background/50 space-y-3">
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <h4 className="text-sm font-semibold leading-none">{title}</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {desc}
          </p>
        </div>
        <div
          className={`h-2 w-2 rounded-full ${isWarning ? "bg-orange-500 animate-pulse" : "bg-emerald-500"}`}
        />
      </div>

      {/* Visual Health Bar */}
      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-1000 ${isWarning ? "bg-orange-500" : "bg-emerald-500"}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
