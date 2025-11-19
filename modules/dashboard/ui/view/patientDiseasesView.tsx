import { PatientDiseasesProvider } from "../context/patientDiseases";
import { PatientDiseasesSection } from "../sections/patientDiseases";

export const PatientDiseasesView = () => {
  return (
    <main className="h-5/6">
      <PatientDiseasesProvider>
        <PatientDiseasesSection />
      </PatientDiseasesProvider>
    </main>
  );
};
