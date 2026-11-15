import { customAxios } from "@/config/interceptor";
import { IAddWorkingHour } from "../types";
import { getLoggedInUser } from "@/lib/getLoggedInUser";

const AddCenterWorkingHours = async (params: IAddWorkingHour) => {
  try {
    const res = await customAxios.post(
      "/Center/AddCenterWorkingHours",
      params,
      {
        headers: {
          requiresAuth: true,
        },
      },
    );
    return res.data;
  } catch (err) {
    console.log("err", err);
    throw err;
  }
};

const GetCenterWorkingHoursByCenter = async (centerId: number) => {
  const token = await getLoggedInUser();
  try {
    const res = await customAxios.get("/Center/GetCenterWorkingHoursByCenter", {
      params: {
        centerId: centerId,
      },
      headers: {
        Authorization: `Bearer ${token?.token}`,
      },
    });
    return res.data;
  } catch (err) {
    console.log("err", err);
    throw err;
  }
};
export { AddCenterWorkingHours, GetCenterWorkingHoursByCenter };
