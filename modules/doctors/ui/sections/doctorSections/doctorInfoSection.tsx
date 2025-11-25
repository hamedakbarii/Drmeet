import Grid from "@mui/material/Grid2";

import { DoctorInfo } from "../../components/doctorInfo";
import { VisitInfo } from "../../components/visitInfo";

import { IGetDoctorByIdResponse } from "@/modules/doctors/services/models/IGetDoctorByIdResponse";

interface DoctorInfoSectionProps {
  doctor: IGetDoctorByIdResponse;
  centerId?: string;
  departmentId?: string;
  serviceId?: string;
}

export const DoctorInfoSection = ({
  doctor,
  centerId,
  departmentId,
  serviceId,
}: DoctorInfoSectionProps) => {
  return (
    <Grid className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <DoctorInfo doctor={doctor} />
      <VisitInfo
        doctor={doctor}
        centerId={centerId}
        departmentId={departmentId}
        serviceId={serviceId}
      />
    </Grid>
  );
};
