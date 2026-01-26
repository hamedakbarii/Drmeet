import { AppointmentsProvider } from "../context/appointments";
import { AppointmentsSection } from "../sections/appointments";

export const AppointmentsView = () => {
  return (
    <main className="h-5/6">
      <AppointmentsProvider>
        <AppointmentsSection />
      </AppointmentsProvider>
    </main>
  );
};
