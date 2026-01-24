"use client";

import { useEffect } from "react";
import Image from "next/image";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";

import { useBlogsCtx } from "../../context/blogs";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";
import { ICONS } from "@/constants/icons";

type IBlog = IGetDoctorBlogsResponse["list"][number];

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

// TODO: Create a separator Table Component for CenterView and DoctorView

export const Table = () => {
  const {
    states: { isLoading, pageNumber, doctorBlogsList, selectedDoctorBlog },
    actions: { setPageNumber, setSelectedDoctorBlog },
    handlers: { getBlogs },
  } = useBlogsCtx();

  useEffect(() => {
    getBlogs();
  }, [pageNumber]);

  const columns: IColumn<IBlog>[] = [
    {
      title: "تصویر",
      key: "imagePath",
      dataIndex: "imagePath",
      width: 70,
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
      width: 100,
      render: (v: string) => <PopoverCol title={v} maxLengthValue={30} />,
    },
    {
      title: "نویسنده",
      key: "author",
      dataIndex: "author",
      width: 100,
      render: (v: IBlog["author"]) => (
        <div className="flex items-center justify-center gap-2">
          {v ? (
            <div className="relative size-10 rounded-full overflow-hidden">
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
          <p className="text-base ">{v.name}</p>
        </div>
      ),
    },
    {
      title: "برچسب‌ها",
      key: "tags",
      dataIndex: "tags",
      width: 100,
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
      title: "تاریخ ایجاد",
      key: "createDate",
      dataIndex: "createDate",
      width: 100,
      render: (v: string) => ToShamsiDate(v),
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
