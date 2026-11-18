import { CentersProvider } from "../context/centers";
import { CentersSection } from "../sections/centers";

export const CentersView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CentersProvider>
        <CentersSection />
      </CentersProvider>
    </main>
  );
};
