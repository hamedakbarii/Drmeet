"use client";

import { useEffect, useState } from "react";
import { toPersianTimes, ToShamsiDate } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useAppointmentsCtx } from "../../context/appointments";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetCenterAppointmentsResponse } from "@/modules/dashboard/services/models/IGetCenterAppointmentsResponse";
import { ButtonUI } from "@/common/ui/buttonUI";

type ItemType = IGetCenterAppointmentsResponse["list"][number];

export const Table = () => {
  const {
    states: { isLoading, appointmentsList, pageNumber },
    actions: { setPageNumber },
    handlers: { getAppointments, cancelAppointment },
  } = useAppointmentsCtx();

  const confirm = useConfirm();
  const [cancellingId, setCancellingId] = useState<number | null>(null);

  useEffect(() => {
    getAppointments({});
  }, [pageNumber]);

  const cancelAppointmentHandler = async (appointmentId: number) => {
    try {
      await confirm({
        description: "آیا از لغو این نوبت اطمینان دارید؟",
        submitLabel: "لغو نوبت",
        cancelLabel: "انصراف",
      });
    } catch {
      return;
    }

    setCancellingId(appointmentId);
    try {
      await cancelAppointment({ DoctorReserveTimeId: appointmentId });
    } finally {
      setCancellingId(null);
    }
  };

  const columns: IColumn<ItemType>[] = [
    {
      title: "نام بیمار",
      key: "patientFullName",
      dataIndex: "patientFullName",
      width: 120,
    },
    {
      title: "نام پزشک",
      key: "doctorFullName",
      dataIndex: "doctorFullName",
      width: 120,
    },
    {
      title: "تاریخ نوبت",
      key: "date",
      dataIndex: "date",
      render: (v, r) => `${toPersianTimes(r.time)} - ${ToShamsiDate(v)}`,
      width: 180,
    },

    {
      title: "مبلغ (ريال)",
      key: "price",
      dataIndex: "price",
      render: (v: number) => v.toLocaleString("fa-IR"),
      width: 140,
    },
    {
      title: "وضعیت نوبت",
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
    {
      title: "وضعیت پرداخت",
      key: "isPaid",
      dataIndex: "isPaid",
      width: 60,
      render: (v: boolean, r) => (
        <div className="flex items-center justify-center gap-3">
          <BadgeUI
            label={v ? "پرداخت شده" : "پرداخت نشده"}
            varriant={v ? "success" : "error"}
          />
        </div>
      ),
    },
    {
      title: "عملیات",
      key: "",
      dataIndex: "",
      width: 60,
      render: (_, r) => (
        <div className="flex justify-center items-center">
          <ButtonUI
            className="!bg-red-500"
            loading={cancellingId === r.appointmentId}
            disabled={cancellingId !== null}
            onClick={() => cancelAppointmentHandler(r.appointmentId)}
          >
            لغو نوبت
          </ButtonUI>
        </div>
      ),
    },
  ];

  return (
    <MuiTable
      rowKey="appointmentId"
      loading={isLoading}
      columns={columns}
      data={appointmentsList?.list ?? []}
      pageNumber={appointmentsList?.pagination.pageNumber}
      totalPages={appointmentsList?.pagination.totalPages}
      totalCount={appointmentsList?.pagination.totalCount}
      pageSize={appointmentsList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
    />
  );
};
