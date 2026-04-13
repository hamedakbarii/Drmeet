"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { InputUI } from "@/common/ui/inputUI";
import { SelectUI } from "@/common/ui/selectUI";
import { BankAccountType, BankAccountClassification, IBankAccount } from "./types";

interface EditBankAccountModalProps {
  open: boolean;
  onClose: () => void;
  account: IBankAccount | null;
  onSubmit: (data: UpdateBankAccountDTO) => Promise<void>;
  isLoading?: boolean;
}

export interface UpdateBankAccountDTO {
  id: number;
  name: string;
  accountNumber: string;
  sheba: string;
  accountTypeId: number;
  branch: string;
  accountClassification: number;
  status: boolean;
}

export const EditBankAccountModal = ({
  open,
  onClose,
  account,
  onSubmit,
  isLoading,
}: EditBankAccountModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<UpdateBankAccountDTO>();

  const [shebaError, setShebaError] = useState<string>("");

  // تنظیم مقادیر فرم هنگام باز شدن مودال
  useEffect(() => {
    if (account) {
      reset({
        id: account.id,
        name: account.name,
        accountNumber: account.accountNumber,
        sheba: account.sheba,
        accountTypeId: account.accountTypeId,
        branch: account.branch,
        accountClassification: account.accountClassification,
        status: account.status,
      });
    }
  }, [account, reset]);

  // اعتبارسنجی شماره شبا
  const validateSheba = (value: string) => {
    if (!value) return "شماره شبا الزامی است";
    const shebaRegex = /^IR\d{24}$/;
    const cleanSheba = value.replace(/\s/g, "");
    if (!shebaRegex.test(cleanSheba)) {
      return "شماره شبا باید با IR شروع شود و ۲۴ رقم داشته باشد";
    }
    return true;
  };

  // فرمت کردن شماره شبا در حین تایپ
  const handleShebaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (value.length > 2 && !value.startsWith("IR")) {
      value = "IR" + value;
    }
    if (value.length > 26) {
      value = value.slice(0, 26);
    }
    setValue("sheba", value);
    setShebaError("");
  };

  const handleFormSubmit = async (data: UpdateBankAccountDTO) => {
    const cleanSheba = data.sheba.replace(/\s/g, "");
    if (!/^IR\d{24}$/.test(cleanSheba)) {
      setShebaError("شماره شبا نامعتبر است");
      return;
    }
    await onSubmit({ ...data, sheba: cleanSheba });
  };

  const accountTypeId = watch("accountTypeId");

  return (
    <DialogUI
      open={open}
      onClose={onClose}
      title="ویرایش حساب بانکی"
      maxWidth="sm"
      fullWidth
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="p-4 space-y-4">
        {/* نام حساب */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            نام حساب <span className="text-red-500">*</span>
          </label>
          <InputUI
            {...register("name", { required: "نام حساب الزامی است" })}
            error={errors.name?.message}
            placeholder="نام حساب بانکی"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* شماره حساب */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            شماره حساب <span className="text-red-500">*</span>
          </label>
          <InputUI
            {...register("accountNumber", { required: "شماره حساب الزامی است" })}
            error={errors.accountNumber?.message}
            placeholder="شماره حساب"
            className="font-mono"
          />
        </div>

        {/* شماره شبا */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            شماره شبا <span className="text-red-500">*</span>
          </label>
          <InputUI
            {...register("sheba", { validate: validateSheba })}
            error={errors.sheba?.message || shebaError}
            placeholder="IR000000000000000000000000"
            onChange={handleShebaChange}
            className="font-mono uppercase"
            maxLength={26}
          />
          <p className="text-xs text-gray-500 mt-1">
            شماره شبا باید با IR شروع شود و ۲۴ رقم داشته باشد
          </p>
        </div>

        {/* شعبه */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            شعبه
          </label>
          <InputUI
            {...register("branch")}
            placeholder="نام شعبه"
          />
        </div>

        {/* نوع حساب */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            نوع حساب <span className="text-red-500">*</span>
          </label>
          <SelectUI
            value={accountTypeId || ""}
            onChange={(e) => setValue("accountTypeId", Number(e.target.value))}
            error={errors.accountTypeId?.message}
          >
            <option value="">انتخاب کنید</option>
            <option value={BankAccountType.Loan}>قرض‌الحسنه</option>
            <option value={BankAccountType.Current}>جاری</option>
            <option value={BankAccountType.Sharing}>تسهیمی</option>
          </SelectUI>
        </div>

        {/* طبقه‌بندی حساب */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            طبقه‌بندی <span className="text-red-500">*</span>
          </label>
          <SelectUI
            value={watch("accountClassification") || ""}
            onChange={(e) =>
              setValue("accountClassification", Number(e.target.value))
            }
          >
            <option value="">انتخاب کنید</option>
            <option value={BankAccountClassification.Commercial}>تجاری</option>
            <option value={BankAccountClassification.NonCommercial}>
              غیر تجاری
            </option>
          </SelectUI>
        </div>

        {/* وضعیت */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="status"
            {...register("status")}
            className="w-4 h-4 text-blue-600 rounded"
          />
          <label htmlFor="status" className="text-sm text-gray-700">
            حساب فعال باشد
          </label>
        </div>

        {/* دکمه‌ها */}
        <div className="flex justify-end gap-2 pt-4 border-t">
          <ButtonUI
            type="button"
            variant="outlined"
            color="secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            انصراف
          </ButtonUI>
          <ButtonUI
            type="submit"
            variant="contained"
            color="primary"
            loading={isLoading}
          >
            ذخیره تغییرات
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};