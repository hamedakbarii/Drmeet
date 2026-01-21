"use client";

import * as z from "zod";
import { useEffect, useState } from "react";
import { Controller, useForm, useFormContext } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { FormLabel } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { randomNumberGenerator } from "@/lib/randomNumberGenerator";

import { Captcha } from "@/common/ui/captcha";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import {
  ForgotPasswordAuthenticationSchema,
  ForgotPasswordSchema,
} from "@/constants/schemas";
import { ICONS } from "@/constants/icons";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { sendSmsVerificationCodeByUserName } from "@/modules/auth/services";

type IForm = z.infer<typeof ForgotPasswordAuthenticationSchema>;
type IContextForm = z.infer<typeof ForgotPasswordSchema>;

export const AuthenticationStep = () => {
  const { setValue: contextSetValues, getValues: contextGetValues } =
    useFormContext<IContextForm>();
  const {
    control,
    formState: { errors },
    resetField,
    getValues,
    setValue,
    handleSubmit,
  } = useForm<IForm>({
    defaultValues: {
      userName: "",
      captcha: "",
      captchaCode: randomNumberGenerator(),
    },
    resolver: zodResolver(ForgotPasswordAuthenticationSchema),
  });
  const controller = new AbortController();

  const [check, setCheck] = useState<boolean | null>(null);

  const handleRefresh = () => {
    resetField("captcha");
    setValue("captchaCode", randomNumberGenerator());
    setCheck(null);
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      contextSetValues("userName", values.userName);
      const res = await sendSmsVerificationCodeByUserName(
        {
          userName: values.userName,
        },
        { signal }
      );
      return res;
    },
    (result) => {
      if (!result) return;

      const { message } = result;

      const step = contextGetValues("step");

      toast.success(message);

      contextSetValues("step", step + 1);
    }
  );

  useEffect(() => {
    return () => controller.abort();
  }, []);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-7 w-full max-w-lg"
    >
      <Grid>
        <FormLabel htmlFor="userName">نام کاربری</FormLabel>
        <Controller
          control={control}
          name="userName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              autoFocus
              placeholder="نام کاربری خود را وارد کنید"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="userName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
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
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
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
