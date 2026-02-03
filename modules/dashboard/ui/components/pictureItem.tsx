"use client";

import { useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/cn";

import { TooltipUI } from "@/common/ui/tooltipUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { ICONS } from "@/constants/icons";
import { PictureTypes, PictureTypesLabel } from "@/constants/enums";
import { Skeleton } from "@mui/material";

type Item = {
  id: number;
  picture: string;
  pictureType: PictureTypes;
};

interface PictureItemProps {
  item: Item;
  profilePicture: string | null;
  disabled?: boolean;
  onEdit: (item: { id: number; pictureType: PictureTypes }) => void;
  onSetAsProfile: (picture: string | null) => void;
  onDelete: (id: number) => void;
}

const PictureTypeOptions = [
  {
    label: PictureTypesLabel[PictureTypes.Front],
    value: PictureTypes.Front,
  },
  {
    label: PictureTypesLabel[PictureTypes.Inside],
    value: PictureTypes.Inside,
  },
  {
    label: PictureTypesLabel[PictureTypes.Outside],
    value: PictureTypes.Outside,
  },
];

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL_DRMEET?.replace(/\/api\/?$/, "") ?? "";

const PictureItem = ({
  item,
  profilePicture,
  disabled,
  onEdit,
  onSetAsProfile,
  onDelete,
}: PictureItemProps) => {
  const [editMode, setEditMode] = useState(false);
  const [currentItem, setCurrentItem] = useState(item);

  const handleCancel = () => {
    setCurrentItem(item);
    setEditMode(false);
  };

  const handleEdit = () => {
    onEdit(currentItem);
    setEditMode(false);
  };

  const handleSetAsPicture = () => {
    if (currentItem.picture !== profilePicture)
      return onSetAsProfile(currentItem.picture);

    return onSetAsProfile(null);
  };

  return (
    <div className="relative space-y-1 w-[280px] border border-gray-300 rounded-sm pb-1">
      {disabled && <div className="absolute inset-0 bg-gray-100/80 z-20" />}
      <div className="relative h-40 w-full group">
        <div
          className={cn(
            "absolute -left-1 top-1.5 z-10 flex justify-between w-full pr-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-3 transition-all duration-300",
            editMode && "left-2 opacity-100 group-hover:translate-x-0"
          )}
        >
          <TooltipUI
            title={
              profilePicture === currentItem.picture
                ? "پروفایل فعلی"
                : "تنظیم به عنوان پروفایل"
            }
            placement="bottom"
          >
            <button
              type="button"
              disabled={disabled}
              className="cursor-pointer disabled:bg-gray-100 disabled:text-gray-300 bg-gray-50 text-primary hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
              onClick={handleSetAsPicture}
            >
              <ICONS.Star
                className={cn(
                  "size-4.5",
                  profilePicture === currentItem.picture &&
                    !disabled &&
                    "fill-primary"
                )}
              />
            </button>
          </TooltipUI>
          <div className="flex items-center gap-2">
            {editMode ? (
              <>
                <TooltipUI title="ثبت" placement="bottom">
                  <button
                    type="button"
                    disabled={disabled}
                    className="cursor-pointer disabled:bg-gray-100 disabled:text-gray-300 bg-gray-50 text-green-600 hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
                    onClick={handleEdit}
                  >
                    <ICONS.Check className="size-4.5" />
                  </button>
                </TooltipUI>
                <TooltipUI title="لغو" placement="bottom">
                  <button
                    type="button"
                    disabled={disabled}
                    className="cursor-pointer disabled:bg-gray-100 disabled:text-gray-300 bg-gray-50 text-rose-600 hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
                    onClick={handleCancel}
                  >
                    <ICONS.Close className="size-4.5" />
                  </button>
                </TooltipUI>
              </>
            ) : (
              <>
                {/* TODO: UnComment this when /api/Center/Update/UpdatePicture body model is updated */}
                {/* <TooltipUI title="ویرایش" placement="bottom">
                  <button
                    type="button"
                    disabled={disabled}
                    className="cursor-pointer disabled:bg-gray-100 disabled:text-gray-300 bg-gray-50 text-primary hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
                    onClick={() => setEditMode(true)}
                  >
                    <ICONS.Edit className="size-4.5" />
                  </button>
                </TooltipUI> */}
                <TooltipUI title="حذف" placement="bottom">
                  <button
                    type="button"
                    disabled={disabled}
                    className="cursor-pointer disabled:bg-gray-100 disabled:text-gray-300 bg-gray-50 text-rose-600 hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
                    onClick={() => onDelete(item.id)}
                  >
                    <ICONS.Remove className="size-4.5" />
                  </button>
                </TooltipUI>
              </>
            )}
          </div>
        </div>
        <Image
          src={
            item.picture.startsWith("/")
              ? BASE_URL + item.picture
              : "data:image/png;base64," + item.picture
          }
          alt="centerImage"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          className="z-0"
          unoptimized
        />
      </div>
      <div className="w-full flex items-center gap-2 p-1">
        <AutocompleteCustom
          size="small"
          label="نوع تصویر"
          fullWidth
          disabled={!editMode}
          selectOption={PictureTypeOptions}
          value={
            PictureTypeOptions.find((o) => o.value === item.pictureType) || null
          }
          onChange={(o) => {
            if (!o) return;

            setCurrentItem((prev) => ({ ...prev, pictureType: o.value }));
          }}
        />
      </div>
    </div>
  );
};

const PictureItemSkeleton = () => (
  <div className="relative space-y-1 w-[280px] border border-gray-300 rounded-sm pb-1">
    <Skeleton variant="rectangular" className="!w-full !h-40" />
    <div className="p-1">
      <Skeleton variant="rectangular" className="!w-full !h-10 !rounded-sm" />
    </div>
  </div>
);

export { PictureItem, PictureItemSkeleton };
