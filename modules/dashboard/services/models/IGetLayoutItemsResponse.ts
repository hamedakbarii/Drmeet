import { LayoutPageType } from "@/constants/enums/layoutPageType";
import { IPagination } from "@/constants/types";

export interface IGetLayoutItemsResponse {
  list: IList[];
  pagination: IPagination;
}

interface IList {
  id: number;
  title: string;
  pageType: LayoutPageType;
  priority: number;
  indexFromUI: number;
}
