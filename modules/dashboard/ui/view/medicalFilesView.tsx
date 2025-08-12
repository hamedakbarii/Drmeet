import { MedicalFilesProvider } from "../context/medicalFiles";
import { MedicalFiles } from "../sections/medicalFiles";
import { Filter } from "../sections/medicalFiles/filter";

export const MedicalFilesView = () => {
  return (
    <main className="h-[700px] space-y-3 py-2">
      <MedicalFilesProvider>
        <Filter />
        <MedicalFiles />
      </MedicalFilesProvider>
    </main>
  );
};
