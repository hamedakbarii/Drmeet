"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { useCenterDepartmentsCtx } from "../../context/centerDepartments";
import { EditCenterDepartment } from "./editDepartment";
import { AddCenterDepartment } from "./addDepartment";

import { ICONS } from "@/constants/icons";

export const Actions = () => {
  const {
    states: { isLoading, selectedDepartment },
    actions: { setSelectedDepartment },
    handlers: { getCenterDepartmentsList },
  } = useCenterDepartmentsCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });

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
          className={cn("size-5", selectedDepartment && "text-sky-600")}
        />
      ),
      onClick: () => setActions((prev) => ({ ...prev, edit: true })),
      disabled: !selectedDepartment,
    },
    // {
    //   label: "حذف",
    //   icon: (
    //     <ICONS.Remove
    //       className={cn("size-5", selectedDepartment && "text-rose-600 ")}
    //     />
    //   ),
    //   onClick: handleRemove,
    //   disabled: !selectedDepartment,
    // },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: () => getCenterDepartmentsList(true),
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
          <TooltipUI title={a.label} placement="bottom">
            {a.icon}
          </TooltipUI>
        </ButtonUI>
      ))}

      {actions.add && (
        <AddCenterDepartment
          onClose={() => {
            setActions((prev) => ({ ...prev, add: false }));
            setSelectedDepartment(null);
          }}
        />
      )}
      {actions.edit && selectedDepartment && (
        <EditCenterDepartment
          defaultValue={selectedDepartment.name}
          onClose={() => {
            setActions((prev) => ({ ...prev, edit: false }));
            setSelectedDepartment(null);
          }}
        />
      )}
    </div>
  );
};
