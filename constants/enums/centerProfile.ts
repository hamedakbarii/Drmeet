enum CenterProfile {
  GeneralInfo,
  Password,
  Location,
  Licence,
  Picture,
}

const CenterProfileLabel = {
  [CenterProfile.GeneralInfo]: "اطلاعات پایه",
  [CenterProfile.Password]: "رمز عبور",
  [CenterProfile.Location]: "آدرس",
  [CenterProfile.Licence]: "لایسنس",
  [CenterProfile.Picture]: "تصویر",
} as const;

type ICenterProfileLabel = (typeof CenterProfileLabel)[CenterProfile];

export { CenterProfile, CenterProfileLabel, type ICenterProfileLabel };
