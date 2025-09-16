import { ProvincesProvider } from "../context/provinces";
import { ProvincesSection } from "../sections/provinces";

export const ProvincesView = () => {
  return (
    <main className="h-5/6">
      <ProvincesProvider>
        <ProvincesSection />
      </ProvincesProvider>
    </main>
  );
};
