import { Doctors } from "./doctors";
import { Filter } from "./filter";

export const DoctorsSection = () => {
  return (
    <section className="w-full h-full overflow-y-auto pl-5">
      <Filter />
      <Doctors />
    </section>
  );
};
