"use client";

import { useEffect } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createPatientByOtp, getUserDetail } from "@/common/services";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { numberCheck } from "@/lib/numberCheck";

import { TextFieldUI } from "../textFieldUI";
import { SubmitButtons } from "../submitButtons";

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
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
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

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleBack = () => {
    reset();
    onChangeStep(Steps.OtpAuth);
  };

  const { isPending, onSubmit } = useAbortableCall(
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
    (error) => console.log("ERROR_IN_PHONE_NUMBER_FORM", error)
  );

  const { isPending: isLoadingUserData, onSubmit: loadUserData } =
    useAbortableCall<IGetUserDetailResponse | null>(
      async ({ signal }) => {
        const res = await getUserDetail({}, { signal });
        if (!res || !res.data) return null;
        return res.data;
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

  useEffect(() => {
    setValue("nationalCode", nationalCode);
  }, [nationalCode]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-2">
      <p className="text-lg font-semibold w-full text-center">
        اطلاعات خود را وارد کنید
      </p>

      <div className="!space-y-1">
        <Controller
          control={control}
          name="firstName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending || isLoadingUserData}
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
      <div className="!space-y-1">
        <Controller
          control={control}
          name="lastName"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending || isLoadingUserData}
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
      <div className="!space-y-1">
        <Controller
          control={control}
          name="nationalCode"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled
              label="کد ملی"
              onChange={(v) => numberCheck(v, field.onChange)}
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
      <div className="!space-y-1">
        <Controller
          control={control}
          name="phoneNumber"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              label="شماره همراه"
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
        <ErrorMessage
          errors={errors}
          name="phoneNumber"
          render={({ message }) => (
            <p className="text-rose-500 text-sm mr-1.5">{message}</p>
          )}
        />
      </div>
      <div className="space-y-1 col-span-2">
        <Controller
          control={control}
          name="code"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending || isLoadingUserData}
              label="کد تائید"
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

      <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
        <SubmitButtons
          loading={isPending || isLoadingUserData}
          disabled={isPending || isLoadingUserData}
          submitLabel="ثبت"
          cancelLabel="برگشت"
          onCancel={handleBack}
        />
      </div>
    </form>
  );
};
