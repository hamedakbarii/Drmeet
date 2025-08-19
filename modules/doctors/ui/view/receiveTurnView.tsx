import { ReceiveTurnSection } from "../sections/receiveTurnSection";

import { IResBase } from "@/config/interceptor";
import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";
import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

interface ReserveTimeViewProps {
  stage?: ReceiveTurnStage;
  doctor: IResBase<IGetDoctorByIdResponse>;
}

export const ReceiveTurnView = async ({
  doctor,
  stage,
}: ReserveTimeViewProps) => {
  const { data } = doctor;

  if (!data) {
    const referer = (await headers()).get("referer") || "/";
    redirect(referer);
  }

  return (
    <div className="w-full max-w-7xl p-3 bg-white shadow-md border border-gray-50 rounded-lg h-[800px] mx-auto">
      <ReceiveTurnSection doctor={data} stage={stage} />
    </div>
  );
};
