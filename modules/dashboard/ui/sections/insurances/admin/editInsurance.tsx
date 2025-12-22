"use client";

import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import { Checkbox, FormControlLabel } from "@mui/material";
import toast from "react-hot-toast";

import { editInsurance } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";

import { useAdminInsurancesCtx } from "../../../context/insurances/adminInsurancesCtx";

import { AddInsuranceSchema } from "@/constants/schemas";
import { Status } from "@/constants/enums/status";
import { FileUploadType } from "@/constants/enums/fileUploadType";

interface EditInsuranceProps {
  onClose: () => void;
}

export const EditInsurance = ({ onClose }: EditInsuranceProps) => {
  const {
    states: { insurance },
    handlers: { getInsurancesList },
  } = useAdminInsurancesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddInsuranceSchema>>({
    defaultValues: {
      name: insurance?.name || "",
      status: insurance?.status ? Status.Active : Status.DeActive,
      isBaseInsurance: insurance?.isBaseInsurance
        ? Status.Active
        : Status.DeActive,
      picture: insurance?.picture || "",
    },
    resolver: zodResolver(AddInsuranceSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddInsuranceSchema>, { signal }) => {
      if (!insurance) return;

      let picture: string = "";
      let extension: string = "";
      if (typeof values.picture === "string") {
        picture = values.picture;
        extension = values.picture.substring(values.picture.lastIndexOf("."));
      } else {
        picture = values.picture.base64;
        extension =
          `.${values.picture.path.split(".").pop()?.toLocaleLowerCase()}` ||
          ".png";
      }

      const res = await editInsurance(
        {
          id: insurance.id,
          name: values.name,
          picture,
          pictureExtension: extension,
          isBaseInsurance: !!values.isBaseInsurance,
          status: !!values.status,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      getInsurancesList({});
      handleClose();

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="ویرایش بیمه" onClose={handleClose} maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)} className="h-full space-y-7">
        <div className="space-y-1 h-3/4">
          <Controller
            control={control}
            name="picture"
            render={({ field }) => (
              <FileUploadUI
                {...field}
                className="text-sm h-full min-h-[180px]"
                fileWrapperClassName="w-full"
                imageClassName="w-full h-full min-h-[170px] rounded-none"
                fileUploadType={FileUploadType.Insurance}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="picture"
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
        <div className="flex items-center gap-2">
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
          <div className="space-y-1">
            <Controller
              control={control}
              name="isBaseInsurance"
              render={({ field }) => (
                <FormControlLabel
                  label="بیمه پایه"
                  control={
                    <Checkbox
                      {...field}
                      size="small"
                      color="secondary"
                      checked={field.value === Status.Active}
                      onChange={(e, c) =>
                        field.onChange(c ? Status.Active : Status.DeActive)
                      }
                    />
                  }
                />
              )}
            />
          </div>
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
