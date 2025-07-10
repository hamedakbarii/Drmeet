"use server";

import { customAxios, IResBase } from "@/config/interceptor";
import { IGetDoctorsSelectListResponse } from "./models/IGetDoctorsSelectListResponse";
import { IGetDoctorsSelectListParams } from "./models/IGetDoctorsSelectListParams";
import { IGetDoctorByIdResponse } from "./models/IGetDoctorByIdResponse";

export const getDoctorsSelectList = async (
  params: IGetDoctorsSelectListParams
) => {
  const res = await customAxios.get<IResBase<IGetDoctorsSelectListResponse>>(
    "/doctor/SelectList",
    { params }
  );

  return res.data;
};

export const getDoctorById = async (id: string) => {
  const res = await customAxios.get<IResBase<IGetDoctorByIdResponse>>(
    `/doctor/${id}/Profile`
  );

  return res.data;
};
