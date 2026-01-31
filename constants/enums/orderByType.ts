enum OrderByType {
  Newest,
  Oldest,
  Active,
  Random,
}

const OrderByTypeLabel = {
  [OrderByType.Newest]: "جدیدترین",
  [OrderByType.Oldest]: "قدیمی ترین",
  [OrderByType.Active]: "فعال ترین",
  [OrderByType.Random]: "تصادفی",
};

type IOrderByTypeLabel = (typeof OrderByTypeLabel)[OrderByType];

export { OrderByType, OrderByTypeLabel, type IOrderByTypeLabel };
