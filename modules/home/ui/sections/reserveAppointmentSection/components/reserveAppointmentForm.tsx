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

import { TextFieldUI } from "@/components/ui/textFieldUI";
import { ButtonUI } from "@/components/ui/buttonUI";

import { ReserveAppointmentSchema } from "@/constants/schema";
import { ICONS } from "@/constants/icons";
import { DateRangePickerUI } from "@/components/ui/dateRangePickerUI";
import AutocompleteCustom from "@/components/ui/autoCompleteUI";

export const ReserveAppointmentForm = () => {
  const {
    control,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm<z.infer<typeof ReserveAppointmentSchema>>({
    defaultValues: {
      fullName: "",
      reserveDate: null,
      doctor: null,
      expertise: null,
      message: "",
    },
    resolver: zodResolver(ReserveAppointmentSchema),
  });
  const [isPending, startTransition] = useTransition();
  const [isMounted, setIsMounted] = useState(false);
  // TODO: Make API Call to login and pass the controller.signal
  const controller = new AbortController();

  const onSubmit = async (values: z.infer<typeof ReserveAppointmentSchema>) => {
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
    if (!isMounted) setIsMounted(true);
  }, []);

  useEffect(() => {
    return () => controller.abort();
  }, []);

  if (!isMounted) return null;

  watch("reserveDate");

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
              <DateRangePickerUI {...field} fullWidth mode="single" />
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
              placeholder="تخصص"
              selectOption={[]}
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
              placeholder="پزشک"
              selectOption={[]}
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
