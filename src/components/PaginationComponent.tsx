"use client";

import usePaginationStore from "@/app/hooks/usePaginationStore";
import { Pagination } from "@nextui-org/react";
import clsx from "clsx";
import { useEffect } from "react";

export default function PaginationComponent({ totalCount }: { totalCount: number }) {
  const { setPage, setPageSize, setPagination, pagination } = usePaginationStore();
  const { pageNumber, pageSize, totalPages } = pagination;

  useEffect(() => {
    setPagination(totalCount);
  }, [setPagination, totalCount]);

  if (totalCount === 0) return null;

  const start = (pageNumber - 1) * pageSize + 1;
  const end = Math.min(pageNumber * pageSize, totalCount);

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t-2 py-4 text-sm">
      <p className="w-full sm:w-auto">Showing {start}-{end} of {totalCount} results</p>
      <Pagination
        total={totalPages}
        color="secondary"
        page={pageNumber}
        variant="bordered"
        size="sm"
        siblings={0}
        showControls
        classNames={{
          base: "max-w-full p-1",
          wrapper: "gap-0.5 sm:gap-1",
          item: "h-11",
          prev: "h-11",
          next: "h-11",
          cursor: "h-11",
        }}
        onChange={setPage}
      />
      <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Page size">
        <span className="mr-1">Page size:</span>
        {[3, 6, 12].map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => setPageSize(size)}
            aria-pressed={pageSize === size}
            className={clsx("page-size-box", {
              "bg-secondary hover:bg-secondary": pageSize === size,
            })}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
