"use client";

import { useState } from "react";

import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { TextFieldUI } from "@/common/ui/textFieldUI";

interface AddCenterDepartmentProps {
  onAdd: (title: string) => void;
  onClose: () => void;
}

export const AddCenterDepartment = ({
  onAdd,
  onClose,
}: AddCenterDepartmentProps) => {
  const [title, setTitle] = useState("");

  const handleClose = () => {
    onClose();
  };

  const handleAdd = () => {
    onAdd(title);
    handleClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    handleAdd();
  };

  return (
    <DialogUI open title="افزودن بخش" onClose={handleClose}>
      <form onSubmit={handleSubmit} className="h-full relative pb-14">
      <TextFieldUI autoFocus label="عنوان" onChange={(v) => setTitle(v)} />

        <div className="absolute bottom-0 right-1/2 translate-x-1/2 flex justify-center items-center gap-2">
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
