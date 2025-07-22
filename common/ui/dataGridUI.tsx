"use client";

import {
  DataGrid,
  DataGridProps,
  GridCallbackDetails,
  GridPaginationModel,
} from "@mui/x-data-grid";
import { faIR } from "@mui/x-data-grid/locales";

interface DataGridUIProps extends DataGridProps {
  pageNumber: number;
  pageSize: number;
  onPaginate: (
    model: GridPaginationModel,
    details: GridCallbackDetails<"pagination">
  ) => void;
}

export const DataGridUI = ({
  pageNumber,
  pageSize,
  onPaginate,
  ...props
}: DataGridUIProps) => {
  return (
    <DataGrid
      disableColumnResize
      disableRowSelectionOnClick
      disableAutosize
      disableVirtualization
      initialState={{
        columns: {
          columnVisibilityModel: Object.assign(
            {},
            ...props.columns.slice(3).map((c) => ({ [c.field]: false }))
          ),
        },
        pagination: {
          rowCount: pageSize,
          paginationModel: {
            page: pageNumber,
            pageSize,
          },
        },
      }}
      pageSizeOptions={[5, 25, 50]}
      localeText={faIR.components.MuiDataGrid.defaultProps.localeText}
      slotProps={{
        columnsManagement: {
          toggleAllMode: "filteredOnly",
        },
      }}
      onPaginationModelChange={onPaginate}
      {...props}
    />
  );
};
