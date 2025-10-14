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
  const { getProvinces } = useStoreStaticData();

  const [centerTypeOptions, setCenterTypesOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const getCenterTypesOptions = async () => {
    try {
      const data = await getCenterTypes({
        Status: false,
        PageNumber: 1,
        PageSize: 50,
      });
      if (!data) return;

      const options = data.list.map((d) => ({
        label: d.name,
        value: d.id,
      }));

      setCenterTypesOptions(options);
    } catch (error) {
      console.log("ERROR_IN_GETTING_CENTER_TYPES", error);
    }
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

  useEffect(() => {
    getCenterTypesOptions();
    if (!provinces) getProvinces();
  }, []);

  const selectedProvince = watch("baseInfo.province") as string;
  const provinceOptions = useMemo(() => {
    if (!provinces) return [];

    return provinces.map((p) => ({ label: p.name, value: p.id.toString() }));
  }, [provinces]);
  const citiesOptions = useMemo(() => {
    if (!provinces || !selectedProvince) return [];

    const targetProvince = provinces.find(
      (p) => p.id.toString() === selectedProvince
    );
    if (!targetProvince) return [];

    return targetProvince.cities.map((c) => ({
      label: c.name,
      value: c.id.toString(),
    }));
  }, [provinces, selectedProvince]);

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
            <p className="text-rose-500 text-sm">{message}</p>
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
              selectOption={centerTypeOptions}
              value={
                centerTypeOptions.find((o) => o.value === +field.value) || null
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
            <p className="text-rose-500 text-sm">{message}</p>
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
            <p className="text-rose-500 text-sm">{message}</p>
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
              disabled={!selectedProvince}
              selectOption={citiesOptions}
              value={citiesOptions.find((c) => c.value === field.value) || null}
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
            <p className="text-rose-500 text-sm">{message}</p>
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
            <p className="text-rose-500 text-sm">{message}</p>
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
