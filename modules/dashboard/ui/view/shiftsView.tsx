import { ShiftsProvider } from "../context/shifts";
import { ShiftsSection } from "../sections/shifts";

export const ShiftsView = () => {
  return (
    <main className="flex items-center justify-center h-11/12 space-y-5">
      <ShiftsProvider>
        <ShiftsSection />
      </ShiftsProvider>
    </main>
  );
};
