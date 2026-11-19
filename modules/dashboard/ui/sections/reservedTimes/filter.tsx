"use client";

import { useRef, useState } from "react";

import { getCenters, getCenterSelectList } from "@/common/services";
import { getDoctorsSelectList } from "@/modules/doctors/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DatePickerUI } from "@/common/ui/datePickerUI";

import { useReservedTimesCtx } from "../../context/reservedTimes";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { DayRange } from "@hassanmojab/react-modern-calendar-datepicker";

export const Filter = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { isLoading, center, doctorId, date },
    actions: { setCenter, setDoctorId, setDate },
    handlers: { getReservedTimes },
  } = useReservedTimesCtx();

  const [centerOptions, setCenterOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [doctorOptions, setDoctorOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  // انتخاب خودکار اولین مرکز فقط در بارگذاری اولیه
  const hasSelectedDefaultCenter = useRef(false);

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

    // به صورت پیش فرض اولین مرکز انتخاب شود تا جدول بر اساس آن جستجو کند
    if (
      params.PageNumber === 1 &&
      !hasSelectedDefaultCenter.current &&
      newOptions.length > 0
    ) {
      hasSelectedDefaultCenter.current = true;
      setCenter(newOptions[0].value);
    }

    return data;
  };

  const loadDoctorOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    if (!userInfo) return;

    const data = await getDoctorsSelectList(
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
      label: d.fullName,
      value: d.id,
      picture: d.picture?.startsWith("/") ? d.picture : null,
    }));

    setDoctorOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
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
      className="w-full flex flex-wrap md:flex-nowrap items-start gap-2 md:max-w-full lg:max-w-5/6 2xl:max-w-1/2"
    >
      <DatePickerUI
        disabled={isLoading}
        fullWidth
        mode="range"
        value={date}
        onChange={(v) => setDate(v as DayRange)}
      />
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="پزشک"
        selectOption={doctorOptions}
        value={doctorOptions.find((d) => d.value === doctorId) || null}
        onChange={(o) => setDoctorId(o ? o.value : null)}
        onLoadMore={loadDoctorOptions}
      />
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="مرکز"
        selectOption={centerOptions}
        value={centerOptions.find((c) => c.value === center) || null}
        onChange={(o) => setCenter(o ? o.value : null)}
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
