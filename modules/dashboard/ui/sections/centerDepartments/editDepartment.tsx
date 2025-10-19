"use client";

import { useState } from "react";

import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

interface EditCenterDepartmentProps {
  defaultValue: string;
  onEdit: (title: string) => Promise<void>;
  onClose: () => void;
}

export const EditCenterDepartment = ({
  defaultValue,
  onEdit,
  onClose,
}: EditCenterDepartmentProps) => {
  const [title, setTitle] = useState("");

  const handleClose = () => {
    onClose();
  };

  const handleEdit = async () => {
    await onEdit(title);
    handleClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    handleEdit();
  };

  return (
    <DialogUI open title="ویرایش بخش" onClose={handleClose}>
      <form onSubmit={handleSubmit} className="h-full relative pb-14">
        <TextFieldUI
          defaultValue={defaultValue}
          autoFocus
          label="عنوان"
          onChange={(v) => setTitle(v)}
        />

        <div className="absolute bottom-0 right-1/2 translate-x-1/2 flex justify-center items-center gap-2 mt-5">
          <ButtonUI
            type="submit"
            color="secondary"
            className="!text-base !px-7 !py-1"
          >
            ثبت
          </ButtonUI>
          <ButtonUI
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
