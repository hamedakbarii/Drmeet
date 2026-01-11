"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { useAbortableCall } from "@/hooks/useAbortableCall";
import { editCenterDepartments } from "@/modules/dashboard/services";

import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useCenterDepartmentsCtx } from "../../context/centerDepartments";

import { User } from "@/constants/enums/user";
import { AccessControl } from "@/lib/accessControl";

interface AddCenterDepartmentProps {
  onClose: () => void;
}

export const AddCenterDepartment = ({ onClose }: AddCenterDepartmentProps) => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { departmentsList },
    handlers: { getCenterDepartmentsList },
  } = useCenterDepartmentsCtx();

  const [title, setTitle] = useState("");

  const handleClose = () => {
    onClose();
  };

  const { isPending, onSubmit: handleAdd } = useAbortableCall<string | null>(
    async ({ signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles
      );

      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId || !departmentsList) return null;

      const { centerId } = workPlace;
      const newList = [...departmentsList.list.map((d) => d.name), title];

      const res = await editCenterDepartments(
        {
          centerId,
          centerDepartment: newList,
        },
        { signal }
      );
      if (!res) return null;

      return res.message;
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

    handleAdd();
  };

  return (
    <DialogUI open title="افزودن بخش" onClose={handleClose} maxWidth="xs">
      <form onSubmit={handleSubmit} className="h-full relative pb-14">
        <TextFieldUI
          disabled={isPending}
          autoFocus
          label="عنوان"
          onChange={(v) => setTitle(v)}
        />

        <div className="absolute bottom-0 right-1/2 translate-x-1/2 flex justify-center items-center gap-2">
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
