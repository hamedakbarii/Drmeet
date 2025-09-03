"use client";

import { useState } from "react";
import Image from "next/image";

import { TooltipUI } from "@/common/ui/tooltipUI";
import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";

import { ICONS } from "@/constants/icons";
import {
  PictureTypes,
  PictureTypesLabel,
} from "@/constants/enums/pictureTypes";
import { cn } from "@/lib/cn";

type Item = {
  id: number;
  picture: string;
  pictureType: string;
};

interface PictureItemProps {
  item: Item;
  profilePicture: string | null;
  onEdit: (item: { id: number; pictureType: string }) => void;
  onSetAsProfile: (picture: string | null) => void;
  onDelete: (id: number) => void;
}

const PictureTypeOptions = [
  {
    label: PictureTypesLabel[PictureTypes.Front],
    value: PictureTypes.Front.toString(),
  },
  {
    label: PictureTypesLabel[PictureTypes.Inside],
    value: PictureTypes.Inside.toString(),
  },
  {
    label: PictureTypesLabel[PictureTypes.Outside],
    value: PictureTypes.Outside.toString(),
  },
];

export const PictureItem = ({
  item,
  profilePicture,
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
    <div className="space-y-1 w-[280px] border border-gray-300 rounded-sm pb-1">
      <div className="relative h-40 w-full group">
        <div
          className={cn(
            "absolute -left-1 top-1.5 z-10 flex justify-between w-full pr-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-3 transition-all duration-300",
            editMode && "left-2 opacity-100 group-hover:translate-x-0"
          )}
        >
          <TooltipUI title="تنظیم به عنوان پروفایل" position="bottom">
            <button
              type="button"
              className="cursor-pointer bg-gray-50 text-secondary hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
              onClick={handleSetAsPicture}
            >
              <ICONS.Star
                className={cn(
                  "size-4.5",
                  profilePicture === currentItem.picture && "fill-secondary"
                )}
              />
            </button>
          </TooltipUI>
          <div className="flex items-center gap-2">
            {editMode ? (
              <>
                <TooltipUI title="ثبت" position="bottom">
                  <button
                    type="button"
                    className="cursor-pointer bg-gray-50 text-green-600 hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
                    onClick={handleEdit}
                  >
                    <ICONS.Check className="size-4.5" />
                  </button>
                </TooltipUI>
                <TooltipUI title="لغو" position="bottom">
                  <button
                    type="button"
                    className="cursor-pointer bg-gray-50 text-rose-600 hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
                    onClick={handleCancel}
                  >
                    <ICONS.Close className="size-4.5" />
                  </button>
                </TooltipUI>
              </>
            ) : (
              <>
                <TooltipUI title="ویرایش" position="bottom">
                  <button
                    type="button"
                    className="cursor-pointer bg-gray-50 text-primary hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
                    onClick={() => setEditMode(true)}
                  >
                    <ICONS.Edit className="size-4.5" />
                  </button>
                </TooltipUI>
                <TooltipUI title="حذف" position="bottom">
                  <button
                    type="button"
                    className="cursor-pointer bg-gray-50 text-rose-600 hover:bg-gray-100 p-2 transition-colors duration-300 rounded-sm shadow-sm border border-gray-300"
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
          src={"data:image/png;base64," + item.picture}
          // src={item.imagePath}
          alt="centerImage"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
          className="z-0"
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
