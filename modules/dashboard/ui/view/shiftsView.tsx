import { ShiftsSection } from "../sections/shifts";

export const ShiftsView = async () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <ShiftsSection />
    </main>
  );
};
