// hooks/use-transactions.ts
import { useState, useMemo } from "react";

export function useTransactions(initialData: any[]) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredData = useMemo(() => {
    return initialData.filter((item) => {
      const matchesSearch =
        item.merchant.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || item.type === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter, initialData]);

  return { search, setSearch, statusFilter, setStatusFilter, filteredData };
}
