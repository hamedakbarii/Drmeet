"use client";

import { useState } from "react";

import { getDoctorsSelectList } from "@/modules/doctors/services";
import { getCenterTypes } from "@/common/services";
import { getIranCities, getIranProvinces } from "@/modules/dashboard/services";
import { cn } from "@/lib/cn";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useCentersCtx } from "../../context/centers";

import { ICONS } from "@/constants/icons";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

export const Filter = () => {
  const {
    states: { isLoading, centerType, doctor, city, title, province },
    actions: { setCenterType, setCity, setProvince, setTitle, setDoctor },
    handlers: { getCentersList },
  } = useCentersCtx();

  const [doctorOptions, setDoctorOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);
  const [centerTypeOptions, setCenterTypeOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [provinceOptions, setProvinceOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [cityOptions, setCityOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const loadDoctorOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getDoctorsSelectList(
      {
        Q: params.searchedValue,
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

  // TODO: Replace with selectList API
  const loadCenterTypesOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getCenterTypes(
      {
        Title: params.searchedValue,
        Status: true,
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

    setCenterTypeOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  // TODO: Replace with selectList API
  const loadProvinceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getIranProvinces(
      {
        Title: params.searchedValue,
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

    setProvinceOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  // TODO: Replace with selectList API
  const loadCityOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getIranCities(
      {
        Title: params.searchedValue,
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

    setCityOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    getCentersList({});
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full flex flex-wrap md:flex-nowrap items-start gap-2 md:max-w-full lg:max-w-3/4"
    >
      <TextFieldUI
        fullWidth
        disabled={isLoading}
        label="نام مرکز"
        value={title}
        onChange={setTitle}
      />
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="پزشک"
        selectOption={doctorOptions}
        value={doctor}
        onChange={setDoctor}
        onLoadMore={loadDoctorOptions}
      />
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="نوع مرکز"
        selectOption={centerTypeOptions}
        value={centerType}
        onChange={(o) => setCenterType(o ? o : centerTypeOptions[0])}
        onLoadMore={loadCenterTypesOptions}
      />
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="استان"
        selectOption={provinceOptions}
        value={province}
        onChange={(o) => setProvince(o ? o : provinceOptions[0])}
        onLoadMore={loadProvinceOptions}
      />
      <AutocompleteCustom
        fullWidth
        disabled={isLoading}
        loading={isLoading}
        label="شهر"
        selectOption={cityOptions}
        value={city}
        onChange={(o) => setCity(o ? o : cityOptions[0])}
        onLoadMore={loadCityOptions}
      />

      <ButtonUI
        disabled={isLoading}
        type="submit"
        className="!w-fit !min-w-fit lg:!h-fit !px-3 !py-[9.5px]"
      >
        {isLoading ? (
          <ICONS.Loader className="size-5 animate-spin" />
        ) : (
          <ICONS.Search className="size-5" />
        )}
      </ButtonUI>
      <ButtonUI
        disabled={isLoading}
        color="secondary"
        className="!w-fit !min-w-fit lg:!h-fit !px-3 !py-[9.5px]"
        onClick={() => getCentersList({ reset: true })}
      >
        <ICONS.Refresh className={cn("size-5", isLoading && "animate-spin")} />
      </ButtonUI>
    </form>
  );
};
