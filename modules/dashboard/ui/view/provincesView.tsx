import { ProvincesProvider } from "../context/provinces";
import { ProvincesSection } from "../sections/provinces";

export const ProvincesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <ProvincesProvider>
        <ProvincesSection />
      </ProvincesProvider>
    </main>
  );
};
