import { PatientTypes } from "@/constants/enums/patientTypes";

export interface ILoginPatientBody {
  username: string;
  password: string;
  patientType: PatientTypes;
}
