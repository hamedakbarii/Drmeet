"use client";

import { useEffect } from "react";

import { toPersianDigits } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";

import { useCenterDoctorTariffsCtx } from "../../context/centerDoctorTariffs";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorTariffsResponse } from "@/modules/dashboard/services/models/IGetDoctorTariffsResponse";
import { DoctorServiceType, DoctorServiceTypeLabel } from "@/constants/enums";

export const Table = () => {
  const {
    states: { isLoading, tariffsList, pageNumber, selectedTariff },
    actions: { setSelectedTariff, setPageNumber },
    handlers: { getTariffs },
  } = useCenterDoctorTariffsCtx();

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
      key: "doctorServiceType",
      dataIndex: "doctorServiceType",
      title: "نوع خدمت",
      render: (v: DoctorServiceType) => DoctorServiceTypeLabel[v],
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
      selectedRow={selectedTariff}
      columns={columns}
      loading={isLoading}
      data={tariffsList?.list || []}
      pageNumber={tariffsList?.pagination.pageNumber}
      totalPages={tariffsList?.pagination.totalPages}
      totalCount={tariffsList?.pagination.totalCount}
      pageSize={tariffsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedTariff(r)}
    />
  );
};
