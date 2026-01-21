import { z } from "zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { createIranCity, getIranProvinces } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useCitiesCtx } from "../../context/cities";

import { AddCitySchema } from "@/constants/schemas";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import { User } from "@/constants/enums";

interface AddCityProps {
  onClose: () => void;
}

export const AddCity = ({ onClose }: AddCityProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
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
      province: 0,
    },
    resolver: zodResolver(AddCitySchema),
  });

  const [provincesOptions, setProvincesOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const loadProvinces = async (
    params: ISelectListParams,
    signal?: AbortSignal
  ) => {
    // TODO: Use selectList API
    const data = await getIranProvinces(
      {
        Title: params.searchedValue,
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

    if (!params.searchedValue)
      setProvincesOptions([...provincesOptions, ...newOptions]);
    else setProvincesOptions(newOptions);

    return data;
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddCitySchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Admin],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      const res = await createIranCity(
        {
          provinceId: values.province,
          name: values.name,
        },
        { signal }
      );
      if (!res) return;

      return res.message;
    },
    async (message) => {
      if (typeof message === "string") toast.success(message);

      await getCities();
      handleClose();
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="افزودن شهر" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
        <div className="!space-y-1">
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
                onLoadMore={loadProvinces}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="province"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="!space-y-1">
          <Controller
            control={control}
            name="name"
            render={({ field }) => <TextFieldUI {...field} label="عنوان" />}
          />
          <ErrorMessage
            errors={errors}
            name="name"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
          <SubmitButtons
            loading={isPending}
            disabled={isPending}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
