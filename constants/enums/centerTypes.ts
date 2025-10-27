enum CenterTypes {
  PrivateOffice,
  Clinic,
  Polyclinic,
}

const CenterTypesLabel = {
  [CenterTypes.PrivateOffice]: "مطب شخصی",
  [CenterTypes.Clinic]: "کلینیک",
  [CenterTypes.Polyclinic]: "درمانگاه",
} as const;

type ICenterTypes = (typeof CenterTypesLabel)[CenterTypes];

export { CenterTypes, CenterTypesLabel, type ICenterTypes };
