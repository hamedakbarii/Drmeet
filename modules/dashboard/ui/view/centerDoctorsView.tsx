import { CenterDoctorsProvider } from "../context/centerDoctors";
import { CenterDoctorsSection } from "../sections/centerDoctors";

export const CenterDoctorsView = () => {
  return (
    <main className="h-5/6">
      <CenterDoctorsProvider>
        <CenterDoctorsSection />
      </CenterDoctorsProvider>
    </main>
  );
};
