import { AvailableServicesProvider } from "../context/availableServices";
import { AvailableServicesSection } from "../sections/availabelServices";

export const AvailableServicesView = () => {
  return (
    <main className="h-5/6">
      <AvailableServicesProvider>
        <AvailableServicesSection />
      </AvailableServicesProvider>
    </main>
  );
};
