"use client";

import { z } from "zod";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormControlLabel, Radio } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import toast from "react-hot-toast";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import {
  createReserveTime,
  createReserveTimeBasedOnParsizTebShiftTimes,
} from "@/modules/doctors/services";
import { toPersianDigits } from "@/lib/dateTimeHelper";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { ICONS } from "@/constants/icons";
import { MAX_DESCRIPTION_LENGTH, ReceiveTurnSchema } from "@/constants/schemas";
import { User } from "@/constants/enums/user";

interface ConfirmationStageProps {
  doctorId: number;
  useParsizTebShifts: boolean;
  handlePrevious: () => void;
  onComplete: () => void;
}

enum PaymentMethod {
  CreditCard,
  Wallet,
  Cash,
}

export const ConfirmationStage = ({
  doctorId,
  useParsizTebShifts,
  onComplete,
  handlePrevious,
}: ConfirmationStageProps) => {
  type ParsizFormSchema = z.infer<ReturnType<typeof ReceiveTurnSchema<true>>>;
  type DefaultFormSchema = z.infer<ReturnType<typeof ReceiveTurnSchema<false>>>;
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const router = useRouter();
  const { control, handleSubmit } = useFormContext<
    ParsizFormSchema | DefaultFormSchema
  >();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    PaymentMethod.Cash
  );

  const { onSubmit } = useAbortableCall(
    async (values: ParsizFormSchema | DefaultFormSchema, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Patient],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }
      if (!userInfo) return null;

      if (useParsizTebShifts && "centerDoctorShiftRangeId" in values) {
        const res = await createReserveTimeBasedOnParsizTebShiftTimes(
          {
            centerId: values.centerId,
            doctorId,
            patientId: userInfo.user.personalInfo.customId,
            centerDoctorShiftRangeId: values.centerDoctorShiftRangeId,
            departmentId: values.departmentId ?? undefined,
            requestDate: values.requestDate,
            requestTimes: values.requestTimes,
            comment: !!values.comment ? values.comment : undefined,
          },
          { signal }
        );
        if (!res) return null;

        return res.message;
      }
      if ("shiftId" in values) {
        const res = await createReserveTime(
          {
            doctorShiftId: values.shiftId,
            centerId: values.centerId,
            doctorTimeId: values.timeId,
            doctorId,
            patientId: userInfo.user.personalInfo.customId,
            date: values.date,
            description: values.description ?? undefined,
            serviceId: values.serviceId,
          },
          { signal }
        );
        if (!res) return;

        return res.message;
      }
    },
    (message) => {
      toast.success(message);
      onComplete();
      router.back();
    },
    (error) => console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error)
  );

  // TODO: Get the user Wallet Balance
  const walletBalance = 1_524_340;
  const admissionFee = 1_456_457;

  const isDisabled =
    paymentMethod !== PaymentMethod.Cash &&
    !(paymentMethod === PaymentMethod.Wallet && walletBalance >= admissionFee);

  return (
    <div className="relative h-full min-h-[715px] pt-10 flex flex-col items-center gap-10 justify-start w-full">
      <div className="space-y-20 lg:w-4/6 py-5 px-3">
        <div className="space-y-5 px-3">
          <h2 className="text-lg font-semibold">نحوه پرداخت</h2>
          <div className="flex flex-wrap justify-between">
            <FormControlLabel
              label="کارت به کارت"
              control={
                <Radio
                  color="secondary"
                  size="small"
                  checked={paymentMethod === PaymentMethod.CreditCard}
                  onChange={() => setPaymentMethod(PaymentMethod.CreditCard)}
                />
              }
            />
            <FormControlLabel
              label={`کیف پول (موجودی: ${walletBalance.toLocaleString(
                "fa-IR"
              )} ريال)`}
              control={
                <Radio
                  color="secondary"
                  size="small"
                  checked={paymentMethod === PaymentMethod.Wallet}
                  onChange={() => setPaymentMethod(PaymentMethod.Wallet)}
                />
              }
            />
            <FormControlLabel
              label="نقد (حضوری در مطب)"
              control={
                <Radio
                  color="secondary"
                  size="small"
                  checked={paymentMethod === PaymentMethod.Cash}
                  onChange={() => setPaymentMethod(PaymentMethod.Cash)}
                />
              }
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between items-center px-3">
          <div className="space-y-1">
            <p>هزینه پرداختی</p>

            <p className="font-semibold">
              {`${admissionFee.toLocaleString("fa-IR")} ريال`}
            </p>
          </div>

          {paymentMethod === PaymentMethod.CreditCard ? (
            <Link href={"/"}>
              <ButtonUI
                className="!text-base !px-4 !py-2"
                endIcon={<ICONS.CreditCard />}
              >
                پرداخت اینترنتی
              </ButtonUI>
            </Link>
          ) : (
            <ButtonUI
              disabled={true}
              className="!text-base !px-4 !py-2"
              endIcon={<ICONS.CreditCard />}
            >
              پرداخت اینترنتی
            </ButtonUI>
          )}
        </div>
      </div>

      <div className="w-full lg:w-5/6">
        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <div className="relative">
              <TextFieldUI
                {...field}
                fullWidth
                label="توضیحات"
                multiline
                minRows={5}
                value={field.value || ""}
                onChange={(v) => {
                  if (v.length <= MAX_DESCRIPTION_LENGTH)
                    return field.onChange(v);

                  return field.onChange(v.slice(0, MAX_DESCRIPTION_LENGTH));
                }}
              />
              <p className="absolute -bottom-2 left-1.5 cursor-default bg-white shadow-sm px-2 py-1 border border-gray-300 rounded-sm text-xs">
                {`${toPersianDigits(
                  MAX_DESCRIPTION_LENGTH
                )} / ${toPersianDigits((field.value || "").length)}`}
              </p>
            </div>
          )}
        />
      </div>

      <div className="absolute bottom-0 left-2 flex items-center gap-2.5">
        <ButtonUI
          type="button"
          className="!py-1"
          color="secondary"
          onClick={handlePrevious}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          type="submit"
          disabled={isDisabled}
          className="!py-1"
          color="secondary"
          onClick={handleSubmit(onSubmit)}
        >
          ثبت نوبت
        </ButtonUI>
      </div>
    </div>
  );
};
