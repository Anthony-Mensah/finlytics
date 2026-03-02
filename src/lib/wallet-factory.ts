import { faker } from "@faker-js/faker";

export const generateWallets = (count: number) => {
  const brands = [
    "Chase",
    "Apple Card",
    "Goldman Sachs",
    "Coinbase",
    "Mercury",
  ];
  const colors = [
    "from-blue-600 to-indigo-700",
    "from-slate-800 to-slate-900",
    "from-orange-400 to-orange-600",
    "from-emerald-600 to-teal-700",
    "from-rose-500 to-red-700",
  ];

  return Array.from({ length: count }).map(() => ({
    id: faker.string.uuid(),
    name: faker.finance.accountName(),
    bank: faker.helpers.arrayElement(brands),
    balance: parseFloat(faker.finance.amount({ min: 1000, max: 50000 })),
    type: faker.helpers.arrayElement([
      "Savings",
      "Credit",
      "Crypto",
      "Checking",
    ]),
    cardNumber: `**** ${faker.string.numeric(4)}`,
    color: faker.helpers.arrayElement(colors),
    status: "active",
  }));
};
