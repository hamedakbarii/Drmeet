"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createPatientByOtp, getUserDetail, sendSmsVerficationByPhoneNumber } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { numberCheck } from "@/lib/numberCheck";

import { TextFieldUI } from "../textFieldUI";
import { SubmitButtons } from "../submitButtons";
import { ButtonUI } from "../buttonUI";

import { OtpAuthRegisterSchema } from "@/constants/schemas";
import { Steps } from ".";
import { IGetUserDetailResponse } from "@/common/services/models/IGetUserDetailResponse";

interface OtpAuthRegisterProps {
  nationalCode: string;
  onChangeStep: (step: Steps) => void;
  onCompelete?: () => void;
  onClose: () => void;
}

type IForm = z.infer<typeof OtpAuthRegisterSchema>;

export const OtpAuthRegister = ({
  nationalCode,
  onChangeStep,
  onCompelete,
  onClose,
}: OtpAuthRegisterProps) => {
  const { dispatchToken, dispatchWorkPlace } = useAppCookieStore((s) => s);
  const { dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  
  // وضعیت برای کنترل جریان ارسال کد
  const [isCodeSent, setIsCodeSent] = useState(false);
  
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      nationalCode: "",
      phoneNumber: "",
      code: "",
    },
    resolver: zodResolver(OtpAuthRegisterSchema),
  });

  const watchedPhoneNumber = watch("phoneNumber");
  const watchedCode = watch("code");

  const handleClose = () => {
    reset();
    setIsCodeSent(false);
    onClose();
  };

  const handleBack = () => {
    reset();
    setIsCodeSent(false);
    onChangeStep(Steps.OtpAuth);
  };

  // مرحله 1: ارسال کد تائید
  const { isPending: isSendingCode, onSubmit: sendVerificationCode } = useAbortableCall(
    async (phoneNumber: string, { signal }) => {
      const data = await sendSmsVerficationByPhoneNumber(
        { mobile : phoneNumber },
        { signal }
      );
      if (!data) return null;
      return data;
    },
    () => {
      toast.success("کد تائید برای شما ارسال شد");
      setIsCodeSent(true);
    },
    (error) => {
      console.log("ERROR_IN_SENDING_CODE", error);
      toast.error("خطا در ارسال کد تائید");
    }
  );

  // مرحله 2: ثبت نهایی با کد تائید
  const { isPending: isRegistering, onSubmit: registerUser } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const data = await createPatientByOtp(
        {
          firstName: values.firstName,
          lastName: values.lastName,
          mobile: values.phoneNumber,
          nationalCode: values.nationalCode,
          code: values.code,
        },
        { signal }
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
    (error) => console.log("ERROR_IN_REGISTER", error)
  );

  const { isPending: isLoadingUserData, onSubmit: loadUserData } =
    useAbortableCall<IGetUserDetailResponse | null>(
      async ({ signal }) => {
        const data = await getUserDetail({}, { signal });
        if (!data) return null;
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
      }
    );

  // ارسال کد با شماره موبایل وارد شده
  const handleSendCode = () => {
    const phoneNumber = getValues("phoneNumber");
    if (!phoneNumber || phoneNumber.length !== 11) {
      toast.error("شماره موبایل معتبر وارد کنید");
      return;
    }
    sendVerificationCode(phoneNumber);
  };

  // ثبت نهایی
  const handleFinalSubmit = (values: IForm) => {
    if (!isCodeSent) {
      toast.error("لطفاً ابتدا کد تائید را دریافت کنید");
      return;
    }
    registerUser(values);
  };

  useEffect(() => {
    setValue("nationalCode", nationalCode);
  }, [nationalCode]);

  const isLoading = isSendingCode || isRegistering || isLoadingUserData;

  return (
    <form onSubmit={handleSubmit(handleFinalSubmit)} className="space-y-3 pt-2">
      <p className="text-lg font-semibold w-full text-center">
        اطلاعات خود را وارد کنید
      </p>

      {/* نام */}
      <div className="!space-y-1">
        <Controller
          control={control}
          name="firstName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isLoading}
              autoFocus
              label="نام"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="firstName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </div>

      {/* نام خانوادگی */}
      <div className="!space-y-1">
        <Controller
          control={control}
          name="lastName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isLoading}
              label="نام خانوادگی"
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="lastName"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </div>

      {/* کد ملی (غیرفعال) */}
      <div className="!space-y-1">
        <Controller
          control={control}
          name="nationalCode"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled
              label="کد ملی"
              slotProps={{
                htmlInput: {
                  minLength: 10,
                  maxLength: 12,
                },
              }}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="nationalCode"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </div>

      {/* شماره همراه با دکمه ارسال کد */}
      <div className="!space-y-1 ">
        <div className="flex gap-2 items-center justify-center">
          <div className="flex-1">
            <Controller
              control={control}
              name="phoneNumber"
              render={({ field }) => (
                <TextFieldUI
                  {...field}
                  label="شماره همراه"
                  disabled={isCodeSent || isLoading}
                  onChange={(v) => numberCheck(v, field.onChange)}
                  slotProps={{
                    htmlInput: {
                      minLength: 11,
                      maxLength: 11,
                    },
                  }}
                />
              )}
            />
          </div>
          <ButtonUI
            type="button"
            disabled={isCodeSent || isLoading || !watchedPhoneNumber || watchedPhoneNumber.length !== 11}
            onClick={handleSendCode}
            className="!whitespace-nowrap"
          >
            {isSendingCode ? "در حال ارسال..." : "ارسال کد"}
          </ButtonUI>
        </div>
        <ErrorMessage
          errors={errors}
          name="phoneNumber"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </div>

      {/* کد تائید - فقط بعد از ارسال کد فعال می‌شود */}
      <div className="space-y-1 col-span-2">
        <Controller
          control={control}
          name="code"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={!isCodeSent || isLoading}
              label="کد تائید"
              placeholder="کد 4 رقمی پیامک شده را وارد کنید"
              slotProps={{
                htmlInput: {
                  minLength: 4,
                  maxLength: 4,
                },
              }}
            />
          )}
        />
        <ErrorMessage
          errors={errors}
          name="code"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </div>

      {/* دکمه ارسال مجدد کد */}
      {isCodeSent && !isRegistering && (
        <div className="text-center">
          <button
            type="button"
            onClick={handleSendCode}
            disabled={isSendingCode}
            className="text-blue-500 text-sm hover:underline disabled:opacity-50"
          >
            {isSendingCode ? "در حال ارسال..." : "ارسال مجدد کد"}
          </button>
        </div>
      )}

      <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
        <SubmitButtons
          loading={isLoading}
          disabled={isLoading || !isCodeSent || !watchedCode || watchedCode.length !== 4}
          submitLabel="تائید و ثبت‌نام"
          cancelLabel="برگشت"
          onCancel={handleBack}
        />
      </div>
    </form>
  );
};