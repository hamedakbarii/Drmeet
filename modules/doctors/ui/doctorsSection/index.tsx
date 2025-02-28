import { Doctors } from "./components/doctors";
import { Filter } from "./components/filter";

interface DoctorsSectionProps {
  sortBy?: string;
}

export const DoctorsSection = ({ sortBy }: DoctorsSectionProps) => {
  return (
    <section className="w-full space-y-2">
      <Filter />
      <Doctors sortBy={sortBy} />
    </section>
  );
};
