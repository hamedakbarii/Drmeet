import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { ReceiveTurnSection } from "../sections/receiveTurnSection";

import { IResBase } from "@/config/interceptor";
import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface ReserveTimeViewProps {
  doctor: IResBase<IGetDoctorByIdResponse>;
}

export const ReceiveTurnView = async ({ doctor }: ReserveTimeViewProps) => {
  const { data } = doctor;

  if (!data) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  return (
    <div className="w-full max-w-7xl p-3 bg-white shadow-md border border-gray-50 rounded-lg mx-auto">
      <ReceiveTurnSection doctor={data} />
    </div>
  );
};
