import { ConsultationProvider } from "../context/consultation";
import { ConsultationSection } from "../sections/consultation";

export const ConsultationView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <ConsultationProvider>
        <ConsultationSection />
      </ConsultationProvider>
    </main>
  );
};
