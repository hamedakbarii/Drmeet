"use client";

import { usePathname, useRouter } from "next/navigation";
import qs from "query-string";
import {
  Box,
  IconButton,
  Skeleton,
  TablePagination,
  useTheme,
} from "@mui/material";
import { TablePaginationActionsProps } from "@mui/material/TablePagination/TablePaginationActions";

import { useGetAllSearchParams } from "@/hooks/useGetAllSearchParams";

import { ICONS } from "@/constants/icons";
import { IPagination } from "@/constants/types";
import { cn } from "@/lib/cn";

interface PaginationProps {
  pagination?: IPagination;
  searchParams?: boolean;
  className?: string;
  onChange?: (pn: number, ps: number) => void;
}

function TablePaginationActions(props: TablePaginationActionsProps) {
  const theme = useTheme();
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5 }}>
      <IconButton
        onClick={handleFirstPageButtonClick}
        disabled={page === 0}
        aria-label="first page"
      >
        {theme.direction === "rtl" ? (
          <ICONS.ChevronLast />
        ) : (
          <ICONS.ChevronFirst />
        )}
      </IconButton>
      <IconButton
        onClick={handleBackButtonClick}
        disabled={page === 0}
        aria-label="previous page"
      >
        {theme.direction === "rtl" ? <ICONS.ArrowRight /> : <ICONS.ArrowLeft />}
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="next page"
      >
        {theme.direction === "rtl" ? <ICONS.ArrowLeft /> : <ICONS.ArrowRight />}
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= Math.ceil(count / rowsPerPage) - 1}
        aria-label="last page"
      >
        {theme.direction === "rtl" ? (
          <ICONS.ChevronFirst />
        ) : (
          <ICONS.ChevronLast />
        )}
      </IconButton>
    </Box>
  );
}

function defaultLabelDisplayedRows({
  from,
  to,
  count,
}: {
  from: number;
  to: number;
  count: number;
}) {
  return `${from.toLocaleString("fa-IR")}–${to.toLocaleString("fa-IR")} از ${
    count !== -1
      ? count.toLocaleString("fa-IR")
      : `بیشتر از ${to.toLocaleString("fa-IR")}`
  }`;
}

export const IPaginationUI = ({
  pagination,
  className,
  searchParams = true,
  onChange,
}: PaginationProps) => {
  const allParams = useGetAllSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  if (!pagination) return null;

  const handlePageChange = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    page: number
  ) => {
    if (!searchParams) {
      if (onChange) return onChange(page, pagination.pageSize);
      return;
    }
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          ...allParams,
          page: page + 1,
        },
      },
      {
        skipEmptyString: true,
        skipNull: true,
      }
    );

    router.push(url);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!searchParams) {
      if (onChange) return onChange(pagination.pageNumber, +event.target.value);
      return;
    }
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          ...allParams,
          pageSize: event.target.value,
        },
      },
      {
        skipEmptyString: true,
        skipNull: true,
      }
    );

    router.push(url, {
      scroll: true,
    });
  };

  return (
    <div
      className={cn(
        "w-full sticky bottom-0 z-10 bg-white flex items-center justify-center",
        className
      )}
    >
      <TablePagination
        component="div"
        labelDisplayedRows={defaultLabelDisplayedRows}
        count={pagination.totalCount}
        page={pagination.pageNumber - 1}
        onPageChange={handlePageChange}
        rowsPerPage={pagination.pageSize}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[10, 25, 50]}
        ActionsComponent={TablePaginationActions}
      />
    </div>
  );
};

export const IPagiationUISkeleton = () => (
  <div className="w-full sticky bottom-0 z-10 bg-white flex !pr-8 items-center justify-center py-[13px] gap-3">
    <Skeleton variant="rectangular" className="!w-36 !h-6 rounded-sm " />
    <Skeleton variant="rectangular" className="!w-9 !h-6 rounded-sm" />
    <Skeleton variant="rectangular" className="!w-20 !h-6 rounded-sm !mr-3" />
    <Skeleton variant="rectangular" className="!w-40 !h-6 rounded-sm" />
  </div>
);
