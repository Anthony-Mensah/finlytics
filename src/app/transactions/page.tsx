"use client";

import { useState, useMemo, useEffect } from "react";
import { useTransactions } from "@/hooks/use-transactions";
import { generateTransactions } from "@/lib/data-factory";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronLeft,
  ChevronRight,
  Inbox,
} from "lucide-react";
import { PaginationControls } from "@/components/pagination-controls";
import { usePagination } from "@/hooks/use-pagination";
import { TransactionRow } from "@/components/dashboard/transaction-row";
import { cn } from "@/lib/utils";

// Generate 100 items to make pagination meaningful
const allTransactions = generateTransactions(100);

export default function TransactionsPage() {
  const { search, setSearch, setStatusFilter, filteredData } =
    useTransactions(allTransactions);

  // --- Pagination Logic ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Everything pagination-related in one line
  const pagination = usePagination({
    data: filteredData,
    itemsPerPage: 15,
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Monitor and manage your daily financial activity.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={16}
          />
          <Input
            placeholder="Search merchants or categories..."
            value={search}
            className="pl-9"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Tabs
          defaultValue="all"
          className="w-full sm:w-auto"
          onValueChange={setStatusFilter}
        >
          <TabsList className="grid w-full grid-cols-3 bg-muted/50 p-1 rounded-xl border border-border/40">
            {["all", "income", "expense"].map((tab) => (
              <TabsTrigger key={tab} value={tab} className="capitalize">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Table Card */}
      <Card className="bg-card border-border/40 overflow-hidden shadow-sm p-0">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-muted/30 text-muted-foreground uppercase text-[10px] font-bold tracking-wider border-b border-border/40">
                <tr>
                  <th className="px-6 py-4">Transaction</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                {pagination.paginatedData.map((tx) => (
                  <TransactionRow key={tx.id} tx={tx} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredData.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="h-16 w-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <Inbox className="h-8 w-8 text-muted-foreground/30" />
              </div>
              <h3 className="text-lg font-medium">No results found</h3>
              <p className="text-sm text-muted-foreground max-w-xs mt-1">
                We couldn't find any transactions matching your current search
                or filters.
              </p>
              <Button
                variant="link"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                }}
                className="mt-2 text-primary"
              >
                Clear all filters
              </Button>
            </div>
          )}

          {/* Pagination Footer */}
          {/* Replace your old footer with this */}
          <PaginationControls
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={pagination.goToPage}
            totalEntries={pagination.totalEntries}
            startIndex={pagination.startIndex}
            endIndex={pagination.endIndex}
          />
        </CardContent>
      </Card>
    </div>
  );
}
