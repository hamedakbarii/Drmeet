import { CenterDepartmentsProvider } from "../context/centerDepartments";
import { CenterDepartmentsSection } from "../sections/centerDepartments";

export const CenterDepartmentsView = () => {
  return (
    <main className="h-5/6">
      <CenterDepartmentsProvider>
        <CenterDepartmentsSection />
      </CenterDepartmentsProvider>
    </main>
  );
};
