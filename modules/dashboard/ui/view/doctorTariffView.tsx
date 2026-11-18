import { DoctorTariffsProvider } from "../context/doctorTariff";
import { DoctorTariffSection } from "../sections/doctorTariff";

export const DoctorTariffView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <DoctorTariffsProvider>
        <DoctorTariffSection />
      </DoctorTariffsProvider>
    </main>
  );
};
