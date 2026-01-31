import { CentersProvider } from "../context/centers";
import { CentersSection } from "../sections/centers";

export const CentersView = () => {
  return (
    <main className="h-5/6">
      <CentersProvider>
        <CentersSection />
      </CentersProvider>
    </main>
  );
};
