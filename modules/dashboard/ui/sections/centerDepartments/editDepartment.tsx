"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { editCenterDepartmentName } from "@/modules/dashboard/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";

import { useCenterDepartmentsCtx } from "../../context/centerDepartments";

interface EditCenterDepartmentProps {
  defaultValue: string;
  onClose: () => void;
}

export const EditCenterDepartment = ({
  defaultValue,
  onClose,
}: EditCenterDepartmentProps) => {
  const {
    states: { selectedDepartment },
    handlers: { getCenterDepartmentsList },
  } = useCenterDepartmentsCtx();
  const workPlace = useAppCookieStore((s) => s.workPlace);

  const [title, setTitle] = useState("");

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit: handleEdit } = useAbortableCall<string | null>(
    async ({ signal }) => {
      if (!workPlace || !workPlace.centerId) {
        console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );
        return null;
      }

      if (!selectedDepartment) return null;

      const { centerId } = workPlace;
      const res = await editCenterDepartmentName(
        {
          name: title,
          departmentId: selectedDepartment.id,
          centerId,
        },
        {
          signal,
        }
      );
      if (!res) return null;

      const { message } = res;

      return message;
    },
    async (message) => {
      toast.success(message);

      await getCenterDepartmentsList();
      handleClose();
    }
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    handleEdit();
  };

  return (
    <DialogUI open title="ویرایش بخش" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit} className="h-full relative pb-14">
        <TextFieldUI
          disabled={isPending}
          defaultValue={defaultValue}
          autoFocus
          label="عنوان"
          onChange={(v) => setTitle(v)}
        />

        <div className="absolute bottom-0 right-1/2 translate-x-1/2 flex justify-center items-center gap-2 mt-5">
          <ButtonUI
            disabled={isPending}
            type="submit"
            color="secondary"
            className="!text-base !px-7 !py-1"
          >
            ثبت
          </ButtonUI>
          <ButtonUI
            disabled={isPending}
            color="error"
            onClick={handleClose}
            className="!text-base !px-5 !py-1"
          >
            لغو
          </ButtonUI>
        </div>
      </form>
    </DialogUI>
  );
};
