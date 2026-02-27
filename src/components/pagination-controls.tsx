"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalEntries: number;
  startIndex: number;
  endIndex: number;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  totalEntries,
  startIndex,
  endIndex,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Logic to generate page numbers with ellipses
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "ellipsis", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "ellipsis",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages,
        );
      } else {
        pages.push(
          1,
          "ellipsis",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "ellipsis",
          totalPages,
        );
      }
    }
    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-border/40 bg-muted/5 gap-4">
      {/* Entry Counter */}
      <div className="text-xs text-muted-foreground font-medium order-2 sm:order-1">
        Showing{" "}
        <span className="text-foreground font-bold">{startIndex + 1}</span> to{" "}
        <span className="text-foreground font-bold">
          {Math.min(endIndex, totalEntries)}
        </span>{" "}
        of <span className="text-foreground font-bold">{totalEntries}</span>{" "}
        entries
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-2 order-1 sm:order-2">
        <Button
          variant="outline"
          size="sm"
          className="h-8 px-2"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft size={14} className="mr-1" /> Previous
        </Button>

        <div className="hidden md:flex items-center gap-1">
          {getPageNumbers().map((page, idx) => {
            if (page === "ellipsis") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="text-muted-foreground px-1"
                >
                  <MoreHorizontal size={14} />
                </span>
              );
            }
            return (
              <Button
                key={`page-${page}`}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                className="h-8 w-8 p-0 text-xs"
                onClick={() => onPageChange(page as number)}
              >
                {page}
              </Button>
            );
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          className="h-8 px-2"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next <ChevronRight size={14} className="ml-1" />
        </Button>
      </div>
    </div>
  );
}
