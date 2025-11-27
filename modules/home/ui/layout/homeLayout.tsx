import { Footer } from "@/common/ui/footer";

import { CategorySection } from "../sections/categorySection";
import { HeroSection } from "../sections/heroSection";
import { InfoSection } from "../sections/infoSection";
import { DoctorsListSection } from "../sections/doctorsListSection";
import { ReserveAppointmentSection } from "../sections/reserveAppointmentSection";
import { JoinUs } from "../sections/joinUs";
import { QuestionAnswer } from "../sections/questionAnswer";
import { PatientsOpinion } from "../sections/patientsOpinion";

export const HomeLayout = () => {
  return (
    <main>
      <HeroSection />
      <InfoSection />
      <CategorySection />
      <DoctorsListSection />
      <ReserveAppointmentSection />
      <JoinUs />
      <QuestionAnswer />
      <PatientsOpinion />
      <Footer />
    </main>
  );
};
