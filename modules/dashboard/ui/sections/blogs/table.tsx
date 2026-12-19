"use client";

import { useEffect } from "react";
import Image from "next/image";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useBlogsCtx } from "../../context/blogs";

import { IColumn } from "@/common/ui/table/muiTable";
import { IBlogListItem } from "../../context/blogs/models";
import { ICONS } from "@/constants/icons";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") ?? "";

export const Table = () => {
  const {
    states: { isLoading, pageNumber, doctorBlogsList, selectedDoctorBlog },
    actions: { setPageNumber, setSelectedDoctorBlog },
    handlers: { getBlogs },
  } = useBlogsCtx();

  useEffect(() => {
    getBlogs();
  }, [pageNumber]);

  const isAdminList = !!doctorBlogsList?.list?.some((item) =>
    Object.prototype.hasOwnProperty.call(item, "centerName"),
  );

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
          {
            title: "مرکز",
            key: "centerName",
            dataIndex: "centerName" as keyof IBlogListItem,
            width: 180,
            render: (v: string) => <PopoverCol title={v || "-"} maxLengthValue={40} />,
          },
          {
            title: "دسته‌بندی",
            key: "blogCategory",
            dataIndex: "blogCategory" as keyof IBlogListItem,
            width: 120,
            render: (v: string | null) => v || "-",
          },
          {
            title: "وضعیت",
            key: "blogStatus",
            dataIndex: "blogStatus" as keyof IBlogListItem,
            width: 100,
            render: (v: string | number | null) => {
              const isActive = String(v) === "1" || String(v).toLowerCase() === "true";
              return (
                <div className="flex justify-center">
                  <BadgeUI
                    label={isActive ? "فعال" : "غیرفعال"}
                    varriant={isActive ? "success" : "error"}
                  />
                </div>
              );
            },
          },
        ] as IColumn<IBlogListItem>[])
      : []),
    {
      title: "نویسنده",
      key: "author",
      dataIndex: "author",
      width: 140,
      render: (v: IBlogListItem["author"]) => (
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
  ];

  return (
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
  );
};
