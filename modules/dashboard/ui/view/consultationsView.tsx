import { ConsultationsProvider } from "../context/consultations";
import { ConsultationsSection } from "../sections/consultations";

export const ConsultationsView = () => {
  return (
    <main className="h-5/6">
      <ConsultationsProvider>
        <ConsultationsSection />
      </ConsultationsProvider>
    </main>
  );
};
