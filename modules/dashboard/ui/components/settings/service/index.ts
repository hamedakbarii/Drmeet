import IcenterSetting from "./types";
import { customAxios, IResBase } from "@/config/interceptor";

const GetCenterHomePageSetting = async (params: IcenterSetting) => {
  try {
    const res = await customAxios.get<IResBase<IcenterSetting>>(
      "/Center/GetCenterHomePageSetting",
      {
        params,
      },
    );

    if (!res || !res.data) return;
    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_DOCTORS", error);
  }
};

const RemoveCenterHomePageSetting = async (params: IcenterSetting) => {
  try {
    const res = await customAxios.get<IResBase<IcenterSetting>>(
      "/Center/RemoveCenterHomePageSetting",
      {
        params,
      },
    );

    if (!res || !res.data) return;
    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_DOCTORS", error);
  }
};

const UpdateCenterHomePageSetting = async (params: IcenterSetting) => {
  try {
    const res = await customAxios.get<IResBase<IcenterSetting>>(
      "/Center/UpdateCenterHomePageSetting",
      {
        params,
      },
    );

    if (!res || !res.data) return;
    const { data } = res.data;

    return data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_DOCTORS", error);
  }
};

export {
  GetCenterHomePageSetting,
  RemoveCenterHomePageSetting,
  UpdateCenterHomePageSetting,
};
