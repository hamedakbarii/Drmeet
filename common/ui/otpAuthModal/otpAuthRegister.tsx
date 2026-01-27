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
import { TooltipUI } from "../tooltipUI";
import { ButtonUI } from "../buttonUI";

import { OtpAuthRegisterSchema } from "@/constants/schemas";
import { Steps } from ".";
import { IGetUserDetailResponse } from "@/common/services/models/IGetUserDetailResponse";
import { ICONS } from "@/constants/icons";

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
      <div className="relative w-full p-2 pl-14">
        <p className="text-lg font-semibold w-full text-center">
          اطلاعات خود را وارد کنید
        </p>

        <TooltipUI title="برگشت">
          <ButtonUI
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
              disabled={isPending || isLoadingUserData}
              label="کد ملی"
              onChange={(v) => numberCheck(v, field.onChange)}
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
            <TextFieldUI {...field} disabled label="شماره همراه" />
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
          onCancel={handleClose}
        />
      </div>
    </form>
  );
};
