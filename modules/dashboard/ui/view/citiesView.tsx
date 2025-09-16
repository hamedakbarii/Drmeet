import { CitiesProvider } from "../context/cities";
import { CitiesSection } from "../sections/cities";

export const CitiesView = () => {
  return (
    <main className="h-5/6">
      <CitiesProvider>
        <CitiesSection />
      </CitiesProvider>
    </main>
  );
};
