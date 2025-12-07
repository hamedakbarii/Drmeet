import { customAxios, IResBase } from "@/config/interceptor";
import { AxiosRequestConfig } from "axios";
import { IGetTop12ExpertisesListResponse } from "./models/IGetTop12ExpertisesListResponse";

const getTop12ExpertisesList = async (config?: AxiosRequestConfig<any>) => {
  try {
    const res = await customAxios.get<
      IResBase<IGetTop12ExpertisesListResponse[]>
    >("Expertises/GetExpertisesTop12", config);
    if (!res || !res.data) return;

    const { data } = res.data;
    return data;
  } catch (error) {
    console.error("ERROR_IN_GETTING_TOP_12_EXPERTISES_LIST", error);
  }
};

export { getTop12ExpertisesList };
