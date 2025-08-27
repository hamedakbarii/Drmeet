"use client";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useAvailableServicesCtx } from "../../context/availableServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetAvailableServicesResponse } from "@/modules/dashboard/services/models/IGetAvailableServicesResponse";

export const Table = () => {
  const {
    states: { isLoading, availableServicesList },
    actions: { setPageNumber, setSelectedAvailableService },
  } = useAvailableServicesCtx();

  const columns: IColumn<IGetAvailableServicesResponse["list"][number]>[] = [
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
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={availableServicesList?.list || []}
      pageNumber={availableServicesList?.pagination.pageNumber}
      totalPages={availableServicesList?.pagination.totalPages}
      totalCount={availableServicesList?.pagination.totalCount}
      pageSize={availableServicesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedAvailableService(r)}
    />
  );
};
