import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { HomeLayout } from "@/modules/home/ui/layout/homeLayout";

import { SearchParamsTypes } from "@/constants/types";

interface HomeProps {
  searchParams: Promise<SearchParamsTypes>;
}

const Home = async ({ searchParams }: HomeProps) => {
  const params = await searchParams;

  return (
    // TODO: Add proper fallbacks
    <Suspense fallback={<p>Loading....</p>}>
      <ErrorBoundary fallback={<p>Error...</p>}>
        <HomeLayout searchParams={params} />
      </ErrorBoundary>
    </Suspense>
  );
};

export default Home;
