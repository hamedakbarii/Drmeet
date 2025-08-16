import { DoctorSlidersProvider } from "../context/doctorSliders";
import { DoctorSlidersSection } from "../sections/doctorSliders";

export const DoctorSlidersView = () => {
  return (
    <main className="flex items-center justify-center h-5/6 space-y-5">
      <DoctorSlidersProvider>
        <DoctorSlidersSection />
      </DoctorSlidersProvider>
    </main>
  );
};
