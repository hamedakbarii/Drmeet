import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { editIranProvince } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useProvincesCtx } from "../../context/provinces";

import { AddProvinceSchema } from "@/constants/schemas";

interface EditProvinceProps {
  onClose: () => void;
}

export const EditProvince = ({ onClose }: EditProvinceProps) => {
  const {
    states: { province },
    handlers: { getProvinces },
  } = useProvincesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof AddProvinceSchema>>({
    defaultValues: {
      name: province?.name || "",
    },
    resolver: zodResolver(AddProvinceSchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (
      values: z.infer<typeof AddProvinceSchema>,
      { signal }: { signal?: AbortSignal }
    ) => {
      if (!province) return;

      const res = await editIranProvince(
        {
          id: province.id,
          name: values.name,
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
      getProvinces();
      handleClose();
    },
    (error) => console.log(error)
  );

  return (
    <DialogUI open title="ویرایش استان" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)}>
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
