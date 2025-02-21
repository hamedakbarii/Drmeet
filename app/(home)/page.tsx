import Grid from "@mui/material/Grid2";

import { Header } from "@/modules/home/ui/heroSection/header";

interface HomeProps {
  searchParams: Promise<{
    doctorName: string;
  }>;
}
const Home = async ({ searchParams }: HomeProps) => {
  const { doctorName } = await searchParams;

  // const { data } = await DoctorServices.get({ doctorName });

  return (
    <Grid container columns={2}>
      <Header doctorName={doctorName} />
    </Grid>
  );
};

export default Home;
