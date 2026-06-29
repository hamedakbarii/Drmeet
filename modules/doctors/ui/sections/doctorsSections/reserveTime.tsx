"use client";

import { useEffect, useState } from "react";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { UnAuthorized } from "@/common/ui/unAuthorized";
import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";
import { AppointmentModal } from "../../components/appointmentModal";
import { DialogUI } from "@/common/ui/dialogUI";
import { ReceiveTurnSection } from "../receiveTurnSection";
import { getDoctorById } from "@/modules/doctors/services";

interface ReserveTimeProps {
  doctorId: any;
  doctor: {
    id: number;
    name: string;
    centers: IGetDoctorByIdResponse["centers"];
  };
}

export function ReserveTime({ doctor, doctorId }: ReserveTimeProps) {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [reserveTime, setReserveTime] = useState(false);
  const [showLogInModal, setShowLogInModal] = useState(false);
  const [data, setData] = useState<IGetDoctorByIdResponse | null>(null);

  const handleReserveTime = () => {
    if (!userInfo) return setShowLogInModal(true);

    return setReserveTime(true);
  };

  useEffect(() => {
    (async () => {
      const res = await getDoctorById(+doctorId);
      setData(res!);
    })();
  }, []);

  useEffect(() => {
    console.log("--data:", data);
  }, [data]);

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

      {/* {reserveTime && (
        <AppointmentModal
          doctor={doctor}
          doctorName={doctor.name}
          doctorId={doctorId}
          onClose={() => setReserveTime(false)}
        />
      )} */}

      {reserveTime && (
        <DialogUI maxWidth="md" title="" onClose={() => {}} open={reserveTime}>
          {/* <div className="!h-[500px]"> */}
          <ReceiveTurnSection doctor={data!} isModal={true} />
          {/* </div> */}
        </DialogUI>
      )}
    </>
  );
}
