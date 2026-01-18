import { ReservedTimesProvider } from "../context/reservedTimes";
import { ReservedTimesSection } from "../sections/reservedTimes";

export const ReservedTimesView = () => {
  return (
    <main className="h-5/6">
      <ReservedTimesProvider>
        <ReservedTimesSection />
      </ReservedTimesProvider>
    </main>
  );
};
