import Grid from "@mui/material/Grid2";

import { Header } from "@/modules/home/ui/sections/heroSection/header";

import { SearchParamsTypes } from "@/constants/types";

interface HeroSectionProps {
  searchParams: SearchParamsTypes;
}

export const HeroSection = ({ searchParams }: HeroSectionProps) => {
  return (
    <Grid container columns={2}>
      <Header params={searchParams} />
    </Grid>
  );
};
