import Grid from "@mui/material/Grid2";

import { DoctorInfo } from "../../components/doctorInfo";
import { VisitInfo } from "../../components/visitInfo";

import { doctors } from "@/constants/fakeData";

interface DoctorInfoSectionProps {
  doctor: (typeof doctors)[number];
}

export const DoctorInfoSection = ({ doctor }: DoctorInfoSectionProps) => {
  return (
    <Grid className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <DoctorInfo doctor={doctor} />
      <VisitInfo doctor={doctor} />
    </Grid>
  );
};
