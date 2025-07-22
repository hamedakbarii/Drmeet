"use client";

import { useEffect } from "react";

import { ToShamsiDate, twoDigitTime } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";

import { useMedicalFilesCtx } from "../../context/medicalFiles";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientMedicalFilesResponse } from "@/modules/dashboard/services/models/IGetPatientMedicalFilesResponse";
import { BadgeUI } from "@/common/ui/badgeUI";

export const Table = () => {
  const {
    states: { isLoading, medicalFiles, pageNumber },
    actions: { setPageNumber },
    handlers: { getMedicalFiles },
  } = useMedicalFilesCtx();

  useEffect(() => {
    getMedicalFiles();
  }, [pageNumber]);

  const columns: IColumn<IGetPatientMedicalFilesResponse["list"][number]>[] = [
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
      width: 60,
      render: (v: boolean) => (
        <BadgeUI label={v ? "ویزیت شده" : "ویزیت نشده"} />
      ),
    },
  ];

  // return (
  //   <MuiTable
  //     rowKey="center"
  //     loading={isLoading}
  //     columns={columns}
  //     data={medicalFiles?.list || []}
  //     pageNumber={medicalFiles?.pagination.pageNumber}
  //     totalPages={medicalFiles?.pagination.totalPages}
  //     totalCount={medicalFiles?.pagination.totalCount}
  //     pageSize={medicalFiles?.pagination.pageSize}
  //     onPaginationLoad={(pn) => setPageNumber(pn)}
  //   />
  // );
  return null;
};
