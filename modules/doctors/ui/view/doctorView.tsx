import { DoctorBanner } from "../sections/doctorSections/doctorBanner";
import { DoctorInfoSection } from "../sections/doctorSections/doctorInfoSection";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorViewProps {
  doctor: IGetDoctorByIdResponse;
  centerId?: string;
}

export const DoctorView = ({ doctor, centerId }: DoctorViewProps) => {
  return (
    <div className="px-5 md:px-10 space-y-7 pb-5">
      <DoctorBanner
        fullName={doctor.fullName}
        picture={doctor.picture}
        expertise={doctor.expertiseName}
      />
      <DoctorInfoSection doctor={doctor} centerId={centerId} />
    </div>
  );
};
