"use client";

import { useState } from "react";
import Link from "next/link";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { PayModal } from "@/common/ui/payModal";
import { OtpAuthModal } from "@/common/ui/otpAuthModal";
import { ButtonUI } from "@/common/ui/buttonUI";

interface ReserveTimeProps {
  disabled: boolean;
  doctorId: number;
  color?: "primary" | "secondary" | "success" | "error" | "warning";
  otherAppointment?: boolean;
  reserveAppoitmentLabel?: string;
  onReserveTime: (values: { bankId: number; onClose: () => void }) => void;
}

export const ReserveTime = ({
  disabled,
  doctorId,
  color = "success",
  otherAppointment,
  reserveAppoitmentLabel = "دریافت نوبت",
  onReserveTime,
}: ReserveTimeProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);

  const handleReserveTime = () => {
    if (!userInfo) return setShowOtpModal(true);

    return setShowPayModal(true);
  };

  return (
    <div className="flex flex-col gap-4">
      <ButtonUI
        type="button"
        disabled={disabled}
        onClick={handleReserveTime}
        color={color}
        className="!text-gray-50 !text-base !px-4 !py-2 !rounded-xl"
      >
        {reserveAppoitmentLabel}
      </ButtonUI>

      {otherAppointment && (
        <Link
          href={`/receive-turn/${doctorId}`}
          className="text-sm hover:text-sky-600 hover:underline"
        >
          نوبت‌های دیگر
        </Link>
      )}

      {showOtpModal && (
        <OtpAuthModal
          onCompelete={() => setShowPayModal(true)}
          onClose={() => setShowOtpModal(false)}
        />
      )}
      {showPayModal && (
        <PayModal
          disabled={disabled}
          onSubmit={({ bankId }) =>
            onReserveTime({ bankId, onClose: () => setShowPayModal(false) })
          }
          onClose={() => setShowPayModal(false)}
        />
      )}
    </div>
  );
};
