"use client";

import { useState } from "react";

import { cn } from "@/lib/cn";

import { AutocompleteCustom } from "@/common/ui/autoCompleteUI";
import { FileUploadUI } from "@/common/ui/fileUploadUI";
import { TooltipUI } from "@/common/ui/tooltipUI";

import {
  PictureTypes,
  PictureTypesLabel,
} from "@/constants/enums/pictureTypes";
import { ICustomFile } from "@/constants/types";
import { ICONS } from "@/constants/icons";
import { FileUploadType } from "@/constants/enums/fileUploadType";

type Item = {
  picture: string;
  pictureType: string;
  extension: string;
};

interface AddCenterPictureProps {
  disabled?: boolean;
  onAdd: (item: Item) => void;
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

export const AddCenterPicture = ({
  disabled,
  onAdd,
}: AddCenterPictureProps) => {
  const [pictureType, setPictureType] = useState<string | null>(null);
  const [picture, setPicture] = useState<ICustomFile | null>(null);

  const handleReset = () => {
    setPictureType(null);
    setPicture(null);
  };

  const handleAdd = () => {
    if (!pictureType || !picture) return;

    onAdd({
      pictureType,
      picture: picture.base64,
      extension:
        `.${picture.path?.split(".").pop()?.toLocaleLowerCase()}` || ".png",
    });

    handleReset();
  };

  return (
    <div className="space-y-1 w-[280px] border border-gray-300 rounded-sm overflow-hidden pb-1">
      <div className={cn("relative h-40 w-full", picture && "pt-2.5")}>
        <FileUploadUI
          disabled={disabled}
          value={picture}
          onChange={setPicture}
          className="text-sm min-h-40"
          fileUploadType={FileUploadType.Profile}
          imageClassName="w-[270px] border border-black h-[130px] rounded-none"
        />
      </div>
      <div className="w-full flex items-center gap-2 p-1">
        <AutocompleteCustom
          disabled={disabled}
          size="small"
          label="نوع تصویر"
          fullWidth
          selectOption={PictureTypeOptions}
          value={
            PictureTypeOptions.find((o) => o.value === pictureType) || null
          }
          onChange={(o) => setPictureType(o ? o.value : null)}
        />
      </div>

      <div className="w-full mt-4 flex items-center justify-center">
        {disabled ? (
          <button
            disabled={true}
            className="disabled:text-gray-300 disabled:hover:text-gray-300"
          >
            <ICONS.Add className="size-7" />
          </button>
        ) : (
          <TooltipUI title="افزودن">
            <button
              disabled={!picture || !pictureType}
              className="cursor-pointer disabled:text-gray-300 disabled:hover:text-gray-300 text-green-600 hover:text-green-500 transition-colors duration-300"
              onClick={handleAdd}
            >
              <ICONS.Add className="size-7" />
            </button>
          </TooltipUI>
        )}
      </div>
    </div>
  );
};
