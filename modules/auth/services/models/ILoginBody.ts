import { PatientTypes, User } from "@/constants/enums";

export interface ILoginBody {
  username: string;
  password: string;
  typeOrigin: PatientTypes;
  userType: User;
}
