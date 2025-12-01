enum CenterProfile {
  GeneralInfo,
  Password,
  Location,
  Licences,
  Picture,
}

const CenterProfileLabel = {
  [CenterProfile.GeneralInfo]: "اطلاعات پایه",
  [CenterProfile.Password]: "رمز عبور",
  [CenterProfile.Location]: "آدرس",
  [CenterProfile.Licences]: "لایسنس",
  [CenterProfile.Picture]: "تصویر",
} as const;

type ICenterProfileLabel = (typeof CenterProfileLabel)[CenterProfile];

export { CenterProfile, CenterProfileLabel, type ICenterProfileLabel };
