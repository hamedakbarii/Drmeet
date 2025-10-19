import { PatientTypes } from "@/constants/enums/patientTypes";

export interface ILoginBody {
  username: string;
  password: string;
  typeOrigin: PatientTypes;
}
