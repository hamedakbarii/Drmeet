import { Suspense } from "react";
import { Metadata } from "next";
import { ErrorBoundary } from "react-error-boundary";

import { DoctorsView } from "@/modules/doctors/ui/view/doctorsView";

interface DoctorPageProps {
  searchParams: Promise<{
    sortBy: string | undefined;
  }>;
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "دکتر میت - لیست پزشکان",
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
