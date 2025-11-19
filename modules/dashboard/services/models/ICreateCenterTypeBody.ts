import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

export interface ICreateCenterTypeBody {
  name: string;
  centerType: CenterOwnershipTypes;
  status: boolean;
}
