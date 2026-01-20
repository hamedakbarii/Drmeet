"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ToShamsiDate, twoDigitTime } from "@/lib/dateTimeHelper";
import { cn } from "@/lib/cn";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import MuiTable from "@/common/ui/table/muiTable";
import { BadgeUI } from "@/common/ui/badgeUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { getPaymentUrl } from "@/common/services";

import { useReservedTimesCtx } from "../../context/reservedTimes";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetPatientReservedTimesResponse } from "@/modules/dashboard/services/models/IGetPatientReservedTimesResponse";
import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";
import { useConfirm } from "@/common/ui/confirmUI";

type ItemType = IGetPatientReservedTimesResponse["list"][number];

const callBackUrl = "/dashboard/reserved-times";

export const Table = () => {
  const router = useRouter();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, reservedTimes, pageNumber },
    actions: { setPageNumber },
    handlers: { getReservedTimes },
  } = useReservedTimesCtx();
  const confirm = useConfirm();

  const { isPending, onSubmit: onPay } = useAbortableCall(
    async (
      values: { bankId: number; transactionId: number | null },
      { signal }
    ) => {
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles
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
        { signal }
      );
      if (!res) return null;

      return res.data;
    },
    (result) => {
      if (!result) return;

      const { returnUrl } = result;
      router.push(returnUrl);
    }
  );

  const handlePayment = async (appointment: ItemType) => {
    if (appointment.isPaid) return;

    await confirm({
      description: `برای پرداخت مبلغ ${(100_516).toLocaleString(
        "fa-IR"
      )} ريال به درگاه پرداخت هدایت میشوید. ادامه میدهید؟`,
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
    getReservedTimes();
  }, [pageNumber]);

  const columns: IColumn<ItemType>[] = [
    {
      title: "وضعیت پرداخت",
      key: "isPaid",
      dataIndex: "isPaid",
      width: 60,
      render: (v: boolean, r) => (
        <TooltipUI title={v ? "پرداخت شده" : "پرداخت نشده"}>
          <ButtonUI
            loading={isPending}
            className={cn(
              "!w-fit lg:!h-fit !min-w-fit !bg-transparent !shadow-none",
              v ? "!text-green-600" : "!text-gray-600"
            )}
            onClick={() => handlePayment(r)}
          >
            {isPending ? null : v ? (
              <ICONS.CircleCheck />
            ) : (
              <ICONS.CreditCard />
            )}
          </ButtonUI>
        </TooltipUI>
      ),
    },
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
