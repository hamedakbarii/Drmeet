import { CenterServicesProvider } from "../context/centerServices";
import { CenterServicesSection } from "../sections/centerServices";

export const CenterServicesView = () => {
  return (
    <main className="h-5/6">
      <CenterServicesProvider>
        <CenterServicesSection />
      </CenterServicesProvider>
    </main>
  );
};
