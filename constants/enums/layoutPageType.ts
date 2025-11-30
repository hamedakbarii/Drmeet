enum LayoutPageType {
  Center,
  Doctor,
  Blog,
}

const LayoutPageTypeLabel = {
  [LayoutPageType.Center]: "مرکز",
  [LayoutPageType.Doctor]: "پزشک",
  [LayoutPageType.Blog]: "مقاله",
} as const;

type ILayoutPageTypeLabel = (typeof LayoutPageTypeLabel)[LayoutPageType];

export { LayoutPageType, LayoutPageTypeLabel, type ILayoutPageTypeLabel };
