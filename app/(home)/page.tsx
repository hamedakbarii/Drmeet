import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import Grid from "@mui/material/Grid2";

import { Header } from "@/modules/home/ui/heroSection/header";

import { SearchParamsTypes } from "@/constants/types";

interface HomeProps {
  searchParams: Promise<SearchParamsTypes>;
}

const Home = async ({ searchParams }: HomeProps) => {
  const params = await searchParams;

  // const { data } = await DoctorServices.get({ doctorName });

  return (
    // TODO: Add proper fallbacks
    <Suspense fallback={<p>Loading....</p>}>
      <ErrorBoundary fallback={<p>Error...</p>}>
        <Grid container columns={2}>
          <Header params={params} />
        </Grid>
      </ErrorBoundary>
    </Suspense>
  );
};

export default Home;
