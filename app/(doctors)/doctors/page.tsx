import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import Grid from "@mui/material/Grid2";

import { DoctorsSection } from "@/modules/doctors/ui/doctorsSection";
import { FilterSection } from "@/modules/doctors/ui/filterSection/filterSection";

interface DoctorPageProps {
  searchParams: Promise<{
    sortBy: string | undefined;
  }>;
}

const DoctorsPage = async ({ searchParams }: DoctorPageProps) => {
  const { sortBy } = await searchParams;

  return (
    // TODO: Add proper fallbacks
    <Suspense fallback={<p>Loading....</p>}>
      <ErrorBoundary fallback={<p>Error...</p>}>
        <Grid className="flex items-start justify-start gap-3 z-10 px-4">
          {/* Filter Section */}
          <div className="hidden lg:block sticky right-0 top-20 w-full max-w-md">
            <FilterSection />
          </div>
          {/* Doctor Data */}
          <DoctorsSection sortBy={sortBy} />
        </Grid>
      </ErrorBoundary>
    </Suspense>
  );
};

export default DoctorsPage;
