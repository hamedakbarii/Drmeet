import Grid from "@mui/material/Grid2";

import { DoctorInfo } from "../../components/doctorInfo";
import { VisitInfo } from "../../components/visitInfo";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorInfoSectionProps {
  doctor: IGetDoctorByIdResponse;
  centerId?: string;
}

export const DoctorInfoSection = ({
  doctor,
  centerId,
}: DoctorInfoSectionProps) => {
  return (
    <Grid className="grid lg:grid-cols-3 gap-5">
      <DoctorInfo doctor={doctor} />
      <VisitInfo doctor={doctor} centerId={centerId} />
    </Grid>
  );
};
