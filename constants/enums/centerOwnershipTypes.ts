import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

enum CenterOwnershipTypes {
  All = 4,
  PrivateOffice = 0,
  Clinic,
  Polyclinic,
}

const CenterOwnershipTypesLabel = {
  [CenterOwnershipTypes.PrivateOffice]: "مطب",
  [CenterOwnershipTypes.Clinic]: "کلینیک",
  [CenterOwnershipTypes.Polyclinic]: "درمانگاه",
  [CenterOwnershipTypes.All]: "همه",
} as const;

type ICenterTypes = (typeof CenterOwnershipTypesLabel)[CenterOwnershipTypes];

const centerOwnershipTypeOptions = Object.entries(CenterOwnershipTypes)
  .filter(([, value]) => typeof value === "number")
  .map(([, value]) => ({
    label: CenterOwnershipTypesLabel[value as CenterOwnershipTypes],
    value,
  })) as ICustomAutoCompleteOptions<ICenterTypes, CenterOwnershipTypes>[];

export {
  CenterOwnershipTypes,
  CenterOwnershipTypesLabel,
  centerOwnershipTypeOptions,
  type ICenterTypes,
};
