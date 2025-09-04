import { customAxios, IResBase } from "@/config/interceptor";
import { AxiosRequestConfig } from "axios";
import { IGetCenterByIdResponse } from "./models/IGetCenterByIdResponse";
import { IGetCenterDoctorsResponse } from "./models/IGetCenterDoctorsResponse";

const getCenterById = async (id: string, config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterByIdResponse>>(
      `Center/GetCenter/${id}`,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_BY_ID", error);
  }
};

const getCenterDoctors = async (
  id: string,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.get<IResBase<IGetCenterDoctorsResponse[]>>(
      `Center/GetCenterDoctor/${id}`,
      config
    );
    if (!res || !res.data) return;

    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_GETTING_CENTER_DOCTORS", error);
  }
};

export { getCenterById, getCenterDoctors };
