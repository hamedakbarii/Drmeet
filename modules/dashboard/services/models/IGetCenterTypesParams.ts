import { CenterOwnershipTypes } from "@/constants/enums/centerOwnershipTypes";

export interface IGetCenterTypesParams {
  Title?: string;
  Status: boolean;
  CenterType?: CenterOwnershipTypes;
  PageNumber: number;
  PageSize: number;
}
