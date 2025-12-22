"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useCenterTypesCtx } from "../../context/centerType";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetCenterActivityTypesResponse } from "@/modules/dashboard/services/models/IGetCenterActivityTypesResponse";
import {
  CenterOwnershipTypes,
  CenterOwnershipTypesLabel,
} from "@/constants/enums/centerOwnershipTypes";

export const Table = () => {
  const {
    states: {
      isLoading,
      centerActivityTypeList,
      pageNumber,
      selectedCenterActivityType,
    },
    actions: { setPageNumber, setSelectedCenterActivityType },
    handlers: { getCenterAcitivyTypeList },
  } = useCenterTypesCtx();

  const columns: IColumn<IGetCenterActivityTypesResponse["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
    },
    {
      key: "centerType",
      dataIndex: "centerType",
      title: "نوع مالکیت",
      render: (v: CenterOwnershipTypes) => CenterOwnershipTypesLabel[v],
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      render: (v: boolean) => (
        <div className="flex justify-center">
          <BadgeUI
            label={v ? "فعال" : "غیرفعال"}
            varriant={v ? "success" : "error"}
          />
        </div>
      ),
    },
  ];

  useEffect(() => {
    getCenterAcitivyTypeList();
  }, [pageNumber]);

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedCenterActivityType}
      columns={columns}
      loading={isLoading}
      data={centerActivityTypeList?.list || []}
      pageNumber={centerActivityTypeList?.pagination.pageNumber}
      totalPages={centerActivityTypeList?.pagination.totalPages}
      totalCount={centerActivityTypeList?.pagination.totalCount}
      pageSize={centerActivityTypeList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedCenterActivityType(r)}
    />
  );
};
