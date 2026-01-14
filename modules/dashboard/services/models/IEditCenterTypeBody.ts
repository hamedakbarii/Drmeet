import { CenterOwnershipTypes } from "@/constants/enums";

export interface IEditCenterTypeBody {
  id: number;
  name: string;
  centerType: CenterOwnershipTypes;
  status: boolean;
}
