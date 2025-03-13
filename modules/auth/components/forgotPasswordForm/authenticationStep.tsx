"use client";

import * as z from "zod";
import { useEffect, useState, useTransition } from "react";
import { Controller, useForm, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { wait } from "@/lib/wait";
import { randomNumberGenerator } from "@/lib/randomNumberGenerator";

import { Captcha } from "@/components/ui/captcha";
import { TextFieldUI } from "@/components/ui/textFieldUI";
import { ButtonUI } from "@/components/ui/buttonUI";

import {
  ForgotPasswordAuthenticationSchema,
  ForgotPasswordSchema,
} from "@/constants/schema";
import { ICONS } from "@/constants/icons";

const smsVerificationCode = "1234";

export const AuthenticationStep = () => {
  const { setValue: contextSetValues, getValues: contextGetValues } =
    useFormContext<z.infer<typeof ForgotPasswordSchema>>();
  const {
    control,
    formState: { errors },
    resetField,
    getValues,
    setValue,
    handleSubmit,
  } = useForm<z.infer<typeof ForgotPasswordAuthenticationSchema>>({
    defaultValues: {
      nationalCode: "",
      captcha: "",
      captchaCode: randomNumberGenerator(),
    },
    resolver: zodResolver(ForgotPasswordAuthenticationSchema),
  });
  const [isPending, startTransition] = useTransition();
  const controller = new AbortController();

  const [check, setCheck] = useState<boolean | null>(null);

  const handleRefresh = () => {
    resetField("captcha");
    setValue("captchaCode", randomNumberGenerator());
    setCheck(null);
  };

  const onSubmit = async (
    values: z.infer<typeof ForgotPasswordAuthenticationSchema>
  ) => {
    try {
      startTransition(async () => {
        // TODO: Make API Call to get verificationCode and pass the controller.signal
        console.log(values);
        await wait(2000);
        const step = contextGetValues("step");

        toast.success("کد تائید ارسال شد");

        contextSetValues("smsVerificationCode", smsVerificationCode);
        contextSetValues("step", step + 1);
      });
    } catch (error) {
      console.log("ERROR_IN_FORGOT_PASSWORD_AUTHENTICATION_STEP", error);
    }
  };

  useEffect(() => {
    return () => controller.abort();
  }, []);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-7 w-full max-w-lg"
    >
      <Grid>
        <FormLabel htmlFor="nationalCode">کد ملی</FormLabel>
        <Controller
          control={control}
          name="nationalCode"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              autoFocus
              id="nationalCode"
              type="number"
              placeholder="کد ملی خود را وارد کنید"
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
      </Grid>
      <Grid>
        <Controller
          name="captcha"
          control={control}
          render={({ field }) => (
            <Captcha
              captcha={field.value}
              setCaptcha={field.onChange}
              check={check}
              setCheck={setCheck}
              refreshCaptcha={handleRefresh}
              randomString={getValues("captchaCode")}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="captcha"
          render={({ message }) => (
            <p className="text-rose-500 text-sm">{message}</p>
          )}
        />
      </Grid>

      <Grid>
        <ButtonUI
          disabled={isPending}
          type="submit"
          className="!w-full lg:!w-fit !shadow-none disabled:!bg-gray-200/80 disabled:!text-gray-500 !bg-primary-dark hover:!bg-primary !text-gray-50 !text-sm !px-4 !py-2"
        >
          {isPending ? (
            <ICONS.Loader className="size-5 animate-spin" />
          ) : (
            "بعدی"
          )}
        </ButtonUI>
      </Grid>
    </form>
  );
};
