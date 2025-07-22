import { use } from "react";

import { ReserveTimeSection } from "../sections/reserveTimeSection";

import { IResBase } from "@/config/interceptor";
import { IGetDoctorByIdResponse } from "../../services/models/IGetDoctorByIdResponse";

interface ReserveTimeLayoutProps {
  doctor: IResBase<IGetDoctorByIdResponse>
}

export const ReserveTimeLayout = ({
  doctor,
}: ReserveTimeLayoutProps) => {

  return (
    <div className="w-full max-w-7xl p-3 bg-white shadow-md border border-gray-50 rounded-lg min-h-[800px] mx-auto">
      <ReserveTimeSection />
    </div>
  );
};
