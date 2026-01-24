"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { ToShamsiDate } from "@/lib/dateTimeHelper";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";

import { useDoctorSlidersCtx } from "../../../context/sliders";

import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorSlidersResponse } from "@/common/services/models/IGetDoctorSlidersResponse";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

export const Table = () => {
  const {
    states: { isLoading, pageNumber, doctorSlidersList, selectedDoctorSlider },
    actions: { setPageNumber, setSelectedDoctorSlider },
    handlers: { getSliders },
  } = useDoctorSlidersCtx();

  const [openPreview, setOpenPreview] = useState(false);

  useEffect(() => {
    getSliders();
  }, [pageNumber]);

  const columns: IColumn<IGetDoctorSlidersResponse["list"][number]>[] = [
    {
      title: "عنوان",
      key: "title",
      dataIndex: "title",
      width: 100,
      render: (v: string) => <PopoverCol title={v} maxLengthValue={30} />,
    },
    {
      title: "تاریخ انقضا",
      key: "expireDate",
      dataIndex: "expireDate",
      width: 100,
      render: (v: string) => (v ? ToShamsiDate(v) : "-"),
    },
    {
      title: "عملیات",
      key: "imagePath",
      dataIndex: "imagePath",
      width: 100,
      render: (v: string, r) => (
        <div className="flex justify-center">
          <TooltipUI title="مشاهده" placement="top">
            <ButtonUI
              className="!min-w-fit !p-1 !bg-transparent !border-none !shadow-none"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                setSelectedDoctorSlider(r);
                setOpenPreview(true);
              }}
            >
              <ICONS.Eye className="size-5 text-[#5b61fa]/80 hover:text-[#5b61fa] transition-colors duration-300" />
            </ButtonUI>
          </TooltipUI>
        </div>
      ),
    },
  ];

  return (
    <>
      <MuiTable
        rowKey="id"
        selectedRow={selectedDoctorSlider}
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

      {openPreview && selectedDoctorSlider && (
        <DialogUI
          open
          fullScreen
          title={`تصویر بنر ${selectedDoctorSlider.title}`}
          onClose={() => setOpenPreview(false)}
          maxWidth="md"
        >
          <div className="relative w-full min-h-[400px] h-full">
            <Image
              src={BASE_URL + selectedDoctorSlider.imagePath}
              alt="logo"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
              unoptimized
            />
          </div>
        </DialogUI>
      )}
    </>
  );
};
