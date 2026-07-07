enum AdminProfile {
  GeneralInfo,
  Password,
  Picture,
  socialMedia,
}

const AdminProfileLabel = {
  [AdminProfile.GeneralInfo]: "اطلاعات پایه",
  [AdminProfile.Password]: "رمز عبور",
  [AdminProfile.Picture]: "تصویر",
  [AdminProfile.socialMedia]: "شبکه اجتماعی",
} as const;

type IAdminProfileLabel = (typeof AdminProfileLabel)[AdminProfile];

export { AdminProfile, AdminProfileLabel, type IAdminProfileLabel };
