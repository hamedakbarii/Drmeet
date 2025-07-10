"use server";

import { customAxios, IResBase } from "@/config/interceptor";
import { IGetIranProvinceResponse } from "./models/IGetIranProvincesResponse";
import { IGetExpertisesResponse } from "./models/IGetExpertisesResponse";

export const getIranProvinces = async () => {
  const res = await customAxios.get<IResBase<IGetIranProvinceResponse[]>>(
    "Iran/province"
  );

  return res.data;
};

export const getExpertises = async () => {
  const res = await customAxios.get<IResBase<IGetExpertisesResponse[]>>(
    "Expertises/SelectList"
  );

  return res.data;
};
