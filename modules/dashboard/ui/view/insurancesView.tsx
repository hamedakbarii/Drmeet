import {
  AdminInsurancesProvider,
  CenterInsurancesProvider,
} from "../context/insurances";
import { InsurancesSection } from "../sections/insurances";

export const InsurancesView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <AdminInsurancesProvider>
        <CenterInsurancesProvider>
          <InsurancesSection />
        </CenterInsurancesProvider>
      </AdminInsurancesProvider>
    </main>
  );
};
