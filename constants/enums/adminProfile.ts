 enum AdminProfile {
  GeneralInfo,
  Password,
  Picture,
}

const AdminProfileLabel = {
  [AdminProfile.GeneralInfo]: "اطلاعات پایه",
  [AdminProfile.Password]: "رمز عبور",
  [AdminProfile.Picture]: "تصویر",
} as const;

type IAdminProfileLabel = (typeof AdminProfileLabel)[AdminProfile];

export { AdminProfile, AdminProfileLabel, type IAdminProfileLabel };