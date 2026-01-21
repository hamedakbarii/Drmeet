"use client";

import * as z from "zod";
import { useEffect, useState } from "react";
import { useFormContext, Controller, useForm } from "react-hook-form";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import Grid from "@mui/material/Grid2";
import { OtpInput } from "reactjs-otp-input";
import toast from "react-hot-toast";

import { otpLogin } from "@/modules/auth/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { WorkPlaceModal } from "@/common/ui/workPlaceModal";

import { ButtonUI } from "@/common/ui/buttonUI";

import {
  ForgotPasswordSchema,
  ForgotPasswordSmsVerificationSchema,
} from "@/constants/schemas";

type IForm = z.infer<typeof ForgotPasswordSmsVerificationSchema>;
type IContextForm = z.infer<typeof ForgotPasswordSchema>;

export const SmsVerificationStep = () => {
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const { setValue: contextSetValues, getValues: contextGetValues } =
    useFormContext<IContextForm>();
  const {
    control,
    formState: { errors },
    watch,
    handleSubmit,
  } = useForm<IForm>({
    defaultValues: {
      confirmCode: "",
    },
    resolver: zodResolver(ForgotPasswordSmsVerificationSchema),
  });

  const [openWorkPlace, setOpenWorkPlace] = useState(false);

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const username = contextGetValues("userName");
      const data = await otpLogin(
        {
          username,
          code: values.confirmCode,
        },
        {
          signal,
        }
      );

      if (!data) throw new Error("No token returned");

      const { token: tokenObj } = data;

      return tokenObj;
    },
    (tokenObj) => {
      if (!tokenObj) return;

      dispatchToken(tokenObj);

      toast.success("عملیات با موفقیت انجام شد");

      setOpenWorkPlace(true);
    }
  );

  const handleClose = () => {
    dispatchToken(null);
    dispatchUserInfo(null);
    dispatchWorkPlace(null);

    setOpenWorkPlace(false);
  };

  const step = contextGetValues("step");

  useEffect(() => {
    const confirmCode = watch("confirmCode");

    if (confirmCode.length < 4) return;

    handleSubmit(onSubmit)();
  }, [watch("confirmCode")]);

  return (
    <div className="flex flex-col justify-between gap-7 h-[30%]">
      <h3 className="text-base text-gray-600 text-center">
        کد تائید پیامک شده را وارد کنید
      </h3>
      <Controller
        name="confirmCode"
        control={control}
        render={({ field }) => (
          <OtpInput
            {...field}
            isDisabled={isPending}
            isInputNum
            shouldAutoFocus
            numInputs={4}
            hasErrored={!!errors.confirmCode?.message}
            separator={<span>-</span>}
            containerStyle={{
              width: "100%",
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-evenly",
              direction: "ltr",
            }}
            inputStyle={{
              width: "60px",
              border: "1px solid gray",
              borderRadius: "5px",
              color: "#4a5565",
              margin: "0 5px",
              padding: "0 5px",
              fontSize: "18px",
            }}
            errorStyle={{
              border: "1px solid red",
            }}
          />
        )}
      />
      <ErrorMessage
        errors={errors}
        name="confirmCode"
        render={({ message }) => (
          <p className="text-rose-500 text-sm mr-1.5">{message}</p>
        )}
      />

      <Grid className="flex justify-end">
        <ButtonUI
          type="button"
          onClick={() => contextSetValues("step", step - 1)}
          className="!w-full lg:!w-fit !mr-auto !shadow-none !bg-transparent hover:!bg-gray-50 disabled:!text-gray-200 !text-primary-dark hover:!text-primary !text-sm !px-5 !py-2"
        >
          برگشت
        </ButtonUI>
      </Grid>

      {openWorkPlace && <WorkPlaceModal redirect onClose={handleClose} />}
    </div>
  );
};
