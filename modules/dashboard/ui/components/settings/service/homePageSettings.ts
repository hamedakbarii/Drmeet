import IcenterSetting, { ICenterHomePageSetting } from "./types";

export type CenterHomePageSettingKey = keyof IcenterSetting;

export interface CenterHomePageSettingDefinition {
  id: number;
  key: CenterHomePageSettingKey;
  label: string;
  aliases?: string[];
}

/**
 * ترتیب پیش فرض بخش های صفحه اصلی مرکز.
 * کلید هر بخش بر اساس نام دریافتی از سرور (و در صورت نبود تطابق، بر اساس شناسه) مشخص می شود.
 */
export const CenterHomePageSettingDefinitions: CenterHomePageSettingDefinition[] =
  [
    { id: 38, key: "centerStatisticsIsActive", label: "نمایش آمار مرکز" },
    { id: 39, key: "sliderIsActive", label: "نمایش اسلایدر" },
    { id: 40, key: "centerInfoIsActive", label: "نمایش درباره مرکز" },
    { id: 41, key: "doctorsIsActive", label: "نمایش پزشکان" },
    { id: 42, key: "departmentIsActive", label: "نمایش بخش‌ها" },
    { id: 43, key: "insuranceIsActive", label: "نمایش بیمه‌های پایه" },
    { id: 44, key: "supplementaryIsActive", label: "نمایش بیمه‌های تکمیلی" },
    { id: 45, key: "servicesIsActive", label: "نمایش خدمات" },
    {
      id: 46,
      key: "imageGalleryIsActive",
      label: "نمایش گالری تصاویر",
      aliases: ["نمایش گالری تصویر", "نمایش گالری"],
    },
    { id: 47, key: "biographyIsActive", label: "نمایش بیوگرافی" },
    { id: 48, key: "frequentlyQuestionIsActive", label: "نمایش سوالات متداول" },
    { id: 49, key: "locationIsActive", label: "نمایش موقعیت مکانی" },
    { id: 50, key: "articlesIsActive", label: "نمایش مقالات" },
    { id: 51, key: "commentsIsActive", label: "نمایش نظرات" },
    { id: 52, key: "socialIsActive", label: "نمایش شبکه‌های اجتماعی" },
    { id: 53, key: "portfolioIsActive", label: "نمایش نمونه کارهای مرکز" },
  ];

const normalizeName = (name?: string | null) =>
  (name ?? "")
    .replace(/\u200c/g, "")
    .replace(/\s+/g, "")
    .trim();

const keyByName = new Map<string, CenterHomePageSettingKey>();
const keyById = new Map<number, CenterHomePageSettingKey>();

CenterHomePageSettingDefinitions.forEach((definition) => {
  keyById.set(definition.id, definition.key);
  [definition.label, ...(definition.aliases ?? [])].forEach((label) =>
    keyByName.set(normalizeName(label), definition.key),
  );
});

export const resolveCenterHomePageSettingKey = (
  setting: ICenterHomePageSetting | null | undefined,
): CenterHomePageSettingKey | null => {
  if (!setting) return null;

  const byName = keyByName.get(normalizeName(setting.name));
  if (byName) return byName;

  return keyById.get(setting.id) ?? null;
};

export const sortCenterHomePageSettings = (
  settings: ICenterHomePageSetting[] | null | undefined,
): ICenterHomePageSetting[] => {
  if (!settings?.length) return [];

  return [...settings].sort(
    (a, b) =>
      (a.displayOrder ?? 0) - (b.displayOrder ?? 0) || (a.id ?? 0) - (b.id ?? 0),
  );
};

export type CenterHomePageBlock =
  | { type: "section"; key: CenterHomePageSettingKey }
  | { type: "cards"; keys: CenterHomePageSettingKey[] };

/** بخش هایی که در یک ردیف سه ستونی کنار هم نمایش داده می شوند */
const CardSectionKeys: CenterHomePageSettingKey[] = [
  "departmentIsActive",
  "insuranceIsActive",
  "supplementaryIsActive",
];

/**
 * بخش های فعال را به ترتیب displayOrder دریافتی از سرور مرتب می کند.
 */
export const buildCenterHomePageBlocks = (
  settings: ICenterHomePageSetting[] | null | undefined,
): CenterHomePageBlock[] => {
  const ordered = sortCenterHomePageSettings(settings)
    .map((setting) => ({ setting, key: resolveCenterHomePageSettingKey(setting) }))
    .filter(
      (
        item,
      ): item is { setting: ICenterHomePageSetting; key: CenterHomePageSettingKey } =>
        !!item.key && item.setting.isActive === true,
    );

  const cardKeys = ordered
    .map((item) => item.key)
    .filter((key) => CardSectionKeys.includes(key));

  const blocks: CenterHomePageBlock[] = [];
  let cardsRendered = false;

  ordered.forEach(({ key }) => {
    if (CardSectionKeys.includes(key)) {
      if (cardsRendered) return;
      cardsRendered = true;
      blocks.push({ type: "cards", keys: cardKeys });
      return;
    }

    blocks.push({ type: "section", key });
  });

  return blocks;
};
