"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ErrorMessage } from "@hookform/error-message";

import { getBanksSelectList } from "../services";

import { AutocompleteCustom } from "./autoCompleteUI";
import { DialogUI } from "./dialogUI";
import { ButtonUI } from "./buttonUI";

import { PaySchema } from "@/constants/schemas";
import { ISelectListParams } from "@/constants/types";
import { ICustomAutoCompleteOptions } from "./autoCompleteUI";
import { ICONS } from "@/constants/icons";

interface PayModalProps {
  disabled?: boolean;
  onClose: () => void;
  onSubmit: (values: { bankId: number }) => Promise<void> | void;
}

type IFormSchema = z.infer<typeof PaySchema>;

export const PayModal = ({ disabled, onSubmit, onClose }: PayModalProps) => {
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<IFormSchema>({
    defaultValues: {
      bankId: 0,
    },
    resolver: zodResolver(PaySchema),
  });

  const [bankOptions, setBankOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const loadBankOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    const data = await getBanksSelectList(
      {
        Q: params.searchedValue,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      {
        signal,
      }
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id,
    }));

    setBankOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions]
    );

    return data;
  };

  const handleClose = () => {
    onClose();
  };

  
  return (
    <DialogUI
      open
      title="هدایت به درگاه پرداخت"
      onClose={handleClose}
      maxWidth="xs"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div className="space-y-1">
          <Controller
            control={control}
            name="bankId"
            render={({ field }) => (
              <AutocompleteCustom
                disabled={disabled}
                fullWidth
                label="درگاه پرداخت"
                selectOption={bankOptions}
                value={bankOptions.find((o) => o.value === field.value) || null}
                onChange={(o) => field.onChange(o ? o.value : null)}
                onLoadMore={loadBankOptions}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="bankId"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>

        <div className="flex flex-1 justify-center items-center gap-2">
          <ButtonUI
            type="submit"
            disabled={disabled}
            color="success"
            endIcon={<ICONS.CreditCard className="size-5" />}
            className="!px-7 !py-1.5"
          >
            پرداخت
          </ButtonUI>
          <ButtonUI
            disabled={disabled}
            color="error"
            onClick={handleClose}
            className="!px-7 !py-1.5"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
