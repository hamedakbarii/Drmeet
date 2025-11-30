"use client";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import {
  layoutPageTypeOptions,
  useAdminCustomizationCtx,
} from "../../../context/customization";

import { ICONS } from "@/constants/icons";

export const Filter = () => {
  const {
    states: { pageType, isLoading },
    actions: { setPageType },
    handlers: { getLayoutItemsList },
  } = useAdminCustomizationCtx();

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getLayoutItemsList();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-center gap-2 lg:max-w-xs"
    >
      <AutocompleteCustom
        disabled={isLoading}
        loading={isLoading}
        fullWidth
        label="صفحه"
        selectOption={layoutPageTypeOptions}
        value={layoutPageTypeOptions.find((o) => o.value === pageType) || null}
        onChange={(o) => setPageType(o ? o.value : null)}
      />
      <ButtonUI
        disabled={isLoading}
        type="submit"
        className="!w-fit lg:!h-fit !bg-secondary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
      >
        {isLoading ? (
          <ICONS.Loader className="size-5 animate-spin" />
        ) : (
          <ICONS.Search className="size-5" />
        )}
      </ButtonUI>
    </form>
  );
};
