"use client";

import { useEffect } from "react";
import Image from "next/image";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";

import { useDoctorSlidersCtx } from "../../context/doctorSliders";

import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorSlidersResponse } from "@/common/services/models/IGetDoctorSlidersResponse";

export const Table = () => {
  const {
    states: { isLoading, pageNumber, doctorSlidersList },
    actions: { setPageNumber, setSelectedDoctorSlider },
    handlers: { getSliders },
  } = useDoctorSlidersCtx();

  useEffect(() => {
    getSliders();
  }, [pageNumber]);

  const columns: IColumn<IGetDoctorSlidersResponse["list"][number]>[] = [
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
      data={doctorSlidersList?.list || []}
      pageNumber={doctorSlidersList?.pagination.pageNumber}
      totalPages={doctorSlidersList?.pagination.totalPages}
      totalCount={doctorSlidersList?.pagination.totalCount}
      pageSize={doctorSlidersList?.pagination.pageSize}
      onPaginationLoad={(pn) => setPageNumber(pn)}
      onClick={(r) => setSelectedDoctorSlider(r)}
    />
  );
};
