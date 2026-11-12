import { customAxios } from "@/config/interceptor";
import { getLoggedInUser } from "@/lib/getLoggedInUser";

const getCenterDashboardInfo = async () => {
  const token = await getLoggedInUser();

  const res = await customAxios.get("Center/GetDashboardInfo", {
    headers: {
      Authorization: `bearer ${token?.token}`,
    },
  });
  return res?.data;
};

export { getCenterDashboardInfo };
