"use client";

import { z } from "zod";
import qs from "query-string";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import {
  checkRegistration,
  sendSmsVerficationByUserName,
} from "@/common/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { numberCheck } from "@/lib/numberCheck";
import { useCooldown } from "@/hooks/useCoolDown";
import { toPersianDigits } from "@/lib/dateTimeHelper";

import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { OtpAuthSchema } from "@/constants/schemas";
import { OTP_EXPIRES_AT_KEY } from "@/constants/keys";
import { ICONS } from "@/constants/icons";
import { Steps } from ".";

interface OtpAuthProps {
  onChangeStep: (step: Steps, nationalCode?: string) => void;
}

type IForm = z.infer<typeof OtpAuthSchema>;

export const OtpAuth = ({ onChangeStep }: OtpAuthProps) => {
  const router = useRouter();
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm({
    defaultValues: {
      nationalCode: "",
    },
    resolver: zodResolver(OtpAuthSchema),
  });

  const { isCoolingDown, secondsLeft, startCooldown } = useCooldown({
    storageKey: OTP_EXPIRES_AT_KEY,
    durationMs: 3 * 60 * 1000,
  });
  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      if (isCoolingDown) return null;

      const isRegistered = await checkRegistration(
        {
          UserName: values.nationalCode,
        },
        { signal }
      );

      return { isRegistered, userName: values.nationalCode };
    },

    async (data) => {
      if (!data) return;

      const { isRegistered, userName } = data;

      if (!isRegistered) {
        const url = qs.stringifyUrl({
          url: "/register",
          query: {
            nationalCode: userName,
          },
        });
        return router.push(url);
      }

      const res = await sendSmsVerficationByUserName({
        userName,
      });
      if (!res) return;

      startCooldown();
      const { message } = res;

      toast.success(message);

      return onChangeStep(Steps.OtpAuthLogin, userName);
    },
    (error) => console.log("ERROR_IN_PHONE_NUMBER_FORM", error)
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 pt-2">
      <div className="!space-y-1">
        <Controller
          control={control}
          name="nationalCode"
          render={({ field }) => (
            <TextFieldUI
              {...field}
              disabled={isPending}
              label="کد ملی"
              slotProps={{
                htmlInput: {
                  minLength: 10,
                  maxLength: 12,
                },
              }}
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
      {isCoolingDown && (
        <p className="text-sm text-gray-500 text-center">
          ارسال مجدد تا{" "}
          <span>
            {`${toPersianDigits(
              Math.floor(secondsLeft / 60)
            )}:${toPersianDigits(
              (secondsLeft % 60).toString().padStart(2, "0")
            )}`}
          </span>
        </p>
      )}

      <button
        type="button"
        onClick={() => onChangeStep(Steps.Auth)}
        className="text-sm text-primary hover:underline cursor-pointer"
      >
        ورود با رمز عبور
      </button>

      <ButtonUI
        disabled={isPending || isCoolingDown}
        type="submit"
        fullWidth
        className="!text-base !py-2 !rounded-lg !flex !items-center !gap-2"
      >
        {isPending ? (
          <ICONS.Loader className="size-5 animate-spin" />
        ) : (
          <>
            <ICONS.LogOut className="size-5" />
            ورود
          </>
        )}
      </ButtonUI>
    </form>
  );
};
