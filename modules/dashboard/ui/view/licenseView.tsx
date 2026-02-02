import { LicenseProvider } from "../context/license";
import { LicenseSection } from "../sections/license";

export const LicenseView = () => {
  return (
    <main className="h-5/6">
      <LicenseProvider>
        <LicenseSection />
      </LicenseProvider>
    </main>
  );
};
