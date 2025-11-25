"use client";

import * as z from "zod";
import { Controller, useFormContext } from "react-hook-form";
import { FormLabel } from "@mui/material";
import { useState } from "react";
import { ErrorMessage } from "@hookform/error-message";

import { getInsurnacesSelectList } from "@/common/services";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { PasswordField } from "@/common/ui/passwordField";
import { DatePickerUI } from "@/common/ui/datePickerUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { EditProfileSchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";

interface UserInfoSectonProps {
  isPending: boolean;
}

export const UserInfoSecton = ({ isPending }: UserInfoSectonProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext<z.infer<typeof EditProfileSchema>>();

  const [insuranceOptions, setInsuranceOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);
  const [supplementInsuranceOptions, setSupplementInsuranceOptions] = useState<
    ICustomAutoCompleteOptions<string, number, never, string | null>[]
  >([]);

  const loadInsuranceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getInsurnacesSelectList(
      {
        Q: params.searchedValue,
        IsBaseInsurance: true,
        PageNumber: params.PageNumber,
        PageSize: 50,
      },
      { signal }
    );

    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.name,
      value: item.id,
      picture: item.picture,
    }));

    setInsuranceOptions((prev) =>
      params.PageNumber === 1 ? [...options] : [...prev, ...options]
    );

    return data;
  };

  const loadSupplementInsuranceOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getInsurnacesSelectList(
      {
        Q: params.searchedValue,
        IsBaseInsurance: false,
        PageNumber: params.PageNumber,
        PageSize: 50,
      },
      { signal }
    );

    if (!data) return;

    const options = data.list.map((item) => ({
      label: item.name,
      value: item.id,
      picture: item.picture,
    }));

    setSupplementInsuranceOptions((prev) =>
      params.PageNumber === 1 ? [...options] : [...prev, ...options]
    );

    return data;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div className="space-y-1">
        <FormLabel htmlFor="userName">نام کاربری</FormLabel>
        <Controller
          control={control}
          name="userName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled
              placeholder="نام کاربری"
              autoComplete="userName"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="userName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel htmlFor="password">رمز عبور جدید</FormLabel>
        <Controller
          control={control}
          name="password"
          render={({ field }) => (
            <PasswordField
              {...field}
              disabled={isPending}
              autoComplete="current-password"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="password"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel htmlFor="firstName">نام</FormLabel>
        <Controller
          control={control}
          name="firstName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending}
              placeholder="نام"
              autoComplete="firstName"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="firstName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel htmlFor="lastName">نام خانوادگی</FormLabel>
        <Controller
          control={control}
          name="lastName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending}
              autoComplete="lastName"
              placeholder="نام خانوادگی"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="lastName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>
      <div className="space-y-2">
        <FormLabel htmlFor="mobile">تلفن همراه</FormLabel>
        <Controller
          control={control}
          name="mobile"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              type="number"
              disabled={isPending}
              placeholder="تلفن همراه"
              autoComplete="mobile"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="mobile"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel htmlFor="nationalCode">کد ملی</FormLabel>
        <Controller
          control={control}
          name="nationalCode"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={true}
              autoComplete="nationalCode"
              placeholder="کد ملی"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="nationalCode"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel htmlFor="insurance">بیمه</FormLabel>
        <Controller
          control={control}
          name="insurance"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              placeholder="بیمه"
              selectOption={insuranceOptions}
              value={
                insuranceOptions.find((o) => o.value === field.value) || null
              }
              onChange={(o) => field.onChange(o ? o.value : 0)}
              onLoadMore={loadInsuranceOptions}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="insurance"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel htmlFor="supplementInsurance">بیمه تکمیلی</FormLabel>
        <Controller
          control={control}
          name="supplementInsurance"
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              placeholder="بیمه تکمیلی"
              selectOption={supplementInsuranceOptions}
              value={
                supplementInsuranceOptions.find(
                  (o) => o.value === field.value
                ) || null
              }
              onChange={(o) => field.onChange(o ? o.value : 0)}
              onLoadMore={loadSupplementInsuranceOptions}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="supplementInsurance"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>

      <div className="space-y-2">
        <FormLabel htmlFor="birthDay">تاریخ تولد</FormLabel>
        <Controller
          control={control}
          name="birthDay"
          render={({ field }) => (
            <DatePickerUI
              {...field}
              fullWidth
              mode="single"
              disabled={isPending}
              placeholder={null}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="birthDay"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>
      <div className="space-y-2">
        <FormLabel htmlFor="email">ایمیل</FormLabel>
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              fullWidth
              disabled={isPending}
              autoComplete="mobile"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="email"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </div>
    </div>
  );
};
