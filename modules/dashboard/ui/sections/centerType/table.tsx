"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useCenterTypesCtx } from "../../context/centerType";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetCenterTypesResponse } from "@/modules/dashboard/services/models/IGetCenterTypesResponse";

export const Table = () => {
  const {
    states: { isLoading, centerTypeList, pageNumber },
    actions: { setPageNumber, setSelectedCenterType },
    handlers: { getCenterTypeList },
  } = useCenterTypesCtx();

  const columns: IColumn<IGetCenterTypesResponse["list"][number]>[] = [
    {
      key: "name",
      dataIndex: "name",
      title: "عنوان",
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
    getCenterTypeList();
  }, [pageNumber]);

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={centerTypeList?.list || []}
      pageNumber={centerTypeList?.pagination.pageNumber}
      totalPages={centerTypeList?.pagination.totalPages}
      totalCount={centerTypeList?.pagination.totalCount}
      pageSize={centerTypeList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedCenterType(r)}
    />
  );
};
