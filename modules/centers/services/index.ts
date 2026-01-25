import { unstable_cache } from "next/cache";
import { customAxios, IResBase } from "@/config/interceptor";
import { AxiosRequestConfig } from "axios";
import { IGetCenterByIdResponse } from "./models/IGetCenterByIdResponse";

const getCenterByIdRequest = async (
  id: number,
  config?: AxiosRequestConfig<any>
) => {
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

const getCenterById = (id: number) =>
  unstable_cache(() => getCenterByIdRequest(id), [`center-${id}`], {
    revalidate: 3 * 60,
  })();

export { getCenterById };
