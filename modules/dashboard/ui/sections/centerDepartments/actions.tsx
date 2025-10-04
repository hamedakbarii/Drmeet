"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { cn } from "@/lib/cn";
import { editCenterDepartments } from "@/modules/dashboard/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";

import { useCenterDepartmentsCtx } from "../../context/centerDepartments";
import { EditCenterDepartment } from "./editDepartment";
import { AddCenterDepartment } from "./addDepartment";

import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums/user";

export const Actions = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });

  const {
    states: { isLoading, departmentsList, selectedDepartment },
    actions: { setSelectedDepartment },
    handlers: { getCenterDepartmentsList },
  } = useCenterDepartmentsCtx();
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!userInfo || User.Center !== userInfo.userType)
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    if (!selectedDepartment || !departmentsList) return;

    await confirm({
      description: "آیا از حذف این بخش مطمئنید؟",
    }).then(async () => {
      const updatedDepartments = departmentsList.list
        .filter((d) => d.id !== selectedDepartment.id)
        .map((d) => d.name);

      const res = await editCenterDepartments({
        centerId: userInfo.user.id,
        centerDepartment: updatedDepartments,
      });
      if (!res) return;

      const { message } = res;

      toast.success(message);
      setSelectedDepartment(null);
      getCenterDepartmentsList();
    });
  };

  const handleAdd = async (title: string) => {
    if (!userInfo || User.Center !== userInfo.userType)
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );

    if (!departmentsList) return;

    const newList = [...departmentsList.list.map((d) => d.name), title];

    const res = await editCenterDepartments({
      centerId: userInfo.user.id,
      centerDepartment: newList,
    });
    if (!res) return;

    const { message } = res;

    toast.success(message);
    getCenterDepartmentsList();
  };

  const handleEdit = async (title: string) => {
    if (!userInfo || User.Center !== userInfo.userType)
      return console.error(
        "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
      );
    if (!selectedDepartment || !departmentsList) return;

    const index = departmentsList.list.findIndex(
      (d) => d.id === selectedDepartment.id
    );
    if (index === -1) return;

    const newItem = {
      id: selectedDepartment.id,
      name: title,
    };

    const newList = departmentsList.list
      .toSpliced(index, 1, newItem)
      .map((d) => d.name);

    const res = await editCenterDepartments({
      centerId: userInfo.user.id,
      centerDepartment: newList,
    });
    if (!res) return;

    const { message } = res;

    toast.success(message);
    getCenterDepartmentsList();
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
          className={cn("size-5", selectedDepartment && "text-sky-600")}
        />
      ),
      onClick: () => setActions((prev) => ({ ...prev, edit: true })),
      disabled: !selectedDepartment,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn("size-5", selectedDepartment && "text-rose-600 ")}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedDepartment,
    },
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
          onAdd={handleAdd}
        />
      )}
      {actions.edit && selectedDepartment && (
        <EditCenterDepartment
          defaultValue={selectedDepartment.name}
          onClose={() => {
            setActions((prev) => ({ ...prev, edit: false }));
            setSelectedDepartment(null);
          }}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
};


