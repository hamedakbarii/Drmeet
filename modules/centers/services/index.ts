import { customAxios, IResBase } from "@/config/interceptor";
import { AxiosRequestConfig } from "axios";
import { IGetCenterByIdResponse } from "./models/IGetCenterByIdResponse";
import { ICreateCenterCommentBody } from "./models/ICreateCenterCommentBody";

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

const createCenterComment = async (
  body: ICreateCenterCommentBody,
  config?: AxiosRequestConfig<any>
) => {
  try {
    const res = await customAxios.post<IResBase<null>>(
      "CentersComment/CreateCommentCenter",
      body,
      {
        ...config,
        headers: {
          requiresAuth: true,
        },
      }
    );
    if (!res || !res.data) return;

    return res.data;
  } catch (error) {
    console.log("ERROR_IN_CREATING_CENTER_COMMENT", error);
  }
};

export { getCenterById, createCenterComment };
