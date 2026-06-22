"use client";

import {
  AutocompleteCustom,
  ICustomAutoCompleteOptions,
} from "@/common/ui/autoCompleteUI";
import { ISelectListParams } from "@/constants/types";
import { getCenterDepartments } from "@/modules/dashboard/services";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

interface IProps {
  centerData: any;
}

const ServiceDepartment = ({ centerData }: IProps) => {
  const { control } = useForm();
  const [departmentListOptions, setDepartmentListOptions] = useState<
    ICustomAutoCompleteOptions<string, number>[]
  >([]);

  const getDepartments = async (
    params: ISelectListParams,
    signal?: AbortSignal,
  ) => {
    try {
      const data = await getCenterDepartments(
        {
          CenterId: centerData?.center?.id,
          Title: params.searchedValue,
          PageNumber: params.PageNumber,
          PageSize: params.PageSize,
        },
        {
          signal,
        },
      );
      if (!data) return;

      const options = data.list.map((d) => ({
        label: d.name,
        value: d.id,
      }));
      setDepartmentListOptions((prev) =>
        params.PageNumber === 1 ? options : [...prev, ...options],
      );
      return data;
    } catch (error) {
      console.log("ERROR_IN_GETTING_CENTER_DEPARTMENTS", error);
    }
  };

  return (
    <div className="w-44">
      <Controller
        control={control}
        name="departmentId"
        render={({ field }) => (
          <AutocompleteCustom
            className="w-full"
            label="بخش"
            selectOption={departmentListOptions}
            onLoadMore={getDepartments}
            value={
              departmentListOptions.find((o) => o.value === field.value) || null
            }
            onChange={(o) => {
              field.onChange(o ? o.value : "");
            }}
          />
        )}
      />
    </div>
  );
};

export default ServiceDepartment;
