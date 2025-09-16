import { CenterTypesProvider } from "../context/centerType";
import { CenterTypesSection } from "../sections/centerType";

export const CenterTypesView = () => {
  return (
    <main className="h-5/6">
      <CenterTypesProvider>
        <CenterTypesSection />
      </CenterTypesProvider>
    </main>
  );
};
