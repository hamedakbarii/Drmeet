"use client";

import { useState } from "react";

import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

interface AddCenterDepartmentModalProps {
  onAdd: (title: string) => void;
  onClose: () => void;
}

export const AddCenterDepartmentModal = ({
  onAdd,
  onClose,
}: AddCenterDepartmentModalProps) => {
  const [title, setTitle] = useState("");

  const handleClose = () => {
    onClose();
  };

  const handleAdd = () => {
    onAdd(title);
    handleClose();
  };

  return (
    <DialogUI open title="افزودن بخش" onClose={handleClose}>
      <div className="h-full relative pb-14">
        <TextFieldUI autoFocus label="عنوان" onChange={(v) => setTitle(v)} />

        <div className="absolute bottom-0 right-1/2 translate-x-1/2 flex justify-center items-center gap-2">
          <ButtonUI
            type="button"
            color="secondary"
            className="!text-base !px-7 !py-1"
            onClick={handleAdd}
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
