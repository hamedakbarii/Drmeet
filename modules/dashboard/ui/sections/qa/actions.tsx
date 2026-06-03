"use client";

import toast from "react-hot-toast";

import { cn } from "@/lib/cn";
import { AccessControl } from "@/lib/accessControl";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { deleteQA } from "@/modules/dashboard/services";

import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { useAppCookieStore } from "@/common/providers/cookieStoreProvider";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import { useQACtx } from "../../context/qa";
import { AddQA } from "./addQA";

import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";
import EditQA from "./editQA";

export const Actions = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const workPlace = useAppCookieStore((s) => s.workPlace);
  const {
    states: { isLoading, actions, selectedQA },
    actions: { setSelectedQA, setActions },
    handlers: { getQAList },
  } = useQACtx();
  const confirm = useConfirm();

  const { isPending: isDeleting, onSubmit: onDelete } = useAbortableCall(
    async (id: number, { signal }) => {
      const { hasAccess, message } = AccessControl(
        [User.Center],
        userInfo?.userRoles,
      );
      if (!hasAccess) {
        console.error(message);
        return null;
      }

      if (!workPlace || !workPlace.centerId) return null;

      const { centerId } = workPlace;

      const res = await deleteQA(
        {
          centerId,
          centerQuestionAnwsersId: id,
        },
        {
          signal,
        },
      );
      if (!res) return null;

      return res.message;
    },
    async (message) => {
      if (message) toast.success(message);

      await getQAList();
    },
  );

  const handleRemove = async () => {
    if (!selectedQA) return;

    await confirm({
      description: "آیا از حذف این پرسش و پاسخ مطمئنید؟",
    }).then(() => onDelete(selectedQA.id));
  };

  const actionButtons = [
    {
      label: "افزودن",
      icon: (
        <ICONS.Add className={cn("size-5", !isLoading && "text-green-600")} />
      ),
      onClick: () => {
        if (!workPlace) {
          return toast.custom(
            "بخش نامشخص! ابتدا از قسمت «تغییر نقش/محل کار» بخش مورد نظر را انتخاب کنید",
          );
        }
        setActions((prev) => ({ ...prev, add: true }));
      },
      disabled: isLoading || isDeleting,
    },
    {
      label: "حذف",
      icon: (
        <ICONS.Remove
          className={cn(
            "size-5",
            selectedQA && !(isLoading || isDeleting) && "text-rose-600 ",
          )}
        />
      ),
      onClick: handleRemove,
      disabled: !selectedQA || isLoading || isDeleting,
    },
    {
      label: "ویرایش",
      icon: (
        <ICONS.Edit
          className={cn(
            "size-5",
            selectedQA && !(isLoading || isDeleting) && "text-blue-600 ",
          )}
        />
      ),
      onClick: () => {
        if (!workPlace) {
          return toast.custom(
            "بخش نامشخص! ابتدا از قسمت «تغییر نقش/محل کار» بخش مورد نظر را انتخاب کنید",
          );
        }
        setActions((prev) => ({ ...prev, edit: true }));
      },
      disabled: !selectedQA || isLoading || isDeleting,
    },
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn(
            "size-5",
            isLoading || isDeleting ? "animate-spin" : "text-sky-600 ",
          )}
        />
      ),
      onClick: () => getQAList(true),
      disabled: isLoading || isDeleting,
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
        <AddQA
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              add: false,
            }));
            setSelectedQA(null);
          }}
        />
      )}

      {actions.edit && (
        <EditQA
          onClose={() => {
            setActions((prev) => ({
              ...prev,
              edit: false,
            }));
            setSelectedQA(null);
          }}
          selectedQA={selectedQA}
        />
      )}
    </div>
  );
};
