import { LayoutPageType } from "@/constants/enums";

export interface IGetLayoutItemsParams {
  PageType?: LayoutPageType;
  PageNumber?: number;
  PageSize?: number;
}
