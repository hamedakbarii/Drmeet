import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { ReceiveTurnSection } from "../sections/receiveTurnSection";

import { AppointmentType } from "@/constants/enums";

import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface ReserveTimeViewProps {
  doctor: IGetDoctorByIdResponse;
  appointmentType?: AppointmentType;
}

export const ReceiveTurnView = async ({
  doctor,
  appointmentType,
}: ReserveTimeViewProps) => {
  if (!doctor) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  return (
    <main className="w-full max-w-7xl p-3 bg-white shadow-md border border-gray-50 rounded-lg mx-auto">
      <ReceiveTurnSection doctor={doctor} appointmentType={appointmentType} />
    </main>
  );
};
