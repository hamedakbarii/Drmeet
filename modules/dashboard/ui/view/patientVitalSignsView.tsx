import { PatientVitalSignsProvider } from "../context/patientVitalSigns";
import { PatientVitalSignsSection } from "../sections/patientVitalSigns";

export const PatientVitalSignsView = () => {
  return (
    <main className="h-5/6">
      <PatientVitalSignsProvider>
        <PatientVitalSignsSection />
      </PatientVitalSignsProvider>
    </main>
  );
};
