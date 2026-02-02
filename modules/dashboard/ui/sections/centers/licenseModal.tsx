"use client";

import { z } from "zod";
import moment from "jalali-moment";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useMemo, useState } from "react";
import { Checkbox } from "@mui/material";
import { ErrorMessage } from "@hookform/error-message";

import { AccessControl } from "@/lib/accessControl";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { getLicenses, updateCenterLicense } from "@/modules/dashboard/services";
import { utils } from "@hassanmojab/react-modern-calendar-datepicker";
import toast from "react-hot-toast";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import MuiTable from "@/common/ui/table/muiTable";
import { DatePickerUI } from "@/common/ui/datePickerUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

import { useCentersCtx } from "../../context/centers";

import { UpdateCenterLicenseSchema } from "@/constants/schemas";
import { IGetLicensesResponse } from "@/modules/dashboard/services/models/IGetLicensesResponse";
import { Status, User } from "@/constants/enums";
import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";
import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";

type IForm = z.infer<typeof UpdateCenterLicenseSchema>;

interface LicenseModalProps {
  disabled?: boolean;
  onClose: () => void;
}

const statusOptions = [
  {
    label: "فعال",
    value: Status.Active,
  },
  {
    label: "غیرفعال",
    value: Status.DeActive,
  },
];

const today = utils("fa").getToday();

