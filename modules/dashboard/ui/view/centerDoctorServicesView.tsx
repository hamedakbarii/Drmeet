import { CenterDoctorServicesProvider } from "../context/centerDoctorServices";
import { CenterDoctorServicesSection } from "../sections/centerDoctorServices";

export const CenterDoctorServicesView = () => {
  return (
    <main className="h-5/6">
      <CenterDoctorServicesProvider>
        <CenterDoctorServicesSection />
      </CenterDoctorServicesProvider>
    </main>
  );
};
