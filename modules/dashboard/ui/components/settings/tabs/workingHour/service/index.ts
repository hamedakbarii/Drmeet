import { customAxios } from "@/config/interceptor";
import { IAddWorkingHour, IUpdateWorkingHour } from "../types";

const authConfig = {
  headers: {
    requiresAuth: true,
  },
};

const AddCenterWorkingHours = async (params: IAddWorkingHour) => {
  const res = await customAxios.post(
    "/Center/AddCenterWorkingHours",
    params,
    authConfig,
  );
  return res.data;
};

const UpdateCenterWorkingHours = async (params: IUpdateWorkingHour) => {
  const res = await customAxios.put(
    "/Center/UpdateCenterWorkingHours",
    params,
    authConfig,
  );
  return res.data;
};

const GetCenterWorkingHoursByCenter = async (centerId: number) => {
  const res = await customAxios.get("/Center/GetCenterWorkingHoursByCenter", {
    params: {
      centerId,
    },
    ...authConfig,
  });
  return res.data;
};

const RemoveCenterWorkingHours = async (centerId: number, id: number) => {
  const res = await customAxios.delete("/Center/RemoveCenterWorkingHours", {
    params: {
      centerId,
      id,
    },
    ...authConfig,
  });
  return res.data;
};

export {
  AddCenterWorkingHours,
  GetCenterWorkingHoursByCenter,
  RemoveCenterWorkingHours,
  UpdateCenterWorkingHours,
};