export const LicenseModal = ({ disabled, onClose }: LicenseModalProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    states: { selectedCenter },
  } = useCentersCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    watch,
    setValue,
  } = useForm<IForm>({
    defaultValues: {
      startDate: today,
      expiredDate: today,
      licenseIds: [],
    },
  });

  const [licensesList, setLicensesList] = useState<IGetLicensesResponse | null>(
    null
  );
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<
    ICustomAutoCompleteOptions<string, Status>
  >(statusOptions[0]);
  const [pageNumber, setPageNumber] = useState(1);
  const licensesIds = watch("licenseIds");

  const handleClose = () => {
    onClose();
  };

  const { isPending: isLoading, onSubmit: getLicensesList } =
    useAbortableCall<IGetLicensesResponse | null>(
      async ({ signal }) => {
        const data = await getLicenses(
          {
            Title: !!title ? title : undefined,
            Status: Boolean(status.value),
            PageNumber: pageNumber,
            PageSize: 10,
          },
          { signal }
        );

        return data;
      },
      (data) => {
        if (!data) return;

        setLicensesList(data);
      }
    );

  const { isPending, onSubmit } = useAbortableCall(
    async (values: IForm, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Admin],
        userInfo?.userRoles
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }
      if (!selectedCenter) return null;

      const expiredDate = moment(
        `${values.expiredDate.year}/${values.expiredDate.month}/${values.expiredDate.day}`,
        "jYYYY/jMM/jDD"
      ).toISOString();
      const startDate = moment(
        `${values.startDate.year}/${values.startDate.month}/${values.startDate.day}`,
        "jYYYY/jMM/jDD"
      ).toISOString();

      const res = await updateCenterLicense(
        {
          centerId: selectedCenter.id,
          licensesId: values.licenseIds,
          expiredDate,
          startDate,
        },
        { signal }
      );
      if (!res) return null;

      return res.message;
    },
    (message) => {
      if (message) toast.success(message);

      handleClose();
    }
  );

  const handleSelect = (id: number, checked: boolean) => {
    if (checked) {
      const newList = [...licensesIds, id];

      return setValue("licenseIds", newList);
    }

    const newList = licensesIds.filter((s) => s !== id);

    return setValue("licenseIds", newList);
  };

  const handleSelectAll = (checked: boolean) => {
    if (!licensesList) return;

    const currentListIds = licensesList.list.map((item) => item.id);

    if (checked) {
      const newList = [...new Set([...licensesIds, ...currentListIds])];

      return setValue("licenseIds", newList);
    }

    const newList = licensesIds.filter((s) => !currentListIds.includes(s));

    return setValue("licenseIds", newList);
  };

  useEffect(() => {
    getLicensesList();
  }, [pageNumber]);

  const selectedAll = useMemo(() => {
    if (licensesIds.length === 0 || !licensesList) return false;

    return licensesList.list.every((s) => licensesIds.includes(s.id));
  }, [licensesList, licensesIds]);

  const columns: IColumn<IGetLicensesResponse["list"][number]>[] = [
    {
      key: "id",
      dataIndex: "id",
      width: 40,
      title: (
        <Checkbox
          disabled={disabled || isPending}
          size="small"
          color="primary"
          checked={selectedAll}
          onClick={() => handleSelectAll(!selectedAll)}
        />
      ),
      render: (v) => (
        <Checkbox
          disabled={disabled || isPending}
          size="small"
          color="primary"
          checked={licensesIds.some((s) => s === v)}
          onClick={() => {
            const isChecked = !licensesIds.includes(v);
            handleSelect(v, isChecked);
          }}
        />
      ),
    },
    {
      title: "عنوان",
      key: "name",
      dataIndex: "name",
    },
  ];

  return (
    <DialogUI
      open
      title={`لایسنس‌های ${selectedCenter?.name}`}
      onClose={handleClose}
      fullScreen
    >
      <form onSubmit={handleSubmit(onSubmit)} className="h-full space-y-2">
        <div className="flex gap-2">
          <div className="!space-y-1 w-full">
            <Controller
              control={control}
              name="startDate"
              render={({ field }) => (
                <DatePickerUI
                  {...field}
                  fullWidth
                  mode="single"
                  disabled={disabled || isPending}
                  placeholder="تاریخ فعال سازی"
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="startDate"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
          <div className="!space-y-1 w-full">
            <Controller
              control={control}
              name="expiredDate"
              render={({ field }) => (
                <DatePickerUI
                  {...field}
                  fullWidth
                  mode="single"
                  disabled={disabled || isPending}
                  placeholder="تاریخ پایان"
                />
              )}
            />
            <ErrorMessage
              errors={errors}
              name="expiredDate"
              render={({ message }) => (
                <p className="text-rose-500 text-sm mr-1.5">{message}</p>
              )}
            />
          </div>
        </div>
        <div className="!space-y-1 h-3/4">
          <div className="w-full flex items-center gap-2 lg:max-w-md">
            <TextFieldUI
              disabled={isLoading || isPending}
              fullWidth
              label="عنوان"
              value={title}
              onChange={setTitle}
            />
            <AutocompleteCustom
              disabled={isLoading || isPending}
              label="وضعیت"
              selectOption={statusOptions}
              value={status}
              onChange={(o) => setStatus(o ? o : statusOptions[0])}
              className="!w-[280px]"
            />
            <ButtonUI
              type="button"
              disabled={isLoading || isPending}
              className="!w-fit lg:!h-fit !bg-primary disabled:!bg-gray-200 disabled:!text-gray-500 !px-3 !py-2.5 !min-w-fit"
              onClick={getLicensesList}
            >
              {isLoading ? (
                <ICONS.Loader className="size-5 animate-spin" />
              ) : (
                <ICONS.Search className="size-5" />
              )}
            </ButtonUI>
          </div>
          <MuiTable
            rowKey="id"
            loading={isLoading}
            columns={columns}
            data={licensesList?.list || []}
            pageNumber={licensesList?.pagination.pageNumber}
            totalPages={licensesList?.pagination.totalPages}
            totalCount={licensesList?.pagination.totalCount}
            pageSize={licensesList?.pagination.pageSize}
            onPaginationLoad={(pn) => setPageNumber(pn)}
          />
          <ErrorMessage
            errors={errors}
            name="expiredDate"
            render={({ message }) => (
              <p className="text-rose-500 text-sm mr-1.5">{message}</p>
            )}
          />
        </div>

        <div className="sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-16">
          <SubmitButtons
            loading={disabled || isPending}
            disabled={disabled || isPending}
            onCancel={handleClose}
          />
        </div>
      </form>
    </DialogUI>
  );
};
