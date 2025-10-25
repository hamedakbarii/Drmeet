import { CentersList } from "../sections/centers/centersList";
import { Filter } from "../sections/centers/filter";
import { FilterSection } from "../sections/centers/filterSection";

import { ICenterPageSearchParams } from "@/app/(pages)/centers/page";

interface CentersViewProps {
  searchParams: ICenterPageSearchParams;
}

export const CentersView = ({ searchParams }: CentersViewProps) => {
  return (
    <div className="h-full flex items-start justify-start gap-3 z-10 px-4">
      {/* Filter Section */}
      <section className="hidden lg:block sticky right-0 top-20 w-full max-w-md">
        <FilterSection />
      </section>
      {/* Center Data */}
      <section className="w-full space-y-2">
        <Filter />
        <CentersList searchParams={searchParams} />
      </section>
    </div>
  );
};
