import { ReservedTimesProvider } from "../context/reservedTimes";
import { ReservedTimesSection } from "../sections/reservedTimes";

export const ReservedTimesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <ReservedTimesProvider>
        <ReservedTimesSection />
      </ReservedTimesProvider>
    </main>
  );
};
