import { Metadata } from "next";
import { Suspense } from "react";

import { FilterSectionSkeleton } from "@/modules/doctors/ui/sections/doctorsSections/filterSection";
import { CentersView } from "@/modules/centers/ui/view/centersView";

export type ICenterPageSearchParams = {
  q?: string;
  insuranceId?: string;
  provinceId?: string;
  cityId?: string;
  centerType?: string;
  page?: string;
  pageSize?: string;
};

interface CenterPageProps {
  searchParams: Promise<ICenterPageSearchParams>;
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

const CentersPage = async ({ searchParams }: CenterPageProps) => {
  const params = await searchParams;

  return (
    <Suspense key="doctor-filters-loading" fallback={<FilterSectionSkeleton />}>
      <CentersView searchParams={params} />
    </Suspense>
  );
};

export default CentersPage;
