"use client";

import { DialogUI } from "@/common/ui/dialogUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ErrorMessage } from "@hookform/error-message";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import toast from "react-hot-toast";
import {
  addCenter,
  getIranProvinces,
  getIranCities,
} from "@/modules/dashboard/services";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { useState, useEffect } from "react";
import { ISelectListParams } from "@/constants/types";
// import { useStoreStaticData } from "@/hooks/useStoreStaticData";
// import { useCentersCtx } from "../../context/centers";
import { getCenterTypes } from "@/common/services";
import { useCentersCtx } from "../../context/centers";

const AddCenterSchema = z.object({
  name: z.string().min(1, "نام الزامی است"),
  centerTypeId: z.coerce.number().min(0, "نوع مرکز الزامی است"),
  cityId: z.coerce.number().min(0, "شناسه شهر الزامی است"),
  provinceId: z.coerce.number().min(0, "شناسه استان الزامی است"),
  region: z.string().min(1, "منطقه الزامی است"),
  adminName: z.string().min(1, "نام ادمین الزامی است"),
  password: z.string().min(6, "پسورد باید حداقل ۶ کاراکتر باشد"),
});

const AddCenterModal = ({ onClose }: { onClose: () => void }) => {
  //   const { getCitiesList, getProvincesList, getCenterTypeList } =
  //     useStoreStaticData();
  const {
    handlers: { getCentersList },
  } = useCentersCtx();

  const [selectedCenterType, setSelectedCenterType] = useState<any>(null);

  const [centerTypeOptions, setCenterTypeOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    setValue,
  } = useForm<z.infer<typeof AddCenterSchema>>({
    defaultValues: {
      name: "",
      centerTypeId: 0,
      cityId: 0,
      provinceId: 0,
      region: "",
      adminName: "",
      password: "",
    },
    resolver: zodResolver(AddCenterSchema),
  });

  const [provinceOptions, setProvinceOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);
  const [cityOptions, setCityOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const loadProvinces = async () => {
    const data = await getIranProvinces({
      PageNumber: 1,
      PageSize: 100,
    } as any);
    if (!data?.list) return;
    setProvinceOptions(
      data.list.map((p: any) => ({ label: p.name, value: p.id })),
    );
  };

  const loadCities = async () => {
    const data = await getIranCities({ PageNumber: 1, PageSize: 100 } as any);
    if (!data?.list) return;
    setCityOptions(data.list.map((c: any) => ({ label: c.name, value: c.id })));
  };

  const loadCenterTypesOptions = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    const data = await getCenterTypes(
      {
        Title: params.searchedValue,
        Status: true,
        PageNumber: params.PageNumber,
        PageSize: params.PageSize,
      },
      { signal },
    );
    if (!data) return;

    const newOptions = data.list.map((d) => ({
      label: d.name,
      value: d.id,
    }));

    setCenterTypeOptions((prev) =>
      params.PageNumber === 1 ? [...newOptions] : [...prev, ...newOptions],
    );

    return data;
  };

  useEffect(() => {
    loadProvinces();
    loadCities();
  }, []);

  useEffect(() => {
    setValue("centerTypeId", selectedCenterType?.value ?? 0);
  }, [selectedCenterType, setValue]);

  const onSubmit = async (data: z.infer<typeof AddCenterSchema>) => {
    try {
      await addCenter(data);
      getCentersList({ reset: true });

      toast.success("مرکز با موفقیت اضافه شد");
      reset();
      onClose();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <DialogUI title="افزودن مرکز" onClose={onClose} open>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <Controller
            control={control}
            name="name"
            render={({ field }) => <TextFieldUI {...field} label="نام" />}
          />
          <ErrorMessage
            errors={errors}
            name="name"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div>
          <Controller
            control={control}
            name="centerTypeId"
            render={({}) => (
              <AutocompleteCustom
                fullWidth
                label="نوع مرکز"
                selectOption={centerTypeOptions}
                value={selectedCenterType}
                onChange={(o) => setSelectedCenterType(o)}
                onLoadMore={loadCenterTypesOptions}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="centerTypeId"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div>
          <Controller
            control={control}
            name="cityId"
            render={({ field }) => (
              <AutocompleteCustom
                selectOption={cityOptions}
                value={cityOptions.find((o) => o.value === field.value) ?? null}
                onChange={(o) => field.onChange(o ? o.value : 0)}
                label="شهر"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="cityId"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div>
          <Controller
            control={control}
            name="provinceId"
            render={({ field }) => (
              <AutocompleteCustom
                selectOption={provinceOptions}
                value={
                  provinceOptions.find((o) => o.value === field.value) ?? null
                }
                onChange={(o) => field.onChange(o ? o.value : 0)}
                label="استان"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="provinceId"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div>
          <Controller
            control={control}
            name="region"
            render={({ field }) => <TextFieldUI {...field} label="منطقه" />}
          />
          <ErrorMessage
            errors={errors}
            name="region"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div>
          <Controller
            control={control}
            name="adminName"
            render={({ field }) => <TextFieldUI {...field} label="نام ادمین" />}
          />
          <ErrorMessage
            errors={errors}
            name="adminName"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <div>
          <Controller
            control={control}
            name="password"
            render={({ field }) => (
              <TextFieldUI {...field} type="password" label="پسورد" />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="password"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>
        <SubmitButtons />
      </form>
    </DialogUI>
  );
};

export default AddCenterModal;
