"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createReserveTime } from "../../services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { PayModal } from "@/common/ui/payModal";
import { useConfirm } from "@/common/ui/confirmUI";
import { OtpAuthModal } from "@/common/ui/otpAuthModal";
import { ButtonUI } from "@/common/ui/buttonUI";

import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";

const callBackUrl = "/dashboard/reserved-times";

interface ReserveTimeProps {
  isAppointmentAvailable: boolean;
  doctorId: number;
  timeId: number | null;
  shiftId: number | null;
  centerId: number;
  date: string | null;
  service: IGetDoctorVisitInfoResponse["services"][number] | null;
  color?: "primary" | "success" | "error" | "warning";
}

export const ReserveTime = ({
  isAppointmentAvailable,
  doctorId,
  shiftId,
  timeId,
  centerId,
  service,
  date,
  color = "success",
}: ReserveTimeProps) => {
  const router = useRouter();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const confirm = useConfirm();

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);

  const { isPending, onSubmit: onReserveTime } = useAbortableCall(
    async (values: { bankId: number }, { signal }) => {
      if (!service || !timeId || !shiftId || !date || !userInfo) return null;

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

  const handleReserveTime = () => {
    if (!userInfo) return setShowOtpModal(true);

    return setShowPayModal(true);
  };

  return (
    <div className="flex flex-col gap-4">
      <ButtonUI
        type="button"
        disabled={isPending || !isAppointmentAvailable}
        onClick={handleReserveTime}
        color={color}
        className="!text-gray-50 !text-base !px-4 !py-2 !rounded-xl"
      >
        دریافت نوبت
      </ButtonUI>

      <Link
        href={`/receive-turn/${doctorId}`}
        className="text-sm hover:text-sky-600 hover:underline"
      >
        نوبت‌های دیگر
      </Link>

      {showOtpModal && (
        <OtpAuthModal
          onCompelete={() => setShowPayModal(true)}
          onClose={() => setShowOtpModal(false)}
        />
      )}
      {showPayModal && (
        <PayModal
          disabled={isPending}
          onSubmit={onReserveTime}
          onClose={() => setShowPayModal(false)}
        />
      )}
    </div>
  );
};
