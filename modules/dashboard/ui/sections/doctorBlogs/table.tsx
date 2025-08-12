"use client";

import { useEffect } from "react";
import Image from "next/image";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";

import { useDoctorBlogsCtx } from "../../context/doctorBlogs";

import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorBlogsResponse } from "@/common/services/models/IGetDoctorBlogsResponse";

export const Table = () => {
  const {
    states: { isLoading, pageNumber, doctorBlogsList },
    actions: { setPageNumber, setSelectedDoctorBlog },
    handlers: { getBlogs },
  } = useDoctorBlogsCtx();

  useEffect(() => {
    getBlogs();
  }, [pageNumber]);

  const columns: IColumn<IGetDoctorBlogsResponse["list"][number]>[] = [
    {
      title: "تصویر",
      key: "picture",
      dataIndex: "picture",
      width: 150,
      render: (v: string | null) => (
        <div className="flex justify-center items-center">
          {v ? (
            <Image
              src={"data:image/png;base64," + v}
              className="overflow-hidden transition-all mx-auto"
              alt="logo"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
            />
          ) : (
            <ICONS.Image className="size-6 text-gray-500" />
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
      title: "متن",
      key: "text",
      dataIndex: "text",
      width: 150,
      render: (v: string) => <PopoverCol title={v} maxLengthValue={30} />,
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
