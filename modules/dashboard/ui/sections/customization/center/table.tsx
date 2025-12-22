"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useCenterCustomizationCtx } from "../../../context/customization";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetLayoutItemsListResponse } from "@/modules/dashboard/services/models/IGetLayoutItemsListResponse";

export const Table = () => {
  const {
    states: { isLoading, layoutItemsList, pageNumber, selectedlayoutItem },
    actions: { setPageNumber, setSelectedlayoutItem },
    handlers: { getLayoutItems },
  } = useCenterCustomizationCtx();

  useEffect(() => {
    getLayoutItems();
  }, [pageNumber]);

  const columns: IColumn<IGetLayoutItemsListResponse["list"][number]>[] = [
    {
      key: "id",
      dataIndex: "id",
      title: "کد",
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedlayoutItem}
      columns={columns}
      loading={isLoading}
      data={layoutItemsList?.list || []}
      pageNumber={layoutItemsList?.pagination.pageNumber}
      totalPages={layoutItemsList?.pagination.totalPages}
      totalCount={layoutItemsList?.pagination.totalCount}
      pageSize={layoutItemsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedlayoutItem(r)}
    />
  );
};
