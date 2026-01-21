import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { editIranCity } from "@/modules/dashboard/services";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { AccessControl } from "@/lib/accessControl";

import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { SubmitButtons } from "@/common/ui/submitButtons";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useCitiesCtx } from "../../context/cities";

import { EditCitySchema } from "@/constants/schemas";
import { User } from "@/constants/enums";

interface EditCityProps {
  onClose: () => void;
}

export const EditCity = ({ onClose }: EditCityProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);

  const {
    states: { city },
    handlers: { getCities },
  } = useCitiesCtx();
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<z.infer<typeof EditCitySchema>>({
    defaultValues: {
      name: city?.name || "",
    },
    resolver: zodResolver(EditCitySchema),
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof EditCitySchema>, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Admin],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!city) return;

      const res = await editIranCity(
        {
          id: city.id,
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
    <DialogUI open title="ویرایش شهر" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit(onSubmit)}>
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
