"use client";

import { useEffect, useState } from "react";

import { getCenters, getCenterSelectList } from "@/common/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DatePickerUI } from "@/common/ui/datePickerUI";

import { useReceptionRecordsCtx } from "../../context/receptionRecord";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, center, date, receptionRecords },
    actions: { setCenter, setDate },
    handlers: { getReceptionRecords },
  } = useReceptionRecordsCtx();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const [isFirstLoad, setIsFirstLoad] = useState(true);

  const loadCenterOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    if (!userInfo) return;
    const data = await getCenterSelectList(
      {
        Q: params.searchedValue,
        PatientId: userInfo.user.personalInfo.customId,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal },
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id,
    }));

    setCenterOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    if (isFirstLoad && newOptions.length > 0 && !center) {
      setCenter(newOptions[0]);
      // await getReceptionRecords();
      setIsFirstLoad(false);
    }

    return data;
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    await getReceptionRecords();
  };

  useEffect(() => {
    console.log("--receptionRecords ==>", receptionRecords?.list);
  }, [receptionRecords]);

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex flex-wrap md:flex-nowrap items-start gap-2 md:max-w-full lg:max-w-4/6 2xl:max-w-1/3"
    >
      <DatePickerUI
        disabled={isLoading}
        fullWidth
        mode="range"
        value={date}
        onChange={(v) => setDate(v as DayRange)}
      />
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
