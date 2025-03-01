import { DoctorInfoSection } from "../sections/doctorSections/doctorInfoSection";
import { DoctorSliderSection } from "../sections/doctorSections/doctorSlider";

import { doctors } from "@/constants/fakeData";

interface DoctorViewProps {
  doctorId: string;
}

export const DoctorView = ({ doctorId }: DoctorViewProps) => {
  const doctor = doctors.find((d) => d.id === +doctorId)!;
  return (
    <main className="px-10 space-y-6">
      <DoctorSliderSection />
      <DoctorInfoSection doctor={doctor} />
    </main>
  );
};
