import { CenterDoctorTariffsProvider } from "../context/centerDoctorTariffs";
import { CenterDoctorTariffsSection } from "../sections/centerDoctorTariffs";

export const CenterDoctorServicesView = () => {
  return (
    <main className="h-5/6">
      <CenterDoctorTariffsProvider>
        <CenterDoctorTariffsSection />
      </CenterDoctorTariffsProvider>
    </main>
  );
};
