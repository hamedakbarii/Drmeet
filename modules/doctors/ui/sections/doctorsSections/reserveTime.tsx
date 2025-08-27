"use client";

import { useState } from "react";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { UnAuthorized } from "@/common/ui/unAuthorized";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { AppointmentModal } from "../../components/appointmentModal";

interface ReserveTimeProps {
  doctor: {
    id: string;
    name: string;
    centers: IGetDoctorByIdResponse["centers"];
  };
}

export const ReserveTime = ({ doctor }: ReserveTimeProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [reserveTime, setReserveTime] = useState(false);
  const [showLogInModal, setShowLogInModal] = useState(false);

  const handleReserveTime = () => {
    if (!userInfo) return setShowLogInModal(true);

    return setReserveTime(true);
  };

  return (
    <>
      <div className="block w-full lg:inline">
        <ButtonUI
          onClick={handleReserveTime}
          className=" w-full md:w-auto !bg-green-700 hover:!bg-green-600 !text-base !px-5 !py-2"
        >
          نوبت حضوری
        </ButtonUI>
      </div>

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
