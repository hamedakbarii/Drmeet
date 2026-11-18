import { ExpertisesProvider } from "../context/expertises";
import { ExpertisesSection } from "../sections/expertises";

export const ExpertisesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <ExpertisesProvider>
        <ExpertisesSection />
      </ExpertisesProvider>
    </main>
  );
};
