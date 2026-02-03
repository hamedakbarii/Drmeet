import { ConsultationProvider } from "../context/consultation";
import { ConsultationSection } from "../sections/consultation";

export const ConsultationView = () => {
  return (
    <main className="h-5/6">
      <ConsultationProvider>
        <ConsultationSection />
      </ConsultationProvider>
    </main>
  );
};
