import { LicenseProvider } from "../context/license";
import { LicenseSection } from "../sections/license";

export const LicenseView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <LicenseProvider>
        <LicenseSection />
      </LicenseProvider>
    </main>
  );
};
