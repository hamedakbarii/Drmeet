import { CenterCustomizationProvider } from "../context/centerCustomization";
import { CenterCustomizationSection } from "../sections/centerCustomization";

export const CenterCustomizationView = () => {
  return (
    <main className="h-5/6">
      <CenterCustomizationProvider>
        <CenterCustomizationSection />
      </CenterCustomizationProvider>
    </main>
  );
};
