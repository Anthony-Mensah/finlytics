import { subMonths, format, startOfMonth, endOfMonth } from "date-fns";

// Mock fetching logic
export const getAnalyticsData = async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // 1. Time-series data (Last 6 months)
  const cashFlow = Array.from({ length: 6 }).map((_, i) => {
    const date = subMonths(new Date(), 5 - i);
    return {
      month: format(date, "MMM"),
      income: Math.floor(Math.random() * 5000) + 3000,
      expenses: Math.floor(Math.random() * 4000) + 2000,
    };
  });

  // 2. Category data
  const categories = [
    { name: "Food", value: 1200, fill: "hsl(var(--chart-1))" },
    { name: "Tech", value: 800, fill: "hsl( var(--chart-2))" },
    { name: "Utilities", value: 400, fill: "hsl(var(--chart-3)) " },
    { name: "Entertainment", value: 600, fill: "hsl(var(--chart-4))" },
    { name: "Healthcare", value: 300, fill: "hsl(var(--chart-5)) " },
  ];

  return { cashFlow, categories };
};
