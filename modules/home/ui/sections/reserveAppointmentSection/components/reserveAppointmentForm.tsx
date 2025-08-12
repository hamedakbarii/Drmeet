"use client";

import { useEffect, useState, useTransition } from "react";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import toast from "react-hot-toast";

import { wait } from "@/lib/wait";
import { getDoctorsSelectList } from "@/modules/doctors/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DatePickerUI } from "@/common/ui/datePickerUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { ReserveTimeSchema } from "@/constants/schemas";
import { ICONS } from "@/constants/icons";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

export const ReserveAppointmentForm = () => {
  const { expertises } = useAppLocalStorageStore((s) => s.data);
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<z.infer<typeof ReserveTimeSchema>>({
    defaultValues: {
      fullName: "",
      reserveDate: null,
      doctor: null,
      expertise: null,
      message: "",
    },
    resolver: zodResolver(ReserveTimeSchema),
  });
  const [isPending, startTransition] = useTransition();
  const [isLoading, setIsLoading] = useState(false);
  const [doctorsOptions, setDoctorsOptions] = useState<
    ICustomAutoCompleteOptions[] | null
  >(null);

  // TODO: Make API Call to login and pass the controller.signal
  const controller = new AbortController();

  const getDoctorsOptions = async () => {
    try {
      setIsLoading(true);

      const res = await getDoctorsSelectList({});
      if (!res || !res.data) return;

      const { data } = res;

      const options = data.list.map((d) => ({
        label: d.fullName,
        value: d.id.toString(),
      }));

      setDoctorsOptions(options);
    } catch (error) {
      console.log("ERROR");
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof ReserveTimeSchema>) => {
    try {
      startTransition(async () => {
        console.log(values);
        await wait(2000);

        toast.success("عملیات با موفقیت انجام شد");
      });
    } catch (error) {
      console.log("ERROR_IN_LOGIN_FORM", error);
    }
  };

  useEffect(() => {
    getDoctorsOptions();
  }, []);

  useEffect(() => {
    return () => controller.abort();
  }, []);

  const expertisOptions = expertises?.map((e) => ({
    label: e.name,
    value: e.id.toString(),
  }));

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-2 bg-primary p-5 w-full max-w-2xl rounded-xl"
    >
      <Grid className="!flex !flex-col !items-start !gap-1">
        <FormLabel htmlFor="fullName" className="!text-gray-50">
          نام و نام خانوادگی
        </FormLabel>
        <Controller
          control={control}
          name="fullName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              fullWidth
              disabled={isPending}
              id="fullName"
              placeholder="نام و نام خانوادگی خود را وارد کنید"
              className="!bg-gray-50"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="fullName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>
      <Grid>
        <FormLabel htmlFor="fullName" className="!text-gray-50">
          تاریخ رزرو
        </FormLabel>
        <Controller
          control={control}
          name="reserveDate"
          render={({ field }) => (
            <div className="relative">
              <DatePickerUI {...field} fullWidth mode="single" />
            </div>
          )}
        />
        <ErrorMessage
          errors={errors}
          name="reserveDate"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <Grid>
        <FormLabel htmlFor="fullName" className="!text-gray-50">
          تخصص
        </FormLabel>
        <Controller
          name="expertise"
          control={control}
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              disabled={isPending}
              placeholder="تخصص"
              selectOption={expertisOptions || []}
              className="!bg-gray-50"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="expertise"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <Grid>
        <FormLabel htmlFor="fullName" className="!text-gray-50">
          پزشک
        </FormLabel>
        <Controller
          name="doctor"
          control={control}
          render={({ field }) => (
            <AutocompleteCustom
              {...field}
              disabled={isPending}
              loading={isLoading}
              placeholder="پزشک"
              selectOption={doctorsOptions || []}
              className="!bg-gray-50"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="doctor"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <Grid>
        <FormLabel htmlFor="fullName" className="!text-gray-50">
          پیام
        </FormLabel>
        <Controller
          name="message"
          control={control}
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending}
              fullWidth
              multiline
              placeholder="پیام شما"
              className="!bg-gray-50"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="message"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <Grid className="my-10">
        <ButtonUI
          disabled={isPending}
          type="submit"
          fullWidth
          className="!bg-secondary hover:!bg-secondary/80 disabled:!bg-gray-200 disabled:!text-gray-500 !text-base !py-2 !rounded-lg"
        >
          {isPending ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            "رزرو قرار ملاقات"
          )}
        </ButtonUI>
      </Grid>
    </form>
  );
};
