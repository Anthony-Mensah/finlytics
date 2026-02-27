import { faker } from "@faker-js/faker";
import { subMonths, format, startOfMonth, endOfMonth } from "date-fns";

// 1. Asset Allocation (Fixed categories for the Pie Chart)
export const generateAssetAllocation = () => [
  { name: "Stocks", value: 55, fill: "hsl(var(--chart-1))" },
  { name: "Crypto", value: 15, fill: "hsl(var(--chart-2))" },
  { name: "Bonds", value: 20, fill: "hsl(var(--chart-3))" },
  { name: "Cash", value: 10, fill: "hsl(var(--chart-5))" }, // Better visibility
];
// 2. Portfolio Growth (12 Months of historical data for the Area Chart)
export const generateGrowthData = () => {
  return Array.from({ length: 12 }, (_, i) => {
    const date = subMonths(new Date(), 11 - i);
    return {
      month: format(date, "MMM"),
      value: 10000 + i * 1200 + faker.number.int({ min: -500, max: 2000 }),
    };
  });
};

// 3. Transaction History (Detailed list for the Data Grid)
export const generateTransactions = (count: number) => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    date: faker.date.recent({ days: 30 }).toISOString(),
    amount: parseFloat(faker.finance.amount({ min: 10, max: 3000 })),
    merchant: faker.company.name(),
    category: faker.helpers.arrayElement([
      "Food",
      "Tech",
      "Utilities",
      "Entertainment",
      "Healthcare",
    ]),
    type: faker.helpers.arrayElement(["income", "expense"]),
    status: faker.helpers.arrayElement(["completed", "pending"]),
  })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

// 4. Dashboard Summary (For the Stat Cards)
export const generateSummary = () => {
  const balance = faker.number.int({ min: 15000, max: 50000 });
  const income = faker.number.int({ min: 5000, max: 8000 });
  const expenses = faker.number.int({ min: 2000, max: 4500 });

  return {
    balance: balance,
    income: income,
    expenses: expenses,
    balanceChange: "+2.5%",
    incomeChange: "+12%",
    expensesChange: "-4%",
  };
};
