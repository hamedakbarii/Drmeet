"use client";

import { useState } from "react";
import Link from "next/link";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { OtpAuthModal } from "@/common/ui/otpAuthModal";
import { ButtonUI } from "@/common/ui/buttonUI";

interface ReserveTimeProps {
  disabled: boolean;
  doctorId: number;
  centerId?: number;
  color?: "primary" | "secondary" | "success" | "error" | "warning";
  otherAppointment?: boolean;
  reserveAppoitmentLabel?: string;
  onReserveTime: () => Promise<void> | void;
}

export const ReserveTime = ({
  disabled,
  doctorId,
  centerId,
  color = "success",
  otherAppointment,
  reserveAppoitmentLabel = "دریافت نوبت",
  onReserveTime,
}: ReserveTimeProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [showOtpModal, setShowOtpModal] = useState(false);

  const handleReserveTime = () => {
    if (!userInfo) return setShowOtpModal(true);

    onReserveTime();
  };

  return (
    <div className="flex flex-col gap-4">
      <ButtonUI
        type="button"
        disabled={disabled}
        onClick={handleReserveTime}
        color={color}
        className="!text-gray-50 !text-base !px-4 !py-2 !rounded-xl !min-w-[115px]"
      >
        {reserveAppoitmentLabel}
      </ButtonUI>

      {otherAppointment && (
        <Link
          href={`/receive-turn/${doctorId}${centerId ? `?centerId=${centerId}` : ""}`}
          className="text-sm hover:text-sky-600 hover:underline"
        >
          نوبت‌های دیگر
        </Link>
      )}

      {showOtpModal && (
        <OtpAuthModal
          onCompelete={onReserveTime}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </div>
  );
};
