import { Suspense } from "react";
import Grid from "@mui/material/Grid2";

import { DoctorsSection } from "@/modules/doctors/ui/doctorsSection/doctorsSection";
import { FilterSection } from "@/modules/doctors/ui/filterSection/filterSection";
import { ErrorBoundary } from "react-error-boundary";

interface DoctorPageProps {
  searchParams: Promise<{
    sortBy: string | undefined;
  }>;
}

const DoctorsPage = async ({ searchParams }: DoctorPageProps) => {
  const { sortBy } = await searchParams;

  console.log(sortBy)

  return (
    // TODO: Add proper fallbacks
    <Suspense fallback={<p>Loading....</p>}>
      <ErrorBoundary fallback={<p>Error...</p>}>
        <Grid className="flex items-start justify-start gap-3">
          {/* Filter Section */}
          {/* <FilterSection /> */}
          {/* Doctor Data */}
          <DoctorsSection sortBy={sortBy} />
        </Grid>
      </ErrorBoundary>
    </Suspense>
  );
};

export default DoctorsPage;
