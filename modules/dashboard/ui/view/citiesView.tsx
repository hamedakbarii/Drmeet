import { CitiesProvider } from "../context/cities";
import { CitiesSection } from "../sections/cities";

export const CitiesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CitiesProvider>
        <CitiesSection />
      </CitiesProvider>
    </main>
  );
};
