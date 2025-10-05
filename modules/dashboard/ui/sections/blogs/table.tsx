"use client";

import { useEffect } from "react";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";

import { useBlogsCtx } from "../../context/blogs";

import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";

// TODO: Create a separator Table Component for CenterView and DoctorView

export const Table = () => {
  const {
    states: { isLoading, pageNumber, doctorBlogsList },
    actions: { setPageNumber, setSelectedDoctorBlog },
    handlers: { getBlogs },
  } = useBlogsCtx();

  useEffect(() => {
    getBlogs();
  }, [pageNumber]);

  const columns: IColumn<IGetDoctorBlogsResponse["list"][number]>[] = [
    {
      title: "عنوان",
      key: "title",
      dataIndex: "title",
      width: 100,
      render: (v: string) => <PopoverCol title={v} maxLengthValue={30} />,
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
  ];

  return (
    <MuiTable
      rowKey="id"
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
