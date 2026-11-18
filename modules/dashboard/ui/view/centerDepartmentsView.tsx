import { CenterDepartmentsProvider } from "../context/centerDepartments";
import { CenterDepartmentsSection } from "../sections/centerDepartments";

export const CenterDepartmentsView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CenterDepartmentsProvider>
        <CenterDepartmentsSection />
      </CenterDepartmentsProvider>
    </main>
  );
};
