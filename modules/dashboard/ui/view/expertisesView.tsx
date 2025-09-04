import { ExpertisesProvider } from "../context/expertises";
import { ExpertisesSection } from "../sections/expertises";

export const ExpertisesView = () => {
  return (
    <main className="h-5/6">
      <ExpertisesProvider>
        <ExpertisesSection />
      </ExpertisesProvider>
    </main>
  );
};
