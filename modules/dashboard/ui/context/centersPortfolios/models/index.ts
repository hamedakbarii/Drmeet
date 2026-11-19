import { customAxios } from "@/config/interceptor";

const getAllCentersPortfolios = async () => {
  const res = await customAxios.get("CenterPortfolio/GetAll");
  return res?.data;
};

export { getAllCentersPortfolios };
