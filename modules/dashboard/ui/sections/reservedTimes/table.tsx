"use client";

import { useEffect } from "react";

import { ToShamsiDate, twoDigitTime } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useReservedTimesCtx } from "../../context/reservedTimes";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientReservedTimesResponse } from "@/modules/dashboard/services/models/IGetPatientReservedTimesResponse";

export const Table = () => {
  const {
    states: { isLoading, reservedTimes, pageNumber },
    actions: { setPageNumber },
    handlers: { getReservedTimes },
  } = useReservedTimesCtx();

  useEffect(() => {
    getReservedTimes();
  }, [pageNumber]);

  const columns: IColumn<IGetPatientReservedTimesResponse["list"][number]>[] = [
    {
      title: "پزشک معالج",
      key: "doctorFullName",
      dataIndex: "doctorFullName",
      width: 180,
    },
    {
      title: "نام مرکز",
      key: "centerName",
      dataIndex: "centerName",
      width: 180,
      render: (v) => v ?? "-",
    },
    {
      title: "تاریخ",
      key: "date",
      dataIndex: "date",
      width: 140,
      render: (v) => ToShamsiDate(v, "date"),
    },
    {
      title: "زمان",
      key: "time",
      dataIndex: "time",
      width: 140,
      render: (v) => twoDigitTime(v),
    },
    {
      title: "وضعیت",
      key: "isVisited",
      dataIndex: "isVisited",
      width: 80,
      render: (v: boolean) => (
        <div className="flex items-center justify-center gap-3">
          <BadgeUI
            label={v ? "ویزیت شده" : "ویزیت نشده"}
            varriant={v ? "success" : "error"}
          />
        </div>
      ),
    },
  ];

  return (
    <MuiTable
      rowKey="id"
      loading={isLoading}
      columns={columns}
      data={reservedTimes?.list || []}
      pageNumber={reservedTimes?.pagination.pageNumber}
      totalPages={reservedTimes?.pagination.totalPages}
      totalCount={reservedTimes?.pagination.totalCount}
      pageSize={reservedTimes?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};
