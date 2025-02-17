import { Button } from "@mui/material";
import Grid from "@mui/material/Grid2";

export default function Home() {
  console.log("ASDAS");
  return (
    <Grid container columns={2} padding={1} columnSpacing={1}>
      <Grid className=" w-1/2 p-2 rounded-lg bg-black text-white">
        چطوره حال شما
      </Grid>
      <Grid className="p-2 rounded-lg bg-black text-white">سلام به شما</Grid>
      <Button size="large" className="">
        ثبت
      </Button>
    </Grid>
  );
}
