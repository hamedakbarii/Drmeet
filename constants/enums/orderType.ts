enum OrderBy {
  Newest,
  Oldest,
  Active,
}

const OrderByLabel = {
  [OrderBy.Newest]: "جدیدترین",
  [OrderBy.Oldest]: "قدیمی ترین",
  [OrderBy.Active]: "فعال ترین",
};

type IOrderByLabel = (typeof OrderByLabel)[OrderBy];

export { OrderBy, OrderByLabel, type IOrderByLabel };
