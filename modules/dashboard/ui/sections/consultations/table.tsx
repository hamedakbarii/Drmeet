"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

import { formatCurrency } from "@/lib/formatCurrency";
import { toPersianDigits } from "@/lib/dateTimeHelper";
import { toggleDoctorConsulation } from "@/modules/dashboard/services";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { ToggleButton } from "@/common/ui/toggleButton";

import { useConsultationsCtx } from "../../context/consultations";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorConsultationsResponse } from "@/modules/dashboard/services/models/IGetDoctorConsultationsResponse";
import { User } from "@/constants/enums/user";

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, consultationsList, pageNumber },
    actions: { setPageNumber, setSelectedConsulation },
    handlers: { getConsultationList },
  } = useConsultationsCtx();

  const handleToggle = async (doctorId: number, signal: AbortSignal) => {
    if (
      !workPlace ||
      !workPlace.centerId ||
      !userInfo ||
      !userInfo.userRoles.includes(User.Center)
    )
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    const { centerId } = workPlace;

    toast.error("درحال توسعه است...");
    return;

    // const res = await toggleDoctorConsulation(
    //   {
    //     centerId,
    //     doctorId,
    //   },
    //   { signal }
    // );
    // if (!res) return;

    // const { message } = res;

    // toast.success(message);
    // getConsultationList();
  };

  useEffect(() => {
    getConsultationList();
  }, [pageNumber]);

  const columns: IColumn<IGetDoctorConsultationsResponse["list"][number]>[] = [
    {
      key: "doctorName",
      dataIndex: "doctorName",
      title: "پزشک",
    },
    {
      key: "serviceAvailable",
      dataIndex: "serviceAvailable",
      title: "خدمت",
    },
    {
      key: "price",
      dataIndex: "price",
      title: "مبلغ",
      render: (v: number) => formatCurrency(v, "fa-IR"),
    },
    {
      key: "percentagePayment",
      dataIndex: "percentagePayment",
      title: "درصد پرداخت",
      render: (v: number) => toPersianDigits(v || 0),
    },
    {
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      render: (v: boolean, r) => (
        <div className="flex justify-center">
          <ToggleButton
            currentStatus={v}
            onToggle={(_, signal) => handleToggle(r.doctorId, signal)}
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
      data={consultationsList?.list || []}
      pageNumber={consultationsList?.pagination.pageNumber}
      totalPages={consultationsList?.pagination.totalPages}
      totalCount={consultationsList?.pagination.totalCount}
      pageSize={consultationsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedConsulation(r)}
    />
  );
};
