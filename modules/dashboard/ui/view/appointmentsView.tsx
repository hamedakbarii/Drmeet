import { AppointmentsProvider } from "../context/appointments";
import { AppointmentsSection } from "../sections/appointments";

export const AppointmentsView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <AppointmentsProvider>
        <AppointmentsSection />
      </AppointmentsProvider>
    </main>
  );
};
