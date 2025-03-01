import { Filter } from "@/modules/doctors/ui/sections/doctorsSections/listSection/components/filter";
import { Doctors } from "@/modules/doctors/ui/sections/doctorsSections/listSection";
import { FilterSection } from "@/modules/doctors/ui/sections/doctorsSections/filterSection";

interface DoctorsViewProps {
  sortBy?: string;
}

export const DoctorsView = ({ sortBy }: DoctorsViewProps) => {
  return (
    <main className="flex items-start justify-start gap-3 z-10 px-4">
      {/* Filter Section */}
      <section className="hidden lg:block sticky right-0 top-20 w-full max-w-md">
        <FilterSection />
      </section>
      {/* Doctor Data */}
      <section className="w-full space-y-2">
        <Filter />
        <Doctors sortBy={sortBy} />
      </section>
    </main>
  );
};
