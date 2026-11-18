import { MedicalFilesProvider } from "../context/medicalFiles";
import { MedicalFilesSection } from "../sections/medicalFiles";

export const MedicalFilesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <MedicalFilesProvider>
        <MedicalFilesSection />
      </MedicalFilesProvider>
    </main>
  );
};
