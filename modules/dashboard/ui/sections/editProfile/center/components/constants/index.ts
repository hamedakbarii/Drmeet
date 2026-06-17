import { PictureTypes, PictureTypesLabel } from "@/constants/enums";

export const PICTURE_TYPE_OPTIONS = [
  { label: PictureTypesLabel[PictureTypes.Front], value: PictureTypes.Front },
  { label: PictureTypesLabel[PictureTypes.Inside], value: PictureTypes.Inside },
  {
    label: PictureTypesLabel[PictureTypes.Outside],
    value: PictureTypes.Outside,
  },
];
