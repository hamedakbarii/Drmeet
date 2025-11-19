import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

export interface IEditCenterTypeBody {
  id: number;
  name: string;
  centerType: CenterOwnershipTypes;
  status: boolean;
}
