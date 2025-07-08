import { customAxios, IResBase } from "@/config/interceptor";
import { IGetIranProvinceResponse } from "./models/IGetIranProvincesResponse";
import { IGetExpertisesResponse } from "./models/IGetExpertisesResponse";

export class Static_Services {
  public getIranProvinces = async () => {
    const res = await customAxios.get<IResBase<IGetIranProvinceResponse[]>>(
      "Iran/province"
    );

    return res.data;
  };

  public getExpertises = async () => {
    const res = await customAxios.get<IResBase<IGetExpertisesResponse[]>>(
      "Expertises/SelectList"
    );

    return res.data;
  };
}
