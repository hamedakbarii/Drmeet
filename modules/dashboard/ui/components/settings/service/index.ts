import { getLoggedInUser } from "@/lib/getLoggedInUser";
import { ICenterHomePageSetting } from "./types";
import { customAxios, IResBase } from "@/config/interceptor";

const GetCenterHomePageSetting = async (params: {
  centerId: number;
}): Promise<ICenterHomePageSetting[] | null> => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.get<IResBase<ICenterHomePageSetting[]>>(
      "/Center/GetCenterHomePageSetting",
      {
        params,
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    if (!res || !res.data) return null;
    return res.data.data ?? null;
  } catch (error) {
    console.log("ERROR_IN_FETCHING_SETTINGS", error);
    throw error;
  }
};

const RemoveCenterHomePageSetting = async (params: { centerId: number }) => {
  const token = await getLoggedInUser();

  try {
    const res = await customAxios.get<IResBase<ICenterHomePageSetting[]>>(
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
  settings: ICenterHomePageSetting[],
) => {
  try {
    const token = await getLoggedInUser();
    const res = await customAxios.post<any>(
      "/Center/UpdateCenterHomePageSetting",
      { settings },
      {
        params: { centerId },
        headers: {
          Authorization: `Bearer ${token?.token}`,
        },
      },
    );

    if (!res || !res.data) return null;

    const body = res.data;
    const isSuccess = body.isSuccess ?? body.statusCode === 200;

    if (!isSuccess) return null;

    return (
      body.message || body.lstMessage?.[0] || "عملیات با موفقیت انجام شد"
    );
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
