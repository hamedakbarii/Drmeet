enum OrderByType {
  Newest,
  Oldest,
  Active,
}

const OrderByTypeLabel = {
  [OrderByType.Newest]: "جدیدترین",
  [OrderByType.Oldest]: "قدیمی ترین",
  [OrderByType.Active]: "فعال ترین",
};

type IOrderByTypeLabel = (typeof OrderByTypeLabel)[OrderByType];

export { OrderByType, OrderByTypeLabel, type IOrderByTypeLabel };
