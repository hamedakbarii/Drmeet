"use client";

import { z } from "zod";
import qs from "query-string";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormControlLabel, Radio } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

import { toPersianDigits } from "@/lib/dateTimeHelper";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { ICONS } from "@/constants/icons";
import { MAX_DESCRIPTION_LENGTH, ReceiveTurnSchema } from "@/constants/schemas";
import { ReceiveTurnStage } from "@/constants/enums/receiveTurnSteps";
import { createReserveTime } from "@/modules/doctors/services";
import toast from "react-hot-toast";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

enum PaymentMethod {
  CreditCard,
  Wallet,
  Cash,
}

export const ConfirmationStage = () => {
  const user = useAppLocalStorageStore((s) => s.user);
  const router = useRouter();
  const pathname = usePathname();
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useFormContext<z.infer<typeof ReceiveTurnSchema>>();

  console.log(errors);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    PaymentMethod.Cash
  );

  const handlePrevious = () => {
    const url = qs.stringifyUrl({
      url: pathname,
      query: {
        stage: ReceiveTurnStage.DateTime_Stage,
      },
    });

    router.push(url);
  };

  const onSubmit = async (values: z.infer<typeof ReceiveTurnSchema>) => {
    try {
      if (!user) return;


      const res = await createReserveTime({
        doctorShiftId: values.shiftId,
        centerId: values.centerId,
        doctorTimeId: values.timeId,
        patientId: user.personalInfo.id,
        description: values.description ?? undefined,
      });
      if (!res) return;

      const { message } = res;

      toast.success(message);
      router.back();
    } catch (error) {
      console.log("ERROR_IN_CREATING_DOCTOR_SHIFT", error);
    }
  };

  // TODO: Get the user Wallet Balance
  const walletBalance = 1_524_340;
  const admissionFee = 1_456_457;

  const isDisabled =
    paymentMethod !== PaymentMethod.Cash &&
    !(paymentMethod === PaymentMethod.Wallet && walletBalance >= admissionFee);

  console.log(errors);
  return (
    <div className="relative h-full pt-10 flex flex-col items-center gap-10 justify-start w-full">
      <div className="space-y-20 w-4/6 py-5 px-3">
        <div className="space-y-5 px-3">
          <h2 className="text-lg font-semibold">نحوه پرداخت</h2>
          <div className="flex justify-between">
            <FormControlLabel
              label="کارت بانکی"
              control={
                <Radio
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
                  size="small"
                  checked={paymentMethod === PaymentMethod.Cash}
                  onChange={() => setPaymentMethod(PaymentMethod.Cash)}
                />
              }
            />
          </div>
        </div>

        <div className="flex justify-between items-center px-3">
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

      <div className="w-5/6">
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
          color="primary"
          onClick={handlePrevious}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          type="submit"
          disabled={isDisabled}
          className="!py-1"
          color="primary"
          onClick={handleSubmit(onSubmit)}
        >
          ثبت نوبت
        </ButtonUI>
      </div>
    </div>
  );
};
