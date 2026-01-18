"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createReserveTime } from "../../services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { UnAuthorized } from "@/common/ui/unAuthorized";
import { PayModal } from "@/common/ui/payModal";
import { useConfirm } from "@/common/ui/confirmUI";
import { IGetDoctorVisitInfoResponse } from "@/modules/dashboard/services/models/IGetDoctorVisitInfoResponse";

interface ReserveTimeProps {
  isAppointmentAvailable: boolean;
  doctorId: number;
  timeId: number;
  shiftId: number;
  centerId: number;
  date: string;
  serviceId: number;
}

export const ReserveTime = ({
  isAppointmentAvailable,
  doctorId,
  shiftId,
  timeId,
  centerId,
  serviceId,
  date,
}: ReserveTimeProps) => {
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

      const res = await createReserveTime(
        {
          doctorShiftId: shiftId,
          doctorTimeId: timeId,
          patientId: userInfo.user.personalInfo.customId,
          centerId,
          doctorId,
          serviceId,
          date,
          bankId: values.bankId,
        },
        {
          signal,
        }
      );
      if (!res) return null;

      return res;
    },
    (result) => {
      if (!result) return;

      const { message, data } = result;
      toast.success(message);
      if (data) window.open(data.returnbUrl, "_blank", "popup");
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
