"use client";

import qs from "query-string";
import { useRouter, usePathname } from "next/navigation";
import { Pagination, PaginationItem } from "@mui/material";

import { ICONS } from "@/constants/icons";
import { IPagination } from "@/constants/types";

interface PaginationUIProps {
  pagination: IPagination;
}

export const PaginationUI = ({ pagination }: PaginationUIProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const handleChange = (pageNumber: number) => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          pageNumber,
        },
      },
      {
        skipEmptyString: true,
        skipNull: true,
      }
    );

    router.replace(url);
  };

  
  return (
    <Pagination
      dir="ltr"
      defaultPage={pagination.pageNumber}
      page={pagination.pageNumber || 1}
      shape="rounded"
      count={pagination.totalPages}
      onChange={(e, pn) => handleChange(pn)}
      color="secondary"
      renderItem={(params) => (
        <PaginationItem
          {...params}
          slots={{
            previous: ICONS.ChevronRight,
            next: ICONS.ChevronLeft,
          }}
          page={params.page?.toLocaleString("fa-IR")}
        />
      )}
    />
  );
};
