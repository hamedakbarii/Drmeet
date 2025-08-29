// TODO: Replace this with actual enum
enum PictureTypes {
  Front,
  Inside,
  Outside,
}

const PictureTypesLabel = {
  [PictureTypes.Front]: "فضای جلو",
  [PictureTypes.Inside]: "فضای داخلی",
  [PictureTypes.Outside]: "فضای بیرونی",
} as const;

type IPictureTypesLabel = (typeof PictureTypesLabel)[PictureTypes];

export { PictureTypes, PictureTypesLabel, type IPictureTypesLabel };
