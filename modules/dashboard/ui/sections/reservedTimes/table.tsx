"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ToShamsiDate, twoDigitTime } from "@/lib/dateTimeHelper";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { getPaymentUrl } from "@/common/services";
import { useConfirm } from "@/common/ui/confirmUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { useReservedTimesCtx } from "../../context/reservedTimes";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientReservedTimesResponse } from "@/modules/dashboard/services/models/IGetPatientReservedTimesResponse";
import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";

type ItemType = IGetPatientReservedTimesResponse["list"][number];

const callBackUrl = "/dashboard/reserved-times";

export const Table = () => {
  const router = useRouter();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, reservedTimes, pageNumber, center },
    actions: { setPageNumber },
    handlers: { getReservedTimes },
  } = useReservedTimesCtx();
  const confirm = useConfirm();

  const { isPending, onSubmit: onPay } = useAbortableCall(
    async (
      values: { bankId: number; transactionId: number | null },
      { signal },
    ) => {
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles,
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!values.transactionId) return;

      const res = await getPaymentUrl(
        {
          BankId: values.bankId,
          TransactionId: values.transactionId,
          RedirectUrl: window.location.origin + callBackUrl,
        },
        { signal },
      );
      if (!res) return null;

      return res.data;
    },
    (result) => {
      if (!result) return;

      const { returnUrl } = result;
      router.push(returnUrl);
    },
  );

  const handlePayment = async (appointment: ItemType) => {
    if (appointment.isPaid) return;
    console.log("--appointment:", appointment);

    await confirm({
      description: `برای پرداخت مبلغ ${appointment.price.toLocaleString(
        "fa-IR",
      )} ريال به درگاه پرداخت هدایت میشوید. ادامه می دهید؟`,
      submitLabel: "بله",
      cancelLabel: "خیر",
      canRollBack: true,
    }).then(() => {
      onPay({
        bankId: appointment.bankId,
        transactionId: appointment.transactionId,
      });
    });
  };

  useEffect(() => {
    if (center === null) {
      return;
    }
    getReservedTimes();
  }, [pageNumber, center]);

  const columns: IColumn<ItemType>[] = [
    {
      title: "پزشک معالج",
      key: "doctorFullName",
      dataIndex: "doctorFullName",
      width: 120,
    },
    {
      title: "نام مرکز",
      key: "centerName",
      dataIndex: "centerName",
      width: 180,
      render: (v) => v ?? "-",
    },
    {
      title: "تاریخ ایجاد",
      key: "createDate",
      dataIndex: "createDate",
      width: 140,
      render: (v, r) => (
        <div className="flex flex-1 items-center justify-center gap-2">
          {!r.isPaid ? (
            <TooltipUI
              title={`در صورت عدم پرداخت تا ${(10).toLocaleString(
                "fa-IR",
              )} دقیقه رزرو شما حذف میشود.`}
            >
              <ICONS.Info className="size-4 text-rose-600" />
            </TooltipUI>
          ) : null}
          <span>{ToShamsiDate(v, "date-time")}</span>
        </div>
      ),
    },
    {
      title: "تاریخ نوبت",
      key: "date",
      dataIndex: "date",
      width: 140,
      render: (v) => ToShamsiDate(v, "date"),
    },
    {
      title: "زمان نوبت",
      key: "time",
      dataIndex: "time",
      width: 140,
      render: (v) => twoDigitTime(v),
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
      render: (v: boolean, r) =>
        v ? (
          <ButtonUI
            color="success"
            endIcon={<ICONS.CircleCheck className="size-5" />}
            className="flex items-center justify-center gap-3"
          >
            پرداخت شده
          </ButtonUI>
        ) : (
          <ButtonUI
            loading={isPending}
            color="error"
            endIcon={<ICONS.CreditCard className="size-5" />}
            className="flex items-center justify-center gap-3"
            onClick={() => handlePayment(r)}
          >
            پرداخت نشده
          </ButtonUI>
        ),
    },
  ];

  return (
    <MuiTable
      rowKey="appointmentId"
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
