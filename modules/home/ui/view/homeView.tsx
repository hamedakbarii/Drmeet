import { HeroSection } from "../sections/heroSection";
import { InfoSection } from "../sections/infoSection";
import { CategorySection } from "../sections/categorySection";
import { DoctorsListSection } from "../sections/doctorsListSection";
import { ReserveAppointmentSection } from "../sections/reserveAppointmentSection";
import { JoinUs } from "../sections/joinUs";
import { QuestionAnswer } from "../sections/questionAnswer";
import { PatientsOpinion } from "../sections/patientsOpinion";
import { Footer } from "@/common/ui/footer";

export const HomeView = () => {
  return (
    <>
      <HeroSection />
      <InfoSection />
      <CategorySection />
      <DoctorsListSection />
      <ReserveAppointmentSection />
      <JoinUs />
      <QuestionAnswer />
      <PatientsOpinion />
      <Footer />
    </>
  );
};
