"use client";

import { useEffect } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";
import { OtpInput } from "reactjs-otp-input";

import { getUserDetail, sendSmsVerficationByUserName } from "@/common/services";
import { otpLogin } from "@/modules/auth/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { TooltipUI } from "../tooltipUI";
// import { OtpInputUI } from "../otpInput";
import { ButtonUI } from "../buttonUI";

import { OtpAuthLoginSchema } from "@/constants/schemas";
import { Steps } from ".";
import { ICONS } from "@/constants/icons";
import { IGetUserDetailResponse } from "@/common/services/models/IGetUserDetailResponse";
import { useCooldown } from "@/hooks/useCoolDown";
import { OTP_EXPIRES_AT_KEY } from "@/constants/keys";
import { toPersianDigits } from "@/lib/dateTimeHelper";

interface OtpAuthLoginProps {
  nationalCode: string;
  onChangeStep: (step: Steps) => void;
  onCompelete?: () => void;
  onClose: () => void;
}

type IForm = z.infer<typeof OtpAuthLoginSchema>;

export const OtpAuthLogin = ({
  nationalCode,
  onChangeStep,
  onCompelete,
  onClose,
}: OtpAuthLoginProps) => {
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
    watch,
  } = useForm({
    defaultValues: {
      username: "",
      code: "",
    },
    resolver: zodResolver(OtpAuthLoginSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleBack = () => {
    reset();
    onChangeStep(Steps.OtpAuth);
  };

  const code = watch("code");
  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const data = await otpLogin(
        {
          username: values.username,
          code: values.code,
        },
        { signal },
      );
      if (!data) return null;

      return data.token;
    },

    (tokenObj) => {
      if (!tokenObj) return;

      dispatchToken(tokenObj);

      toast.success("عملیات با موفقیت انجام شد");

      loadUserData();
    },
    (error) => console.log("ERROR_IN_PHONE_NUMBER_FORM", error),
  );

  const { isPending: isResending, onSubmit: resendOtp } = useAbortableCall(
    async () => {
      const res = await sendSmsVerficationByUserName({
        userName: nationalCode,
      });

      return res;
    },
    (res) => {
      if (!res) return;

      startCooldown();
      toast.success(res.message);
    },
    (error) => console.log("ERROR_RESEND_OTP", error),
  );

  const { isPending: isLoadingUserData, onSubmit: loadUserData } =
    useAbortableCall<IGetUserDetailResponse | null>(
      async ({ signal }) => {
        const data = await getUserDetail({}, { signal });
        return data;
      },
      (data) => {
        if (!data) return;

        dispatchUserInfo(data);

        const { userRoles } = data;

        dispatchWorkPlace({
          userType: userRoles[0],
          centerId: null,
          centerType: null,
        });

        if (onCompelete) onCompelete();
        handleClose();
      },
    );

  useEffect(() => {
    setValue("username", nationalCode);
  }, [nationalCode]);

  useEffect(() => {
    if (code.length < 4) return;

    handleSubmit(onSubmit)();
  }, [code]);

  const { isCoolingDown, secondsLeft, startCooldown } = useCooldown({
    storageKey: OTP_EXPIRES_AT_KEY,
    durationMs: 2 * 60 * 1000,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-5">
      <div className="relative w-full p-2 pl-14">
        <p className="text-lg font-semibold w-full text-center">
          کد تائید پیامک شده را وارد کنید
        </p>

        <TooltipUI title="برگشت">
          <ButtonUI
            disabled={isLoadingUserData}
            color="inherit"
            className="!absolute !left-0 !top-1/2 !-translate-y-1/2 !min-w-fit  !shadow-none !border-none"
            onClick={handleBack}
          >
            <ICONS.ArrowLeft className="size-5" />
          </ButtonUI>
        </TooltipUI>
      </div>
      <div className="!space-y-1">
        <Controller
          control={control}
          name="code"
          render={({ field }) => (
            <OtpInput
              {...field}
              isDisabled={isPending || isLoadingUserData}
              isInputNum
              shouldAutoFocus
              numInputs={4}
              hasErrored={!!errors.code?.message}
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

        {/* TODO: UnComment when Internet is fixed */}
        {/* <Controller
          control={control}
          name="code"
          render={({ field }) => (
            <OtpInputUI {...field} disabled={isPending} label="کد تائید" />
          )}
        /> */}
        <ErrorMessage
          errors={errors}
          name="code"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </div>

      <div className="flex items-center justify-center mt-4">
        {isCoolingDown ? (
          <p className="text-sm text-gray-500 flex gap-2">
            ارسال مجدد تا
            <span className="font-medium">
              {`${toPersianDigits(
                Math.floor(secondsLeft / 60),
              )}:${toPersianDigits(
                (secondsLeft % 60).toString().padStart(2, "0"),
              )}`}
            </span>
          </p>
        ) : (
          <ButtonUI
            variant="text"
            className="bg-[#019ce3]"
            onClick={resendOtp}
            disabled={isPending || isLoadingUserData || isResending}
          >
            ارسال مجدد کد
          </ButtonUI>
        )}
      </div>
    </form>
  );
};
