"use client";

import { useState } from "react";

import { getCenters } from "@/common/services";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useReservedTimesCtx } from "../../context/reservedTimes";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";

export const Filter = () => {
  const {
    states: { center, isLoading },
    actions: { setCenter },
    handlers: { getReservedTimes },
  } = useReservedTimesCtx();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const loadCenterOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getCenters(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal }
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id,
    }));

    setCenterOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getReservedTimes();
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-start gap-2 lg:max-w-xs"
    >
      <AutocompleteCustom
        disabled={isLoading}
        loading={isLoading}
        fullWidth
        label="مرکز"
        selectOption={centerOptions}
        value={center}
        onChange={(o) => setCenter(o)}
        onLoadMore={loadCenterOptions}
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
