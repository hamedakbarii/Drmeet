import { DoctorTariffsProvider } from "../context/doctorTariff";
import { DoctorTariffSection } from "../sections/doctorTariff";

export const DoctorTariffView = () => {
  return (
    <main className="h-5/6">
      <DoctorTariffsProvider>
        <DoctorTariffSection />
      </DoctorTariffsProvider>
    </main>
  );
};
