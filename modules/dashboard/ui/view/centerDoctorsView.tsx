import { CenterDoctorsProvider } from "../context/centerDoctors";
import { CenterDoctorsSection } from "../sections/centerDoctors";

export const CenterDoctorsView = () => {
  return (
    <main className="dashboard-fill flex flex-1 flex-col min-h-0">
      <CenterDoctorsProvider>
        <CenterDoctorsSection />
      </CenterDoctorsProvider>
    </main>
  );
};
