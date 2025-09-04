"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/cn";
import { useAbortableSubmit } from "@/hooks/useAbortableSumbit";
import { editCenterDepartments } from "@/modules/dashboard/services";
import { getUserDetail } from "@/common/services";

import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { useConfirm } from "@/common/ui/confirmUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import MuiTable from "@/common/ui/table/muiTable";

import { useEditCenterProfileCtx } from "../../context/editCenterProfile";
import { AddCenterDepartmentModal } from "../../components/addDepartmentModal";
import { EditCenterDepartmentModal } from "../../components/editDepartmentModal";

import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums/user";

type ICenterDepartment = {
  id: number;
  name: string;
};

export const DepartmentForm = () => {
  const router = useRouter();
  const { userInfo, dispatchUserInfo } = useAppLocalStorageStore((s) => s);
  const {
    states: { isLoading },
    actions: { setIsLoading },
  } = useEditCenterProfileCtx();

  const [actions, setActions] = useState({
    add: false,
    edit: false,
  });
  const [centerDepartments, setCenterDepartments] = useState<
    ICenterDepartment[]
  >([]);
  const [selectedCenterDepartment, setSelectedCenterDepartment] =
    useState<ICenterDepartment | null>(null);
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedCenterDepartment) return;

    await confirm({
      description: "آیا از حذف این بخش مطمئنید؟",
    }).then(async () => {
      const filteredList = centerDepartments.filter(
        (d) => d.id !== selectedCenterDepartment.id
      );

      setCenterDepartments(filteredList);

      setSelectedCenterDepartment(null);
    });
  };

  const handleAdd = (title: string) => {
    const newList =
      centerDepartments.length > 0
        ? [
            ...centerDepartments,
            {
              id: centerDepartments[centerDepartments.length - 1].id + 1,
              name: title,
            },
          ]
        : [{ id: 1, name: title }];

    setCenterDepartments(newList);
  };

  const handleEdit = (title: string) => {
    if (!selectedCenterDepartment) return;

    const index = centerDepartments.findIndex(
      (d) => d.id === selectedCenterDepartment.id
    );
    if (index === -1) return;

    const newItem = {
      id: selectedCenterDepartment.id,
      name: title,
    };

    const newList = centerDepartments.toSpliced(index, 1, newItem);

    setCenterDepartments(newList);
    setSelectedCenterDepartment(null);
  };

  const { onSubmit } = useAbortableSubmit(
    async ({ signal }: { signal?: AbortSignal }) => {
      if (!userInfo || userInfo.userType !== User.Center)
        return console.error(
          "UnAuthorized! (You're either NOT LoggedIn or recognized as Center.)"
        );

      const res = await editCenterDepartments(
        {
          centerId: userInfo.user.id,
          centerDepartment: centerDepartments.map((c) => c.name),
        },
        { signal }
      );
      if (!res) return;

      const { message } = res;
      const userDetail = await getUserDetail();
      if (!userDetail) return null;

      const { data } = userDetail;

      dispatchUserInfo(data);

      return message;
    },
    (message) => {
      if (typeof message === "string") toast.success(message);
    },
    (error) => console.log(error),
    (isPending) => setIsLoading(isPending)
  );

  useEffect(() => {
    if (!userInfo || userInfo.userType !== User.Center) return;

    const centerDepartments =
      userInfo.user.centerDepartment?.map((d) => ({
        id: d.departmentId,
        name: d.departmentName,
      })) || [];

    setCenterDepartments(centerDepartments);
  }, [userInfo]);

  const columns: IColumn<ICenterDepartment>[] = [
    {
      title: "نام",
      key: "name",
      dataIndex: "name",
    },
  ];

  const actionButtons = [
    {
      label: "افزودن",
      icon: <ICONS.Add className="size-4 text-green-600" />,
      onClick: () => setActions((prev) => ({ ...prev, add: true })),
      disabled: false,
    },
    {
      label: "ویرایش",
      icon: (
        <ICONS.Edit
          className={cn("size-4", selectedCenterDepartment && "text-sky-600")}
        />
      ),
      onClick: () => setActions((prev) => ({ ...prev, edit: true })),
      disabled: !selectedCenterDepartment,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn("size-4", selectedCenterDepartment && "text-rose-600 ")}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedCenterDepartment,
    },
  ];

  return (
    <div className="space-y-1 h-full relative">
      <div className="flex items-center gap-2">
        {actionButtons.map((a) => (
          <ButtonUI
            key={a.label}
            disabled={a.disabled}
            onClick={a.onClick}
            className="!min-w-fit !p-1.5 !bg-transparent disabled:!bg-gray-300/50 opacity-60 hover:opacity-100 !border !border-gray-300 !shadow-sm"
          >
            <TooltipUI title={a.label} position="top">
              {a.icon}
            </TooltipUI>
          </ButtonUI>
        ))}
      </div>

      <div className="h-5/6">
        <MuiTable
          rowKey="id"
          columns={columns}
          data={centerDepartments}
          onClick={(r) => setSelectedCenterDepartment(r)}
        />
      </div>
      <div className="absolute bottom-0 right-1/2 translate-1/2 flex justify-center items-center gap-2">
        <ButtonUI
          disabled={centerDepartments.length === 0}
          loading={isLoading}
          type="button"
          color="secondary"
          className="!text-base !px-7 !py-1"
          onClick={() => onSubmit()}
        >
          ثبت
        </ButtonUI>
        <ButtonUI
          disabled={isLoading}
          color="error"
          onClick={() => router.back()}
          className="!text-base !px-5 !py-1"
        >
          برگشت
        </ButtonUI>
      </div>

      {actions.add && (
        <AddCenterDepartmentModal
          onClose={() => setActions((prev) => ({ ...prev, add: false }))}
          onAdd={handleAdd}
        />
      )}
      {actions.edit && selectedCenterDepartment && (
        <EditCenterDepartmentModal
          defaultValue={selectedCenterDepartment.name}
          onClose={() => setActions((prev) => ({ ...prev, edit: false }))}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
};
