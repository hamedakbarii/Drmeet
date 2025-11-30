"use client";

import { createContext, useContext, useState } from "react";

import { getLayoutItems } from "@/modules/dashboard/services";

import { IAdminCustomizationCtx } from "./models/IAdminCustomizationCtx";
import { IGetLayoutItemsResponse } from "@/modules/dashboard/services/models/IGetLayoutItemsResponse";
import { LayoutPageType } from "@/constants/enums/layoutPageType";

const AdminCustomizationCtx = createContext<IAdminCustomizationCtx | null>(
  null
);

/** @internal */
const AdminCustomizationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [layoutItemsList, setLayoutItemsList] =
    useState<IGetLayoutItemsResponse | null>(null);
  const [selectedLayoutItem, setSelectedLayoutItem] = useState<
    IGetLayoutItemsResponse["list"][number] | null
  >(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageType, setPageType] = useState<LayoutPageType | null>(null);

  const getLayoutItemsList = async () => {
    try {
      setIsLoading(true);

      const data = await getLayoutItems({
        PageType: pageType ?? undefined,
        PageNumber: pageNumber,
        PageSize: 15,
      });
      if (!data) return;

      setLayoutItemsList(data);
    } catch (error) {
      console.log("ERROR_IN_GETTING_LAYOUT_ITEMS", error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: IAdminCustomizationCtx = {
    states: {
      isLoading,
      layoutItemsList,
      pageNumber,
      selectedLayoutItem,
      pageType,
    },
    actions: { setPageNumber, setSelectedLayoutItem, setPageType },
    handlers: { getLayoutItemsList },
  };

  return (
    <AdminCustomizationCtx value={value}>{children}</AdminCustomizationCtx>
  );
};

const useAdminCustomizationCtx = () => {
  const ctx = useContext(AdminCustomizationCtx);
  if (!ctx) {
    throw new Error(
      "AdminCustomizationCtx must be used within a ReceptionRecordsProvider"
    );
  }
  return ctx;
};

export { AdminCustomizationProvider, useAdminCustomizationCtx };
