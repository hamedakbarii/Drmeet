"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

import { ToShamsiDate } from "@/lib/dateTimeHelper";
import { changeAdminBlogStatus } from "@/modules/dashboard/services";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { BadgeUI } from "@/common/ui/badgeUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { ButtonUI } from "@/common/ui/buttonUI";

import { useBlogsCtx } from "../../context/blogs";
import { useAppLocalStorageStore } from "@/common/providers/localStorageStoreProvider";
import { User } from "@/constants/enums";

import { IColumn } from "@/common/ui/table/muiTable";
import { IBlogListItem } from "../../context/blogs/models";
import { ICONS } from "@/constants/icons";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

const STATUS_OPTIONS = [
  { value: 1, label: "در انتظار تایید", varriant: "warning" as const },
  { value: 2, label: "تایید شده", varriant: "success" as const },
  { value: 3, label: "رد شده", varriant: "error" as const },
];

export const Table = () => {
  const userInfo = useAppLocalStorageStore((s) => s.userInfo);
  const isAdmin = !!userInfo?.userRoles.includes(User.Admin);
  const {
    states: { isLoading, pageNumber, doctorBlogsList, selectedDoctorBlog },
    actions: { setPageNumber, setSelectedDoctorBlog },
    handlers: { getBlogs },
  } = useBlogsCtx();
  const [togglingId, setTogglingId] = useState<number | null>(null);
  const [statusTarget, setStatusTarget] = useState<IBlogListItem | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<number>(0);

  useEffect(() => {
    getBlogs();
  }, [pageNumber]);

  const firstItem = doctorBlogsList?.list?.[0] as any;
  const isAdminList =
    !!firstItem &&
    (Object.prototype.hasOwnProperty.call(firstItem, "centerName") ||
      Object.prototype.hasOwnProperty.call(firstItem, "blogStatus") ||
      Object.prototype.hasOwnProperty.call(firstItem, "blogCategory"));
  const hasAuthor =
    !!firstItem && Object.prototype.hasOwnProperty.call(firstItem, "author");

  const getStatusMeta = (value: string | number | boolean | null | undefined) => {
    const normalized = String(value ?? "").trim();

    if (normalized === "1" || normalized === "در انتظار تایید") {
      return STATUS_OPTIONS[0];
    }
    if (normalized === "2" || normalized === "تایید شده" || normalized.toLowerCase() === "true") {
      return STATUS_OPTIONS[1];
    }
    if (normalized === "3" || normalized === "رد شده" || normalized.toLowerCase() === "false") {
      return STATUS_OPTIONS[2];
    }

    if (typeof value === "boolean") {
      return value ? STATUS_OPTIONS[1] : STATUS_OPTIONS[0];
    }

    return STATUS_OPTIONS[0];
  };

  const openStatusModal = (row: IBlogListItem) => {
    const current = (row as any).blogStatus;
    setSelectedStatus(getStatusMeta(current).value);
    setStatusTarget(row);
  };

  const handleChangeStatus = async () => {
    if (!statusTarget || togglingId) return;

    try {
      setTogglingId(statusTarget.id);
      const res = await changeAdminBlogStatus(statusTarget.id, selectedStatus);
      if (!res) return;
      toast.success(res.message || "وضعیت مقاله با موفقیت تغییر کرد");
      setStatusTarget(null);
      await getBlogs();
    } catch (error) {
      console.log("ERROR_IN_TOGGLING_BLOG_STATUS", error);
    } finally {
      setTogglingId(null);
    }
  };

  const columns: IColumn<IBlogListItem>[] = [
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
      width: 260,
      render: (v: string) => <PopoverCol title={v} maxLengthValue={80} />,
    },
    ...(isAdminList
      ? ([
          ...(Object.prototype.hasOwnProperty.call(
            firstItem || {},
            "centerName",
          )
            ? ([
                {
                  title: "مرکز",
                  key: "centerName",
                  dataIndex: "centerName" as keyof IBlogListItem,
                  width: 180,
                  render: (v: string) => (
                    <PopoverCol title={v || "-"} maxLengthValue={40} />
                  ),
                },
              ] as IColumn<IBlogListItem>[])
            : []),
          {
            title: "دسته‌بندی",
            key: "blogCategory",
            dataIndex: "blogCategory" as keyof IBlogListItem,
            width: 120,
            render: (v: any) => {
              if (!v) return "-";
              if (typeof v === "string" || typeof v === "number") return v;
              return v?.title || v?.name || "-";
            },
          },
          {
            title: "وضعیت",
            key: "blogStatus",
            dataIndex: "blogStatus" as keyof IBlogListItem,
            width: 140,
            render: (v: string) => {
              const meta = getStatusMeta(v);
              return (
                <div className="flex justify-center">
                  <BadgeUI label={meta.label} varriant={meta.varriant} />
                </div>
              );
            },
          },
        ] as IColumn<IBlogListItem>[])
      : []),
    ...(hasAuthor
      ? ([
          {
            title: "نویسنده",
            key: "author",
            dataIndex: "author" as keyof IBlogListItem,
            width: 140,
            render: (v: any) => (
              <div className="flex items-center justify-center gap-2">
                {v?.imagePath ? (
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
                <p className="text-sm w-32">{v?.name || "-"}</p>
              </div>
            ),
          },
        ] as IColumn<IBlogListItem>[])
      : []),
    {
      title: "برچسب‌ها",
      key: "tags",
      dataIndex: "tags",
      width: 120,
      render: (v: string) => {
        const tags = (v || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
        if (!tags.length) return "-";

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
      title: "تاریخ ایجاد",
      key: "createDate",
      dataIndex: "createDate",
      width: 100,
      render: (v: string) => (v ? ToShamsiDate(v) : "-"),
    },
    ...(isAdmin && isAdminList
      ? ([
          {
            title: "عملیات",
            key: "actions",
            dataIndex: "id" as keyof IBlogListItem,
            width: 140,
            render: (_: unknown, row) => (
              <div className="flex justify-center">
                <button
                  type="button"
                  disabled={togglingId === row.id}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openStatusModal(row);
                  }}
                  className="px-3 py-1.5 text-xs rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-60"
                >
                  تغییر وضعیت
                </button>
              </div>
            ),
          },
        ] as IColumn<IBlogListItem>[])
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

      {statusTarget && (
        <DialogUI
          title="تغییر وضعیت"
          open
          onClose={() => !togglingId && setStatusTarget(null)}
          maxWidth="xs"
        >
          <div className="pt-4 space-y-4">
            <p className="text-sm text-gray-600">انتخاب وضعیت مقاله</p>
            <div className="space-y-2">
              {STATUS_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 cursor-pointer transition-colors ${
                    selectedStatus === option.value
                      ? "border-blue-400 bg-blue-50"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="blog-status"
                      checked={selectedStatus === option.value}
                      onChange={() => setSelectedStatus(option.value)}
                      className="accent-blue-600"
                    />
                    <span className="text-sm text-gray-700">
                      {option.label}
                    </span>
                  </div>
                  <BadgeUI label={option.label} varriant={option.varriant} />
                </label>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <ButtonUI
                variant="outlined"
                color="secondary"
                onClick={() => setStatusTarget(null)}
                disabled={!!togglingId}
              >
                انصراف
              </ButtonUI>
              <ButtonUI
                color="primary"
                loading={!!togglingId}
                disabled={!!togglingId}
                onClick={handleChangeStatus}
              >
                ذخیره
              </ButtonUI>
            </div>
          </div>
        </DialogUI>
      )}
    </>
  );
};
