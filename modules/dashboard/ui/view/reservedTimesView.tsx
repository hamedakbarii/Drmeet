import { ReservedTimesProvider } from "../context/reservedTimes";
import { ReservedTimes } from "../sections/reservedTimes";
import { Filter } from "../sections/reservedTimes/filter";

export const ReservedTimesView = () => {
  return (
    <main className="h-5/6 space-y-1 py-2">
      <ReservedTimesProvider>
        <Filter />
        <ReservedTimes />
      </ReservedTimesProvider>
    </main>
  );
};
