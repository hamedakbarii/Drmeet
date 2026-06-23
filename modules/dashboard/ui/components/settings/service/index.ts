import { getLoggedInUser } from "@/lib/getLoggedInUser";
import IcenterSetting from "./types";
import { customAxios, IResBase } from "@/config/interceptor";

const GetCenterHomePageSetting = async (params: { centerId: number }) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.get<any>("/Center/GetCenterHomePageSetting", {
      params,
      headers: {
        Authorization: `Bearer ${token?.token}`,
      },
    });

    if (!res || !res.data) return null;
    return res.data.value;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_SETTINGS", error);
    throw error;
  }
};

const RemoveCenterHomePageSetting = async (params: { centerId: number }) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.get<IResBase<IcenterSetting>>(
      "/Center/GetCenterHomePageSetting",
      {
        params,
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    if (!res || !res.data) return null;
    return res.data.data;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_SETTINGS", error);
    throw error;
  }
};

const UpdateCenterHomePageSetting = async (
  centerId: number,
  data: IcenterSetting,
) => {
  try {
    const token = await getLoggedInUser();
    const res = await customAxios.post<any>(
      "/Center/UpdateCenterHomePageSetting",
      data,
      {
        params: { centerId },
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    if (!res || !res.data) return null;

    if (res.data.isSuccess) {
      return res.data.lstMessage?.[0] || "عملیات با موفقیت انجام شد";
    }

    return null;
  } catch (error) {
    console.log("ERROR_IN_UPDATING_SETTINGS", error);
    throw error;
  }
};

export {
  GetCenterHomePageSetting,
  RemoveCenterHomePageSetting,
  UpdateCenterHomePageSetting,
};
