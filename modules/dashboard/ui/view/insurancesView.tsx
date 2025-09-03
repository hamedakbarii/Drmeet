import { InsurancesProvider } from "../context/insurances";
import { InsurancesSection } from "../sections/insurances";

export const InsurancesView = () => {
  return (
    <main className="h-5/6">
      <InsurancesProvider>
        <InsurancesSection />
      </InsurancesProvider>
    </main>
  );
};
