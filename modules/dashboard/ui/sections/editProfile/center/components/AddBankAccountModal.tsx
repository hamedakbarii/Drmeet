"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { InputUI } from "@/common/ui/inputUI";
import { SelectUI } from "@/common/ui/selectUI";
import { BankAccountType, BankAccountClassification } from "./types";

interface AddBankAccountModalProps {
  open: boolean;
  onClose: () => void;
  centerId: number;
  onSubmit: (data: CreateBankAccountDTO) => Promise<void>;
  isLoading?: boolean;
}

export interface CreateBankAccountDTO {
  centerId: number;
  name: string;
  accountNumber: string;
  sheba: string;
  accountTypeId: number;
  branch: string;
  accountClassification: number;
  status: boolean;
}

export const AddBankAccountModal = ({
  open,
  onClose,
  centerId,
  onSubmit,
  isLoading,
}: AddBankAccountModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<CreateBankAccountDTO>();

  const [shebaError, setShebaError] = useState<string>("");

  // ریست فرم هنگام باز شدن
  useEffect(() => {
    if (open) {
      reset({
        centerId,
        name: "",
        accountNumber: "",
        sheba: "",
        accountTypeId: BankAccountType.Current,
        branch: "",
        accountClassification: BankAccountClassification.Current,
        status: true,
      });
      setShebaError("");
    }
  }, [open, centerId, reset]);

  const validateSheba = (value: string) => {
    if (!value) return "شماره شبا الزامی است";
    const cleanSheba = value.replace(/\s/g, "");
    if (!/^IR\d{24}$/.test(cleanSheba)) {
      return "شماره شبا باید ۲۴ رقم داشته باشد";
    }
    return true;
  };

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

  const handleFormSubmit = async (data: CreateBankAccountDTO) => {
    const cleanSheba = data.sheba.replace(/\s/g, "");
    if (!/^IR\d{24}$/.test(cleanSheba)) {
      setShebaError("شماره شبا نامعتبر است");
      return;
    }
    await onSubmit({ ...data, sheba: cleanSheba });
    reset();
    onClose();
  };

  return (
    <DialogUI
      open={open}
      onClose={onClose}
      title="افزودن حساب بانکی جدید"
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
            placeholder="مثلاً: حساب جاری اصلی"
          />
        </div>

        {/* شماره حساب */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            شماره حساب <span className="text-red-500">*</span>
          </label>
          <InputUI
            {...register("accountNumber", { required: "شماره حساب الزامی است" })}
            error={errors.accountNumber?.message}
            placeholder="شماره حساب بانکی"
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
        </div>

        {/* شعبه */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            شعبه
          </label>
          <InputUI
            {...register("branch")}
            placeholder="نام شعبه (اختیاری)"
          />
        </div>

        {/* نوع حساب */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            نوع حساب <span className="text-red-500">*</span>
          </label>
          <SelectUI
            value={watch("accountTypeId") || ""}
            onChange={(e) => setValue("accountTypeId", Number(e.target.value))}
            error={errors.accountTypeId?.message}
          >
            <option value={BankAccountType.Loan}>قرض‌الحسنه</option>
            <option value={BankAccountType.Current}>جاری</option>
            <option value={BankAccountType.Sharing}>تسهیمی</option>
          </SelectUI>
        </div>

        {/* طبقه‌بندی */}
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
            id="add-status"
            {...register("status")}
            defaultChecked
            className="w-4 h-4 text-blue-600 rounded"
          />
          <label htmlFor="add-status" className="text-sm text-gray-700">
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
            افزودن حساب
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};