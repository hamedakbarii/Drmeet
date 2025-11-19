import { ICustomAutoCompleteOptions } from "@/common/ui/autoCompleteUI";

enum CenterOwnershipTypes {
  PrivateOffice,
  Clinic,
  Polyclinic,
}

const CenterOwnershipTypesLabel = {
  [CenterOwnershipTypes.PrivateOffice]: "مطب شخصی",
  [CenterOwnershipTypes.Clinic]: "کلینیک",
  [CenterOwnershipTypes.Polyclinic]: "درمانگاه",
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
