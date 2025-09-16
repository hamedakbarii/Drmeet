import { z } from "zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { createIranCity, getIranProvinces } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useCitiesCtx } from "../../context/cities";

import { AddCitySchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";

interface AddCityProps {
  onClose: () => void;
}

export const AddCity = ({ onClose }: AddCityProps) => {
  const {
    handlers: { getCities },
  } = useCitiesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddCitySchema>>({
    defaultValues: {
      name: "",
      province: "",
    },
    resolver: zodResolver(AddCitySchema),
  });

  const [provincesOptions, setProvincesOptions] = useState<
    ICustomAutoCompleteOptions[]
  >([]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleLoadMore = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    // TODO: Use selectList API
    const data = await getIranProvinces(
      {
        Title: params.Q,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      {
        signal,
      }
    );
    if (!data) return;

    const newOptions = data.list.map((item) => ({
      label: item.name,
      value: item.id,
    }));

    if (!params.Q) setProvincesOptions([...provincesOptions, ...newOptions]);
    else setProvincesOptions(newOptions);

    return data;
  };

  const handleSearch = async (Q?: string, signal?: AbortSignal) => {
    // TODO: Use selectList API
    const data = await getIranProvinces(
      {
        Title: Q,
        PageNumber: 1,
        PageSize: 10,
      },
      {
        signal,
      }
    );
    if (!data) return;

    const newOptions = data.list.map((item) => ({
      label: item.name,
      value: item.id,
    }));

    setProvincesOptions(newOptions);

    return data;
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (
      values: z.infer<typeof AddCitySchema>,
      { signal }: { signal?: AbortSignal }
    ) => {
      const res = await createIranCity(
        {
          provinceId: values.province,
          name: values.name,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      getCities();
      handleClose();

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="افزودن خدمت" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
        <div className="space-y-1">
          <Controller
            control={control}
            name="province"
            render={({ field }) => (
              <AutocompleteCustom
                label="استان"
                selectOption={provincesOptions}
                value={
                  provincesOptions.find((p) => p.value === field.value) || null
                }
                onChange={(o) => field.onChange(o ? o.value : "")}
                onLoadMore={handleLoadMore}
                onSearch={handleSearch}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="province"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-1">
          <Controller
            control={control}
            name="name"
            render={({ field }) => <TextFieldUI {...field} label="عنوان" />}
          />
          <ErrorMessage
            errors={errors}
            name="name"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <ButtonUI
            loading={isPending}
            type="submit"
            color="secondary"
            className="!text-base !px-7 !py-1"
            onClick={handleSubmit(onSubmit)}
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            disabled={isPending}
            color="error"
            onClick={handleClose}
            className="!text-base !px-7 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
