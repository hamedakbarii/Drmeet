"use client";

import { useState } from "react";
import Link from "next/link";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createReserveTime } from "../../services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { UnAuthorized } from "@/common/ui/unAuthorized";
import { PayModal } from "@/common/ui/payModal";
import { useConfirm } from "@/common/ui/confirmUI";
import { useRouter } from "next/navigation";

import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";

const callBackUrl = "/dashboard/reserved-times";

interface ReserveTimeProps {
  isAppointmentAvailable: boolean;
  doctorId: number;
  timeId: number;
  shiftId: number;
  centerId: number;
  date: string;
  service: IGetDoctorVisitInfoResponse["services"][number] | null;
}

export const ReserveTime = ({
  isAppointmentAvailable,
  doctorId,
  shiftId,
  timeId,
  centerId,
  service,
  date,
}: ReserveTimeProps) => {
  const router = useRouter();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const confirm = useConfirm();

  const [showLogInModal, setShowLogInModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);

  const { isPending, onSubmit: handleReserveTime } = useAbortableCall(
    async (values: { bankId: number }, { signal }) => {
      if (!userInfo) {
        setShowLogInModal(true);

        return null;
      }

      if (!service) return null;

      const res = await createReserveTime(
        {
          doctorShiftId: shiftId,
          doctorTimeId: timeId,
          patientId: userInfo.user.personalInfo.customId,
          centerId,
          doctorId,
          serviceId: service.id,
          date,
          bankId: values.bankId,
          redirectUrl: window.location.origin + callBackUrl,
        },
        {
          signal,
        }
      );
      if (!res) return null;

      return { response: res.data, servicePrice: service.price };
    },
    async (result) => {
      if (!result) return;

      const { response, servicePrice } = result;

      if (!response) return;

      const { returnUrl } = response;

      await confirm({
        description: `برای ثبت نهائی رزرو مبلغ ${servicePrice.toLocaleString(
          "fa-IR"
        )} باید پرداخت شود. ادامه میدهید؟`,
        submitLabel: "بله",
        cancelLabel: "خیر",
        canRollBack: true,
      })
        .then(() => router.replace(returnUrl))
        .catch(() => router.replace(callBackUrl));
      setShowPayModal(false);
    }
  );

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        disabled={isPending || !isAppointmentAvailable}
        onClick={() => setShowPayModal(true)}
        className="!bg-green-600 hover:!bg-green-500 cursor-pointer disabled:!bg-green-600/20 disabled:!cursor-not-allowed text-gray-50 !text-base !px-4 !py-2 !rounded-xl transition-colors duration-300"
      >
        دریافت نوبت
      </button>

      <Link
        href={`/receive-turn/${doctorId}`}
        className="text-sm hover:text-sky-600 hover:underline"
      >
        نوبت‌های دیگر
      </Link>

      {showLogInModal && (
        <UnAuthorized onClose={() => setShowLogInModal(false)} />
      )}
      {showPayModal && (
        <PayModal
          disabled={isPending}
          onSubmit={handleReserveTime}
          onClose={() => setShowPayModal(false)}
        />
      )}
    </div>
  );
};
