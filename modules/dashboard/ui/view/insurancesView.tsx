import {
  AdminInsurancesProvider,
  CenterInsurancesProvider,
} from "../context/insurances";
import { InsurancesSection } from "../sections/insurances";

export const InsurancesView = () => {
  return (
    <main className="h-5/6">
      <AdminInsurancesProvider>
        <CenterInsurancesProvider>
          <InsurancesSection />
        </CenterInsurancesProvider>
      </AdminInsurancesProvider>
    </main>
  );
};
