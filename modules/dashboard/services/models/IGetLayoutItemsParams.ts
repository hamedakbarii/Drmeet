import { LayoutPageType } from "@/constants/enums/layoutPageType";

export interface IGetLayoutItemsParams {
  PageType?: LayoutPageType;
  PageNumber?: number;
  PageSize?: number;
}
