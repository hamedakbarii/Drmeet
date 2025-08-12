import { ReservedTimesProvider } from "../context/reservedTimes";
import { ReservedTimes } from "../sections/reservedTimes";
import { Filter } from "../sections/reservedTimes/filter";

export const ReservedTimesView = () => {
  return (
    <main className="h-[700px] space-y-3 py-2">
      <ReservedTimesProvider>
        <Filter />
        <ReservedTimes />
      </ReservedTimesProvider>
    </main>
  );
};
