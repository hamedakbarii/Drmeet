import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import {
  ILayoutPageTypeLabel,
  LayoutPageType,
  LayoutPageTypeLabel,
} from "@/constants/enums/layoutPageType";

export * from "./adminCustomizationProvider";
export * from "./centerCustomizationProvider";

export const layoutPageTypeOptions = Object.entries(LayoutPageType)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: LayoutPageTypeLabel[value as LayoutPageType],
    value: value as LayoutPageType,
  })) as ICustomAutoCompleteOptions<ILayoutPageTypeLabel, LayoutPageType>[];
