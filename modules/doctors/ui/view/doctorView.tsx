import { DoctorInfoSection } from "../sections/doctorSections/doctorInfoSection";
import { DoctorResumeSection } from "../sections/doctorSections/doctorResumeSection";
import { DoctorSliderSection } from "../sections/doctorSections/doctorSlider";

import { doctors } from "@/constants/fakeData";

interface DoctorViewProps {
  doctorId: string;
}

export const DoctorView = ({ doctorId }: DoctorViewProps) => {
  const doctor = doctors.find((d) => d.id === +doctorId)!;
  return (
    <div className="px-5 md:px-10 space-y-7 pb-5">
      <DoctorSliderSection />
      <DoctorInfoSection doctor={doctor} />
      <DoctorResumeSection doctor={doctor} />
    </div>
  );
};
