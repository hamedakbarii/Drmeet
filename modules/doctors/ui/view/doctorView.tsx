import { DoctorInfoSection } from "../sections/doctorSections/doctorInfoSection";
import { DoctorSliderSection } from "../sections/doctorSections/doctorSlider";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorViewProps {
  doctor: IGetDoctorByIdResponse;
  centerId?: string;
  serviceId?: string;
}

export const DoctorView = ({
  doctor,
  centerId,
  serviceId,
}: DoctorViewProps) => {
  return (
    <div className="px-5 md:px-10 space-y-7 pb-5">
      <DoctorSliderSection doctor={doctor} />
      <DoctorInfoSection
        doctor={doctor}
        centerId={centerId}
        serviceId={serviceId}
      />
    </div>
  );
};
