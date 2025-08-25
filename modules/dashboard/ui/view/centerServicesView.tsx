import { CenterServicesProvider } from "../context/centerServices";
import { CenterServicesSection } from "../sections/centerServices";

export const CenterServicesView = () => {
  return (
    <main className="flex items-center justify-center h-5/6 space-y-5">
      <CenterServicesProvider>
        <CenterServicesSection />
      </CenterServicesProvider>
    </main>
  );
};
