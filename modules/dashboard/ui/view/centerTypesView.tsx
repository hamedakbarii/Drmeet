import { CenterTypesProvider } from "../context/centerType";
import { CenterTypesSection } from "../sections/centerType";

export const CenterTypesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CenterTypesProvider>
        <CenterTypesSection />
      </CenterTypesProvider>
    </main>
  );
};
