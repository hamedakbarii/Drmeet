"use client";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import {
  AutocompleteCustom,
  ICustomAutoCompleteOptions,
} from "@/common/ui/autoCompleteUI";
import {
  BankAccountType,
  BankAccountClassification,
  IBankAccount,
} from "./types/types";

const UpdateBankAccountSchema = z
  .object({
    id: z.number(),
    name: z.string().min(1, "نام حساب الزامی است"),
    accountNumber: z.string().min(1, "شماره حساب الزامی است"),
    sheba: z.string().min(1, "شماره شبا الزامی است"),
    accountTypeId: z.number(),
    branch: z.string().optional(),
    accountClassification: z.number(),
    status: z.boolean(),
  })
  .refine(
    (data) => {
      const cleanSheba = data.sheba.replace(/\s/g, "");
      return /^IR\d{24}$/.test(cleanSheba);
    },
    {
      message: "شماره شبا نامعتبر است",
      path: ["sheba"],
    },
  );

export type UpdateBankAccountDTO = z.infer<typeof UpdateBankAccountSchema>;

interface EditBankAccountModalProps {
  open: boolean;
  onClose: () => void;
  account: IBankAccount | null;
  onSubmit: (data: UpdateBankAccountDTO) => void;
  isLoading?: boolean;
}

const accountTypeOptions: ICustomAutoCompleteOptions<string, number>[] = [
  { label: "قرض‌الحسنه", value: BankAccountType.Loan },
  { label: "جاری", value: BankAccountType.Current },
  { label: "تسهیمی", value: BankAccountType.Sharing },
];

const classificationOptions: ICustomAutoCompleteOptions<string, number>[] = [
  { label: "تجاری", value: BankAccountClassification.Commercial },
  { label: "غیر تجاری", value: BankAccountClassification.NonCommercial },
];

export const EditBankAccountModal = ({
  open,
  onClose,
  account,
  onSubmit,
  isLoading = false,
}: EditBankAccountModalProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<UpdateBankAccountDTO>({
    resolver: zodResolver(UpdateBankAccountSchema),
  });

  useEffect(() => {
    if (account && open) {
      reset({
        id: account.id,
        name: account.name,
        accountNumber: account.accountNumber,
        sheba: account.sheba,
        accountTypeId: account.accountTypeId,
        branch: account.branch || "",
        accountClassification: account.accountClassification,
        status: account.status,
      });
    }
  }, [account, open, reset]);

  const handleShebaChange = (value: string) => {
    let cleanValue = value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (cleanValue.length > 2 && !cleanValue.startsWith("IR")) {
      cleanValue = "IR" + cleanValue.slice(0, -2);
    }
    if (cleanValue.length > 26) {
      cleanValue = cleanValue.slice(0, 26);
    }
    setValue("sheba", cleanValue);
  };

  const onFormSubmit = async (data: UpdateBankAccountDTO) => {
    const cleanSheba = data.sheba.replace(/\s/g, "");
    try {
      await onSubmit({ ...data, sheba: cleanSheba });
      toast.success("حساب بانکی با موفقیت ویرایش شد");
      onClose();
    } catch (error) {
      toast.error("خطا در ویرایش حساب بانکی");
    }
  };

  return (
    <DialogUI
      open={open}
      onClose={onClose}
      title="ویرایش حساب بانکی"
      maxWidth="sm"
      fullWidth
    >
      <form
        onSubmit={handleSubmit(onFormSubmit)}
        className="p-4 space-y-4 flex flex-col gap-4"
      >
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextFieldUI
              {...field}
              label="نام حساب"
              placeholder="نام حساب بانکی"
              error={!!errors.name}
              helperText={errors.name?.message}
              fullWidth
            />
          )}
        />

        <Controller
          name="accountNumber"
          control={control}
          render={({ field }) => (
            <TextFieldUI
              {...field}
              label="شماره حساب"
              placeholder="شماره حساب"
              error={!!errors.accountNumber}
              helperText={errors.accountNumber?.message}
              className="font-mono"
              fullWidth
            />
          )}
        />

        <Controller
          name="sheba"
          control={control}
          render={({ field }) => (
            <TextFieldUI
              {...field}
              label="شماره شبا"
              placeholder="IR000000000000000000000000"
              error={!!errors.sheba}
              helperText={errors.sheba?.message}
              className="font-mono uppercase"
              fullWidth
              onChange={(newValue: string) => {
                // فرمت شبا
                let cleanValue = newValue
                  .toUpperCase()
                  .replace(/[^A-Z0-9]/g, "");
                if (cleanValue.length > 2 && !cleanValue.startsWith("IR")) {
                  cleanValue = "IR" + cleanValue.slice(0, -2);
                }
                if (cleanValue.length > 26) {
                  cleanValue = cleanValue.slice(0, 26);
                }

                // آپدیت react-hook-form field
                field.onChange(cleanValue);
              }}
            />
          )}
        />

        <Controller
          name="branch"
          control={control}
          render={({ field }) => (
            <TextFieldUI
              {...field}
              label="شعبه"
              placeholder="نام شعبه"
              fullWidth
            />
          )}
        />

        <Controller
          name="accountTypeId"
          control={control}
          render={({ field }) => (
            <AutocompleteCustom
              label="نوع حساب"
              value={
                accountTypeOptions.find((opt) => opt.value === field.value) ||
                null
              }
              selectOption={accountTypeOptions}
              onChange={(option) => option && field.onChange(option.value)}
              error={!!errors.accountTypeId}
              placeholder="نوع حساب را انتخاب کنید"
              fullWidth
              disabled={isLoading}
            />
          )}
        />

        <Controller
          name="accountClassification"
          control={control}
          render={({ field }) => (
            <AutocompleteCustom
              label="طبقه‌بندی"
              value={
                classificationOptions.find(
                  (opt) => opt.value === field.value,
                ) || null
              }
              selectOption={classificationOptions}
              onChange={(option) => option && field.onChange(option.value)}
              error={!!errors.accountClassification}
              placeholder="طبقه‌بندی را انتخاب کنید"
              fullWidth
              disabled={isLoading}
            />
          )}
        />

        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <input
                type="checkbox"
                id="status"
                checked={field.value}
                onChange={field.onChange}
                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                disabled={isLoading}
              />
              <label
                htmlFor="status"
                className="text-sm text-gray-700 cursor-pointer select-none"
              >
                حساب فعال باشد
              </label>
            </div>
          )}
        />

        <div className="flex justify-end gap-2 pt-4 border-t sticky bottom-0 bg-white py-3">
          <ButtonUI
            type="button"
            variant="outlined"
            color="secondary"
            onClick={onClose}
            disabled={isLoading}
            className="!px-6"
          >
            انصراف
          </ButtonUI>
          <ButtonUI
            type="submit"
            variant="contained"
            color="primary"
            loading={isLoading}
            className="!px-6"
          >
            ذخیره تغییرات
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
