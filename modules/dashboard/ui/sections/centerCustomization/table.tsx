"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useCenterCustomizationCtx } from "../../context/centerCustomization";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetLayoutItemsListResponse } from "@/modules/dashboard/services/models/IGetLayoutItemsListResponse";

export const Table = () => {
  const {
    states: { isLoading, layoutItemsList, pageNumber },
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
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={layoutItemsList?.list || []}
      pageNumber={layoutItemsList?.pagination.pageNumber}
      totalPages={layoutItemsList?.pagination.totalPages}
      totalCount={layoutItemsList?.pagination.totalCount}
      pageSize={layoutItemsList?.pagination.pageSize}
      onClick={(r) => setSelectedlayoutItem(r)}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};
