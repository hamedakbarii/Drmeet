import { CenterOwnershipTypes } from "@/constants/enums";

export interface IGetCenterActivityTypeByIdResponse {
  id: number;
  name: string;
  status: boolean;
  centerType: CenterOwnershipTypes;
  order: number;
}
