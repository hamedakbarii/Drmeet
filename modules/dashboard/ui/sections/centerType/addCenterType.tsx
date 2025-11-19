import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { Checkbox, FormControlLabel } from "@mui/material";
import toast from "react-hot-toast";

import { createCenterType } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { useCenterTypesCtx } from "../../context/centerType";

import { AddCenterTypeSchema } from "@/constants/schemas";
import { Status } from "@/constants/enums/status";
import {
  centerOwnershipTypeOptions,
  CenterOwnershipTypes,
} from "@/constants/enums/centerOwnershipTypes";

interface AddCenterTypeProps {
  onClose: () => void;
}

export const AddCenterType = ({ onClose }: AddCenterTypeProps) => {
  const {
    handlers: { getCenterAcitivyTypeList },
  } = useCenterTypesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddCenterTypeSchema>>({
    defaultValues: {
      name: "",
      centerType: CenterOwnershipTypes.Clinic,
      status: Status.Active,
    },
    resolver: zodResolver(AddCenterTypeSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddCenterTypeSchema>, { signal }) => {
      const res = await createCenterType(
        {
          name: values.name,
          centerType: values.centerType,
          status: !!values.status,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      getCenterAcitivyTypeList();
      handleClose();

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="افزودن نوع مرکز" onClose={handleClose} maxWidth="xs">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-2"
      >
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
        <div className="space-y-1">
          <Controller
            control={control}
            name="centerType"
            render={({ field }) => (
              <AutocompleteCustom
                {...field}
                disabled={isPending}
                fullWidth
                selectOption={centerOwnershipTypeOptions}
                value={
                  centerOwnershipTypeOptions.find(
                    (o) => o.value === field.value
                  ) || null
                }
                onChange={(o) => {
                  if (!o) return field.onChange(CenterOwnershipTypes.Clinic);

                  return field.onChange(o.value);
                }}
                label="نوع مالکیت"
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="centerType"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>
        <div className="space-y-1">
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <FormControlLabel
                label={`وضعیت (${
                  field.value === Status.Active ? "فعال" : "غیرفعال"
                })`}
                control={
                  <Checkbox
                    {...field}
                    size="small"
                    color="secondary"
                    checked={field.value === Status.Active}
                    onClick={() =>
                      field.onChange(
                        !!field.value ? Status.DeActive : Status.Active
                      )
                    }
                  />
                }
              />
            )}
          />
        </div>
        <div className="col-span-2 sticky bottom-0 bg-white flex items-center justify-center gap-2 py-2 mt-3">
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
