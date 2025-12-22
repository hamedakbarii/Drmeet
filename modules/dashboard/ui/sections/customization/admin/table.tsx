"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";

import { useAdminCustomizationCtx } from "../../../context/customization";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetLayoutItemsResponse } from "@/modules/dashboard/services/models/IGetLayoutItemsResponse";
import {
  LayoutPageType,
  LayoutPageTypeLabel,
} from "@/constants/enums/layoutPageType";
import { toPersianDigits } from "@/lib/dateTimeHelper";

export const Table = () => {
  const {
    states: { isLoading, layoutItemsList, pageNumber, selectedLayoutItem },
    actions: { setPageNumber, setSelectedLayoutItem },
    handlers: { getLayoutItemsList },
  } = useAdminCustomizationCtx();

  useEffect(() => {
    getLayoutItemsList();
  }, [pageNumber]);

  const columns: IColumn<IGetLayoutItemsResponse["list"][number]>[] = [
    {
      key: "index",
      dataIndex: "index",
      title: "ردیف",
      render: (v, r, i) => toPersianDigits((pageNumber - 1) * 15 + i + 1),
    },
    {
      key: "title",
      dataIndex: "title",
      title: "عنوان",
    },
    {
      key: "pageType",
      dataIndex: "pageType",
      title: "صفحه",
      render: (v: LayoutPageType) => LayoutPageTypeLabel[v],
    },
    {
      key: "priority",
      dataIndex: "priority",
      title: "اولویت",
      render: (v: number) => v.toLocaleString("fa-IR"),
    },
    {
      key: "indexFromUI",
      dataIndex: "indexFromUI",
      title: "اولویت نمایش",
      render: (v: number) => v.toLocaleString("fa-IR"),
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedLayoutItem}
      columns={columns}
      loading={isLoading}
      data={layoutItemsList?.list || []}
      pageNumber={layoutItemsList?.pagination.pageNumber}
      totalPages={layoutItemsList?.pagination.totalPages}
      totalCount={layoutItemsList?.pagination.totalCount}
      pageSize={layoutItemsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedLayoutItem(r)}
    />
  );
};
