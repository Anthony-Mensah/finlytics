import { http, HttpResponse, delay } from "msw";
import {
  generateAssetAllocation,
  generateGrowthData,
  generateSummary,
  generateTransactions,
} from "@/lib/data-factory";
import { generateWallets } from "@/lib/wallet-factory";

export const handlers = [
  // When we fetch '/api/growth', return the 12-month data
  http.get("/api/growth", async () => {
    await delay(500); // Simulate real-world lag
    return HttpResponse.json(generateGrowthData());
  }),

  // When we fetch '/api/transactions', return 20 fake items
  http.get("/api/transactions", async () => {
    await delay(800);
    return HttpResponse.json(generateTransactions(20));
  }),

  http.get("/api/summary", async () => {
    await delay(400);
    return HttpResponse.json(generateSummary());
  }),

  // Add Asset Allocation since your factory has it but your handler didn't
  http.get("/api/assets", async () => {
    await delay(600);
    return HttpResponse.json(generateAssetAllocation());
  }),

  http.get("/api/wallets", async () => {
    await delay(400);
    return HttpResponse.json(generateWallets(4));
  }),
];
