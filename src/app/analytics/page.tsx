"use client";

import { CashFlowChart } from "@/components/analytics/cash-flow-chart";
import { CategoryChart } from "@/components/analytics/category-chart";
import { useQuery } from "@tanstack/react-query";
import { getAnalyticsData } from "@/lib/analytics-factory";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { DateRangePicker } from "@/components/date-range-picker";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AnalyticsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["analytics-data"],
    queryFn: getAnalyticsData,
    staleTime: 1000 * 60 * 5,
  });

  if (isError) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Failed to load analytics data. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Financial Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Deep dive into your cash flow trends.
          </p>
        </div>
        <DateRangePicker />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cash Flow Chart */}
        <Card className="lg:col-span-2 shadow-sm border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Cash Flow Velocity</CardTitle>
            <CardDescription>
              Monthly comparison of income vs expenses
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            {isLoading ? (
              <div className="space-y-2 h-full">
                <Skeleton className="h-[90%] w-full" />
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-12" />
                </div>
              </div>
            ) : (
              <CashFlowChart data={data?.cashFlow || []} />
            )}
          </CardContent>
        </Card>

        {/* Category Chart */}
        <Card className="shadow-sm border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Spending by Category</CardTitle>
            <CardDescription>Total distribution of expenses</CardDescription>
          </CardHeader>
          <CardContent className="h-80 flex items-center justify-center">
            {isLoading ? (
              <Skeleton className="h-56 w-56 rounded-full" />
            ) : (
              <CategoryChart data={data?.categories || []} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
