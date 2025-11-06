import { MedicalFilesProvider } from "../context/medicalFiles";
import { MedicalFilesSection } from "../sections/medicalFiles";

export const MedicalFilesView = () => {
  return (
    <main className="h-5/6">
      <MedicalFilesProvider>
        <MedicalFilesSection />
      </MedicalFilesProvider>
    </main>
  );
};
