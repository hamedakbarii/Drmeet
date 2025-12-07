import { PatientTypes } from "@/constants/enums/patientTypes";
import { User } from "@/constants/enums/user";

export interface ILoginBody {
  username: string;
  password: string;
  typeOrigin: PatientTypes;
  userType: User
}
