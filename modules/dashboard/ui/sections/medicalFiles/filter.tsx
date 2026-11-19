"use client";

import { useRef, useState } from "react";

import { getCenterSelectList } from "@/common/services";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useMedicalFilesCtx } from "../../context/medicalFiles";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { center, isLoading },
    actions: { setCenter },
    handlers: { getMedicalFiles },
  } = useMedicalFilesCtx();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  // انتخاب خودکار اولین مرکز فقط در بارگذاری اولیه
  const hasSelectedDefaultCenter = useRef(false);

  const loadCenterOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    if (!userInfo) return;

    const data = await getCenterSelectList(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PatientId: userInfo.user.personalInfo.customId,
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

    // به صورت پیش فرض اولین مرکز انتخاب شود تا جدول بر اساس آن جستجو کند
    if (
      params.PageNumber === 1 &&
      !hasSelectedDefaultCenter.current &&
      newOptions.length > 0
    ) {
      hasSelectedDefaultCenter.current = true;
      setCenter(newOptions[0]);
    }

    return data;
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getMedicalFiles();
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
        label="مرکز"
        selectOption={centerOptions}
        value={center}
        onChange={(o) => setCenter(o)}
        onLoadMore={loadCenterOptions}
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
