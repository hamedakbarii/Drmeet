import { DoctorBanner } from "../sections/doctorSections/doctorBanner";
import { DoctorInfoSection } from "../sections/doctorSections/doctorInfoSection";
import { DoctorResumeSection } from "../sections/doctorSections/doctorResumeSection";
import { DoctorSliderSection } from "../sections/doctorSections/doctorSlider";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorViewProps {
  doctor: IGetDoctorByIdResponse;
}

export const DoctorView = ({ doctor }: DoctorViewProps) => {
  return (
    <div className="px-5 md:px-10 space-y-7 pb-5">
      <DoctorBanner
        fullName={doctor.fullName}
        picture={doctor.picture}
        expertise={doctor.expertiseName}
      />
      <DoctorSliderSection doctorId={doctor.id} />
      <DoctorInfoSection doctor={doctor} />
      <DoctorResumeSection doctor={doctor} />
    </div>
  );
};
