/**
 * آیتم‌های قابل استفاده در صفحه مرکز
 */
enum CenterLayoutItems {
  /** بنر */
  Banner,
  /** اطلاعات مرکز */
  InfoCard,
  /** خدمات قابل ارائه */
  AvailableServices,
  /** مقالات */
  Blogs,
  /** پزشکان */
  DoctorsList,
  /** بیوگرافی */
  Biography,
  /** گالری تصاویر */
  ImageGallery,
  /** سوالات متداول */
  QA,
  /** بخش‌ها */
  Departments,
  /** بیمه‌های طرف قرارداد */
  ContractedBaseInsurances,
  /** بیمه‌های تکمیلی طرف قرارداد */
  ContractedSupplementInsurances,
  /** آدرس */
  Location,
  /** نظرات */
  Comments,
}

/**
 * آیتم‌های قابل استفاده در صفحه پزشک
 */
enum DoctorLayoutItems {
  /** بنر */
  Banner = 14,
  /** اطلاعات پزشک */
  InfoCard,
  /** خدمات قابل ارائه */
  AvailableServices,
  /** مقالات */
  Blogs,
  /** بیوگرافی */
  Biography,
  /** نظرسنجی */
  Survey,
  /** نظرات */
  Comments,
  /** رزرو نوبت */
  ReserveTime,
  /** توصیه‌ها */
  Recommendation,
  /** نمونه کار */
  Resume,
}

/**
 * آیتم‌های مورد استفاده در صفحه مقاله
 */
enum BlogLayoutItems {
  /** مقاله */
  Blog = 24,
  /** نظرات */
  Comments,
}

const CenterLayoutItemLabels: Record<CenterLayoutItems, string> = {
  [CenterLayoutItems.Banner]: "بنر",
  [CenterLayoutItems.InfoCard]: "اطلاعات مرکز",
  [CenterLayoutItems.AvailableServices]: "خدمات قابل ارائه",
  [CenterLayoutItems.Blogs]: "مقالات",
  [CenterLayoutItems.DoctorsList]: "پزشکان",
  [CenterLayoutItems.Biography]: "بیوگرافی",
  [CenterLayoutItems.ImageGallery]: "گالری تصاویر",
  [CenterLayoutItems.QA]: "سوالات متداول",
  [CenterLayoutItems.Departments]: "بخش‌ها",
  [CenterLayoutItems.ContractedBaseInsurances]: "بیمه‌های طرف قرارداد",
  [CenterLayoutItems.ContractedSupplementInsurances]:
    "بیمه‌های تکمیلی طرف قرارداد",
  [CenterLayoutItems.Location]: "آدرس",
  [CenterLayoutItems.Comments]: "نظرات",
} as const;

const DoctorLayoutItemLabelsFa: Record<DoctorLayoutItems, string> = {
  [DoctorLayoutItems.Banner]: "بنر",
  [DoctorLayoutItems.InfoCard]: "اطلاعات پزشک",
  [DoctorLayoutItems.AvailableServices]: "خدمات قابل ارائه",
  [DoctorLayoutItems.Blogs]: "مقالات",
  [DoctorLayoutItems.Biography]: "بیوگرافی",
  [DoctorLayoutItems.Survey]: "نظرسنجی",
  [DoctorLayoutItems.Comments]: "نظرات",
  [DoctorLayoutItems.ReserveTime]: "رزرو نوبت",
  [DoctorLayoutItems.Recommendation]: "توصیه‌ها",
  [DoctorLayoutItems.Resume]: "نمونه کار",
} as const;

const BlogLayoutItemLabelsFa: Record<BlogLayoutItems, string> = {
  [BlogLayoutItems.Blog]: "مقاله",
  [BlogLayoutItems.Comments]: "نظرات",
} as const;

export {
  CenterLayoutItems,
  DoctorLayoutItems,
  BlogLayoutItems,
  CenterLayoutItemLabels,
  DoctorLayoutItemLabelsFa,
  BlogLayoutItemLabelsFa,
};
