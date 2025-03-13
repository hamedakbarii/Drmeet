"use client";

import {
  DataGrid,
  DataGridProps,
  GridCallbackDetails,
  GridLocaleText,
  GridPaginationModel,
} from "@mui/x-data-grid";

interface DataGridUIProps extends DataGridProps {
  pageNumber: number;
  pageSize: number;
  onPaginate: (
    model: GridPaginationModel,
    details: GridCallbackDetails<"pagination">
  ) => void;
}

const localizedTextsMap: Partial<GridLocaleText> = {
  columnMenuUnsort: "پیش فرض",
  columnMenuSortAsc: "صعودی",
  columnMenuSortDesc: "نزولی",
  columnMenuFilter: "فیلتر",
  columnMenuHideColumn: "پنهان کردن ستون",
  columnMenuShowColumns: "تنظیمات ستون",
  columnsManagementSearchTitle: "جستجو",
  columnsManagementNoColumns: "ستونی وجود ندارد",
  columnsManagementShowHideAllText: "همه",
  columnsManagementReset: "ریست",
  columnsManagementDeleteIconLabel: "حذف",
  checkboxSelectionHeaderName: "چک باکس",
  columnMenuManageColumns: "مدیریت ستون‌ها",
  filterOperatorContains: "شامل",
  filterOperatorDoesNotContain: "شامل نیست",
  filterOperatorEquals: "برابر",
  filterOperatorDoesNotEqual: "برابر نیست",
  filterOperatorStartsWith: "شروع میشه با",
  filterOperatorEndsWith: "ختم میشه به",
  filterOperatorIsEmpty: "خالیست",
  filterOperatorIsNotEmpty: "خالی نیست",
  actionsCellMore: "منو",
};

export const DataGridUI = ({
  pageNumber,
  pageSize,
  onPaginate,
  ...props
}: DataGridUIProps) => {
  return (
    <DataGrid
      {...props}
      disableColumnResize
      initialState={{
        columns: {
          columnVisibilityModel: Object.assign(
            {},
            ...props.columns.slice(3).map((c) => ({ [c.field]: false }))
          ),
        },
        pagination: {
          paginationModel: {
            page: pageNumber,
            pageSize,
          },
        },
      }}
      pageSizeOptions={[pageSize]}
      checkboxSelection
      disableRowSelectionOnClick
      localeText={{ ...localizedTextsMap, ...props.localeText }}
      slotProps={{
        columnsManagement: {
          toggleAllMode: "filteredOnly",
        },
      }}
      onPaginationModelChange={onPaginate}
    />
  );
};
