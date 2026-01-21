"use client";

import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import {
  checkRegistration,
  sendSmsVerficationByPhoneNumber,
} from "@/common/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { numberCheck } from "@/lib/numberCheck";
import { useCooldown } from "@/hooks/useCoolDown";

import { SubmitButtons } from "../submitButtons";
import { TextFieldUI } from "../textFieldUI";
import { CoolDownTimerUI } from "../coolDownTimer";

import { OtpAuthSchema } from "@/constants/schemas";
import { Steps } from ".";
import { OTP_EXPIRES_AT_KEY } from "@/constants/keys";

interface OtpAuthProps {
  onChangeStep: (step: Steps, phoneNumber: string) => void;
  onClose: () => void;
}

type IForm = z.infer<typeof OtpAuthSchema>;

export const OtpAuth = ({ onChangeStep, onClose }: OtpAuthProps) => {
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      phoneNumber: "",
    },
    resolver: zodResolver(OtpAuthSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isCoolingDown, startCooldown } = useCooldown({
    storageKey: OTP_EXPIRES_AT_KEY,
    durationMs: 3 * 60 * 1000,
  });

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      if (isCoolingDown) return null;

      const isRegistered = await checkRegistration(
        {
          Mobile: values.phoneNumber,
        },
        { signal }
      );

      return { isRegistered, phoneNumber: values.phoneNumber };
    },

    async (data) => {
      if (!data) return;

      const { isRegistered, phoneNumber } = data;

      const res = await sendSmsVerficationByPhoneNumber({
        mobile: phoneNumber,
      });
      if (!res) return;

      startCooldown();
      const { message } = res;

      toast.success(message);
      if (isRegistered) return onChangeStep(Steps.OtpAuthLogin, phoneNumber);

      return onChangeStep(Steps.OtpAuthRegister, phoneNumber);
    },
    (error) => console.log("ERROR_IN_PHONE_NUMBER_FORM", error)
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
      <p className="text-lg font-semibold w-full text-center">
        شماره همراه خود را جهت دریافت پیامک وارد کنید
      </p>
      <div className="!space-y-1">
        <Controller
          control={control}
          name="phoneNumber"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending}
              label="تلفن همراه"
              onChange={(v) => numberCheck(v, field.onChange)}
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
      {isCoolingDown && (
        <p className="text-sm text-gray-500 text-center">
          ارسال مجدد تا <CoolDownTimerUI />
        </p>
      )}

      <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
        <SubmitButtons
          loading={isPending}
          disabled={isPending || isCoolingDown}
          onCancel={handleClose}
        />
      </div>
    </form>
  );
};
