"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

import { ToShamsiDate } from "@/lib/dateTimeHelper";
import fileHelper from "@/lib/fileHelper";
import { editSlider } from "@/modules/dashboard/services";

import MuiTable from "@/common/ui/table/muiTable";
import { PopoverCol } from "@/common/ui/popoverCol";
import { TooltipUI } from "@/common/ui/tooltipUI";
import { ButtonUI } from "@/common/ui/buttonUI";
import { DialogUI } from "@/common/ui/dialogUI";
import { BadgeUI } from "@/common/ui/badgeUI";

import { useDoctorSlidersCtx } from "../../../context/sliders";

import { ICONS } from "@/constants/icons";
import { IColumn } from "@/common/ui/table/muiTable";
import { IGetDoctorSlidersResponse } from "@/common/services/models/IGetDoctorSlidersResponse";

export const Table = () => {
  const {
    states: { isLoading, pageNumber, doctorSlidersList, selectedDoctorSlider },
    actions: { setPageNumber, setSelectedDoctorSlider },
    handlers: { getSliders },
  } = useDoctorSlidersCtx();

  const [openPreview, setOpenPreview] = useState(false);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  const handleToggleStatus = async (
    row: IGetDoctorSlidersResponse["list"][number],
  ) => {
    if (togglingId) return;
    try {
      setTogglingId(row.id);
      let picture: string;
      let pictureExtension: string;
      try {
        pictureExtension = fileHelper().getPictureExtension(row.imagePath);
        picture = await fileHelper().toBase64FromPath(row.imagePath);
      } catch (error) {
        console.log("ERROR_IN_CONVERTING_SLIDER_IMAGE", error);
        toast.error("بارگذاری تصویر اسلایدر با مشکل مواجه شد");
        return;
      }

      const res = await editSlider({
        id: row.id,
        title: row.title,
        picture,
        pictureExtension,
        expireDate: row.expireDate ?? undefined,
        status: !row.status,
      });
      if (!res) return;
      toast.success(res.message || "وضعیت با موفقیت تغییر کرد");
      await getSliders();
    } catch (error) {
      console.log("ERROR_IN_TOGGLING_SLIDER_STATUS", error);
    } finally {
      setTogglingId(null);
    }
  };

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
      key: "status",
      dataIndex: "status",
      title: "وضعیت",
      width: 100,
      render: (v: boolean, row) => (
        <div className="flex justify-center">
          <button
            type="button"
            disabled={togglingId === row.id}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleToggleStatus(row);
            }}
            className="disabled:opacity-60"
          >
            <BadgeUI
              label={v ? "فعال" : "غیرفعال"}
              varriant={v ? "success" : "error"}
              className="cursor-pointer"
            />
          </button>
        </div>
      ),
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
              src={fileHelper().getImageUrl(selectedDoctorSlider.imagePath)}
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
