"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import toast from "react-hot-toast";

import { deleteBlog } from "../../../services";
import { cn } from "@/lib/cn";

import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useConfirm } from "@/common/ui/confirmUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useBlogsCtx } from "../../context/blogs";
import { AddCategory } from "./addCategory";

import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";

export const Actions = () => {
  const router = useRouter();
  const pathname = usePathname();
  const {
    states: { isLoading, selectedDoctorBlog },
    actions: { setSelectedDoctorBlog },
    handlers: { getBlogs },
  } = useBlogsCtx();

  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const isAdmin = !!userInfo?.userRoles.includes(User.Admin);

  const [openAddCategory, setOpenAddCategory] = useState(false);
  const confirm = useConfirm();

  const handleRemove = async () => {
    if (!selectedDoctorBlog) return;

    await confirm({
      description: "آیا از حذف این مقاله مطمئنید؟",
    }).then(async () => {
      const res = await deleteBlog(selectedDoctorBlog.id);
      if (!res) return;

      const { message } = res;
      toast.success(message);
      getBlogs();
      setSelectedDoctorBlog(null);
    });
  };

  const actionButtons = [
    ...(isAdmin
      ? []
      : [
          {
            label: "افزودن مقاله",
            icon: (
              <ICONS.Add
                className={cn("size-5", !isLoading && "text-green-600")}
              />
            ),
            onClick: () => router.push(`${pathname}/new`),
            disabled: isLoading,
          },
          {
            label: "افزودن دسته‌بندی",
            icon: (
              <ICONS.Plus
                className={cn("size-5", !isLoading && "text-teal-600")}
              />
            ),
            onClick: () => setOpenAddCategory(true),
            disabled: isLoading,
          },
          {
            label: "ویرایش",
            icon: (
              <ICONS.Edit
                className={cn(
                  "size-5",
                  selectedDoctorBlog && !isLoading && "text-sky-600"
                )}
              />
            ),
            onClick: () => {
              if (!selectedDoctorBlog) return;

              return router.push(`${pathname}/${selectedDoctorBlog.id}`);
            },
            disabled: !selectedDoctorBlog || isLoading,
          },
          {
            label: "حذف",
            icon: (
              <ICONS.Remove
                className={cn(
                  "size-5",
                  selectedDoctorBlog && !isLoading && "text-rose-600 "
                )}
              />
            ),
            onClick: handleRemove,
            disabled: !selectedDoctorBlog || isLoading,
          },
        ]),
    {
      label: "بازنشانی",
      icon: (
        <ICONS.Refresh
          className={cn("size-5", isLoading ? "animate-spin" : "text-sky-600 ")}
        />
      ),
      onClick: getBlogs,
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

      {openAddCategory && <AddCategory onClose={() => setOpenAddCategory(false)} />}
    </div>
  );
};
