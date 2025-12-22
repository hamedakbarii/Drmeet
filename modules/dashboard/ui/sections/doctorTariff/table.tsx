"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useDoctorTariffsCtx } from "../../context/doctorTariff";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorTariffsResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsResponse";
import { toPersianDigits } from "@/lib/dateTimeHelper";

export const Table = () => {
  const {
    states: { isLoading, doctorTariffsList, pageNumber, selectedDoctorTariff },
    actions: { setPageNumber, setSelectedDoctorTariff },
    handlers: { getTariffs },
  } = useDoctorTariffsCtx();

  const columns: IColumn<IGetDoctorTariffsResponse["list"][number]>[] = [
    {
      key: "doctorName",
      dataIndex: "doctorName",
      title: "پزشک",
    },
    {
      key: "serviceName",
      dataIndex: "serviceName",
      title: "خدمت",
    },
    {
      key: "price",
      dataIndex: "price",
      title: "مبلغ (ريال)",
      render: (v: number) => v.toLocaleString("fa-IR"),
    },
    {
      key: "percentagePayment",
      dataIndex: "percentagePayment",
      title: "درصد پرداخت",
      render: (v: number) => toPersianDigits(v || 23),
    },
  ];

  useEffect(() => {
    getTariffs();
  }, [pageNumber]);

  return (
    <MuiTable
      rowKey="id"
      selectedRow={selectedDoctorTariff}
      columns={columns}
      loading={isLoading}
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
