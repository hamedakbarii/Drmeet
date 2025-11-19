"use client";

import { useState } from "react";

import { useStoreStaticData } from "@/hooks/useStoreStaticData";

import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { usePatientVitalSignsCtx } from "../../context/patientVitalSigns";

import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

export const Filter = () => {
  const {
    states: { isLoading, centerId },
    actions: { setCenterId },
    handlers: { getVitalSignsList },
  } = usePatientVitalSignsCtx();
  const { getCenterList } = useStoreStaticData();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getVitalSignsList();
  };

  const loadCenterOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getCenterList(params, signal);
    if (!data) return;

    const newOptions = data.list.map((item) => ({
      label: item.name,
      value: item.id,
    }));

    setCenterOptions((prev) =>
      params.PageNumber === 1 ? newOptions : [...prev, ...newOptions]
    );

    return data;
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex items-center gap-2 lg:max-w-xs"
    >
      <AutocompleteCustom
        disabled={isLoading}
        label="مرکز"
        fullWidth
        selectOption={centerOptions}
        value={centerOptions.find((c) => c.value === centerId) || null}
        onChange={(o) => setCenterId(o ? o.value : null)}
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
