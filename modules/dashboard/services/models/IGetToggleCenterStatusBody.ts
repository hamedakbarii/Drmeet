import { CenterStatus } from "@/constants/enums";

export interface IGetToggleCenterStatusBody {
  centerId: number;
  status: CenterStatus;
}
