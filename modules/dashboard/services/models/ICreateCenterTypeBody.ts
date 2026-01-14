import { CenterOwnershipTypes } from "@/constants/enums";

export interface ICreateCenterTypeBody {
  name: string;
  centerType: CenterOwnershipTypes;
  status: boolean;
}
