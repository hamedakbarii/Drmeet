"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

import { ToShamsiDate } from "@/lib/dateTimeHelper";
import { useAbortableCall } from "@/hooks/useAbortableCall";
import { changeAdminBlogStatus } from "@/modules/dashboard/services";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { ButtonUI } from "@/common/ui/buttonUI";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";

import { useBlogsCtx } from "../../context/blogs";
import { IBlogListItem } from "../../context/blogs/models";
import {
  BLOG_STATUS_LABELS,
  ChangeBlogStatusModal,
} from "./changeBlogStatusModal";

import { IColumn } from "@/common/ui/table/muiTable";
import { ICONS } from "@/constants/icons";
import { User } from "@/constants/enums";

type IBlog = IBlogListItem;

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

// TODO: Create a separator Table Component for CenterView and DoctorView

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const isAdmin = !!userInfo?.userRoles.includes(User.Admin);

  const {
    states: { isLoading, pageNumber, doctorBlogsList, selectedDoctorBlog },
    actions: { setPageNumber, setSelectedDoctorBlog },
    handlers: { getBlogs },
  } = useBlogsCtx();

  const [statusBlog, setStatusBlog] = useState<IBlog | null>(null);

  const { isPending: isChangingStatus, onSubmit: changeStatus } =
    useAbortableCall(
      async (values: { blogId: number; status: string }, { signal }) => {
        const res = await changeAdminBlogStatus(values.blogId, values.status, {
          signal,
        });
        if (!res) return;
        return res.message;
      },
      (message) => {
        if (message) toast.success(message);
        setStatusBlog(null);
        getBlogs();
      },
    );

  useEffect(() => {
    getBlogs();
  }, [pageNumber]);

  const columns: IColumn<IBlog>[] = [
    {
      title: "تصویر",
      key: "imagePath",
      dataIndex: "imagePath",
      width: 40,
      render: (v: string | null, row) => (
        <div className="flex justify-center">
          {v ? (
            <div className="relative size-10 rounded-full overflow-hidden">
              <Image fill src={BASE_URL + v} alt={row.title} unoptimized />
            </div>
          ) : (
            <ICONS.NoImage className="text-gray-500" />
          )}
        </div>
      ),
    },
    {
      title: "عنوان",
      key: "title",
      dataIndex: "title",
      width: 300,
      render: (v: string) => <PopoverCol title={v} maxLengthValue={100} />,
    },
    {
      title: "نویسنده",
      key: "author",
      dataIndex: "author",
      width: 100,
      render: (v: IBlog["author"]) => (
        <div className="flex items-center justify-center gap-2">
          {v && v.imagePath ? (
            <div className="relative size-8 rounded-full overflow-hidden">
              <Image
                fill
                src={BASE_URL + v.imagePath}
                alt={v.name}
                unoptimized
              />
            </div>
          ) : (
            <ICONS.NoImage className="text-gray-500" />
          )}
          <p className="text-sm w-32">{v?.name}</p>
        </div>
      ),
    },
    {
      title: "برچسب‌ها",
      key: "tags",
      dataIndex: "tags",
      width: 80,
      render: (v: string) => {
        const tags = v.split(",");

        return tags.map((t) => (
          <span
            key={t}
            className="inline-block w-fit mx-1 text-xs p-1.5 bg-blue-50 text-gray-600 shadow-sm rounded-sm"
          >
            {t}
          </span>
        ));
      },
    },
    {
      title: "وضعیت",
      key: "blogStatus",
      dataIndex: "blogStatus",
      width: 100,
      render: (v: IBlog["blogStatus"]) => {
        if (v === null || v === undefined) return "-";

        const key = String(v);
        const label = BLOG_STATUS_LABELS[key] ?? key;
        const color =
          key === "1"
            ? "bg-green-50 text-green-700"
            : key === "2"
              ? "bg-rose-50 text-rose-700"
              : "bg-amber-50 text-amber-700";

        return (
          <span
            className={`inline-block w-fit mx-1 text-xs p-1.5 shadow-sm rounded-sm ${color}`}
          >
            {label}
          </span>
        );
      },
    },
    {
      title: "تاریخ ایجاد",
      key: "createDate",
      dataIndex: "createDate",
      width: 80,
      render: (v: string) => ToShamsiDate(v),
    },
    ...(isAdmin
      ? [
          {
            title: "عملیات",
            key: "actions",
            dataIndex: "id",
            width: 80,
            render: (_: unknown, row: IBlog) => (
              <div className="flex justify-center">
                <TooltipUI title="تغییر وضعیت">
                  <ButtonUI
                    type="button"
                    color="inherit"
                    disabled={isLoading || isChangingStatus}
                    onClick={(e) => {
                      e.stopPropagation();
                      setStatusBlog(row);
                    }}
                    className="!shadow-none !border-none !bg-transparent !min-w-fit"
                  >
                    <ICONS.ChangeStatus className="size-5" />
                  </ButtonUI>
                </TooltipUI>
              </div>
            ),
          },
        ]
      : []),
  ];

  return (
    <>
      <MuiTable
        rowKey="id"
        selectedRow={selectedDoctorBlog}
        columns={columns}
        loading={isLoading}
        data={doctorBlogsList?.list || []}
        pageNumber={doctorBlogsList?.pagination.pageNumber}
        totalPages={doctorBlogsList?.pagination.totalPages}
        totalCount={doctorBlogsList?.pagination.totalCount}
        pageSize={doctorBlogsList?.pagination.pageSize}
        onPaginationLoad={(pn) => setPageNumber(pn)}
        onClick={(r) => setSelectedDoctorBlog(r)}
      />
      {statusBlog && (
        <ChangeBlogStatusModal
          currentStatus={statusBlog.blogStatus}
          disabled={isChangingStatus}
          onSubmit={(status) =>
            changeStatus({ blogId: statusBlog.id, status })
          }
          onClose={() => setStatusBlog(null)}
        />
      )}
    </>
  );
};
