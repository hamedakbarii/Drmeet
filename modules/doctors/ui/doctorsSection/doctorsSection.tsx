import { Doctors } from "./doctors";
import { Filter } from "./filter";

interface DoctorsSectionProps {
  sortBy?: string;
}

export const DoctorsSection = ({ sortBy }: DoctorsSectionProps) => {
  return (
    <section className="w-full h-full overflow-y-auto pl-5">
      <Filter />
      <Doctors sortBy={sortBy} />
    </section>
  );
};
