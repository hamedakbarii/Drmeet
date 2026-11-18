import { CenterDoctorServicesProvider } from "../context/centerDoctorServices";
import { CenterDoctorServicesSection } from "../sections/centerDoctorServices";

export const CenterDoctorServicesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CenterDoctorServicesProvider>
        <CenterDoctorServicesSection />
      </CenterDoctorServicesProvider>
    </main>
  );
};
