"use client";

import { useEffect } from "react";
import { Controller, useFormContext } from "react-hook-form";

import {
  toPersianDigits,
  toPersianTimes,
  ToShamsiDate,
} from "@/lib/dateTimeHelper";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { getBanksSelectList } from "@/common/services";

import { MAX_DESCRIPTION_LENGTH } from "@/constants/schemas";
import { ISelectListParams } from "@/constants/types";
import { FromType } from ".";
import { ICONS } from "@/constants/icons";
// import { MenuItem, Select } from "@mui/material";
// import { getDepartments, IDepartment } from "./service";
// import { useParams } from "next/navigation";

interface ConfirmationStageProps {
  onPrevious: () => void;
}

// enum PaymentMethod {
//   CreditCard,
//   Wallet,
//   Cash,
// }

export const ConfirmationStage = ({ onPrevious }: ConfirmationStageProps) => {
  const { control, setValue, watch } = useFormContext<FromType>();

  // const params = useParams();
  // const centerId = params.id; // '4530'

  // const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
  //   PaymentMethod.CreditCard
  // );

  const loadBankOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getBanksSelectList(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      {
        signal,
      },
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id,
    }));

    // setBankOptions((prev) =>
    //   params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    // );
    setValue("bankId", newOptions[0].value);

    return data;
  };

  useEffect(() => {
    loadBankOptions({
      PageNumber: 1,
      PageSize: 10,
    });
  }, []);

  // TODO: Get the user Wallet Balance
  // const walletBalance = 1_524_340;
  const bankId = watch("bankId");
  const servicePrice = watch("tariff.price");
  const payAble = watch("tariff.payAble");
  const date = watch("requestDate");
  const startTime = watch("requestTimes")[0];
  const isDisalbed = !Boolean(bankId);

  return (
    <div className="relative h-full min-h-[715px] pb-24 pt-10 md:pb-0 flex flex-col items-center gap-10 justify-start w-full">
      <div className="space-y-20 w-full lg:w-4/6 py-5 px-3">
        {/* <div className="space-y-5 px-3">
          <h2 className="text-lg font-semibold">نحوه پرداخت</h2>
          <div className="flex flex-wrap justify-between">
            <FormControlLabel
              label="کارت به کارت"
              control={
                <Radio
                  color="primary"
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
                  color="primary"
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
                  color="primary"
                  size="small"
                  checked={paymentMethod === PaymentMethod.Cash}
                  onChange={() => setPaymentMethod(PaymentMethod.Cash)}
                />
              }
            />
          </div>
        </div> */}

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between items-center px-3">
          <div className="space-y-1">
            <div className="space-y-1 flex gap-2">
              <p>تاریخ نوبت:</p>

              <p className="font-semibold">{ToShamsiDate(date)}</p>
            </div>
            <div className="space-y-1 flex gap-2">
              <p>زمان نوبت:</p>

              <p className="font-semibold">{toPersianTimes(startTime)}</p>
            </div>
          </div>

          <div className="space-y-1 ">
            <div className="space-y-1 flex gap-2">
              <p>مبلغ خدمت:</p>

              <p className="font-semibold">
                {`${servicePrice.toLocaleString("fa-IR")} ريال`}
              </p>
            </div>
            <div className="space-y-1 flex gap-2">
              <p>مبلغ قابل پرداخت:</p>

              <p className="font-semibold">
                {`${payAble.toLocaleString("fa-IR")} ريال`}
              </p>
            </div>
          </div>
          {/* <div className="space-y-1 flex gap-2">
            <p>مبلغ قابل پرداخت:</p>

            <p className="font-semibold">
              {`${payAble.toLocaleString("fa-IR")} ريال`}
            </p>
          </div> */}
          {/* <div className="w-full max-w-xs space-y-1">
            <Controller
              control={control}
              name="bankId"
              render={({ field }) => (
                <AutocompleteCustom
                  fullWidth
                  disabled={paymentMethod !== PaymentMethod.CreditCard}
                  label="درگاه پرداخت"
                  selectOption={bankOptions}
                  value={
                    bankOptions.find((o) => o.value === field.value) || null
                  }
                  onChange={(o) => field.onChange(o ? o.value : null)}
                  onLoadMore={loadBankOptions}
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="bankId"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div> */}
        </div>
      </div>

      <div className="w-full lg:w-5/6">
        <Controller
          control={control}
          name="comment"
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
                  MAX_DESCRIPTION_LENGTH,
                )} / ${toPersianDigits((field.value || "").length)}`}
              </p>
            </div>
          )}
        />
      </div>

      <div className="flex flex-wrap gap-1.5 w-10/12">
        <ICONS.Alert className="animate-alert size-5 text-amber-600" />
        <strong className="inline-block ">توجه :</strong>
        <p className="text-sm">
          در صورت عدم پرداخت نوبت شما تا 10 دقیقه معتبر است
        </p>
      </div>

      <div className="flex gap-2 w-full fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 md:absolute md:bottom-0 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-auto md:p-0 md:bg-transparent md:border-none">
        <ButtonUI
          type="button"
          className="!py-2 md:!py-1 !w-full md:!w-28 !bg-primary"
          color="primary"
          onClick={onPrevious}
        >
          برگشت
        </ButtonUI>
        <ButtonUI
          type="submit"
          disabled={isDisalbed}
          className="!py-2 md:!py-1 !w-full md:!w-28 !bg-primary"
          // color="secondary"
        >
          ثبت نوبت
        </ButtonUI>
      </div>
    </div>
  );
};
