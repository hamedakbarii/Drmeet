import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { DoctorsView } from "@/modules/doctors/ui/view/doctorsView";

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
        <DoctorsView sortBy={sortBy} />
      </ErrorBoundary>
    </Suspense>
  );
};

export default DoctorsPage;
