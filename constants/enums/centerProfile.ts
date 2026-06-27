enum CenterProfile {
  GeneralInfo,
  Password,
  Location,
  Licence,
  Picture,
  CenterBank,
  SocialMedia,
}

const CenterProfileLabel = {
  [CenterProfile.GeneralInfo]: "اطلاعات پایه",
  [CenterProfile.Password]: "رمز عبور",
  [CenterProfile.Location]: "آدرس",
  [CenterProfile.Licence]: "لایسنس",
  [CenterProfile.Picture]: "تصویر",
  [CenterProfile.CenterBank]: "حساب های بانکی",
  [CenterProfile.SocialMedia]: "شبکه های اجتماعی",
} as const;

type ICenterProfileLabel = (typeof CenterProfileLabel)[CenterProfile];

export { CenterProfile, CenterProfileLabel, type ICenterProfileLabel };
