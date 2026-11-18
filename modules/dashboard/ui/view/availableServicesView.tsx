import { AvailableServicesProvider } from "../context/availableServices";
import { AvailableServicesSection } from "../sections/availabelServices";

export const AvailableServicesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <AvailableServicesProvider>
        <AvailableServicesSection />
      </AvailableServicesProvider>
    </main>
  );
};
