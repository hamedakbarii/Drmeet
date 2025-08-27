"use client";

import { useState } from "react";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { UnAuthorized } from "@/common/ui/unAuthorized";

import { AppointmentModal } from "./appointmentModal";

import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface ReserveTimeProps {
  doctor: {
    id: string;
    name: string;
    centers: IGetDoctorByIdResponse["centers"];
  };
}

export const ReserveTimeModal = ({ doctor }: ReserveTimeProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [reserveTime, setReserveTime] = useState(false);
  const [showLogInModal, setShowLogInModal] = useState(false);

  const handleReserveTime = () => {
    if (!userInfo) return setShowLogInModal(true);

    return setReserveTime(true);
  };

  return (
    <>
      <ButtonUI
        onClick={handleReserveTime}
        className="!bg-green-600 hover:!bg-green-500 !text-base !px-4 !py-2 !rounded-xl !mt-5"
      >
        دریافت نوبت
      </ButtonUI>

      {showLogInModal && (
        <UnAuthorized onClose={() => setShowLogInModal(false)} />
      )}

      {reserveTime && (
        <AppointmentModal
          doctor={doctor}
          onClose={() => setReserveTime(false)}
        />
      )}
    </>
  );
};
