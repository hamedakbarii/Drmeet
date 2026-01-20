import { CenterOwnershipTypes } from "@/constants/enums";

export interface IGetCenterTypesParams {
  Title?: string;
  Status: boolean;
  CenterType?: CenterOwnershipTypes;
  PageNumber?: number;
  PageSize?: number;
}
