"use client";

import { useState } from "react";

import { getCenterSelectList } from "@/common/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useConsultationCtx } from "../../context/consultation";

import { ICONS } from "@/constants/icons";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";

export const Filter = () => {
  const {
    states: { isConsultationListLoading: isLoading, center },
    actions: { setCenter },
    handlers: { getConsultaionList },
  } = useConsultationCtx();
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const [centersList, setCentersList] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    getConsultaionList({});
  };

  const loadCenters = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    if (!userInfo) return;

    const data = await getCenterSelectList(
      {
        Q: params.searchedValue,
        PatientId: userInfo.user.personalInfo.customId,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.name,
      value: item.id,
      picture: item.picture?.startsWith("/") ? item.picture : null,
    }));
    setCentersList((prev) =>
      params.PageNumber === 1 ? options : [...prev, ...options]
    );

    return data;
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex flex-col sm:flex-row items-start gap-2 md:max-w-sm"
    >
      <AutocompleteCustom
        disabled={isLoading}
        label="مرکز"
        fullWidth
        selectOption={centersList}
        onLoadMore={loadCenters}
        value={center}
        onChange={setCenter}
      />

      <ButtonUI
        disabled={isLoading}
        type="submit"
        className="!w-fit lg:!h-fit !bg-primary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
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
