"use client";

import * as z from "zod";
import { useEffect, useMemo, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";

import { getCenterTypes } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useStoreStaticData } from "@/hooks/useStoreStaticData";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { CenterRegisterSchema } from "@/constants/schemas";

import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";

export const BaseInfoStep = () => {
  const { provinces } = useAppLocalStorageStore((s) => s.data);
  const {
    control,
    formState: { errors },
    setValue,
    getValues,
    trigger,
    getFieldState,
    watch,
  } = useFormContext<z.infer<typeof CenterRegisterSchema>>();
  const { getCitiesList, getProvincesList, getCenterTypeList } =
    useStoreStaticData();

  const [provinceOptions, setProvinceOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);
  const [cityOptions, setCityOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);
  const [centerTypeOptions, setCenterTypeOptions] = useState<
    ICustomAutoCompleteOptions<string, string>[]
  >([]);

  const loadProvinceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getProvincesList(params, signal);

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));

    setProvinceOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const loadCityOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getCitiesList(params, signal);

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));

    setCityOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const loadCenterTypeOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getCenterTypeList(params, signal);

    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id.toString(),
    }));

    setCenterTypeOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const handleNext = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    try {
      e.preventDefault();
      e.stopPropagation();

      await trigger("baseInfo");

      const hasError = getFieldState("baseInfo").error;
      if (hasError) return;

      const step = getValues("step");

      setValue("step", step + 1);
    } catch (error) {
      console.log("ERROR_IN_FORGOT_PASSWORD_AUTHENTICATION_STEP", error);
    }
  };

  const selectedProvince = watch("baseInfo.province") as string;

  return (
    <div className="flex flex-col gap-3 w-full max-w-lg">
      <Grid className="w-full">
        <FormLabel htmlFor="name">نام</FormLabel>
        <Controller
          control={control}
          name="baseInfo.name"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              autoFocus
              id="name"
              autoComplete="name"
              placeholder="نام مرکز را وارد کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="baseInfo.name"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>
      <Grid className="w-full">
        <FormLabel htmlFor="centerType">نوع مرکز</FormLabel>
        <Controller
          control={control}
          name="baseInfo.centerType"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              onLoadMore={loadCenterTypeOptions}
              selectOption={centerTypeOptions}
              value={
                centerTypeOptions.find((o) => o.value === field.value) || null
              }
              onChange={(o) => field.onChange(o ? o.value : "")}
              id="centerType"
              autoComplete="centerType"
              placeholder="نوع مرکز را انتخاب کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="baseInfo.centerType"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>
      <Grid className="w-full">
        <FormLabel htmlFor="province">استان</FormLabel>
        <Controller
          control={control}
          name="baseInfo.province"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              onLoadMore={loadProvinceOptions}
              selectOption={provinceOptions}
              value={
                provinceOptions.find((p) => p.value === field.value) || null
              }
              onChange={(o) => field.onChange(o ? o.value : "")}
              id="province"
              autoComplete="province"
              type="number"
              placeholder="استان خود را وارد کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="baseInfo.province"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>
      <Grid className="w-full">
        <FormLabel htmlFor="city">شهر</FormLabel>
        <Controller
          control={control}
          name="baseInfo.city"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              onLoadMore={loadCityOptions}
              disabled={!selectedProvince}
              selectOption={cityOptions}
              value={cityOptions.find((c) => c.value === field.value) || null}
              onChange={(o) => field.onChange(o ? o.value : "")}
              id="city"
              autoComplete="city"
              type="number"
              placeholder="شهر خود را وارد کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="baseInfo.city"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>
      <Grid className="w-full">
        <FormLabel htmlFor="region">منطقه</FormLabel>
        <Controller
          control={control}
          name="baseInfo.region"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={!selectedProvince}
              placeholder="منطقه خود را وارد کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="baseInfo.region"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </Grid>
      <Grid className="lg:my-5 !w-full">
        <ButtonUI
          type="button"
          onClick={handleNext}
          className="!m-0 !w-full lg:!w-fit !shadow-none disabled:!bg-gray-200/80 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
        >
          بعدی
        </ButtonUI>
      </Grid>
    </div>
  );
};
