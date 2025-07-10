import { CategorySection } from "../sections/categorySection";
import { HeroSection } from "../sections/heroSection";

import { SearchParamsTypes } from "@/constants/types";
import { InfoSection } from "../sections/infoSection";
import { DoctorsListSection } from "../sections/doctorsListSection";
import { ReserveAppointmentSection } from "../sections/reserveAppointmentSection";

interface HomeViewProps {
  searchParams?: SearchParamsTypes;
}

export const HomeLayout = ({ searchParams }: HomeViewProps) => {
  return (
    <div className="">
      <HeroSection searchParams={searchParams} />;
      <InfoSection />
      <CategorySection />
      <DoctorsListSection />
      <ReserveAppointmentSection />
    </div>
  );
};
