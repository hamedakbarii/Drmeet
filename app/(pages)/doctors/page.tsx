import { Metadata } from "next";
import { Suspense } from "react";

import { getDoctorFilters } from "@/modules/doctors/services";

import { DoctorsView } from "@/modules/doctors/ui/view/doctorsView";
import { FilterSectionSkeleton } from "@/modules/doctors/ui/sections/doctorsSections/filterSection";

export interface IDoctorPageSearchParams {
  centerType?: string;
  name?: string;
  expertiseId?: string;
  workDays?: string;
  provinceId?: string;
  centerId?: string;
  cityId?: string;
  serviceId?: string;
  gender?: string;
  score?: string;
  orderByType?: string;
  page?: string;
  pageSize?: string;
}

interface DoctorPageProps {
  searchParams: Promise<IDoctorPageSearchParams>;
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL!),
  title: "دکترمیت - لیست پزشکان",
  description: "لیست تمام پزشکان",
  applicationName: "drMeet",
  openGraph: {
    images: ["/images/logo.png"],
  },
  twitter: {
    images: ["/images/logo.png"],
  },
};

const DoctorsPage = async ({ searchParams }: DoctorPageProps) => {
  const params = await searchParams;

  const filtersPromise = getDoctorFilters();

  return (
    <Suspense key="doctor-filters-loading" fallback={<FilterSectionSkeleton />}>
      <DoctorsView searchParams={params} filtersPromise={filtersPromise} />
    </Suspense>
  );
};

export default DoctorsPage;
