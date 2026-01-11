import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ErrorMessage } from "@hookform/error-message";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { createMedicalFile } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";

import { useMedicalFilesCtx } from "../../context/medicalFiles";

import { AddMedicalFileSchema } from "@/constants/schemas";
import { FileUploadType } from "@/constants/enums/fileUploadType";
import { User } from "@/constants/enums/user";
import { cn } from "@/lib/cn";

interface AddMedicalFileProps {
  onClose: () => void;
}

const AddMedicalFile = ({ onClose }: AddMedicalFileProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<z.infer<typeof AddMedicalFileSchema>>({
    defaultValues: {},
    resolver: zodResolver(AddMedicalFileSchema),
  });
  const {
    handlers: { getMedicalFiles },
  } = useMedicalFilesCtx();

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit } = useAbortableCall(
    async (values: z.infer<typeof AddMedicalFileSchema>) => {
      if (!userInfo || !userInfo.userRoles.includes(User.Patient)) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Patient.)"
        );

        return null;
      }

      const res = await createMedicalFile({
        base64: values.file.base64,
        extension:
          `.${values.file.path.split(".").pop()?.toLocaleLowerCase()}` ||
          ".png",
        centerId: 1,
      });
      if (!res) return null;

      const { message } = res;
      return message;
    },
    async (message) => {
      toast.success(message);

      await getMedicalFiles();
      handleClose();
    },
    (error) => console.log("ERROR_IN_SUBMITTING_ADD_MEDICAL_FILE", error)
  );

  return (
    <DialogUI open title="افزودن سند" onClose={handleClose}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 h-full">
        <div className="space-y-1 h-11/12">
          <Controller
            control={control}
            name="file"
            render={({ field }) => (
              <FileUploadUI
                {...field}
                disabled={isPending}
                fileUploadType={FileUploadType.Documents}
                inputLabel='میتونی فایل را مورد نظر را اینجا بندازی یا روی "انتخاب فایل" کلیک کنی'
                className="h-full border border-black mx-auto"
                fileWrapperClassName={cn("w-fit")}
              />
            )}
          />
          <ErrorMessage
            errors={errors}
            name="file"
            render={({ message }) => (
              <p className="text-rose-500 text-sm">{message}</p>
            )}
          />
        </div>

        <div className="bg-white flex items-center justify-center gap-2 py-2">
          <ButtonUI
            type="submit"
            loading={isPending}
            color="secondary"
            className="!text-base !px-7 !py-1"
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            type="button"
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
export default AddMedicalFile;
