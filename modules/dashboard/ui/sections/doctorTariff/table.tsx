"use client";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useDoctorTariffsCtx } from "../../context/doctorTariff";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorTariffsResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsResponse";

export const Table = () => {
  const {
    states: { isLoading, doctorTariffsList },
    actions: { setPageNumber, setSelectedDoctorTariff },
  } = useDoctorTariffsCtx();

  const columns: IColumn<IGetDoctorTariffsResponse["list"][number]>[] = [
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
      data={doctorTariffsList?.list || []}
      pageNumber={doctorTariffsList?.pagination.pageNumber}
      totalPages={doctorTariffsList?.pagination.totalPages}
      totalCount={doctorTariffsList?.pagination.totalCount}
      pageSize={doctorTariffsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedDoctorTariff(r)}
    />
  );
};
