import { CenterDoctorTariffsProvider } from "../context/centerDoctorTariffs";
import { CenterDoctorTariffsSection } from "../sections/centerDoctorTariffs";

export const CenterDoctorTariffsView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CenterDoctorTariffsProvider>
        <CenterDoctorTariffsSection />
      </CenterDoctorTariffsProvider>
    </main>
  );
};
