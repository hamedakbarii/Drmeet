enum FileUploadType {
  Profile,
  Patient,
  Signature,
  Banner,
  Blogs,
  Documents,
  Reports,
  Center,
  Insurance,
}

const FileUploadTypeLabel = {
  [FileUploadType.Profile]: "گروفایل",
  [FileUploadType.Patient]: "بیمار",
  [FileUploadType.Signature]: "امضا",
  [FileUploadType.Banner]: "بنر",
  [FileUploadType.Blogs]: "مقالات",
  [FileUploadType.Documents]: "اسناد",
  [FileUploadType.Reports]: "گزارشات",
  [FileUploadType.Center]: "مرکز",
  [FileUploadType.Insurance]: "بیمه",
} as const;

type IFileUploadTypeLabel = (typeof FileUploadTypeLabel)[FileUploadType];

export { FileUploadType, FileUploadTypeLabel, type IFileUploadTypeLabel };
