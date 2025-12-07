import { use } from "react";

import FilterSection from "../sections/doctorsSections/filterSection";
import { DoctorsList } from "../sections/doctorsSections/doctorsList";
import { Filter } from "@/modules/doctors/ui/components/filter";

import { IGetDoctorsFiltersResponse } from "@/modules/doctors/services/models/IGetDoctorsFiltersResponse";
import { IResBase } from "@/config/interceptor";

interface DoctorsViewProps {
  filtersPromise: Promise<IResBase<IGetDoctorsFiltersResponse> | undefined>;
  searchParams: {
    centerType?: string;
    name?: string;
    expertiseId?: string;
    workDays?: string;
    provinceId?: string;
    cityId?: string;
    serviceId?: string;
    gender?: string;
    score?: string;
    orderByType?: string;
    page?: string;
    pageSize?: string;
  };
}

export const DoctorsView = ({
  searchParams,
  filtersPromise,
}: DoctorsViewProps) => {
  const filterResponse = use(filtersPromise);

  if (!filterResponse) return null;

  const { data: filters } = filterResponse;

  return (
    <div className="h-full flex items-start justify-start gap-3 z-10 px-4">
      {/* Filter Section */}
      <section className="hidden lg:block sticky right-0 top-20 w-full max-w-md">
        <FilterSection filters={filters} />
      </section>
      {/* Doctor Data */}
      <section className="w-full space-y-2">
        <Filter filters={filters} />
        <DoctorsList searchParams={searchParams} />
      </section>
    </div>
  );
};
