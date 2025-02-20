import { Header } from "@/modules/home/ui/hero-section/header";
import Grid from "@mui/material/Grid2";

export default function Home() {
  return (
    <Grid container columns={2}>
      <Grid className="w-full text-white">
        <Header />
      </Grid>

    </Grid>
  );
}
