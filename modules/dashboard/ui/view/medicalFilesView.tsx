import { MedicalFilesProvider } from "../context/medicalFiles";
import { MedicalFilesSection } from "../sections/medicalFiles";

export const MedicalFilesView = () => {
  return (
    <main className="h-[700px] space-y-3 py-2">
      <MedicalFilesProvider>
        <MedicalFilesSection />
      </MedicalFilesProvider>
    </main>
  );
};
