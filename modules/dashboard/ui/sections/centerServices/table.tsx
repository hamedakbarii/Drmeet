"use client";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useCenterServicesCtx } from "../../context/centerServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { IServiceAvailable } from "@/common/services/models/IGetUserDetailResponse";

export const Table = () => {
  const {
    states: { centerServices },
    actions: { setPageNumber, setSelectedCenterService },
  } = useCenterServicesCtx();

  const columns: IColumn<IServiceAvailable>[] = [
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

  return (
    <MuiTable
      rowKey="id"
      columns={columns}
      data={centerServices?.list || []}
      pageNumber={centerServices?.pagination.pageNumber}
      totalPages={centerServices?.pagination.totalPages}
      totalCount={centerServices?.pagination.totalCount}
      pageSize={centerServices?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedCenterService(r)}
    />
  );
};
