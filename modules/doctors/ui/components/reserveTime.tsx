"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createReserveTime } from "../../services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { UnAuthorized } from "@/common/ui/unAuthorized";

interface ReserveTimeProps {
  isAppointmentAvailable: boolean;
  doctorId: number;
  timeId: number;
  shiftId: number;
  centerId: number;
  serviceId?: string;
  date: string;
}

export const ReserveTime = ({
  isAppointmentAvailable,
  doctorId,
  shiftId,
  timeId,
  centerId,
  date,
  serviceId,
}: ReserveTimeProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [showLogInModal, setShowLogInModal] = useState(false);

  const { isPending, onSubmit: handleReserveTime } = useAbortableCall(
    async () => {
      if (!userInfo) {
        setShowLogInModal(true);

        return null;
      }

      if (!serviceId) return null;

      const res = await createReserveTime({
        doctorShiftId: shiftId,
        doctorTimeId: timeId,
        patientId: 11,
        centerId,
        doctorId,
        serviceId: +serviceId,
        date,
      });
      if (!res) return null;

      const { message } = res;

      return message;
    },
    (message) => {
      toast.success(message);
    }
  );

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        disabled={isPending || !isAppointmentAvailable || !serviceId}
        onClick={handleReserveTime}
        className="!bg-green-600 hover:!bg-green-500 disabled:!bg-green-600/20 disabled:!cursor-not-allowed text-gray-50 !text-base !px-4 !py-2 !rounded-xl"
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
    </div>
  );
};
