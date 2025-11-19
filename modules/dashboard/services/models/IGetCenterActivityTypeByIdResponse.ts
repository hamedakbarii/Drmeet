import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

export interface IGetCenterActivityTypeByIdResponse {
  id: number;
  name: string;
  status: boolean;
  centerType: CenterOwnershipTypes;
  order: number;
}
