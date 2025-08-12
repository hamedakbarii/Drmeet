"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { deleteSlider } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useDoctorSlidersCtx } from "../../context/doctorSliders";
import { AddSlider } from "./addSlider";
import { EditSlider } from "./editSlider";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedDoctorSlider },
    actions: { setSelectedDoctorSlider },
    handlers: { getSliders },
  } = useDoctorSlidersCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedDoctorSlider) return;

    await confirm({
      description: "آیا از حذف این بنر مطمئنید؟",
    }).then(async () => {
      const res = await deleteSlider(selectedDoctorSlider.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getSliders();
      setSelectedDoctorSlider(null);
    });
  };

  const actionButtons = [
    {
      label: "افزودن",
      icon: (
        <ICONS.Add className={cn("size-5", !isLoading && "text-green-600")} />
      ),
      onClick: () => setActions((prev) => ({ ...prev, add: true })),
      disabled: isLoading,
    },
    {
      label: "ویرایش",
      icon: (
        <ICONS.Edit
          className={cn(
            "size-5",
            selectedDoctorSlider && !isLoading && "text-sky-600"
          )}
        />
      ),
      onClick: () => setActions((prev) => ({ ...prev, edit: true })),
      disabled: !selectedDoctorSlider || isLoading,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedDoctorSlider && !isLoading && "text-rose-600 "
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedDoctorSlider || isLoading,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: getSliders,
      disabled: isLoading,
    },
  ];

  return (
    <div className="flex items-center gap-2">
      {actionButtons.map((a) => (
        <ButtonUI
          key={a.label}
          disabled={a.disabled}
          onClick={a.onClick}
          className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
        >
          <TooltipUI title={a.label} position="bottom">
            {a.icon}
          </TooltipUI>
        </ButtonUI>
      ))}

      {actions.add && (
        <AddSlider
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedDoctorSlider(null);
          }}
        />
      )}

      {actions.edit && selectedDoctorSlider && (
        <EditSlider
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedDoctorSlider(null);
          }}
        />
      )}
    </div>
  );
};
