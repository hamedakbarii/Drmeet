"use client";

import { useState } from "react";

import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

interface EditCenterDepartmentModalProps {
  defaultValue: string;
  onEdit: (title: string) => void;
  onClose: () => void;
}

export const EditCenterDepartmentModal = ({
  defaultValue,
  onEdit,
  onClose,
}: EditCenterDepartmentModalProps) => {
  const [title, setTitle] = useState("");

  const handleClose = () => {
    onClose();
  };

  const handleEdit = () => {
    onEdit(title);
    handleClose();
  };

  return (
    <DialogUI open title="ویرایش بخش" onClose={handleClose}>
      <div className="h-full relative pb-14">
        <TextFieldUI
          defaultValue={defaultValue}
          autoFocus
          label="عنوان"
          onChange={(v) => setTitle(v)}
        />

        <div className="absolute bottom-0 right-1/2 translate-x-1/2 flex justify-center items-center gap-2 mt-5">
          <ButtonUI
            type="button"
            color="secondary"
            className="!text-base !px-7 !py-1"
            onClick={handleEdit}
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
      </div>
    </DialogUI>
  );
};
