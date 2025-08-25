import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useCenterServicesCtx } from "../../context/centerServices";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetCenterServicesResponse } from "@/modules/dashboard/services/models/IGetCenterServicesResponse";

export const Table = () => {
  const {
    states: { isLoading, centerServicesList },
    actions: { setPageNumber, setSelectedCenterService },
  } = useCenterServicesCtx();

  const columns: IColumn<IGetCenterServicesResponse["list"][number]>[] = [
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
        <BadgeUI
          label={v ? "فعال" : "غیرفعال"}
          varriant={v ? "success" : "error"}
        />
      ),
    },
  ];

  return (
    <MuiTable
      loading={isLoading}
      rowKey="id"
      columns={columns}
      data={centerServicesList?.list || []}
      pageNumber={centerServicesList?.pagination.pageNumber}
      totalPages={centerServicesList?.pagination.totalPages}
      totalCount={centerServicesList?.pagination.totalCount}
      pageSize={centerServicesList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedCenterService(r)}
    />
  );
};
